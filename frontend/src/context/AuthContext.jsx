import { createContext, useContext, useState } from 'react';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('wordook_user');
    return saved ? JSON.parse(saved) : null;
  });

  const login = (userData) => {
    // Support dual-role accounts seamlessly
    const normalizedUser = {
      ...userData,
      isBuyer: true,
      isSeller: userData.role === 'seller' || userData.isSeller || false,
    };
    setUser(normalizedUser);
    localStorage.setItem('wordook_user', JSON.stringify(normalizedUser));
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('wordook_user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export const useAuth = () => useContext(AuthContext);