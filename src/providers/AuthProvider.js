import React, { createContext, useContext, useState, useEffect } from 'react';
import axios from 'axios';

const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(() => typeof window !== 'undefined' ? localStorage.getItem('token') : null);

  useEffect(() => {
    if (token) {
      axios.get(`${process.env.NEXT_PUBLIC_API_URL}/api/profile/me`, { headers: { Authorization: `Bearer ${token}` } })
        .then(res => setUser(res.data))
        .catch(()=> { setToken(null); localStorage.removeItem('token'); });
    }
  }, [token]);

  const login = (token, user) => { setToken(token); localStorage.setItem('token', token); setUser(user); };
  const logout = () => { setToken(null); localStorage.removeItem('token'); setUser(null); };

  return <AuthContext.Provider value={{ user, token, login, logout }}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);
