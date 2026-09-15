import { createContext, useContext, useState } from "react";
import storage from "../services/storage";

const AuthContext = createContext(null);

// DEMO credentials only — this is a frontend-only demo with no
// real authentication/security. Do not treat as production auth.
const DEMO_EMAIL = "admin@demo.local";
const DEMO_PASSWORD = "demo1234";

export function AuthProvider({ children }) {
  const [session, setSession] = useState(() => storage.getAuth());

  const login = (email, password) => {
    if (email === DEMO_EMAIL && password === DEMO_PASSWORD) {
      const s = { email, loggedInAt: new Date().toISOString() };
      storage.setAuth(s);
      setSession(s);
      return { success: true };
    }
    return { success: false, message: "Invalid demo credentials." };
  };

  const logout = () => {
    storage.clearAuth();
    setSession(null);
  };

  return (
    <AuthContext.Provider value={{ session, isAuthenticated: !!session, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);
