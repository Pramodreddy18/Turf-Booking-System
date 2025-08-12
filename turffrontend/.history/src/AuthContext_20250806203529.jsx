import React, { createContext, useState, useContext, useEffect } from 'react';
import axios from 'axios';

// 1. Create the context
const AuthContext = createContext();

// 2. Create the provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  // Initialize token from localStorage to persist login across page reloads
  const [token, setToken] = useState(localStorage.getItem('token'));

  // This effect runs whenever the token changes (e.g., on login/logout)
  useEffect(() => {
    if (token) {
      // --- THIS IS THE KEY ---
      // Set the token as a default header for all future axios requests
      axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;

      // Also, get user data from local storage if it exists
      const storedUser = localStorage.getItem('user');
      if (storedUser) {
        setUser(JSON.parse(storedUser));
      }
    } else {
      // If there's no token, remove the header
      delete axios.defaults.headers.common['Authorization'];
    }
  }, [token]);

  const login = async (email, password) => {
    const response = await axios.post('http://localhost:8080/api/auth/login', { email, password });
    const { token, id, role } = response.data;
    const userData = { id, email: response.data.email, role };

    // Store token and user data so the login persists
    localStorage.setItem('token', token);
    localStorage.setItem('user', JSON.stringify(userData));
    
    // Update the state, which will trigger the useEffect above
    setToken(token);
    setUser(userData);
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    setToken(null);
    setUser(null);
  };

  const authContextValue = {
    user,
    token,
    login,
    logout,
    isAuthenticated: !!token,
    isAdmin: user?.role === 'ROLE_ADMIN',
  };

  return (
    <AuthContext.Provider value={authContextValue}>
      {children}
    </AuthContext.Provider>
  );
};

// 3. Create a custom hook to use the context easily
export const useAuth = () => {
  return useContext(AuthContext);
};
