import createContextHook from '@nkzw/create-context-hook';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect, useCallback, useMemo } from 'react';
import { User, AuthState, LoginCredentials, SignupData } from '@/types/user';

interface AuthToken {
  token: string;
  expiresAt: number;
}

// Demo users for testing
const DEMO_USERS: User[] = [
  {
    id: '1',
    name: 'Ahmed Khan',
    email: 'customer@pakeats.com',
    phone: '+92 300 1234567',
    role: 'customer',
    isVerified: true,
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '2',
    name: 'Ali Hassan',
    email: 'rider@pakeats.com',
    phone: '+92 301 2345678',
    role: 'rider',
    isVerified: true,
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '3',
    name: 'Karachi Biryani House',
    email: 'restaurant@pakeats.com',
    phone: '+92 302 3456789',
    role: 'restaurant',
    isVerified: true,
    createdAt: '2024-01-01T00:00:00Z',
  },
  {
    id: '4',
    name: 'Admin User',
    email: 'admin@pakeats.com',
    phone: '+92 303 4567890',
    role: 'admin',
    isVerified: true,
    createdAt: '2024-01-01T00:00:00Z',
  },
];

// Demo password for all users: "demo123"
const DEMO_PASSWORD = 'demo123';

export const [AuthProvider, useAuth] = createContextHook(() => {
  const [authState, setAuthState] = useState<AuthState>({
    user: null,
    isAuthenticated: false,
    isLoading: true,
  });
  const [authToken, setAuthToken] = useState<AuthToken | null>(null);

  useEffect(() => {
    checkAuthStatus();
  }, []);

  const checkAuthStatus = async () => {
    try {
      const [tokenData, userData] = await Promise.all([
        AsyncStorage.getItem('authToken'),
        AsyncStorage.getItem('user')
      ]);
      
      if (tokenData) {
        const token: AuthToken = JSON.parse(tokenData);
        // Check if token is still valid
        if (token.expiresAt > Date.now()) {
          setAuthToken(token);
          if (userData) {
            const user = JSON.parse(userData);
            setAuthState({
              user,
              isAuthenticated: true,
              isLoading: false,
            });
          }
        } else {
          // Token expired, clear auth state
          await clearAuthState();
        }
      } else {
        setAuthState({
          user: null,
          isAuthenticated: false,
          isLoading: false,
        });
      }
    } catch (error) {
      console.error('Error checking auth status:', error);
      setAuthState({
        user: null,
        isAuthenticated: false,
        isLoading: false,
      });
    }
  };
  
  const clearAuthState = async () => {
    await Promise.all([
      AsyncStorage.removeItem('authToken'),
      AsyncStorage.removeItem('user')
    ]);
    setAuthToken(null);
    setAuthState({
      user: null,
      isAuthenticated: false,
      isLoading: false,
    });
  };

  const login = useCallback(async (credentials: LoginCredentials): Promise<{ success: boolean; error?: string }> => {
    try {
      // Find user by email
      const user = DEMO_USERS.find(u => u.email === credentials.email);
      
      if (!user) {
        return { success: false, error: 'User not found' };
      }

      // Check password (in real app, this would be hashed)
      if (credentials.password !== DEMO_PASSWORD) {
        return { success: false, error: 'Invalid password' };
      }

      // Create auth token
      const mockToken: AuthToken = {
        token: 'mock_jwt_token_' + Date.now(),
        expiresAt: Date.now() + (7 * 24 * 60 * 60 * 1000) // 7 days
      };

      // Save user data and token
      await Promise.all([
        AsyncStorage.setItem('authToken', JSON.stringify(mockToken)),
        AsyncStorage.setItem('user', JSON.stringify(user))
      ]);
      
      setAuthToken(mockToken);
      setAuthState({
        user,
        isAuthenticated: true,
        isLoading: false,
      });

      return { success: true };
    } catch (error) {
      console.error('Login error:', error);
      return { success: false, error: 'Login failed' };
    }
  }, []);

  const signup = useCallback(async (data: SignupData): Promise<{ success: boolean; error?: string }> => {
    try {
      // Check if user already exists
      const existingUser = DEMO_USERS.find(u => u.email === data.email);
      if (existingUser) {
        return { success: false, error: 'User already exists' };
      }

      // Create new user
      const newUser: User = {
        id: Date.now().toString(),
        name: data.name,
        email: data.email,
        phone: data.phone,
        role: data.role,
        isVerified: false,
        createdAt: new Date().toISOString(),
      };

      // In a real app, you would send this to your backend
      console.log('New user created:', newUser);

      // For demo, we'll just log them in
      await AsyncStorage.setItem('user', JSON.stringify(newUser));
      
      setAuthState({
        user: newUser,
        isAuthenticated: true,
        isLoading: false,
      });

      return { success: true };
    } catch (error) {
      console.error('Signup error:', error);
      return { success: false, error: 'Signup failed' };
    }
  }, []);

  const loginWithPhone = useCallback(async (phoneNumber: string, password: string) => {
    // Simulate API call with delay
    await new Promise(resolve => setTimeout(resolve, 1500));
    
    // Mock validation - accept demo credentials
    if (phoneNumber === '+92 300 1234567' && password === DEMO_PASSWORD) {
      const mockToken: AuthToken = {
        token: 'mock_jwt_token_' + Date.now(),
        expiresAt: Date.now() + (7 * 24 * 60 * 60 * 1000) // 7 days
      };
      
      const mockUser = DEMO_USERS[0]; // Customer user
      
      await Promise.all([
        AsyncStorage.setItem('authToken', JSON.stringify(mockToken)),
        AsyncStorage.setItem('user', JSON.stringify(mockUser))
      ]);
      
      setAuthToken(mockToken);
      setAuthState({
        user: mockUser,
        isAuthenticated: true,
        isLoading: false,
      });
      
      return mockUser;
    }
    
    throw new Error('Invalid credentials');
  }, []);
  
  const loginWithGoogle = useCallback(async () => {
    // Simulate Google OAuth flow
    await new Promise(resolve => setTimeout(resolve, 2000));
    
    const mockToken: AuthToken = {
      token: 'google_jwt_token_' + Date.now(),
      expiresAt: Date.now() + (7 * 24 * 60 * 60 * 1000)
    };
    
    const mockUser: User = {
      id: '5',
      name: 'Sarah Ali',
      email: 'sarah.ali@gmail.com',
      phone: '+92 321 9876543',
      role: 'customer',
      isVerified: true,
      createdAt: new Date().toISOString(),
    };
    
    await Promise.all([
      AsyncStorage.setItem('authToken', JSON.stringify(mockToken)),
      AsyncStorage.setItem('user', JSON.stringify(mockUser))
    ]);
    
    setAuthToken(mockToken);
    setAuthState({
      user: mockUser,
      isAuthenticated: true,
      isLoading: false,
    });
    
    return mockUser;
  }, []);
  
  const logout = useCallback(async () => {
    await clearAuthState();
  }, []);

  const updateProfile = useCallback(async (updates: Partial<User>): Promise<{ success: boolean; error?: string }> => {
    try {
      if (!authState.user) {
        return { success: false, error: 'No user logged in' };
      }

      const updatedUser = { ...authState.user, ...updates };
      await AsyncStorage.setItem('user', JSON.stringify(updatedUser));
      
      setAuthState({
        ...authState,
        user: updatedUser,
      });

      return { success: true };
    } catch (error) {
      console.error('Profile update error:', error);
      return { success: false, error: 'Profile update failed' };
    }
  }, [authState]);

  return useMemo(() => ({
    ...authState,
    login,
    loginWithPhone,
    loginWithGoogle,
    signup,
    logout,
    updateProfile,
    authToken,
    demoUsers: DEMO_USERS,
    demoPassword: DEMO_PASSWORD,
  }), [authState, login, loginWithPhone, loginWithGoogle, signup, logout, updateProfile, authToken]);
});