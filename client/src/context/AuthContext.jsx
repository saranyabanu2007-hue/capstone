import { createContext, useContext, useMemo, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    try { return JSON.parse(localStorage.getItem("studyPlannerAuth")) || null; }
    catch { return null; }
  });

  function login(data) {
    setAuth(data);
    localStorage.setItem("studyPlannerAuth", JSON.stringify(data));
  }

  function logout() {
    setAuth(null);
    localStorage.removeItem("studyPlannerAuth");
  }

  const value = useMemo(() => ({ auth, login, logout }), [auth]);
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
