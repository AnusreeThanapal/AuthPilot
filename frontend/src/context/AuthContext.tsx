import React, { createContext, useContext, useState } from 'react';

export type UserRole = 'desk' | 'reviewer' | 'admin';

export interface UserSession {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  organization: string;
}

interface AuthContextType {
  user: UserSession | null;
  loginAs: (role: UserRole) => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const DEMO_USERS: Record<UserRole, UserSession> = {
  desk: {
    id: 'usr_desk_01',
    name: 'Priya Sharma',
    email: 'priya.sharma@apollohospitals.demo',
    role: 'desk',
    organization: 'Apollo Hospital (Indirapuram)',
  },
  reviewer: {
    id: 'usr_rev_01',
    name: 'Dr. Rajesh Nair',
    email: 'dr.nair@apollohospitals.demo',
    role: 'reviewer',
    organization: 'Apollo Medical Review Board',
  },
  admin: {
    id: 'usr_adm_01',
    name: 'Ananya Verma',
    email: 'ananya.admin@authpilot.demo',
    role: 'admin',
    organization: 'AuthPilot System Operations',
  },
};

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserSession | null>(() => {
    const saved = sessionStorage.getItem('authpilot_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch {
        return DEMO_USERS.desk;
      }
    }
    return DEMO_USERS.desk; // Default for seamless demo experience
  });

  const loginAs = (role: UserRole) => {
    const target = DEMO_USERS[role];
    setUser(target);
    sessionStorage.setItem('authpilot_user', JSON.stringify(target));
  };

  const logout = () => {
    setUser(null);
    sessionStorage.removeItem('authpilot_user');
  };

  return (
    <AuthContext.Provider value={{ user, loginAs, logout, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

