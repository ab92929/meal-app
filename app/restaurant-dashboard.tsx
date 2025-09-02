import React, { useState } from 'react';
import { View, Text, StyleSheet, SafeAreaView, TouchableOpacity, ScrollView, Switch } from 'react-native';
import { router } from 'expo-router';
import { 
  Store, 
  Package, 
  DollarSign, 
  Clock, 
  Star,
  Plus,
  Settings,
  LogOut,
  CheckCircle,
  XCircle,
  BarChart3,
  Users,
  Home,
  ShoppingBag
} from 'lucide-react-native';
import { Colors } from '@/constants/colors';
import { useAuth } from '@/hooks/auth-store';
import AuthGuard from '@/components/AuthGuard';

function RestaurantDashboardContent() {
  const { user, logout } = useAuth();
  const [isOpen, setIsOpen] = useState(true);
  
  const handleLogout = async () => {
    await logout();
    router.replace('/login');
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <View style={styles.header}>
        <View>
          <Text style={styles.greeting}>Welcome, {user?.name}!</Text>
          <Text style={styles.subtitle}>Manage your restaurant</Text>
        </View>
        <TouchableOpacity style={styles.logoutButton} onPress={handleLogout}>
          <LogOut size={20} color={Colors.error} />
        </TouchableOpacity>
      </View>

      <ScrollView style={styles.content}>
        <View style={styles.statusCard}>
          <View style={styles.statusInfo}>
            <Store size={24} color={Colors.primary} />
            <View style={styles.statusText}>
              <Text style={styles.restaurantStatus}>
                Restaurant is {isOpen ? 'Open' : 'Closed'}
              </Text>
              <Text style={styles.statusSubtext}>
                {isOpen ? 'Accepting orders' : 'Not accepting orders'}
              </Text>
            </View>
          </View>
          <Switch
            value={isOpen}
            onValueChange={setIsOpen}
            trackColor={{ false: Colors.textSecondary, true: Colors.primary }}
            thumbColor={Colors.white}
          />
        </View>

        <View style={styles.statsGrid}>
          <View style={styles.statCard}>
            <Package size={24} color={Colors.primary} />
            <Text style={styles.statNumber}>8</Text>
            <Text style={styles.statLabel}>Pending Orders</Text>
          </View>
          
          <View style={styles.statCard}>
            <DollarSign size={24} color={Colors.primaryOrange} />
            <Text style={styles.statNumber}>Rs. 15,600</Text>
            <Text style={styles.statLabel}>Today&apos;s Revenue</Text>
          </View>
          
          <View style={styles.statCard}>
            <Clock size={24} color={Colors.textSecondary} />
            <Text style={styles.statNumber}>18 min</Text>
            <Text style={styles.statLabel}>Avg Prep Time</Text>
          </View>
          
          <View style={styles.statCard}>
            <Star size={24} color={Colors.primaryOrange} />
            <Text style={styles.statNumber}>4.6</Text>
            <Text style={styles.statLabel}>Rating</Text>
          </View>
        </View>

        <View style={styles.section}>
          <View style={styles.sectionHeader}>
            <Text style={styles.sectionTitle}>New Orders</Text>
            <Text style={styles.orderCount}>3 pending</Text>
          </View>
          
          <View style={styles.orderCard}>
            <View style={styles.orderHeader}>
              <Text style={styles.orderId}>Order #1234</Text>
              <Text style={styles.orderAmount}>Rs. 850</Text>
            </View>
            
            <View style={styles.orderItems}>
              <Text style={styles.orderItem}>2x Chicken Biryani</Text>
              <Text style={styles.orderItem}>1x Raita</Text>
              <Text style={styles.orderItem}>1x Soft Drink</Text>
            </View>
            
            <View style={styles.orderMeta}>
              <Text style={styles.orderTime}>Ordered 5 min ago</Text>
              <Text style={styles.customerName}>Ahmed Khan</Text>
            </View>
            
            <View style={styles.orderActions}>
              <TouchableOpacity style={styles.rejectButton}>
                <XCircle size={16} color={Colors.white} />
                <Text style={styles.rejectButtonText}>Reject</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.acceptButton}>
                <CheckCircle size={16} color={Colors.white} />
                <Text style={styles.acceptButtonText}>Accept</Text>
              </TouchableOpacity>
            </View>
          </View>

          <View style={styles.orderCard}>
            <View style={styles.orderHeader}>
              <Text style={styles.orderId}>Order #1235</Text>
              <Text style={styles.orderAmount}>Rs. 1,200</Text>
            </View>
            
            <View style={styles.orderItems}>
              <Text style={styles.orderItem}>1x Mutton Karahi</Text>
              <Text style={styles.orderItem}>4x Naan</Text>
              <Text style={styles.orderItem}>1x Salad</Text>
            </View>
            
            <View style={styles.orderMeta}>
              <Text style={styles.orderTime}>Ordered 3 min ago</Text>
              <Text style={styles.customerName}>Sara Ali</Text>
            </View>
            
            <View style={styles.orderActions}>
              <TouchableOpacity style={styles.rejectButton}>
                <XCircle size={16} color={Colors.white} />
                <Text style={styles.rejectButtonText}>Reject</Text>
              </TouchableOpacity>
              <TouchableOpacity style={styles.acceptButton}>
                <CheckCircle size={16} color={Colors.white} />
                <Text style={styles.acceptButtonText}>Accept</Text>
              </TouchableOpacity>
            </View>
          </View>
        </View>

        <View style={styles.section}>
          <Text style={styles.sectionTitle}>Preparing Orders</Text>
          
          <View style={styles.preparingCard}>
            <View style={styles.orderHeader}>
              <Text style={styles.orderId}>Order #1230</Text>
              <Text style={styles.preparingStatus}>Preparing</Text>
            </View>
            
            <View style={styles.orderItems}>
              <Text style={styles.orderItem}>1x Chicken Tikka</Text>
              <Text style={styles.orderItem}>2x Naan</Text>
            </View>
            
            <TouchableOpacity style={styles.readyButton}>
              <Text style={styles.readyButtonText}>Mark as Ready</Text>
            </TouchableOpacity>
          </View>
        </View>

        <View style={styles.quickActions}>
          <TouchableOpacity style={styles.actionButton}>
            <Plus size={20} color={Colors.white} />
            <Text style={styles.actionButtonText}>Add Menu Item</Text>
          </TouchableOpacity>
          
          <TouchableOpacity style={styles.actionButton}>
            <Settings size={20} color={Colors.white} />
            <Text style={styles.actionButtonText}>Settings</Text>
          </TouchableOpacity>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}

export default function RestaurantDashboard() {
  return (
    <AuthGuard allowedRoles={['restaurant']}>
      <RestaurantDashboardContent />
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
  statusInfo: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
  },
  statusText: {
    flex: 1,
  },
  restaurantStatus: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  statusSubtext: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginTop: 2,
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
  sectionHeader: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginBottom: 16,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  orderCount: {
    fontSize: 14,
    color: Colors.primaryOrange,
    fontWeight: '600',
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
  orderId: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  orderAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  orderItems: {
    marginBottom: 8,
  },
  orderItem: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginBottom: 2,
  },
  orderMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 16,
  },
  orderTime: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  customerName: {
    fontSize: 12,
    color: Colors.textPrimary,
    fontWeight: '500',
  },
  orderActions: {
    flexDirection: 'row',
    gap: 12,
  },
  rejectButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: Colors.error,
    gap: 6,
  },
  rejectButtonText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  acceptButton: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    paddingVertical: 12,
    borderRadius: 8,
    backgroundColor: Colors.primary,
    gap: 6,
  },
  acceptButtonText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  preparingCard: {
    backgroundColor: Colors.primaryOrange + '15',
    padding: 16,
    borderRadius: 12,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.primaryOrange + '30',
  },
  preparingStatus: {
    fontSize: 14,
    color: Colors.primaryOrange,
    fontWeight: '600',
  },
  readyButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 12,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 8,
  },
  readyButtonText: {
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
});