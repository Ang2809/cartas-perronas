'use client';

import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

interface AuthCtx {
  isAdmin: boolean;
  login: (user: string, pass: string) => boolean;
  logout: () => void;
}

const AuthContext = createContext<AuthCtx>({
  isAdmin: false,
  login: () => false,
  logout: () => {},
});

const ADMIN_USER = 'admin';
const ADMIN_PASS = '123';
const LS_KEY = 'cp_admin';

export function AdminProvider({ children }: { children: ReactNode }) {
  const [isAdmin, setIsAdmin] = useState(false);

  useEffect(() => {
    // Restore session from localStorage
    if (localStorage.getItem(LS_KEY) === 'true') {
      setIsAdmin(true);
    }
  }, []);

  const login = (user: string, pass: string): boolean => {
    if (user.trim() === ADMIN_USER && pass.trim() === ADMIN_PASS) {
      setIsAdmin(true);
      localStorage.setItem(LS_KEY, 'true');
      return true;
    }
    return false;
  };

  const logout = () => {
    setIsAdmin(false);
    localStorage.removeItem(LS_KEY);
  };

  return (
    <AuthContext.Provider value={{ isAdmin, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAdmin() {
  return useContext(AuthContext);
}
