// Partage l'etat de connexion dans toute l'application mobile.
import { createContext, ReactNode, useContext, useState } from 'react';
import { login, logout, setAuthToken } from '../api/saeApi';

type AuthContextValue = {
  isAuthenticated: boolean;
  username: string | null;
  token: string | null;
  loginUser: (username: string, password: string) => Promise<void>;
  logoutUser: () => Promise<void>;
};

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [username, setUsername] = useState<string | null>(null);
  const [token, setToken] = useState<string | null>(null);

  const loginUser = async (loginValue: string, passwordValue: string) => {
    const auth = await login({ username: loginValue.trim(), password: passwordValue });
    setAuthToken(auth.token);
    setUsername(auth.username);
    setToken(auth.token);
  };

  const logoutUser = async () => {
    try {
      if (token) {
        await logout();
      }
    } catch (error) {
      console.error(error);
    } finally {
      setAuthToken(null);
      setUsername(null);
      setToken(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        isAuthenticated: !!token,
        username,
        token,
        loginUser,
        logoutUser,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);

  if (!context) {
    throw new Error('useAuth doit etre utilise dans AuthProvider');
  }

  return context;
};