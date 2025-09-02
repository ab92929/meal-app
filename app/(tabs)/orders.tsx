import React, { useState } from 'react';
import { 
  View, 
  Text, 
  StyleSheet, 
  ScrollView,
  SafeAreaView,
  TouchableOpacity,
  RefreshControl,
} from 'react-native';
import { Clock, CheckCircle, Truck, Star, RotateCcw, Package } from 'lucide-react-native';
import { Colors } from '@/constants/colors';
import { router } from 'expo-router';

const mockOrders = [
  {
    id: '1',
    restaurantName: 'Karachi Biryani House',
    items: ['Chicken Biryani', 'Chicken Karahi'],
    totalAmount: 1250,
    status: 'on_the_way' as const,
    estimatedTime: '15-20 min',
    orderTime: '2:30 PM',
    canReorder: false,
  },
  {
    id: '2',
    restaurantName: 'BBQ Tonight',
    items: ['Chicken Tikka', 'Seekh Kebab'],
    totalAmount: 1100,
    status: 'delivered' as const,
    estimatedTime: 'Delivered',
    orderTime: '1:15 PM',
    rating: 5,
    canReorder: true,
  },
  {
    id: '3',
    restaurantName: 'Lahori Chargha',
    items: ['Lahori Chargha'],
    totalAmount: 1200,
    status: 'preparing' as const,
    estimatedTime: '25-30 min',
    orderTime: '12:45 PM',
    canReorder: false,
  },
  {
    id: '4',
    restaurantName: 'Sindhi Biryani Center',
    items: ['Mutton Biryani', 'Salad', 'Soft Drink'],
    totalAmount: 950,
    status: 'delivered' as const,
    estimatedTime: 'Delivered',
    orderTime: 'Yesterday 8:30 PM',
    rating: 4,
    canReorder: true,
  },
];

const getStatusIcon = (status: string) => {
  switch (status) {
    case 'preparing':
      return <Clock size={20} color={Colors.primaryOrange} />;
    case 'on_the_way':
      return <Truck size={20} color={Colors.primary} />;
    case 'delivered':
      return <CheckCircle size={20} color={Colors.primary} />;
    default:
      return <Clock size={20} color={Colors.textSecondary} />;
  }
};

const getStatusText = (status: string) => {
  switch (status) {
    case 'preparing':
      return 'Preparing';
    case 'on_the_way':
      return 'On the way';
    case 'delivered':
      return 'Delivered';
    default:
      return 'Unknown';
  }
};

const getStatusColor = (status: string) => {
  switch (status) {
    case 'preparing':
      return Colors.primaryOrange;
    case 'on_the_way':
      return Colors.primary;
    case 'delivered':
      return Colors.primary;
    default:
      return Colors.textSecondary;
  }
};

export default function OrdersScreen() {
  const [refreshing, setRefreshing] = useState(false);
  const [activeTab, setActiveTab] = useState<'active' | 'past'>('active');

  const onRefresh = async () => {
    setRefreshing(true);
    // Simulate API call
    setTimeout(() => {
      setRefreshing(false);
    }, 1000);
  };

  const activeOrders = mockOrders.filter(order => 
    order.status === 'preparing' || order.status === 'on_the_way'
  );
  
  const pastOrders = mockOrders.filter(order => 
    order.status === 'delivered'
  );

  const handleOrderPress = (orderId: string) => {
    router.push(`/order-tracking/${orderId}`);
  };

  const handleReorder = (orderId: string) => {
    console.log('Reordering:', orderId);
    // Navigate to restaurant or add items to cart
  };

  const handleRateOrder = (orderId: string) => {
    console.log('Rating order:', orderId);
    // Show rating modal
  };

  return (
    <SafeAreaView style={styles.container}>
      <View style={styles.header}>
        <Text style={styles.title}>Your Orders</Text>
      </View>

      <View style={styles.tabContainer}>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'active' && styles.activeTab]}
          onPress={() => setActiveTab('active')}
        >
          <Text style={[styles.tabText, activeTab === 'active' && styles.activeTabText]}>
            Active ({activeOrders.length})
          </Text>
        </TouchableOpacity>
        <TouchableOpacity 
          style={[styles.tab, activeTab === 'past' && styles.activeTab]}
          onPress={() => setActiveTab('past')}
        >
          <Text style={[styles.tabText, activeTab === 'past' && styles.activeTabText]}>
            Past ({pastOrders.length})
          </Text>
        </TouchableOpacity>
      </View>

      <ScrollView 
        style={styles.content} 
        showsVerticalScrollIndicator={false}
        refreshControl={
          <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
        }
      >
        {(activeTab === 'active' ? activeOrders : pastOrders).map((order) => (
          <TouchableOpacity 
            key={order.id} 
            style={styles.orderCard}
            onPress={() => handleOrderPress(order.id)}
          >
            <View style={styles.orderHeader}>
              <Text style={styles.restaurantName}>{order.restaurantName}</Text>
              <Text style={styles.orderTime}>{order.orderTime}</Text>
            </View>

            <View style={styles.orderItems}>
              <Text style={styles.itemsText} numberOfLines={2}>
                {order.items.join(', ')}
              </Text>
            </View>

            <View style={styles.orderFooter}>
              <View style={styles.statusContainer}>
                {getStatusIcon(order.status)}
                <Text style={[styles.statusText, { color: getStatusColor(order.status) }]}>
                  {getStatusText(order.status)}
                </Text>
                <Text style={styles.estimatedTime}>• {order.estimatedTime}</Text>
              </View>
              
              <Text style={styles.totalAmount}>Rs. {order.totalAmount}</Text>
            </View>

            {order.status === 'on_the_way' && (
              <TouchableOpacity 
                style={styles.trackButton}
                onPress={() => handleOrderPress(order.id)}
              >
                <Text style={styles.trackButtonText}>Track Order</Text>
              </TouchableOpacity>
            )}
            
            {order.status === 'delivered' && (
              <View style={styles.orderActions}>
                {order.rating ? (
                  <View style={styles.ratingContainer}>
                    <Star size={16} color={Colors.primaryOrange} fill={Colors.primaryOrange} />
                    <Text style={styles.ratingText}>{order.rating}/5</Text>
                  </View>
                ) : (
                  <TouchableOpacity 
                    style={styles.rateButton}
                    onPress={() => handleRateOrder(order.id)}
                  >
                    <Star size={16} color={Colors.primaryOrange} />
                    <Text style={styles.rateButtonText}>Rate</Text>
                  </TouchableOpacity>
                )}
                
                {order.canReorder && (
                  <TouchableOpacity 
                    style={styles.reorderButton}
                    onPress={() => handleReorder(order.id)}
                  >
                    <RotateCcw size={16} color={Colors.primary} />
                    <Text style={styles.reorderButtonText}>Reorder</Text>
                  </TouchableOpacity>
                )}
              </View>
            )}
          </TouchableOpacity>
        ))}

        {(activeTab === 'active' ? activeOrders : pastOrders).length === 0 && (
          <View style={styles.emptyState}>
            <Package size={64} color={Colors.textSecondary} />
            <Text style={styles.emptyTitle}>
              {activeTab === 'active' ? 'No active orders' : 'No past orders'}
            </Text>
            <Text style={styles.emptySubtitle}>
              {activeTab === 'active' 
                ? 'Your active orders will appear here'
                : 'Your order history will appear here'
              }
            </Text>
          </View>
        )}
      </ScrollView>
    </SafeAreaView>
  );
}

const styles = StyleSheet.create({
  container: {
    flex: 1,
    backgroundColor: Colors.background,
  },
  header: {
    backgroundColor: Colors.white,
    paddingHorizontal: 16,
    paddingVertical: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  title: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  content: {
    flex: 1,
    paddingTop: 16,
  },
  orderCard: {
    backgroundColor: Colors.white,
    marginHorizontal: 16,
    marginBottom: 16,
    borderRadius: 12,
    padding: 16,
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
  restaurantName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    flex: 1,
  },
  orderTime: {
    fontSize: 12,
    color: Colors.textSecondary,
  },
  orderItems: {
    marginBottom: 12,
  },
  itemsText: {
    fontSize: 14,
    color: Colors.textSecondary,
    lineHeight: 20,
  },
  orderFooter: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  statusContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    flex: 1,
  },
  statusText: {
    fontSize: 14,
    fontWeight: '600',
    marginLeft: 8,
  },
  estimatedTime: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginLeft: 4,
  },
  totalAmount: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  trackButton: {
    backgroundColor: Colors.primary,
    paddingVertical: 8,
    borderRadius: 8,
    alignItems: 'center',
    marginTop: 12,
  },
  trackButtonText: {
    color: Colors.white,
    fontSize: 14,
    fontWeight: '600',
  },
  emptyState: {
    flex: 1,
    justifyContent: 'center',
    alignItems: 'center',
    paddingHorizontal: 40,
    paddingVertical: 60,
  },
  emptyTitle: {
    fontSize: 20,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 8,
  },
  emptySubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
    textAlign: 'center',
    lineHeight: 20,
  },
  tabContainer: {
    flexDirection: 'row',
    backgroundColor: Colors.white,
    marginHorizontal: 16,
    borderRadius: 8,
    padding: 4,
    marginBottom: 16,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  tab: {
    flex: 1,
    paddingVertical: 8,
    alignItems: 'center',
    borderRadius: 6,
  },
  activeTab: {
    backgroundColor: Colors.primary,
  },
  tabText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textSecondary,
  },
  activeTabText: {
    color: Colors.white,
  },
  orderActions: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
    marginTop: 12,
    paddingTop: 12,
    borderTopWidth: 1,
    borderTopColor: Colors.background,
  },
  ratingContainer: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
  },
  ratingText: {
    fontSize: 14,
    fontWeight: '600',
    color: Colors.textPrimary,
  },
  rateButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    borderWidth: 1,
    borderColor: Colors.primaryOrange,
  },
  rateButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.primaryOrange,
  },
  reorderButton: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 6,
    backgroundColor: Colors.primary,
  },
  reorderButtonText: {
    fontSize: 12,
    fontWeight: '600',
    color: Colors.white,
  },
});