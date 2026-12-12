import { createContext, useContext, useEffect, useState } from 'react';
import { getMeRequest } from '../services/authService';

const AuthContext = createContext(null);

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(() => {
    const saved = localStorage.getItem('listify_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const restore = async () => {
      const token = localStorage.getItem('listify_token');
      if (!token) { setLoading(false); return; }
      try {
        const { data } = await getMeRequest();
        setUser(data.data);
        localStorage.setItem('listify_user', JSON.stringify(data.data));
      } catch {
        localStorage.removeItem('listify_token');
        localStorage.removeItem('listify_user');
        setUser(null);
      } finally {
        setLoading(false);
      }
    };
    restore();
  }, []);

  const authenticate = (result) => {
    localStorage.setItem('listify_token', result.token);
    localStorage.setItem('listify_user', JSON.stringify(result.user));
    setUser(result.user);
  };

  const logout = () => {
    localStorage.removeItem('listify_token');
    localStorage.removeItem('listify_user');
    setUser(null);
  };

  return <AuthContext.Provider value={{ user, loading, authenticate, logout }}>{children}</AuthContext.Provider>;
};

export const useAuth = () => useContext(AuthContext);
