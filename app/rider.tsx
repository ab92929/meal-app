import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { Stack, router } from 'expo-router';
import { 
  MapPin, 
  Package, 
  DollarSign, 
  Clock, 
  Star,
  Navigation,
  Phone,
  MessageCircle,
  LogOut
} from 'lucide-react-native';
import { Colors } from '@/constants/colors';
import { useAuth } from '@/hooks/auth-store';
import { useLocationService } from '@/hooks/location-service';
import AuthGuard from '@/components/AuthGuard';
import LocationSharingToggle from '@/components/LocationSharingToggle';

function RiderDashboardContent() {
  const { user, logout } = useAuth();
  const [riderLocationSharing, setRiderLocationSharing] = useState(false);
  const [isLocationLoading, setIsLocationLoading] = useState(false);
  const locationService = useLocationService();
  
  const handleLogout = async () => {
    await logout();
    router.replace('/login');
  };

  const handleLocationSharingToggle = async (enabled: boolean) => {
    setIsLocationLoading(true);
    try {
      if (enabled) {
        const success = await locationService.startLocationSharing();
        if (success) {
          setRiderLocationSharing(true);
          console.log('Location sharing enabled for rider');
        } else {
          console.log('Failed to enable location sharing');
        }
      } else {
        locationService.stopLocationSharing();
        setRiderLocationSharing(false);
        console.log('Location sharing disabled for rider');
      }
    } catch (error) {
      console.error('Error toggling location sharing:', error);
    } finally {
      setIsLocationLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Hello, {user?.name}!</Text>
          <Text style={styles.subtitle}>Ready to deliver?</Text>
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <LogOut size={20} color={Colors.error} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.statusCard}>
          <View style={styles.statusIndicator}>
            <View style={[styles.statusDot, { backgroundColor: Colors.primary }]} />
            <Text style={styles.statusText}>Online</Text>
          </View>
          <TouchableOpacity style={styles.toggleButton}>
            <Text style={styles.toggleButtonText}>Go Offline</Text>
          </TouchableOpacity>
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Package size={24} color={Colors.primary} />
            <Text style={styles.statNumber}>12</Text>
            <Text style={styles.statLabel}>Today&apos;s Orders</Text>
          </View>
          
          <View style={styles.statCard}>
            <DollarSign size={24} color={Colors.primaryOrange} />
            <Text style={styles.statNumber}>Rs. 2,400</Text>
            <Text style={styles.statLabel}>Today&apos;s Earnings</Text>
          </View>
          
          <View style={styles.statCard}>
            <Clock size={24} color={Colors.textSecondary} />
            <Text style={styles.statNumber}>6h 30m</Text>
            <Text style={styles.statLabel}>Online Time</Text>
          </View>
          
          <View style={styles.statCard}>
            <Star size={24} color={Colors.primaryOrange} />
            <Text style={styles.statNumber}>4.8</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View>
        </View>

        {/* Location Sharing Section */}
        <View style={styles.locationSection}>
          <LocationSharingToggle
            isEnabled={riderLocationSharing}
            isLoading={isLocationLoading}
            onToggle={handleLocationSharingToggle}
            title="Share Your Location"
            description="Share your live location with customers and admin during deliveries"
            userType="rider"
          />
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Available Orders</Text>
          
          <View style={styles.orderCard}>
            <View style={styles.orderHeader}>
              <Text style={styles.orderRestaurant}>Karachi Biryani House</Text>
              <Text style={styles.orderAmount}>Rs. 850</Text>
            </View>
            
            <View style={styles.orderDetails}>
              <View style={styles.orderLocation}>
                <MapPin size={16} color={Colors.textSecondary} />
                <Text style={styles.locationText}>2.5 km • DHA Phase 2</Text>
              </View>
              <Text style={styles.orderTime}>Estimated: 25 min</Text>
            </View>
            
            <View style={styles.orderActions}>
              <TouchableOpacity style={styles.declineButton}>
                <Text style={styles.declineButtonText}>Decline</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.acceptButton}>
                <Text style={styles.acceptButtonText}>Accept Order</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.orderCard}>
            <View style={styles.orderHeader}>
              <Text style={styles.orderRestaurant}>Pizza Palace</Text>
              <Text style={styles.orderAmount}>Rs. 1,200</Text>
            </View>
            
            <View style={styles.orderDetails}>
              <View style={styles.orderLocation}>
                <MapPin size={16} color={Colors.textSecondary} />
                <Text style={styles.locationText}>1.8 km • Gulshan-e-Iqbal</Text>
              </View>
              <Text style={styles.orderTime}>Estimated: 20 min</Text>
            </View>
            
            <View style={styles.orderActions}>
              <TouchableOpacity style={styles.declineButton}>
                <Text style={styles.declineButtonText}>Decline</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.acceptButton}>
                <Text style={styles.acceptButtonText}>Accept Order</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionButton}>
            <Navigation size={20} color={Colors.white} />
            <Text style={styles.actionButtonText}>Navigation</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton}>
            <Phone size={20} color={Colors.white} />
            <Text style={styles.actionButtonText}>Call Support</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton}>
            <MessageCircle size={20} color={Colors.white} />
            <Text style={styles.actionButtonText}>Chat</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default function RiderDashboard() {
  return (
    <AuthGuard allowedRoles={['rider']}>
      <RiderDashboardContent />
    </AuthGuard>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: Colors.white,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  greeting: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  subtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 2,
  },
  logoutButton: {
    padding: 8,
  },
  content: {
    flex: 1,
    paddingHorizontal: 16,
  },
  statusCard: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 12,
    marginTop: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  statusIndicator: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
  },
  statusText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  toggleButton: {
    backgroundColor: Colors.error,
    paddingHorizontal: 16,
    paddingVertical: 8,
    borderRadius: 8,
  },
  toggleButtonText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  statsGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
    marginTop: 16,
  },
  statCard: {
    flex: 1,
    minWidth: '45%',
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 12,
    alignItems: 'center',
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  statNumber: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginTop: 8,
  },
  statLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },
  section: {
    marginTop: 24,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 16,
  },
  orderCard: {
    backgroundColor: Colors.white,
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  orderHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 8,
  },
  orderRestaurant: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  orderAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  orderDetails: {
    marginBottom: 16,
  },
  orderLocation: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    marginBottom: 4,
  },
  locationText: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  orderTime: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  orderActions: {
    flexDirection: 'row',
    gap: 12,
  },
  declineButton: {
    flex: 1,
    paddingVertical: 12,
    borderRadius: 8,
    borderWidth: 1,
    borderColor: Colors.error,
    alignItems: 'center',
  },
  declineButtonText: {
    color: Colors.error,
    fontSize: 14,
    fontWeight: '600',
  },
  acceptButton: {
    flex: 2,
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: Colors.primary,
    alignItems: 'center',
  },
  acceptButtonText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  quickActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
    marginBottom: 32,
  },
  actionButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primaryOrange,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  actionButtonText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  locationSection: {
    marginTop: 16,
  },
});