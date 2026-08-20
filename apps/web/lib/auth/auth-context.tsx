'use client';

import * as React from 'react';
import { EntraAuthService, type EntraUserProfile } from './entra-auth';

export interface AuthContextType {
  user: EntraUserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: () => Promise<void>;
  logout: () => void;
  setDevRole: (role: 'enumerator' | 'supervisor' | 'administrator' | 'reporting_viewer') => void;
  hasRole: (role: string) => boolean;
}

const AuthContext = React.createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = React.useState<EntraUserProfile | null>(null);
  const [isLoading, setIsLoading] = React.useState<boolean>(true);

  React.useEffect(() => {
    // Check cached profile on mount
    const cached = EntraAuthService.getCachedProfile();
    if (cached) {
      setUser(cached);
    } else {
      // Initialize with default enumerator profile in local dev mode
      const devProfile = EntraAuthService.setDevUser('enumerator');
      setUser(devProfile);
    }
    setIsLoading(false);
  }, []);

  const login = async () => {
    await EntraAuthService.login();
  };

  const logout = () => {
    EntraAuthService.logout();
    setUser(null);
  };

  const setDevRole = (role: 'enumerator' | 'supervisor' | 'administrator' | 'reporting_viewer') => {
    const updated = EntraAuthService.setDevUser(role);
    setUser(updated);
  };

  const hasRole = (role: string) => {
    if (!user) return false;
    return user.roles.includes(role as any);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: Boolean(user),
        isLoading,
        login,
        logout,
        setDevRole,
        hasRole,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth(): AuthContextType {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
