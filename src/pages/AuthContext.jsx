import { createContext, useState, useEffect } from "react";

export const AuthContext = createContext();

const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  // App qayta yuklanganda localStorage-dan userni olish
  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (savedUser) {
      setUser(savedUser);
    }
  }, []);

  // umumiy login funksiyasi
  const login = (username, password) => {
    const savedUser = JSON.parse(localStorage.getItem("user"));
    if (
      savedUser &&
      savedUser.username === username &&
      savedUser.password === password
    ) {
      setUser(savedUser);
      return true; // muvaffaqiyatli login
    }
    return false; // xato login
  };

  // umumiy signup funksiyasi
  const signup = (username, password) => {
    localStorage.setItem("user", JSON.stringify({ username, password }));
  };

  // umumiy logout funksiyasi
  const logout = () => {
    setUser(null);
    localStorage.removeItem("user");
  };

  return (
    <AuthContext.Provider value={{ user, login, logout, signup }}>
      {children}
    </AuthContext.Provider>
  );
};

export default AuthProvider;
