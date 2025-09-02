import React from 'react';
import { View, Text, StyleSheet, Platform } from 'react-native';
import { LocationCoordinates } from '@/types/order';
import { Colors } from '@/constants/colors';
import { MapPin, Navigation } from 'lucide-react-native';
// Note: expo-maps is not available in Expo Go, using placeholder for now
// import MapView as ExpoMapView, { Marker } from 'expo-maps';

interface MapViewProps {
  customerLocation?: LocationCoordinates;
  riderLocation?: LocationCoordinates;
  restaurantLocation?: LocationCoordinates;
  showCustomer?: boolean;
  showRider?: boolean;
  showRestaurant?: boolean;
  style?: any;
}

export default function MapView({
  customerLocation,
  riderLocation,
  restaurantLocation,
  showCustomer = true,
  showRider = true,
  showRestaurant = true,
  style,
}: MapViewProps) {
  // const { width } = Dimensions.get('window'); // For future map sizing

  // For web, we'll show a simple map placeholder with location info
  // In a real app, you would integrate with Google Maps or similar
  if (Platform.OS === 'web') {
    return (
      <View style={[styles.webMapContainer, style]}>
        <View style={styles.mapPlaceholder}>
          <Text style={styles.mapTitle}>Live Location Tracking</Text>
          
          {showRestaurant && restaurantLocation && (
            <View style={styles.locationItem}>
              <MapPin size={20} color={Colors.primaryOrange} />
              <View style={styles.locationInfo}>
                <Text style={styles.locationLabel}>Restaurant</Text>
                <Text style={styles.locationCoords}>
                  {restaurantLocation.latitude.toFixed(4)}, {restaurantLocation.longitude.toFixed(4)}
                </Text>
              </View>
            </View>
          )}
          
          {showRider && riderLocation && (
            <View style={styles.locationItem}>
              <Navigation size={20} color={Colors.primary} />
              <View style={styles.locationInfo}>
                <Text style={styles.locationLabel}>Rider</Text>
                <Text style={styles.locationCoords}>
                  {riderLocation.latitude.toFixed(4)}, {riderLocation.longitude.toFixed(4)}
                </Text>
                <Text style={styles.locationTime}>
                  Updated: {new Date(riderLocation.timestamp).toLocaleTimeString()}
                </Text>
              </View>
            </View>
          )}
          
          {showCustomer && customerLocation && (
            <View style={styles.locationItem}>
              <MapPin size={20} color={Colors.textPrimary} />
              <View style={styles.locationInfo}>
                <Text style={styles.locationLabel}>Delivery Location</Text>
                <Text style={styles.locationCoords}>
                  {customerLocation.latitude.toFixed(4)}, {customerLocation.longitude.toFixed(4)}
                </Text>
              </View>
            </View>
          )}
          
          <Text style={styles.mapNote}>
            📍 Map integration available on mobile app
          </Text>
        </View>
      </View>
    );
  }

  // For mobile, show a placeholder that would integrate with react-native-maps
  // In a real implementation, you would use MapView from react-native-maps
  return (
    <View style={[styles.mobileMapContainer, style]}>
      <View style={styles.mapPlaceholder}>
        <Text style={styles.mapTitle}>Live Location Tracking</Text>
        
        <View style={styles.locationsList}>
          {showRestaurant && restaurantLocation && (
            <View style={styles.locationItem}>
              <MapPin size={20} color={Colors.primaryOrange} />
              <View style={styles.locationInfo}>
                <Text style={styles.locationLabel}>Restaurant</Text>
                <Text style={styles.locationCoords}>
                  {restaurantLocation.latitude.toFixed(4)}, {restaurantLocation.longitude.toFixed(4)}
                </Text>
              </View>
            </View>
          )}
          
          {showRider && riderLocation && (
            <View style={styles.locationItem}>
              <Navigation size={20} color={Colors.primary} />
              <View style={styles.locationInfo}>
                <Text style={styles.locationLabel}>Rider Location</Text>
                <Text style={styles.locationCoords}>
                  {riderLocation.latitude.toFixed(4)}, {riderLocation.longitude.toFixed(4)}
                </Text>
                <Text style={styles.locationTime}>
                  Updated: {new Date(riderLocation.timestamp).toLocaleTimeString()}
                </Text>
              </View>
            </View>
          )}
          
          {showCustomer && customerLocation && (
            <View style={styles.locationItem}>
              <MapPin size={20} color={Colors.textPrimary} />
              <View style={styles.locationInfo}>
                <Text style={styles.locationLabel}>Delivery Location</Text>
                <Text style={styles.locationCoords}>
                  {customerLocation.latitude.toFixed(4)}, {customerLocation.longitude.toFixed(4)}
                </Text>
              </View>
            </View>
          )}
        </View>
        
        <Text style={styles.mapNote}>
          🗺️ Interactive map with real-time tracking
        </Text>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  webMapContainer: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    overflow: 'hidden',
  },
  mobileMapContainer: {
    backgroundColor: Colors.background,
    borderRadius: 12,
    overflow: 'hidden',
  },
  mapPlaceholder: {
    padding: 20,
    alignItems: 'center',
    minHeight: 200,
  },

  mapTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 16,
  },
  locationsList: {
    width: '100%',
    gap: 12,
  },
  locationItem: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    backgroundColor: Colors.white,
    padding: 12,
    borderRadius: 8,
    gap: 12,
  },
  locationInfo: {
    flex: 1,
  },
  locationLabel: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  locationCoords: {
    fontSize: 12,
    color: Colors.textSecondary,
    fontFamily: Platform.OS === 'ios' ? 'Courier' : 'monospace',
  },
  locationTime: {
    fontSize: 11,
    color: Colors.primary,
    marginTop: 2,
    fontStyle: 'italic',
  },
  mapNote: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginTop: 16,
    fontStyle: 'italic',
  },
});