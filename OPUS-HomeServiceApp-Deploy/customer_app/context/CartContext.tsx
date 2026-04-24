import React, { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { ImageSourcePropType } from 'react-native'; // ✅ Added for proper image typing
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useAuth } from './AuthContext';

export interface CartItem {
  id: string;
  title: string;
  description: string;
  price: string;
  time: string;
  image: ImageSourcePropType; // ✅ Fixed type for image
  imageUri?: string; // Optional normalized string URI if available
  category: string;
  quantity: number;
  bookingDate?: string;
  bookingTime?: string;
  // Lab-specific properties
  labId?: string;
  labName?: string;
  labRating?: number;
  labReviews?: number;
}

interface CartContextType {
  cartItems: CartItem[];
  addToCart: (item: Omit<CartItem, 'quantity'>) => void;
  removeFromCart: (id: string) => void;
  updateQuantity: (id: string, quantity: number) => void;
  clearCart: () => void;
  getTotalItems: () => number;
  getTotalPrice: () => number;
  saveCartToStorage: () => Promise<void>;
  loadCartFromStorage: () => Promise<void>;
}

const CartContext = createContext<CartContextType | undefined>(undefined);

export const useCart = () => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const { user } = useAuth();

  const addToCart = (item: Omit<CartItem, 'quantity'>) => {
    setCartItems(prevItems => {
      const existingItem = prevItems.find(cartItem => cartItem.id === item.id);
      
      if (existingItem) {
        return prevItems.map(cartItem =>
          cartItem.id === item.id
            ? { ...cartItem, quantity: cartItem.quantity + 1 }
            : cartItem
        );
      } else {
        return [...prevItems, { ...item, quantity: 1 }];
      }
    });
  };

  const removeFromCart = (id: string) => {
    setCartItems(prevItems => prevItems.filter(item => item.id !== id));
  };

  const updateQuantity = (id: string, quantity: number) => {
    if (quantity <= 0) {
      removeFromCart(id);
      return;
    }
    
    setCartItems(prevItems =>
      prevItems.map(item =>
        item.id === id ? { ...item, quantity } : item
      )
    );
  };

  const clearCart = async () => {
    setCartItems([]);
    if (user) {
      try {
        const cartKey = `cart_${user.id}`;
        await AsyncStorage.removeItem(cartKey);
      } catch (error) {
        console.error('Error clearing cart from storage:', error);
      }
    }
  };

  const getTotalItems = () => {
    return cartItems.reduce((total, item) => total + item.quantity, 0);
  };

  const getTotalPrice = () => {
    return cartItems.reduce((total, item) => {
      const raw = typeof item.price === 'string' ? item.price : String(item.price ?? '');
      const numeric = parseInt(String(raw).replace(/[^\d]/g, ''), 10);
      const price = Number.isFinite(numeric) ? numeric : 0;
      const qty = Number.isFinite(item.quantity) ? item.quantity : 0;
      return total + price * qty;
    }, 0);
  };

  // Cart persistence functions
  const saveCartToStorage = async () => {
    if (!user) return;
    
    try {
      const cartKey = `cart_${user.id}`;
      await AsyncStorage.setItem(cartKey, JSON.stringify(cartItems));
    } catch (error) {
      console.error('Error saving cart to storage:', error);
    }
  };

  const loadCartFromStorage = async () => {
    if (!user) return;
    
    try {
      const cartKey = `cart_${user.id}`;
      const savedCart = await AsyncStorage.getItem(cartKey);
      if (savedCart) {
        const parsedCart = JSON.parse(savedCart);
        setCartItems(parsedCart);
      }
    } catch (error) {
      console.error('Error loading cart from storage:', error);
    }
  };

  // Save cart whenever cartItems change (for logged-in users)
  useEffect(() => {
    if (user && cartItems.length > 0) {
      saveCartToStorage();
    }
  }, [cartItems, user]);

  // Load cart when user logs in or when user becomes available
  useEffect(() => {
    if (user) {
      loadCartFromStorage();
    } else {
      // Clear cart when user logs out
      setCartItems([]);
    }
  }, [user]);

  // Additional effect to ensure cart is loaded on app restart
  useEffect(() => {
    const loadCartOnAppStart = async () => {
      // Load immediately without delay
      if (user) {
        await loadCartFromStorage();
      }
    };
    
    loadCartOnAppStart();
  }, []); // Run once on mount

  const value: CartContextType = {
    cartItems,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    getTotalItems,
    getTotalPrice,
    saveCartToStorage,
    loadCartFromStorage,
  };

  return (
    <CartContext.Provider value={value}>
      {children}
    </CartContext.Provider>
  );
};