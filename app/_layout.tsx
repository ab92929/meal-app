import { BundleInspector } from '../.rorkai/inspector';
import { RorkErrorBoundary } from '../.rorkai/rork-error-boundary';
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Stack, useRouter, useSegments } from "expo-router";
import * as SplashScreen from "expo-splash-screen";
import React, { useEffect, useState } from "react";
import { GestureHandlerRootView } from "react-native-gesture-handler";
import { Platform } from "react-native";
import { CartProvider } from "@/hooks/cart-store";
import { AuthProvider, useAuth } from "@/hooks/auth-store";


SplashScreen.preventAutoHideAsync();

const queryClient = new QueryClient();

function RootLayoutNav() {
  const router = useRouter();
  const segments = useSegments();
  const { isAuthenticated, isLoading, user } = useAuth();
  const [isNavigationReady, setIsNavigationReady] = useState(false);
  
  // Wait for navigation to be ready
  useEffect(() => {
    const timer = setTimeout(() => {
      setIsNavigationReady(true);
    }, 100);
    
    return () => clearTimeout(timer);
  }, []);
  
  const navigateBasedOnRole = React.useCallback((role?: string) => {
    if (!isNavigationReady) return;
    
    switch (role) {
      case 'rider':
        router.replace('/rider');
        break;
      case 'restaurant':
        router.replace('/restaurant-dashboard');
        break;
      case 'admin':
        router.replace('/admin');
        break;
      case 'customer':
      default:
        router.replace('/(tabs)');
        break;
    }
  }, [router, isNavigationReady]);
  
  useEffect(() => {
    if (!isNavigationReady || isLoading) return;
    
    // Navigate based on auth state
    const inAuthGroup = segments[0] === 'login' || segments[0] === 'signup';
    const inSplashGroup = segments[0] === 'splash';
    
    if (!isAuthenticated && !inAuthGroup && !inSplashGroup) {
      router.replace('/splash');
    } else if (isAuthenticated && (inAuthGroup || inSplashGroup)) {
      // Navigate based on user role
      navigateBasedOnRole(user?.role);
    }
  }, [isAuthenticated, isLoading, segments, router, user, navigateBasedOnRole, isNavigationReady]);
  
  return (
    <Stack screenOptions={{ headerBackTitle: "Back" }}>
      <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="(restaurant-tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="(rider-tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="(admin-tabs)" options={{ headerShown: false }} />
      <Stack.Screen name="login" options={{ headerShown: false }} />
      <Stack.Screen name="signup" options={{ headerShown: false }} />
      <Stack.Screen name="splash" options={{ headerShown: false }} />
      <Stack.Screen name="restaurant/[id]" options={{ headerShown: false }} />
      <Stack.Screen name="checkout" options={{ headerShown: false }} />
      <Stack.Screen name="order-tracking/[orderId]" options={{ headerShown: false }} />
      <Stack.Screen name="addresses" options={{ headerShown: false }} />
      <Stack.Screen name="favorites" options={{ headerShown: false }} />
      <Stack.Screen name="rider" options={{ headerShown: false }} />
      <Stack.Screen name="restaurant-dashboard" options={{ headerShown: false }} />
      <Stack.Screen name="admin" options={{ headerShown: false }} />
      <Stack.Screen name="modal" options={{ presentation: "modal" }} />
    </Stack>
  );
}

export default function RootLayout() {
  useEffect(() => {
    SplashScreen.hideAsync();
  }, []);

  // Conditionally wrap with GestureHandlerRootView only on native platforms
  const content = (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        <CartProvider>
          <BundleInspector><RorkErrorBoundary><RootLayoutNav /></RorkErrorBoundary></BundleInspector>
        </CartProvider>
      </AuthProvider>
    </QueryClientProvider>
  );

  if (Platform.OS === 'web') {
    return content;
  }

  return (
    <GestureHandlerRootView style={{ flex: 1 }}>
      <QueryClientProvider client={queryClient}>
        <AuthProvider>
          <CartProvider>
            <RootLayoutNav />
          </CartProvider>
        </AuthProvider>
      </QueryClientProvider>
    </GestureHandlerRootView>
  );
}