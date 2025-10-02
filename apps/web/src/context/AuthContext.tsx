import { createContext, useContext, useEffect, useMemo, useState } from 'react';
import { api } from '../services/api';

type AuthState = {
  token: string | null;
  userId: string | null;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string) => Promise<void>;
  logout: () => void;
};

const AuthCtx = createContext<AuthState | null>(null);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [token, setToken] = useState<string | null>(null);
  const [userId, setUserId] = useState<string | null>(null);

  // Extrair userId do token
  const extractUserIdFromToken = (token: string): string | null => {
    try {
      const payload = JSON.parse(atob(token.split('.')[1]));
      return payload.sub || null;
    } catch (error) {
      console.error('❌ AuthContext: Erro ao extrair userId do token:', error);
      return null;
    }
  };

  useEffect(() => {
    const t = localStorage.getItem('auth_token');
    if (t) {
      setToken(t);
      const id = extractUserIdFromToken(t);
      setUserId(id);
    }
  }, []);

  const login = async (email: string, password: string) => {
    const res = await api.login(email, password);
    const t = res.token as string;
    const id = extractUserIdFromToken(t);
    
    setToken(t);
    setUserId(id);
    localStorage.setItem('auth_token', t);
    
    console.log('✅ AuthContext: Login realizado, userId:', id);
  };

  const register = async (name: string, email: string, password: string) => {
    const res = await api.register(name, email, password);
    const t = res.token as string;
    const id = extractUserIdFromToken(t);
    
    setToken(t);
    setUserId(id);
    localStorage.setItem('auth_token', t);
    
    console.log('✅ AuthContext: Registro realizado, userId:', id);
  };

  const logout = () => {
    setToken(null);
    setUserId(null);
    localStorage.removeItem('auth_token');
    console.log('👋 AuthContext: Logout realizado');
  };

  const value = useMemo<AuthState>(() => ({ 
    token, 
    userId, 
    login, 
    register, 
    logout 
  }), [token, userId]);
  
  return <AuthCtx.Provider value={value}>{children}</AuthCtx.Provider>;
}

export function useAuth() {
  const ctx = useContext(AuthCtx);
  if (!ctx) throw new Error('useAuth must be used within AuthProvider');
  return ctx;
}




