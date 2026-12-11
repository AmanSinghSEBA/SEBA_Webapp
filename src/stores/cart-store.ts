import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { BagLineItem } from '@/components/storefront/storefront-header'
import { BEST_SELLER_PRODUCTS, type ProductItem } from '@/data/storefront'

export const INITIAL_BAG_ITEMS: readonly BagLineItem[] = [
  { product: BEST_SELLER_PRODUCTS[0], quantity: 1 },
  { product: BEST_SELLER_PRODUCTS[3], quantity: 1 },
]

export interface CartState {
  items: BagLineItem[]
  addItem: (product: ProductItem) => void
  updateQuantity: (productId: string, delta: number) => void
  removeItem: (productId: string) => void
  clearCart: () => void
}

export const useCartStore = create<CartState>()(
  persist(
    (set) => ({
      items: [...INITIAL_BAG_ITEMS],
      addItem: (product) =>
        set((state) => {
          const existing = state.items.find(
            (item) => item.product.id === product.id
          )
          if (existing) {
            return {
              items: state.items.map((item) =>
                item.product.id === product.id
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            }
          }
          return { items: [...state.items, { product, quantity: 1 }] }
        }),
      updateQuantity: (productId, delta) =>
        set((state) => ({
          items: state.items
            .map((item) =>
              item.product.id === productId
                ? { ...item, quantity: item.quantity + delta }
                : item
            )
            .filter((item) => item.quantity > 0),
        })),
      removeItem: (productId) =>
        set((state) => ({
          items: state.items.filter((item) => item.product.id !== productId),
        })),
      clearCart: () => set({ items: [] }),
    }),
    {
      name: 'seba-cart-storage',
    }
  )
)
