import { createContext, useState } from "react";
export const AuthContext = createContext(null);

const AuthProvider = ({ children }) => {
  // Parse admin info from localStorage if exists
  const adminInfo = localStorage.getItem("adminInfo");
  const [user, setUser] = useState(adminInfo ? JSON.parse(adminInfo) : null);

  const login = (user) => {
    localStorage.setItem("adminInfo", JSON.stringify(user));
    setUser(user);
  };

  const logout = () => {
    localStorage.removeItem("adminInfo");
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;