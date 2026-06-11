import { createContext, useState, useEffect } from "react";
import { getUserFromToken } from "../api/auth";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const storedUser = getUserFromToken();
    if (storedUser) {
      setUser(storedUser);
    }
  }, []);

  const login = (token) => {
    localStorage.setItem("token", token);
    const newUser = getUserFromToken();
    setUser(newUser);
  };

  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}
