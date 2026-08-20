/**
 * Microsoft Entra ID (Azure AD) OIDC Client with PKCE (Proof Key for Code Exchange)
 * Implements standard OAuth 2.0 / OpenID Connect authorization code grant.
 */

export interface EntraUserProfile {
  userId: string;
  name: string;
  email: string;
  roles: Array<'enumerator' | 'supervisor' | 'administrator' | 'reporting_viewer'>;
  tokenExpiresAt: number;
}

export interface EntraAuthConfig {
  tenantId: string;
  clientId: string;
  redirectUri: string;
  scope: string;
}

const DEFAULT_CONFIG: EntraAuthConfig = {
  tenantId: process.env.NEXT_PUBLIC_ENTRA_ID_TENANT_ID || 'common',
  clientId: process.env.NEXT_PUBLIC_ENTRA_ID_CLIENT_ID || '00000000-0000-0000-0000-000000000000',
  redirectUri:
    typeof window !== 'undefined' ? `${window.location.origin}/auth/callback` : 'http://localhost:3000/auth/callback',
  scope: 'openid profile email api://alliance-field-forms/Surveys.Write',
};

const STORAGE_KEYS = {
  ACCESS_TOKEN: 'aff_entra_access_token',
  USER_PROFILE: 'aff_entra_user_profile',
  CODE_VERIFIER: 'aff_entra_pkce_verifier',
  AUTH_STATE: 'aff_entra_auth_state',
};

export class EntraAuthService {
  /**
   * Generate high-entropy PKCE code verifier and SHA-256 challenge.
   */
  private static async generatePkcePair(): Promise<{ verifier: string; challenge: string }> {
    const array = new Uint8Array(32);
    crypto.getRandomValues(array);
    const verifier = Array.from(array, (dec) => dec.toString(36)).join('');

    const encoder = new TextEncoder();
    const data = encoder.encode(verifier);
    const hash = await crypto.subtle.digest('SHA-256', data);
    const challenge = btoa(String.fromCharCode(...new Uint8Array(hash)))
      .replace(/\+/g, '-')
      .replace(/\//g, '_')
      .replace(/=+$/, '');

    return { verifier, challenge };
  }

  /**
   * Start OIDC Authorization Code Flow with PKCE.
   */
  static async login(config: Partial<EntraAuthConfig> = {}): Promise<void> {
    if (typeof window === 'undefined') return;

    const conf = { ...DEFAULT_CONFIG, ...config };
    const { verifier, challenge } = await this.generatePkcePair();
    const state = crypto.randomUUID();

    sessionStorage.setItem(STORAGE_KEYS.CODE_VERIFIER, verifier);
    sessionStorage.setItem(STORAGE_KEYS.AUTH_STATE, state);

    const authUrl = new URL(`https://login.microsoftonline.com/${conf.tenantId}/oauth2/v2.0/authorize`);
    authUrl.searchParams.set('client_id', conf.clientId);
    authUrl.searchParams.set('response_type', 'code');
    authUrl.searchParams.set('redirect_uri', conf.redirectUri);
    authUrl.searchParams.set('response_mode', 'query');
    authUrl.searchParams.set('scope', conf.scope);
    authUrl.searchParams.set('state', state);
    authUrl.searchParams.set('code_challenge', challenge);
    authUrl.searchParams.set('code_challenge_method', 'S256');

    window.location.href = authUrl.toString();
  }

  /**
   * Get cached user profile (survives offline reloads).
   */
  static getCachedProfile(): EntraUserProfile | null {
    if (typeof window === 'undefined') return null;
    const raw = localStorage.getItem(STORAGE_KEYS.USER_PROFILE);
    if (!raw) return null;
    try {
      return JSON.parse(raw);
    } catch {
      return null;
    }
  }

  /**
   * Get access token for Authorization Bearer header.
   */
  static getAccessToken(): string | null {
    if (typeof window === 'undefined') return null;
    return sessionStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN) || localStorage.getItem(STORAGE_KEYS.ACCESS_TOKEN);
  }

  /**
   * Sign out and clear cached credentials.
   */
  static logout(): void {
    if (typeof window === 'undefined') return;
    sessionStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    sessionStorage.removeItem(STORAGE_KEYS.CODE_VERIFIER);
    sessionStorage.removeItem(STORAGE_KEYS.AUTH_STATE);
    localStorage.removeItem(STORAGE_KEYS.ACCESS_TOKEN);
    localStorage.removeItem(STORAGE_KEYS.USER_PROFILE);
  }

  /**
   * Mock login for development and testing environments.
   */
  static setDevUser(
    role: 'enumerator' | 'supervisor' | 'administrator' | 'reporting_viewer' = 'enumerator',
  ): EntraUserProfile {
    const profile: EntraUserProfile = {
      userId: `usr-dev-${role}`,
      name: `Dr. ART ${role.charAt(0).toUpperCase() + role.slice(1)}`,
      email: `${role}@art.gov.in`,
      roles: [role],
      tokenExpiresAt: Date.now() + 86400000,
    };
    if (typeof window !== 'undefined') {
      localStorage.setItem(STORAGE_KEYS.USER_PROFILE, JSON.stringify(profile));
      localStorage.setItem(STORAGE_KEYS.ACCESS_TOKEN, `dev-token-${role}`);
    }
    return profile;
  }
}
