import { beforeEach, describe, expect, it } from 'vitest'
import { createPinia, setActivePinia } from 'pinia'
import { useOrderStore } from '@/stores/order'
import type { OrderItem } from '@/types'

const soup: OrderItem = {
  id: 1,
  name: 'Soup',
  price: 10000,
  image: '/order-items/item-1.jpg',
  category: 'soup',
  available: true,
}

describe('order store', () => {
  beforeEach(() => {
    setActivePinia(createPinia())
  })

  it('adds an item once and increases its amount on a second add', () => {
    const order = useOrderStore()

    order.AddItem(soup)
    order.AddItem(soup)

    expect(order.Lines).toHaveLength(1)
    expect(order.Lines[0]?.amount).toBe(2)
    expect(order.Subtotal).toBe(20000)
  })

  it('uses the default tax and discount in the total', () => {
    const order = useOrderStore()

    order.AddItem(soup)
    order.SetDefaults(1000, 500)

    expect(order.Total).toBe(10500)
  })

  it('removes the line when the amount goes below one', () => {
    const order = useOrderStore()

    order.AddItem(soup)
    order.Decrease(soup.id)
    expect(order.Lines).toHaveLength(0)

    order.AddItem(soup)
    order.SetAmount(soup.id, 0)
    expect(order.Lines).toHaveLength(0)
  })
})
