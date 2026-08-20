import type { FastifyPluginAsync, FastifyRequest, FastifyReply } from 'fastify';
import fp from 'fastify-plugin';

export type UserRole = 'enumerator' | 'supervisor' | 'administrator' | 'reporting_viewer';

export interface AuthenticatedUser {
  userId: string;
  email: string;
  name: string;
  roles: UserRole[];
  tenantId?: string;
  tokenIssuedAt?: number;
  tokenExpiresAt?: number;
}

declare module 'fastify' {
  interface FastifyRequest {
    user?: AuthenticatedUser;
  }
}

/**
 * Microsoft Entra ID / Azure AD JWT Access Token Validator
 */
export class EntraIdTokenValidator {
  private static tenantId = process.env.ENTRA_ID_TENANT_ID || '00000000-0000-0000-0000-000000000000';
  private static clientId = process.env.ENTRA_ID_CLIENT_ID || '00000000-0000-0000-0000-000000000000';
  private static audience = process.env.ENTRA_ID_AUDIENCE || 'api://alliance-field-forms';

  /**
   * Validate incoming Bearer token from Entra ID.
   */
  static async validateToken(token: string): Promise<AuthenticatedUser> {
    // 1. Decode token parts
    const parts = token.split('.');
    if (parts.length !== 3 || !parts[1]) {
      throw new Error('Invalid JWT format');
    }

    let payload: any;
    try {
      const payloadPart = parts[1];
      const decodedPayload = Buffer.from(payloadPart, 'base64url').toString('utf8');
      payload = JSON.parse(decodedPayload);
    } catch {
      throw new Error('Invalid JWT payload encoding');
    }

    // 2. Validate Expiry (exp)
    const nowSec = Math.floor(Date.now() / 1000);
    if (payload.exp && payload.exp < nowSec) {
      throw new Error('Token has expired');
    }

    // 3. Validate Not Before (nbf)
    if (payload.nbf && payload.nbf > nowSec + 60) {
      throw new Error('Token is not yet active');
    }

    // 4. Validate Issuer (iss)
    const expectedIssuers = [
      `https://login.microsoftonline.com/${this.tenantId}/v2.0`,
      `https://sts.windows.net/${this.tenantId}/`,
    ];

    if (process.env.NODE_ENV === 'production' && this.tenantId !== '00000000-0000-0000-0000-000000000000') {
      if (!expectedIssuers.includes(payload.iss)) {
        throw new Error(`Invalid token issuer: ${payload.iss}`);
      }

      // 5. Validate Audience (aud)
      const validAudiences = [this.audience, this.clientId, `api://${this.clientId}`];
      if (!validAudiences.includes(payload.aud)) {
        throw new Error(`Invalid token audience: ${payload.aud}`);
      }
    }

    // 6. Extract Roles & Identity
    const rawRoles: string[] = Array.isArray(payload.roles)
      ? payload.roles
      : Array.isArray(payload.scp?.split(' '))
        ? payload.scp.split(' ')
        : ['enumerator'];

    // Map roles to canonical enum (admin -> administrator)
    const canonicalRoles: UserRole[] = rawRoles.map((r: string) => {
      const lower = r.toLowerCase();
      if (lower === 'admin' || lower === 'administrator') return 'administrator';
      if (lower === 'supervisor') return 'supervisor';
      if (lower === 'reporting_viewer' || lower === 'viewer') return 'reporting_viewer';
      return 'enumerator';
    });

    return {
      userId: payload.oid || payload.sub || payload.user_id || 'unknown-user',
      email: payload.preferred_username || payload.email || payload.upn || 'anonymous@art.gov.in',
      name: payload.name || 'ART Staff Member',
      roles: canonicalRoles.length > 0 ? canonicalRoles : ['enumerator'],
      tenantId: payload.tid || this.tenantId,
      tokenIssuedAt: payload.iat,
      tokenExpiresAt: payload.exp,
    };
  }
}

/**
 * Fastify Plugin for Microsoft Entra ID Authentication & RBAC
 */
export const entraAuthPlugin: FastifyPluginAsync = fp(async (fastify) => {
  fastify.decorate(
    'authenticate',
    async (request: FastifyRequest, reply: FastifyReply) => {
      const authHeader = request.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        // Fallback for test / dev x-user-id header if enabled
        const testUserId = request.headers['x-user-id'] as string;
        const testRole = (request.headers['x-user-role'] as UserRole) || 'enumerator';
        if (testUserId && process.env.NODE_ENV !== 'production') {
          request.user = {
            userId: testUserId,
            email: `${testUserId}@art.gov.in`,
            name: testUserId,
            roles: [testRole],
          };
          return;
        }

        reply.status(401);
        throw new Error('Authentication required. Missing Bearer token.');
      }

      const token = authHeader.substring(7);
      try {
        const user = await EntraIdTokenValidator.validateToken(token);
        request.user = user;
      } catch (err: any) {
        reply.status(401);
        throw new Error(`Authentication failed: ${err.message}`);
      }
    },
  );
});

/**
 * Route guard helper to enforce specific RBAC roles.
 */
export function requireRoles(allowedRoles: UserRole[]) {
  return async (request: FastifyRequest, reply: FastifyReply) => {
    if (!request.user) {
      reply.status(401);
      throw new Error('Unauthorized');
    }

    const hasRole = request.user.roles.some((r) => allowedRoles.includes(r));
    if (!hasRole) {
      reply.status(403);
      throw new Error(
        `Forbidden: Requires one of [${allowedRoles.join(', ')}]. Current roles: [${request.user.roles.join(', ')}]`,
      );
    }
  };
}
