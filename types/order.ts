import { CartItem } from './restaurant';

export interface LocationCoordinates {
  latitude: number;
  longitude: number;
  timestamp: number;
}

export interface LocationSharing {
  isEnabled: boolean;
  lastUpdated?: number;
  coordinates?: LocationCoordinates;
}

export interface Order {
  id: string;
  restaurantId: string;
  restaurantName: string;
  restaurantPhone?: string;
  items: CartItem[];
  totalAmount: number;
  deliveryFee: number;
  status: 'confirmed' | 'preparing' | 'picked_up' | 'on_the_way' | 'delivered';
  estimatedDeliveryTime: string;
  deliveryAddress: string;
  deliveryCoordinates?: LocationCoordinates;
  createdAt: string;
  riderId?: string;
  riderName?: string;
  riderPhone?: string;
  customerLocationSharing?: LocationSharing;
  riderLocationSharing?: LocationSharing;
}

export interface DeliveryAddress {
  id: string;
  label: string;
  address: string;
  latitude: number;
  longitude: number;
  isDefault: boolean;
}