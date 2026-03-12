import { create } from 'zustand';
import { persist, createJSONStorage } from 'zustand/middleware';
import AsyncStorage from '@react-native-async-storage/async-storage';

export interface CartItem {
  id: string;
  title: string;
  price: number;
  image: any;
  size: string;
  quantity: number;
  subtitle?: string;
}

interface AppState {
  // Auth State
  user: any | null;
  isAuthenticated: boolean;
  setUser: (user: any) => void;
  logout: () => void;
  
  // Cart State
  cart: CartItem[];
  addToCart: (item: CartItem) => void;
  removeFromCart: (itemId: string, size: string) => void;
  updateQuantity: (itemId: string, size: string, quantity: number) => void;
  clearCart: () => void;
  getCartTotal: () => number;

  // Wishlist State
  wishlist: CartItem[]; // Reusing CartItem structure for simplicitly
  toggleWishlist: (item: CartItem) => void;
  isInWishlist: (itemId: string) => boolean;
}

export const useStore = create<AppState>()(
  persist(
    (set, get) => ({
      // Auth implementation
      user: null,
      isAuthenticated: false,
      setUser: (user) => set({ user, isAuthenticated: !!user }),
      logout: () => set({ user: null, isAuthenticated: false, cart: [], wishlist: [] }), // Clear cart and wishlist on logout

      // Cart implementation
      cart: [],
      addToCart: (newItem) => set((state) => {
        const existingItemIndex = state.cart.findIndex(
          (item) => item.id === newItem.id && item.size === newItem.size
        );
        
        if (existingItemIndex >= 0) {
          const updatedCart = [...state.cart];
          updatedCart[existingItemIndex].quantity += newItem.quantity;
          return { cart: updatedCart };
        }
        return { cart: [...state.cart, newItem] };
      }),
      removeFromCart: (itemId, size) => set((state) => ({
        cart: state.cart.filter((item) => !(item.id === itemId && item.size === size))
      })),
      updateQuantity: (itemId, size, quantity) => set((state) => {
        if (quantity <= 0) {
          return { cart: state.cart.filter((item) => !(item.id === itemId && item.size === size)) };
        }
        return {
          cart: state.cart.map((item) => 
            (item.id === itemId && item.size === size) ? { ...item, quantity } : item
          )
        };
      }),
      clearCart: () => set({ cart: [] }),
      getCartTotal: () => {
        return get().cart.reduce((total, item) => total + (item.price * item.quantity), 0);
      },

      // Wishlist implementation
      wishlist: [],
      toggleWishlist: (newItem) => set((state) => {
        const index = state.wishlist.findIndex((item) => item.id === newItem.id);
        if (index >= 0) {
          return { wishlist: state.wishlist.filter((item) => item.id !== newItem.id) };
        }
        return { wishlist: [...state.wishlist, newItem] };
      }),
      isInWishlist: (itemId) => {
        return get().wishlist.some((item) => item.id === itemId);
      }
    }),
    {
      name: 'coffeeshop-storage', // name of the item in the storage (must be unique)
      storage: createJSONStorage(() => AsyncStorage), // Use React Native async storage
      partialize: (state) => ({ user: state.user, isAuthenticated: state.isAuthenticated, cart: state.cart, wishlist: state.wishlist }), // Save auth, cart, wishlist across reloads
    }
  )
);
