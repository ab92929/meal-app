import React, { useState, useEffect } from 'react';
import {
  View,
  Text,
  StyleSheet,
  ScrollView,
  TouchableOpacity,
  SafeAreaView,
  Animated,
  Alert,
} from 'react-native';
import { Stack, useLocalSearchParams, router } from 'expo-router';
import {
  ArrowLeft,
  MapPin,
  Clock,
  CheckCircle,
  Phone,
  MessageCircle,
} from 'lucide-react-native';
import { Colors } from '@/constants/colors';
import { useLocationService } from '@/hooks/location-service';
import MapView from '@/components/MapView';
import LocationSharingToggle from '@/components/LocationSharingToggle';
import { LocationCoordinates } from '@/types/order';

const mockOrder = {
  id: '1',
  restaurantName: 'Karachi Biryani House',
  restaurantPhone: '+92 300 1234567',
  items: [
    { name: 'Chicken Biryani', quantity: 2, price: 450 },
    { name: 'Chicken Karahi', quantity: 1, price: 800 },
  ],
  totalAmount: 1700,
  deliveryFee: 50,
  status: 'on_the_way' as const,
  estimatedTime: '15-20 min',
  orderTime: '2:30 PM',
  deliveryAddress: 'House 123, Street 5, DHA Phase 2, Karachi',
  riderName: 'Muhammad Ali',
  riderPhone: '+92 301 9876543',
  riderLocation: { latitude: 24.8607, longitude: 67.0011 },
};

const orderSteps = [
  { id: 'confirmed', title: 'Order Confirmed', subtitle: 'Restaurant received your order' },
  { id: 'preparing', title: 'Preparing', subtitle: 'Your food is being prepared' },
  { id: 'picked_up', title: 'Picked Up', subtitle: 'Rider picked up your order' },
  { id: 'on_the_way', title: 'On the Way', subtitle: 'Rider is heading to you' },
  { id: 'delivered', title: 'Delivered', subtitle: 'Order delivered successfully' },
];

export default function OrderTrackingScreen() {
  const { orderId } = useLocalSearchParams<{ orderId: string }>();
  const [currentStep, setCurrentStep] = useState(3); // on_the_way
  const [animatedValue] = useState(new Animated.Value(0));
  const [customerLocationSharing, setCustomerLocationSharing] = useState(false);
  const [isLocationLoading, setIsLocationLoading] = useState(false);
  
  const locationService = useLocationService();

  // Mock locations for demo
  const restaurantLocation: LocationCoordinates = {
    latitude: 24.8615,
    longitude: 67.0099,
    timestamp: Date.now(),
  };

  const riderLocation: LocationCoordinates = {
    latitude: 24.8607,
    longitude: 67.0011,
    timestamp: Date.now(),
  };

  useEffect(() => {
    Animated.timing(animatedValue, {
      toValue: 1,
      duration: 1000,
      useNativeDriver: true,
    }).start();
  }, [animatedValue]);

  const getStepStatus = (stepIndex: number) => {
    if (stepIndex < currentStep) return 'completed';
    if (stepIndex === currentStep) return 'active';
    return 'pending';
  };

  const handleCallRestaurant = () => {
    console.log('Calling restaurant:', mockOrder.restaurantPhone);
  };

  const handleCallRider = () => {
    console.log('Calling rider:', mockOrder.riderPhone);
  };

  const handleMessageRider = () => {
    console.log('Messaging rider');
  };

  const handleLocationSharingToggle = async (enabled: boolean) => {
    setIsLocationLoading(true);
    try {
      if (enabled) {
        const success = await locationService.startLocationSharing();
        if (success) {
          setCustomerLocationSharing(true);
          console.log('Location sharing enabled for customer');
        } else {
          Alert.alert(
            'Location Permission Required',
            'Please enable location permissions to share your location with the rider.',
            [{ text: 'OK' }]
          );
        }
      } else {
        locationService.stopLocationSharing();
        setCustomerLocationSharing(false);
        console.log('Location sharing disabled for customer');
      }
    } catch (error) {
      console.error('Error toggling location sharing:', error);
      Alert.alert('Error', 'Failed to update location sharing settings');
    } finally {
      setIsLocationLoading(false);
    }
  };

  return (
    <SafeAreaView style={styles.container}>
      <Stack.Screen options={{ headerShown: false }} />
      
      <View style={styles.header}>
        <TouchableOpacity style={styles.backButton} onPress={() => router.back()}>
          <ArrowLeft size={24} color={Colors.textPrimary} />
        </TouchableOpacity>
        <Text style={styles.headerTitle}>Track Order</Text>
        <View style={{ width: 24 }} />
      </View>

      <ScrollView style={styles.content} showsVerticalScrollIndicator={false}>
        <View style={styles.estimatedTimeCard}>
          <Clock size={24} color={Colors.primary} />
          <View style={styles.timeInfo}>
            <Text style={styles.estimatedTime}>{mockOrder.estimatedTime}</Text>
            <Text style={styles.timeLabel}>Estimated delivery time</Text>
          </View>
        </View>

        {/* Live Location Map */}
        {currentStep >= 3 && (
          <View style={styles.mapSection}>
            <Text style={styles.sectionTitle}>Live Tracking</Text>
            <MapView
              customerLocation={customerLocationSharing && locationService.location ? locationService.location : undefined}
              riderLocation={riderLocation}
              restaurantLocation={restaurantLocation}
              showCustomer={customerLocationSharing}
              showRider={true}
              showRestaurant={true}
              style={styles.mapContainer}
            />
          </View>
        )}

        {/* Location Sharing Toggle */}
        {currentStep >= 3 && (
          <View style={styles.locationSharingSection}>
            <LocationSharingToggle
              isEnabled={customerLocationSharing}
              isLoading={isLocationLoading}
              onToggle={handleLocationSharingToggle}
              title="Share Your Location"
              description="Help your rider find you faster by sharing your live location"
              userType="customer"
            />
          </View>
        )}

        <View style={styles.trackingSection}>
          <Text style={styles.sectionTitle}>Order Status</Text>
          
          {orderSteps.map((step, index) => {
            const status = getStepStatus(index);
            return (
              <View key={step.id} style={styles.stepContainer}>
                <View style={styles.stepIndicator}>
                  <View style={[
                    styles.stepCircle,
                    status === 'completed' && styles.completedCircle,
                    status === 'active' && styles.activeCircle,
                  ]}>
                    {status === 'completed' && (
                      <CheckCircle size={16} color={Colors.white} />
                    )}
                    {status === 'active' && (
                      <View style={styles.activeIndicator} />
                    )}
                  </View>
                  {index < orderSteps.length - 1 && (
                    <View style={[
                      styles.stepLine,
                      status === 'completed' && styles.completedLine,
                    ]} />
                  )}
                </View>
                
                <View style={styles.stepContent}>
                  <Text style={[
                    styles.stepTitle,
                    status === 'active' && styles.activeStepTitle,
                  ]}>
                    {step.title}
                  </Text>
                  <Text style={styles.stepSubtitle}>{step.subtitle}</Text>
                  {status === 'active' && step.id === 'on_the_way' && (
                    <Text style={styles.riderInfo}>Rider: {mockOrder.riderName}</Text>
                  )}
                </View>
              </View>
            );
          })}
        </View>

        <View style={styles.deliverySection}>
          <Text style={styles.sectionTitle}>Delivery Address</Text>
          <View style={styles.addressCard}>
            <MapPin size={20} color={Colors.primary} />
            <Text style={styles.addressText}>{mockOrder.deliveryAddress}</Text>
          </View>
        </View>

        <View style={styles.orderSection}>
          <Text style={styles.sectionTitle}>Order Details</Text>
          <View style={styles.orderCard}>
            <Text style={styles.restaurantName}>{mockOrder.restaurantName}</Text>
            <Text style={styles.orderTime}>Ordered at {mockOrder.orderTime}</Text>
            
            {mockOrder.items.map((item, index) => (
              <View key={index} style={styles.orderItem}>
                <Text style={styles.itemName}>
                  {item.quantity}x {item.name}
                </Text>
                <Text style={styles.itemPrice}>Rs. {item.price * item.quantity}</Text>
              </View>
            ))}
            
            <View style={styles.orderDivider} />
            
            <View style={styles.orderItem}>
              <Text style={styles.itemName}>Subtotal</Text>
              <Text style={styles.itemPrice}>Rs. {mockOrder.totalAmount}</Text>
            </View>
            
            <View style={styles.orderItem}>
              <Text style={styles.itemName}>Delivery Fee</Text>
              <Text style={styles.itemPrice}>Rs. {mockOrder.deliveryFee}</Text>
            </View>
            
            <View style={[styles.orderItem, styles.totalItem]}>
              <Text style={styles.totalLabel}>Total</Text>
              <Text style={styles.totalValue}>Rs. {mockOrder.totalAmount + mockOrder.deliveryFee}</Text>
            </View>
          </View>
        </View>

        {currentStep >= 2 && (
          <View style={styles.contactSection}>
            <Text style={styles.sectionTitle}>Contact</Text>
            
            <TouchableOpacity style={styles.contactButton} onPress={handleCallRestaurant}>
              <Phone size={20} color={Colors.primary} />
              <Text style={styles.contactText}>Call Restaurant</Text>
            </TouchableOpacity>
            
            {currentStep >= 3 && (
              <>
                <TouchableOpacity style={styles.contactButton} onPress={handleCallRider}>
                  <Phone size={20} color={Colors.primary} />
                  <Text style={styles.contactText}>Call Rider</Text>
                </TouchableOpacity>
                
                <TouchableOpacity style={styles.contactButton} onPress={handleMessageRider}>
                  <MessageCircle size={20} color={Colors.primary} />
                  <Text style={styles.contactText}>Message Rider</Text>
                </TouchableOpacity>
              </>
            )}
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
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    paddingHorizontal: 16,
    paddingVertical: 16,
    backgroundColor: Colors.white,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  backButton: {
    padding: 4,
  },
  headerTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  content: {
    flex: 1,
  },
  estimatedTimeCard: {
    backgroundColor: Colors.white,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 20,
    marginTop: 16,
    marginHorizontal: 16,
    borderRadius: 12,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  timeInfo: {
    marginLeft: 16,
  },
  estimatedTime: {
    fontSize: 24,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  timeLabel: {
    fontSize: 14,
    color: Colors.textSecondary,
    marginTop: 4,
  },
  trackingSection: {
    backgroundColor: Colors.white,
    marginTop: 16,
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  sectionTitle: {
    fontSize: 18,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 16,
  },
  stepContainer: {
    flexDirection: 'row',
    marginBottom: 16,
  },
  stepIndicator: {
    alignItems: 'center',
    marginRight: 16,
  },
  stepCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    backgroundColor: Colors.background,
    borderWidth: 2,
    borderColor: Colors.textSecondary,
    justifyContent: 'center',
    alignItems: 'center',
  },
  completedCircle: {
    backgroundColor: Colors.primary,
    borderColor: Colors.primary,
  },
  activeCircle: {
    borderColor: Colors.primary,
    backgroundColor: Colors.white,
  },
  activeIndicator: {
    width: 8,
    height: 8,
    borderRadius: 4,
    backgroundColor: Colors.primary,
  },
  stepLine: {
    width: 2,
    height: 40,
    backgroundColor: Colors.background,
    marginTop: 4,
  },
  completedLine: {
    backgroundColor: Colors.primary,
  },
  stepContent: {
    flex: 1,
    paddingTop: 2,
  },
  stepTitle: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.textSecondary,
    marginBottom: 4,
  },
  activeStepTitle: {
    color: Colors.textPrimary,
  },
  stepSubtitle: {
    fontSize: 14,
    color: Colors.textSecondary,
  },
  riderInfo: {
    fontSize: 14,
    color: Colors.primary,
    fontWeight: '600',
    marginTop: 4,
  },
  deliverySection: {
    backgroundColor: Colors.white,
    marginTop: 16,
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  addressCard: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    gap: 12,
  },
  addressText: {
    flex: 1,
    fontSize: 14,
    color: Colors.textPrimary,
    lineHeight: 20,
  },
  orderSection: {
    backgroundColor: Colors.white,
    marginTop: 16,
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  orderCard: {
    backgroundColor: Colors.background,
    borderRadius: 8,
    padding: 16,
  },
  restaurantName: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
    marginBottom: 4,
  },
  orderTime: {
    fontSize: 12,
    color: Colors.textSecondary,
    marginBottom: 16,
  },
  orderItem: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    marginBottom: 8,
  },
  itemName: {
    fontSize: 14,
    color: Colors.textPrimary,
    flex: 1,
  },
  itemPrice: {
    fontSize: 14,
    fontWeight: '500',
    color: Colors.textPrimary,
  },
  orderDivider: {
    height: 1,
    backgroundColor: Colors.white,
    marginVertical: 12,
  },
  totalItem: {
    marginTop: 8,
    paddingTop: 8,
    borderTopWidth: 1,
    borderTopColor: Colors.white,
  },
  totalLabel: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.textPrimary,
  },
  totalValue: {
    fontSize: 16,
    fontWeight: 'bold',
    color: Colors.primary,
  },
  contactSection: {
    backgroundColor: Colors.white,
    marginTop: 16,
    marginHorizontal: 16,
    marginBottom: 32,
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  contactButton: {
    flexDirection: 'row',
    alignItems: 'center',
    backgroundColor: Colors.background,
    padding: 16,
    borderRadius: 8,
    marginBottom: 12,
    gap: 12,
  },
  contactText: {
    fontSize: 16,
    fontWeight: '600',
    color: Colors.primary,
  },
  mapSection: {
    backgroundColor: Colors.white,
    marginTop: 16,
    marginHorizontal: 16,
    borderRadius: 12,
    padding: 20,
    elevation: 2,
    shadowColor: '#000',
    shadowOffset: { width: 0, height: 1 },
    shadowOpacity: 0.1,
    shadowRadius: 2,
  },
  mapContainer: {
    height: 250,
    borderRadius: 8,
    overflow: 'hidden',
  },
  locationSharingSection: {
    marginTop: 16,
    marginHorizontal: 16,
  },
});