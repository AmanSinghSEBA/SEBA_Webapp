import { beforeEach, describe, expect, it } from 'vitest'
import { BEST_SELLER_PRODUCTS } from '@/data/storefront'
import { useCartStore } from '@/stores/cart-store'

describe('useCartStore', () => {
  beforeEach(() => {
    useCartStore.setState({ items: [] })
  })

  it('adds a new product and increments quantity on duplicate add', () => {
    const product = BEST_SELLER_PRODUCTS[0]

    useCartStore.getState().addItem(product)
    expect(useCartStore.getState().items).toHaveLength(1)
    expect(useCartStore.getState().items[0].quantity).toBe(1)

    useCartStore.getState().addItem(product)
    expect(useCartStore.getState().items).toHaveLength(1)
    expect(useCartStore.getState().items[0].quantity).toBe(2)
  })

  it('updates quantity and removes item when quantity drops to zero', () => {
    const product = BEST_SELLER_PRODUCTS[1]

    useCartStore.getState().addItem(product)
    useCartStore.getState().updateQuantity(product.id, 1)
    expect(useCartStore.getState().items[0].quantity).toBe(2)

    useCartStore.getState().updateQuantity(product.id, -2)
    expect(useCartStore.getState().items).toHaveLength(0)
  })

  it('removes a specific item cleanly', () => {
    useCartStore.getState().addItem(BEST_SELLER_PRODUCTS[0])
    useCartStore.getState().addItem(BEST_SELLER_PRODUCTS[1])
    useCartStore.getState().removeItem(BEST_SELLER_PRODUCTS[0].id)

    expect(useCartStore.getState().items).toHaveLength(1)
    expect(useCartStore.getState().items[0].product.id).toBe(
      BEST_SELLER_PRODUCTS[1].id
    )
  })
})
