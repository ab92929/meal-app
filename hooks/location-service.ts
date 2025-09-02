import { useState, useEffect, useCallback } from 'react';
import * as Location from 'expo-location';
import { Platform } from 'react-native';
import { LocationCoordinates } from '@/types/order';

interface LocationServiceState {
  location: LocationCoordinates | null;
  isLoading: boolean;
  error: string | null;
  hasPermission: boolean;
  isSharing: boolean;
}

export function useLocationService() {
  const [state, setState] = useState<LocationServiceState>({
    location: null,
    isLoading: false,
    error: null,
    hasPermission: false,
    isSharing: false,
  });

  const [watchSubscription, setWatchSubscription] = useState<Location.LocationSubscription | null>(null);

  // Request location permissions
  const requestPermissions = useCallback(async (): Promise<boolean> => {
    try {
      if (Platform.OS === 'web') {
        // Web geolocation API
        if (!navigator.geolocation) {
          setState(prev => ({ ...prev, error: 'Geolocation not supported' }));
          return false;
        }
        
        return new Promise((resolve) => {
          navigator.permissions.query({ name: 'geolocation' }).then((result) => {
            if (result.state === 'granted') {
              setState(prev => ({ ...prev, hasPermission: true, error: null }));
              resolve(true);
            } else if (result.state === 'prompt') {
              // Will be handled by getCurrentPosition
              resolve(true);
            } else {
              setState(prev => ({ ...prev, error: 'Location permission denied', hasPermission: false }));
              resolve(false);
            }
          }).catch(() => {
            // Fallback for browsers that don't support permissions API
            resolve(true);
          });
        });
      } else {
        // Native permissions
        const { status: foregroundStatus } = await Location.requestForegroundPermissionsAsync();
        
        if (foregroundStatus !== 'granted') {
          setState(prev => ({ ...prev, error: 'Location permission denied', hasPermission: false }));
          return false;
        }

        setState(prev => ({ ...prev, hasPermission: true, error: null }));
        return true;
      }
    } catch (error) {
      console.error('Error requesting location permissions:', error);
      setState(prev => ({ ...prev, error: 'Failed to request permissions', hasPermission: false }));
      return false;
    }
  }, []);

  // Get current location once
  const getCurrentLocation = useCallback(async (): Promise<LocationCoordinates | null> => {
    try {
      setState(prev => ({ ...prev, isLoading: true, error: null }));

      if (Platform.OS === 'web') {
        return new Promise((resolve, reject) => {
          navigator.geolocation.getCurrentPosition(
            (position) => {
              const location: LocationCoordinates = {
                latitude: position.coords.latitude,
                longitude: position.coords.longitude,
                timestamp: Date.now(),
              };
              setState(prev => ({ ...prev, location, isLoading: false }));
              resolve(location);
            },
            (error) => {
              console.error('Web geolocation error:', error);
              setState(prev => ({ ...prev, error: error.message, isLoading: false }));
              reject(error);
            },
            { enableHighAccuracy: true, timeout: 10000, maximumAge: 60000 }
          );
        });
      } else {
        const hasPermission = await requestPermissions();
        if (!hasPermission) {
          setState(prev => ({ ...prev, isLoading: false }));
          return null;
        }

        const locationResult = await Location.getCurrentPositionAsync({
          accuracy: Location.Accuracy.High,
          timeInterval: 5000,
        });

        const location: LocationCoordinates = {
          latitude: locationResult.coords.latitude,
          longitude: locationResult.coords.longitude,
          timestamp: Date.now(),
        };

        setState(prev => ({ ...prev, location, isLoading: false }));
        return location;
      }
    } catch (error) {
      console.error('Error getting current location:', error);
      setState(prev => ({ ...prev, error: 'Failed to get location', isLoading: false }));
      return null;
    }
  }, [requestPermissions]);

  // Start watching location changes
  const startLocationSharing = useCallback(async (): Promise<boolean> => {
    try {
      if (Platform.OS === 'web') {
        if (!navigator.geolocation) {
          setState(prev => ({ ...prev, error: 'Geolocation not supported' }));
          return false;
        }

        const watchId = navigator.geolocation.watchPosition(
          (position) => {
            const location: LocationCoordinates = {
              latitude: position.coords.latitude,
              longitude: position.coords.longitude,
              timestamp: Date.now(),
            };
            setState(prev => ({ ...prev, location, isSharing: true, error: null }));
          },
          (error) => {
            console.error('Web geolocation watch error:', error);
            setState(prev => ({ ...prev, error: error.message, isSharing: false }));
          },
          { enableHighAccuracy: true, timeout: 10000, maximumAge: 30000 }
        );

        // Store watchId for cleanup
        setWatchSubscription({ remove: () => navigator.geolocation.clearWatch(watchId) } as any);
        setState(prev => ({ ...prev, isSharing: true }));
        return true;
      } else {
        const hasPermission = await requestPermissions();
        if (!hasPermission) {
          return false;
        }

        const subscription = await Location.watchPositionAsync(
          {
            accuracy: Location.Accuracy.High,
            timeInterval: 5000,
            distanceInterval: 10,
          },
          (locationResult) => {
            const location: LocationCoordinates = {
              latitude: locationResult.coords.latitude,
              longitude: locationResult.coords.longitude,
              timestamp: Date.now(),
            };
            setState(prev => ({ ...prev, location, isSharing: true, error: null }));
          }
        );

        setWatchSubscription(subscription);
        setState(prev => ({ ...prev, isSharing: true }));
        return true;
      }
    } catch (error) {
      console.error('Error starting location sharing:', error);
      setState(prev => ({ ...prev, error: 'Failed to start location sharing', isSharing: false }));
      return false;
    }
  }, [requestPermissions]);

  // Stop watching location changes
  const stopLocationSharing = useCallback(() => {
    if (watchSubscription) {
      watchSubscription.remove();
      setWatchSubscription(null);
    }
    setState(prev => ({ ...prev, isSharing: false }));
  }, [watchSubscription]);

  // Cleanup on unmount
  useEffect(() => {
    return () => {
      if (watchSubscription) {
        watchSubscription.remove();
      }
    };
  }, [watchSubscription]);

  return {
    ...state,
    requestPermissions,
    getCurrentLocation,
    startLocationSharing,
    stopLocationSharing,
  };
}