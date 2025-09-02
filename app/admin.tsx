import React from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView } from 'react-native';
import { Stack, router } from 'expo-router';
import { 
  Users, 
  Store, 
  Package, 
  DollarSign, 
  TrendingUp,
  Settings,
  BarChart3,
  Shield,
  LogOut,
  MapPin,
  Navigation
} from 'lucide-react-native';
import { Colors } from '@/constants/colors';
import { useAuth } from '@/hooks/auth-store';
import AuthGuard from '@/components/AuthGuard';
import MapView from '@/components/MapView';
import { LocationCoordinates } from '@/types/order';

function AdminDashboardContent() {
  const { user, logout } = useAuth();
  
  const handleLogout = async () => {
    await logout();
    router.replace('/login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Admin Dashboard</Text>
          <Text style={styles.subtitle}>Welcome, {user?.name}</Text>
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <LogOut size={20} color={Colors.error} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Users size={24} color={Colors.primary} />
            <Text style={styles.statNumber}>2,847</Text>
            <Text style={styles.statLabel}>Total Users</Text>
            <Text style={styles.statChange}>+12% this month</Text>
          </View>
          
          <View style={styles.statCard}>
            <Store size={24} color={Colors.primaryOrange} />
            <Text style={styles.statNumber}>156</Text>
            <Text style={styles.statLabel}>Restaurants</Text>
            <Text style={styles.statChange}>+5 new</Text>
          </View>
          
          <View style={styles.statCard}>
            <Package size={24} color={Colors.textSecondary} />
            <Text style={styles.statNumber}>1,234</Text>
            <Text style={styles.statLabel}>Orders Today</Text>
            <Text style={styles.statChange}>+8% vs yesterday</Text>
          </View>
          
          <View style={styles.statCard}>
            <DollarSign size={24} color={Colors.primary} />
            <Text style={styles.statNumber}>Rs. 2.4M</Text>
            <Text style={styles.statLabel}>Revenue</Text>
            <Text style={styles.statChange}>This month</Text>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Quick Actions</Text>
          
          <View style={styles.actionGrid}>
            <TouchableOpacity style={styles.actionCard}>
              <Users size={32} color={Colors.primary} />
              <Text style={styles.actionTitle}>Manage Users</Text>
              <Text style={styles.actionSubtitle}>View and manage all users</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionCard}>
              <Store size={32} color={Colors.primaryOrange} />
              <Text style={styles.actionTitle}>Restaurants</Text>
              <Text style={styles.actionSubtitle}>Approve new restaurants</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionCard}>
              <Package size={32} color={Colors.textSecondary} />
              <Text style={styles.actionTitle}>Orders</Text>
              <Text style={styles.actionSubtitle}>Monitor all orders</Text>
            </TouchableOpacity>
            
            <TouchableOpacity style={styles.actionCard}>
              <BarChart3 size={32} color={Colors.primary} />
              <Text style={styles.actionTitle}>Analytics</Text>
              <Text style={styles.actionSubtitle}>View detailed reports</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Recent Activity</Text>
          
          <View style={styles.activityCard}>
            <View style={styles.activityIcon}>
              <Store size={16} color={Colors.primary} />
            </View>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>New Restaurant Registered</Text>
              <Text style={styles.activitySubtitle}>Lahore Tikka House - Pending approval</Text>
              <Text style={styles.activityTime}>2 hours ago</Text>
            </View>
          </View>
          
          <View style={styles.activityCard}>
            <View style={styles.activityIcon}>
              <Users size={16} color={Colors.primaryOrange} />
            </View>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>User Milestone Reached</Text>
              <Text style={styles.activitySubtitle}>2,500+ registered customers</Text>
              <Text style={styles.activityTime}>5 hours ago</Text>
            </View>
          </View>
          
          <View style={styles.activityCard}>
            <View style={styles.activityIcon}>
              <TrendingUp size={16} color={Colors.primary} />
            </View>
            <View style={styles.activityContent}>
              <Text style={styles.activityTitle}>Revenue Milestone</Text>
              <Text style={styles.activitySubtitle}>Monthly revenue exceeded Rs. 2M</Text>
              <Text style={styles.activityTime}>1 day ago</Text>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Live Order Tracking</Text>
          
          <View style={styles.trackingCard}>
            <Text style={styles.trackingTitle}>Active Deliveries</Text>
            <Text style={styles.trackingSubtitle}>Monitor live locations of riders and customers</Text>
            
            <MapView
              customerLocation={{
                latitude: 24.8615,
                longitude: 67.0099,
                timestamp: Date.now(),
              }}
              riderLocation={{
                latitude: 24.8607,
                longitude: 67.0011,
                timestamp: Date.now(),
              }}
              restaurantLocation={{
                latitude: 24.8620,
                longitude: 67.0080,
                timestamp: Date.now(),
              }}
              showCustomer={true}
              showRider={true}
              showRestaurant={true}
              style={styles.adminMapContainer}
            />
            
            <View style={styles.activeDeliveries}>
              <View style={styles.deliveryItem}>
                <View style={styles.deliveryIcon}>
                  <Navigation size={16} color={Colors.primary} />
                </View>
                <View style={styles.deliveryInfo}>
                  <Text style={styles.deliveryRider}>Ali Hassan (Rider)</Text>
                  <Text style={styles.deliveryStatus}>En route to customer • Order #1234</Text>
                  <Text style={styles.deliveryTime}>ETA: 12 minutes</Text>
                </View>
                <TouchableOpacity style={styles.trackButton}>
                  <MapPin size={16} color={Colors.white} />
                </TouchableOpacity>
              </View>
              
              <View style={styles.deliveryItem}>
                <View style={styles.deliveryIcon}>
                  <Navigation size={16} color={Colors.primaryOrange} />
                </View>
                <View style={styles.deliveryInfo}>
                  <Text style={styles.deliveryRider}>Muhammad Khan (Rider)</Text>
                  <Text style={styles.deliveryStatus}>Picking up from restaurant • Order #1235</Text>
                  <Text style={styles.deliveryTime}>ETA: 8 minutes</Text>
                </View>
                <TouchableOpacity style={styles.trackButton}>
                  <MapPin size={16} color={Colors.white} />
                </TouchableOpacity>
              </View>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>System Status</Text>
          
          <View style={styles.statusGrid}>
            <View style={styles.statusCard}>
              <View style={[styles.statusDot, { backgroundColor: Colors.primary }]} />
              <Text style={styles.statusLabel}>API Status</Text>
              <Text style={styles.statusValue}>Operational</Text>
            </View>
            
            <View style={styles.statusCard}>
              <View style={[styles.statusDot, { backgroundColor: Colors.primary }]} />
              <Text style={styles.statusLabel}>Database</Text>
              <Text style={styles.statusValue}>Healthy</Text>
            </View>
            
            <View style={styles.statusCard}>
              <View style={[styles.statusDot, { backgroundColor: Colors.primaryOrange }]} />
              <Text style={styles.statusLabel}>Payment Gateway</Text>
              <Text style={styles.statusValue}>Degraded</Text>
            </View>
          </View>
        </View>

        <View style={styles.adminActions}>
          <TouchableOpacity style={styles.adminButton}>
            <Settings size={20} color={Colors.white} />
            <Text style={styles.adminButtonText}>System Settings</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.adminButton}>
            <Shield size={20} color={Colors.white} />
            <Text style={styles.adminButtonText}>Security</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default function AdminDashboard() {
  return (
    <AuthGuard allowedRoles={['admin']}>
      <AdminDashboardContent />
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
  statChange: {
    fontSize: 10,
    color: Colors.primary,
    marginTop: 2,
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
  actionGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    gap: 12,
  },
  actionCard: {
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
  actionTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginTop: 8,
    textAlign: 'center',
  },
  actionSubtitle: {
    fontSize: 11,
    color: Colors.textSecondary,
    marginTop: 4,
    textAlign: 'center',
  },
  activityCard: {
    flexDirection: 'row',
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
  activityIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.background,
    justifyContent: 'center',
    alignItems: 'center',
    marginRight: 12,
  },
  activityContent: {
    flex: 1,
  },
  activityTitle: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  activitySubtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  activityTime: {
    fontSize: 11,
    color: Colors.textSecondary,
  },
  statusGrid: {
    flexDirection: 'row',
    gap: 12,
  },
  statusCard: {
    flex: 1,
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
  statusDot: {
    width: 12,
    height: 12,
    borderRadius: 6,
    marginBottom: 8,
  },
  statusLabel: {
    fontSize: 12,
    color: Colors.textSecondary,
    textAlign: 'center',
    marginBottom: 4,
  },
  statusValue: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
    textAlign: 'center',
  },
  adminActions: {
    flexDirection: 'row',
    gap: 12,
    marginTop: 24,
    marginBottom: 32,
  },
  adminButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    borderRadius: 8,
    gap: 8,
  },
  adminButtonText: {
    color: Colors.white,
    fontSize: 12,
    fontWeight: '600',
  },
  trackingCard: {
    backgroundColor: Colors.white,
    borderRadius: 12,
    padding: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  trackingTitle: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  trackingSubtitle: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 16,
  },
  adminMapContainer: {
    height: 200,
    borderRadius: 8,
    marginBottom: 16,
  },
  activeDeliveries: {
    gap: 12,
  },
  deliveryItem: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    padding: 12,
    borderRadius: 8,
    gap: 12,
  },
  deliveryIcon: {
    width: 32,
    height: 32,
    borderRadius: 16,
    backgroundColor: Colors.white,
    justifyContent: 'center',
    alignItems: 'center',
  },
  deliveryInfo: {
    flex: 1,
  },
  deliveryRider: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
    marginBottom: 2,
  },
  deliveryStatus: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  deliveryTime: {
    fontSize: 11,
    color: Colors.primary,
    fontWeight: '500',
  },
  trackButton: {
    backgroundColor: Colors.primary,
    padding: 8,
    borderRadius: 6,
  },
});