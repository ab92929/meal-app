export interface User {
  id: string;
  name: string;
  email: string;
  phone: string;
  role: 'customer' | 'rider' | 'restaurant' | 'admin';
  avatar?: string;
  isVerified: boolean;
  createdAt: string;
}

export interface Address {
  id: string;
  userId: string;
  label: string;
  address: string;
  coordinates: {
    latitude: number;
    longitude: number;
  };
  isDefault: boolean;
}

export interface AuthState {
  user: User | null;
  isAuthenticated: boolean;
  isLoading: boolean;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface SignupData {
  name: string;
  email: string;
  phone: string;
  password: string;
  role: 'customer' | 'rider' | 'restaurant';
}