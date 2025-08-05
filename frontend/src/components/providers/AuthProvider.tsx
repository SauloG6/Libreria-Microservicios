'use client';

import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  email: string;
  role: 'ADMIN' | 'CLIENTE';
}

interface AuthContextType {
  user: User | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}

interface AuthProviderProps {
  children: React.ReactNode;
}

export function AuthProvider({ children }: AuthProviderProps) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Simular verificación de token
    const token = localStorage.getItem('token');
    if (token) {
      // En producción, verificar token con el backend
      setUser({
        id: '1',
        email: 'demo@example.com',
        role: 'ADMIN'
      });
    }
    setLoading(false);
  }, []);

  const login = async (email: string, password: string) => {
    // Simular login - en producción conectar con auth service
    console.log('Login attempt:', { email, password });
    setUser({
      id: '1',
      email,
      role: 'ADMIN'
    });
    localStorage.setItem('token', 'demo-token');
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('token');
  };

  const value = {
    user,
    loading,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}
