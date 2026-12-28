import { createContext, useCallback, useContext, useState } from 'react';
import { api, TOKEN_KEY, USER_KEY } from '../services/api';

const AuthContext = createContext();

function readStoredUser() {
  try {
    const raw = localStorage.getItem(USER_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function AuthProvider({ children }) {
  const [token, setToken] = useState(() => localStorage.getItem(TOKEN_KEY));
  const [user, setUser] = useState(() => readStoredUser());

  const persistAuth = useCallback((authResponse) => {
    const nextToken = authResponse.token;
    const nextUser = {
      name: authResponse.name,
      email: authResponse.email,
    };
    localStorage.setItem(TOKEN_KEY, nextToken);
    localStorage.setItem(USER_KEY, JSON.stringify(nextUser));
    setToken(nextToken);
    setUser(nextUser);
    return nextUser;
  }, []);

  const login = useCallback(
    async ({ email, password }) => {
      const data = await api.login({ email, password });
      return persistAuth(data);
    },
    [persistAuth],
  );

  const register = useCallback(
    async ({ name, email, password }) => {
      const data = await api.register({ name, email, password });
      return persistAuth(data);
    },
    [persistAuth],
  );

  const loginWithGoogle = useCallback(
    async (credential) => {
      const data = await api.googleLogin(credential);
      return persistAuth(data);
    },
    [persistAuth],
  );

  const updateUser = useCallback((partial) => {
    setUser((prev) => {
      const next = { ...prev, ...partial };
      localStorage.setItem(USER_KEY, JSON.stringify(next));
      return next;
    });
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem(TOKEN_KEY);
    localStorage.removeItem(USER_KEY);
    setToken(null);
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        isAuthenticated: Boolean(token),
        login,
        register,
        loginWithGoogle,
        updateUser,
        logout,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
