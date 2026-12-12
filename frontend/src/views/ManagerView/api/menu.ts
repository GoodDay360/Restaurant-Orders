import type { OrderItem } from '@/types'

// Mock manager menu endpoint: returns every item, including hidden ones.
export async function GetMenuItems(): Promise<OrderItem[]> {
  const res = await fetch('/mocks/order-items.json')
  if (!res.ok) throw new Error('Failed to load menu items')

  // Small fake delay so the loading state is visible.
  await new Promise((resolve) => setTimeout(resolve, 300))
  return res.json()
}
