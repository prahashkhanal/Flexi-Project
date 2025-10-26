// src/context/AuthContext.jsx
import React, { useEffect, useState } from 'react';
import { AuthContext } from './authCore';

// Simple localStorage-backed auth for demo / CA purposes.
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    try {
      const stored = JSON.parse(localStorage.getItem('currentUser'));
      if (stored) setUser(stored);
    } catch {
      // ignore parse errors
    }
  }, []);

  const signup = ({ email, password, displayName }) => {
    // Very small demo: store users in localStorage (not secure)
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find(u => u.email === email)) {
      throw new Error('User already exists');
    }
    const newUser = { id: Date.now(), email, password, displayName };
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(newUser));
    setUser(newUser);
    return newUser;
  };

  const login = ({ email, password }) => {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const found = users.find(u => u.email === email && u.password === password);
    if (!found) throw new Error('Invalid credentials');
    localStorage.setItem('currentUser', JSON.stringify(found));
    setUser(found);
    return found;
  };

  const logout = () => {
    localStorage.removeItem('currentUser');
    setUser(null);
  };

  const value = { user, signup, login, logout };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
};