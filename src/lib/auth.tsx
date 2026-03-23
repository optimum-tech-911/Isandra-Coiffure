import React, { createContext, useContext, useState, useEffect } from 'react';

export type UserRole = 'client' | 'admin';

export type User = {
  id: string;
  email: string;
  role: UserRole;
  name: string;
} | null;

interface AuthContextType {
  user: User;
  login: (role: UserRole, email: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User>(null);

  // Mock session persistence - ready to be replaced by Supabase auth.getSession()
  useEffect(() => {
    const stored = localStorage.getItem('isandra_mock_user');
    if (stored) {
      setUser(JSON.parse(stored));
    }
  }, []);

  const login = (role: UserRole, email: string) => {
    // Mock login - ready to be replaced by Supabase signInWithPassword
    const mockUser = { 
      id: Math.random().toString(36).substr(2, 9), 
      email, 
      role, 
      name: email.split('@')[0] 
    };
    setUser(mockUser);
    localStorage.setItem('isandra_mock_user', JSON.stringify(mockUser));
  };

  const logout = () => {
    // Mock logout - ready to be replaced by Supabase signOut
    setUser(null);
    localStorage.removeItem('isandra_mock_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) throw new Error('useAuth must be used within AuthProvider');
  return context;
};
