import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { Product, CartItem } from '../types';

interface CartState {
  items: CartItem[];
  addItem: (product: Product, quantity: number) => void;
  removeItem: (productId: number) => void;
  updateQuantity: (productId: number, quantity: number) => void;
  toggleSelect: (productId: number) => void;
  toggleSelectAll: (selected: boolean) => void;
  removeSelected: () => void;
  clearCart: () => void;
  getTotalPrice: () => number;
  getSelectedTotalPrice: () => number;
  getTotalQuantity: () => number;
  getSelectedQuantity: () => number;
  isAllSelected: () => boolean;
}

export const useCartStore = create<CartState>()(
  persist(
    (set, get) => ({
      items: [],
      addItem: (product, quantity) => {
        set((state) => {
          const existingItem = state.items.find(
            (item) => item.productId === product.id
          );
          if (existingItem) {
            return {
              items: state.items.map((item) =>
                item.productId === product.id
                  ? { ...item, quantity: item.quantity + quantity }
                  : item
              ),
            };
          }
          const newItem: CartItem = {
            id: Date.now(),
            productId: product.id,
            product,
            quantity,
            selected: true,
          };
          return { items: [...state.items, newItem] };
        });
      },
      removeItem: (productId) => {
        set((state) => ({
          items: state.items.filter((item) => item.productId !== productId),
        }));
      },
      updateQuantity: (productId, quantity) => {
        set((state) => {
          if (quantity <= 0) {
            return {
              items: state.items.filter((item) => item.productId !== productId),
            };
          }
          return {
            items: state.items.map((item) =>
              item.productId === productId ? { ...item, quantity } : item
            ),
          };
        });
      },
      toggleSelect: (productId) => {
        set((state) => ({
          items: state.items.map((item) =>
            item.productId === productId
              ? { ...item, selected: !item.selected }
              : item
          ),
        }));
      },
      toggleSelectAll: (selected) => {
        set((state) => ({
          items: state.items.map((item) => ({ ...item, selected })),
        }));
      },
      removeSelected: () => {
        set((state) => ({
          items: state.items.filter((item) => !item.selected),
        }));
      },
      clearCart: () => set({ items: [] }),
      getTotalPrice: () => {
        const state = get();
        return state.items.reduce(
          (total, item) => total + item.product.price * item.quantity,
          0
        );
      },
      getSelectedTotalPrice: () => {
        const state = get();
        return state.items
          .filter((item) => item.selected)
          .reduce(
            (total, item) => total + item.product.price * item.quantity,
            0
          );
      },
      getTotalQuantity: () => {
        const state = get();
        return state.items.reduce((total, item) => total + item.quantity, 0);
      },
      getSelectedQuantity: () => {
        const state = get();
        return state.items
          .filter((item) => item.selected)
          .reduce((total, item) => total + item.quantity, 0);
      },
      isAllSelected: () => {
        const state = get();
        return state.items.length > 0 && state.items.every((item) => item.selected);
      },
    }),
    {
      name: 'cart-storage',
      partialize: (state) => ({
        items: state.items,
      }),
    }
  )
);
