import type { OrderItem } from "@/types";

export async function GetOrderItemById(id: number): Promise<OrderItem | null> {
  const res = await fetch('/mocks/order-items.json')
  if (!res.ok) throw new Error('Failed to load order items')

  const data: OrderItem[] = await res.json()
  return data.find((item) => item.id === id) ?? null
}
