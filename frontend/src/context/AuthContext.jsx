import React, { createContext, useContext, useMemo, useState, useEffect } from "react";
import {
  getSessionUser,
  loginUser,
  registerUser,
  logoutUser,
  seedDemoAccounts,
  refreshSession,
} from "../lib/localAuth";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  // Seed demo accounts on first load
  useEffect(() => {
    seedDemoAccounts();
  }, []);

  const [user, setUserState] = useState(() => getSessionUser());



  const value = useMemo(
    () => ({
      user,
      loading: false,
      // For backward compat with components that check token:
      token: user ? "local-session" : null,

      login: ({ email, password }) => {
        const result = loginUser({ email, password });
        if (result.success) setUserState(result.user);
        return result;
      },

      register: ({ name, email, password, language }) => {
        const result = registerUser({ name, email, password, language });
        if (result.success) setUserState(result.user);
        return result;
      },

      logout: () => {
        logoutUser();
        setUserState(null);
      },

      // Allow components to refresh user from localStorage (e.g. after purchase)
      refreshUser: () => {
        const u = refreshSession();
        setUserState(u);
        return u;
      },

      setUser: (u) => {
        setUserState(u);
      },

      // Legacy compat: setAuth for any old code
      setAuth: ({ user: newUser }) => {
        setUserState(newUser);
      },
    }),
    [user]
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
