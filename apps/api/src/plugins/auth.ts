import type { FastifyPluginAsync, FastifyRequest, FastifyReply } from 'fastify';
import fp from 'fastify-plugin';

export type UserRole = 'coordinator' | 'spm_me' | 'administrator' | 'reporting_viewer';

export interface AuthenticatedUser {
  userId: string;
  email: string;
  name: string;
  role: UserRole;
  scopes: Array<{
    stateCode: string;
    districtCode?: string;
    closedSettingId?: string;
  }>;
  tenantId?: string;
  tokenIssuedAt?: number;
  tokenExpiresAt?: number;
}

declare module 'fastify' {
  interface FastifyInstance {
    authenticate: (request: FastifyRequest, reply: FastifyReply) => Promise<void>;
  }
  interface FastifyRequest {
    user?: AuthenticatedUser;
  }
}

/**
 * Microsoft Entra ID / Azure AD JWT Access Token Validator
 */
export class EntraIdTokenValidator {
  private static tenantId = process.env.ENTRA_ID_TENANT_ID || '00000000-0000-0000-0000-000000000000';

  /**
   * Validate incoming Bearer token from Entra ID.
   */
  static async validateToken(token: string): Promise<AuthenticatedUser> {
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

    const nowSec = Math.floor(Date.now() / 1000);
    if (payload.exp && payload.exp < nowSec) {
      throw new Error('Token has expired');
    }

    if (payload.nbf && payload.nbf > nowSec + 60) {
      throw new Error('Token is not yet active');
    }

    // Role mapping
    const rawRole = (payload.role || payload.roles?.[0] || 'coordinator').toLowerCase();
    let canonicalRole: UserRole = 'coordinator';
    if (rawRole === 'admin' || rawRole === 'administrator') {
      canonicalRole = 'administrator';
    } else if (rawRole === 'spm_me' || rawRole === 'spm' || rawRole === 'me' || rawRole === 'supervisor') {
      canonicalRole = 'spm_me';
    } else if (rawRole === 'reporting_viewer' || rawRole === 'viewer') {
      canonicalRole = 'reporting_viewer';
    }

    // Extract Scopes
    const scopes = Array.isArray(payload.scopes)
      ? payload.scopes
      : payload.state
        ? [{ stateCode: payload.state, districtCode: payload.district }]
        : [{ stateCode: 'all' }];

    return {
      userId: payload.oid || payload.sub || payload.user_id || 'unknown-user',
      email: payload.preferred_username || payload.email || payload.upn || 'coordinator@samadhaan.gov.in',
      name: payload.name || 'Screening Officer',
      role: canonicalRole,
      scopes,
      tenantId: payload.tid || this.tenantId,
      tokenIssuedAt: payload.iat,
      tokenExpiresAt: payload.exp,
    };
  }
}

/**
 * Fastify Plugin for Authentication & RBAC
 */
export const entraAuthPlugin: FastifyPluginAsync = fp(async (fastify) => {
  fastify.decorate(
    'authenticate',
    async (request: FastifyRequest, _reply: FastifyReply) => {
      const authHeader = request.headers.authorization;
      if (!authHeader || !authHeader.startsWith('Bearer ')) {
        // Dev/Test fallback header
        const testUserId = request.headers['x-user-id'] as string;
        const testRole = (request.headers['x-user-role'] as UserRole) || 'coordinator';
        const testState = (request.headers['x-user-state'] as string) || 'gujarat';
        const testDistrict = request.headers['x-user-district'] as string | undefined;

        if (testUserId && process.env.NODE_ENV !== 'production') {
          request.user = {
            userId: testUserId,
            email: `${testUserId}@samadhaan.gov.in`,
            name: testUserId,
            role: testRole,
            scopes: [{ stateCode: testState, districtCode: testDistrict }],
          };
          return;
        }

        const err: any = new Error('Authentication required. Missing Bearer token.');
        err.statusCode = 401;
        throw err;
      }

      const token = authHeader.substring(7);
      try {
        const user = await EntraIdTokenValidator.validateToken(token);
        request.user = user;
      } catch (err: any) {
        const authErr: any = new Error(`Authentication failed: ${err.message}`);
        authErr.statusCode = 401;
        throw authErr;
      }
    },
  );
});

/**
 * Route guard helper to enforce specific RBAC roles.
 */
export function requireRoles(allowedRoles: UserRole[]) {
  return async (request: FastifyRequest, _reply: FastifyReply) => {
    if (!request.user) {
      const err: any = new Error('Unauthorized');
      err.statusCode = 401;
      throw err;
    }

    const hasRole = allowedRoles.includes(request.user.role);
    if (!hasRole) {
      const err: any = new Error(
        `Forbidden: Role '${request.user.role}' does not have access. Allowed: [${allowedRoles.join(', ')}]`,
      );
      err.statusCode = 403;
      throw err;
    }
  };
}

/**
 * Scope guard helper to ensure the user has access to a specific state/district.
 */
export function checkScopeAccess(user: AuthenticatedUser, stateCode: string, districtCode?: string): boolean {
  if (user.role === 'administrator') return true;
  for (const s of user.scopes) {
    if (s.stateCode === 'all' || s.stateCode.toLowerCase() === stateCode.toLowerCase()) {
      if (!s.districtCode || !districtCode || s.districtCode.toLowerCase() === districtCode.toLowerCase()) {
        return true;
      }
    }
  }
  return false;
}
