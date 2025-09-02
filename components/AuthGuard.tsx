import React from 'react';
import { View, Text, StyleSheet, ActivityIndicator } from 'react-native';
import { useAuth } from '@/hooks/auth-store';
import { Colors } from '@/constants/colors';
import { router } from 'expo-router';

interface AuthGuardProps {
  children: React.ReactNode;
  allowedRoles?: ('customer' | 'rider' | 'restaurant' | 'admin')[];
  fallbackRoute?: string;
}

export default function AuthGuard({ 
  children, 
  allowedRoles = ['customer'], 
  fallbackRoute = '/login' 
}: AuthGuardProps) {
  const { isAuthenticated, isLoading, user } = useAuth();

  React.useEffect(() => {
    if (!isLoading && !isAuthenticated) {
      router.replace(fallbackRoute as any);
    } else if (!isLoading && isAuthenticated && user && !allowedRoles.includes(user.role)) {
      // Redirect based on user role
      switch (user.role) {
        case 'customer':
          router.replace('/(tabs)');
          break;
        case 'rider':
          router.replace('/rider' as any);
          break;
        case 'restaurant':
          router.replace('/restaurant-dashboard' as any);
          break;
        case 'admin':
          router.replace('/admin' as any);
          break;
        default:
          router.replace('/login');
      }
    }
  }, [isLoading, isAuthenticated, user, allowedRoles, fallbackRoute]);

  if (isLoading) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>Loading...</Text>
      </View>
    );
  }

  if (!isAuthenticated || !user || !allowedRoles.includes(user.role)) {
    return (
      <View style={styles.loadingContainer}>
        <ActivityIndicator size="large" color={Colors.primary} />
        <Text style={styles.loadingText}>Redirecting...</Text>
      </View>
    );
  }

  return <>{children}</>;
}

const styles = StyleSheet.create({
  loadingContainer: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    backgroundColor: Colors.background,
  },
  loadingText: {
    marginTop: 16,
    fontSize: 16,
    color: Colors.textSecondary,
  },
});