import createContextHook from '@nkzw/create-context-hook';
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useState, useEffect } from 'react';
import { CartItem } from '@/types/restaurant';

export const [CartProvider, useCart] = createContextHook(() => {
  const [items, setItems] = useState<CartItem[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    loadCart();
  }, []);

  const loadCart = async () => {
    try {
      const stored = await AsyncStorage.getItem('cart');
      if (stored) {
        setItems(JSON.parse(stored));
      }
    } catch (error) {
      console.error('Error loading cart:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const saveCart = async (cartItems: CartItem[]) => {
    try {
      await AsyncStorage.setItem('cart', JSON.stringify(cartItems));
    } catch (error) {
      console.error('Error saving cart:', error);
    }
  };

  const addItem = (item: CartItem) => {
    const existingIndex = items.findIndex(i => i.id === item.id && i.restaurantId === item.restaurantId);
    let newItems: CartItem[];
    
    if (existingIndex >= 0) {
      newItems = [...items];
      newItems[existingIndex].quantity += item.quantity;
    } else {
      // Clear cart if adding from different restaurant
      const differentRestaurant = items.length > 0 && items[0].restaurantId !== item.restaurantId;
      newItems = differentRestaurant ? [item] : [...items, item];
    }
    
    setItems(newItems);
    saveCart(newItems);
  };

  const updateQuantity = (itemId: string, quantity: number) => {
    if (quantity <= 0) {
      removeItem(itemId);
      return;
    }
    
    const newItems = items.map(item => 
      item.id === itemId ? { ...item, quantity } : item
    );
    setItems(newItems);
    saveCart(newItems);
  };

  const removeItem = (itemId: string) => {
    const newItems = items.filter(item => item.id !== itemId);
    setItems(newItems);
    saveCart(newItems);
  };

  const clearCart = () => {
    setItems([]);
    saveCart([]);
  };

  const totalItems = items.reduce((sum, item) => sum + item.quantity, 0);
  const totalAmount = items.reduce((sum, item) => sum + (item.price * item.quantity), 0);

  return {
    items,
    totalItems,
    totalAmount,
    isLoading,
    addItem,
    updateQuantity,
    removeItem,
    clearCart,
  };
});