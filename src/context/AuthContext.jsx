import { createContext, useContext, useState, useEffect } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    const credentials = localStorage.getItem("credentials");
    if (credentials) {
      try {
        const decoded = atob(credentials);
        const [username] = decoded.split(":");
        setUsuario({ username, role: username === "admin" ? "ADMIN" : "USER" });
      } catch {
        localStorage.removeItem("credentials");
      }
    }
  }, []);

  const login = (username, password) => {
    const credentials = btoa(`${username}:${password}`);
    localStorage.setItem("credentials", credentials);
    setUsuario({ username, role: username === "admin" ? "ADMIN" : "USER" });
  };

  const logout = () => {
    localStorage.removeItem("credentials");
    setUsuario(null);
  };

  return (
    <AuthContext.Provider value={{ usuario, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
