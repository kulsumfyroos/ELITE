import { createContext, useContext, useState, useEffect } from 'react';

// Context for authentication
const AuthContext = createContext();

// Initial state based on localStorage (if available)
const getInitialAuthState = () => {
  if (typeof window !== 'undefined') {
    const user = localStorage.getItem('eliteCartUser');
    return user ? JSON.parse(user) : null;
  }
  return null;
};

// Provider component
export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(getInitialAuthState);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Check if user is stored in localStorage
    const storedUser = localStorage.getItem('eliteCartUser');
    if (storedUser) {
      try {
        setUser(JSON.parse(storedUser));
      } catch (error) {
        console.error('Error parsing stored user', error);
        setUser(null);
      }
    }
    setLoading(false);
  }, []);

  // Save user to localStorage whenever it changes
  useEffect(() => {
    if (user) {
      localStorage.setItem('eliteCartUser', JSON.stringify(user));
    } else {
      localStorage.removeItem('eliteCartUser');
    }
  }, [user]);

  // Register new user
  const register = async (email, password, name) => {
    // In a real application, this would make an API call
    try {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // Create a new user
      const newUser = {
        id: Date.now().toString(),
        email,
        name,
        createdAt: new Date().toISOString(),
      };

      setUser(newUser);
      return { success: true, user: newUser };
    } catch (error) {
      return { success: false, error: error.message || 'Registration failed' };
    } finally {
      setLoading(false);
    }
  };

  // Login user
  const login = async (email, password) => {
    // In a real application, this would make an API call
    try {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      
      // For demo purposes, accept any email/password
      if (email && password) {
        const user = {
          id: Date.now().toString(),
          email,
          name: email.split('@')[0],
        };
        setUser(user);
        return { success: true, user };
      } else {
        throw new Error('Invalid credentials');
      }
    } catch (error) {
      return { success: false, error: error.message || 'Login failed' };
    } finally {
      setLoading(false);
    }
  };

  // Logout user
  const logout = async () => {
    try {
      setLoading(true);
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 500));
      
      setUser(null);
      return { success: true };
    } catch (error) {
      return { success: false, error: error.message || 'Logout failed' };
    } finally {
      setLoading(false);
    }
  };

  // Check if user is authenticated
  const isAuthenticated = !!user;

  const value = {
    user,
    loading,
    isAuthenticated,
    register,
    login,
    logout,
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

// Custom hook to use auth context
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};