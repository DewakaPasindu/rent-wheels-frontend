import React, { createContext, useContext, useState, useEffect } from 'react';

interface User {
  id: string;
  email: string;
  name: string;
  role: 'user' | 'driver' | 'admin' | 'superadmin';
  isDriver: boolean;
}

interface AuthContextType {
  user: User | null;
  isLoggedIn: boolean;
  login: (email: string, password: string) => Promise<boolean>;
  logout: () => void;
  register: (userData: any) => Promise<boolean>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  useEffect(() => {
    // Check for stored auth data on app load
    const storedUser = localStorage.getItem('user');
    const storedAuth = localStorage.getItem('isLoggedIn');
    
    if (storedUser && storedAuth === 'true') {
      setUser(JSON.parse(storedUser));
      setIsLoggedIn(true);
    }
  }, []);

  const login = async (email: string, password: string): Promise<boolean> => {
    try {
      // Mock authentication - replace with actual API call
      const mockUsers = [
        { id: '1', email: 'admin@rentwheels.com', name: 'Super Admin', role: 'superadmin', isDriver: false },
        { id: '2', email: 'manager@rentwheels.com', name: 'Manager', role: 'admin', isDriver: false },
        { id: '3', email: 'driver@example.com', name: 'John Driver', role: 'driver', isDriver: true },
        { id: '4', email: 'user@example.com', name: 'Regular User', role: 'user', isDriver: false }
      ];

      const foundUser = mockUsers.find(u => u.email === email);
      
      if (foundUser && password) { // Mock password validation
        const userData: User = {
          id: foundUser.id,
          email: foundUser.email,
          name: foundUser.name,
          role: foundUser.role as 'user' | 'driver' | 'admin' | 'superadmin',
          isDriver: foundUser.isDriver
        };

        setUser(userData);
        setIsLoggedIn(true);
        
        // Store in localStorage
        localStorage.setItem('user', JSON.stringify(userData));
        localStorage.setItem('isLoggedIn', 'true');
        
        return true;
      }
      
      return false;
    } catch (error) {
      console.error('Login error:', error);
      return false;
    }
  };

  const logout = () => {
    setUser(null);
    setIsLoggedIn(false);
    localStorage.removeItem('user');
    localStorage.removeItem('isLoggedIn');
  };

  const register = async (userData: any): Promise<boolean> => {
    try {
      // Mock registration - replace with actual API call
      console.log('Registering user:', userData);
      return true;
    } catch (error) {
      console.error('Registration error:', error);
      return false;
    }
  };

  return (
    <AuthContext.Provider value={{ user, isLoggedIn, login, logout, register }}>
      {children}
    </AuthContext.Provider>
  );
};