import { create } from 'zustand'
import type { CollectionCategory } from '@/data/storefront'

export interface StorefrontUiState {
  activeCollectionTab: CollectionCategory
  mobileMenuOpen: boolean
  searchOpen: boolean
  bagOpen: boolean
  setActiveCollectionTab: (tab: CollectionCategory) => void
  setMobileMenuOpen: (open: boolean) => void
  setSearchOpen: (open: boolean) => void
  setBagOpen: (open: boolean) => void
}

export const useStorefrontUiStore = create<StorefrontUiState>((set) => ({
  activeCollectionTab: 'all',
  mobileMenuOpen: false,
  searchOpen: false,
  bagOpen: false,
  setActiveCollectionTab: (activeCollectionTab) => set({ activeCollectionTab }),
  setMobileMenuOpen: (mobileMenuOpen) => set({ mobileMenuOpen }),
  setSearchOpen: (searchOpen) => set({ searchOpen }),
  setBagOpen: (bagOpen) => set({ bagOpen }),
}))
