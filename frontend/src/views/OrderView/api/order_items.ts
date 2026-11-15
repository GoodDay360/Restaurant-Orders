
import type { OrderItem } from "@/types";

// Mock server search: pretends the server does the filtering.
export async function GetOrderItem(keyword: string): Promise<OrderItem[]>{

  const res = await fetch('/mocks/order-items.json')
  if (!res.ok) throw new Error('Failed to load order items')
  const data: OrderItem[] = await res.json()

  // Fake network delay so the loading state is visible
  await new Promise((resolve)=> setTimeout(resolve, 500))

  const search = keyword.trim().toLowerCase()
  if (!search) return data
  return data.filter((item)=>
    item.name.toLowerCase().includes(search) ||
    item.price.toString().includes(search.replaceAll(',', '')) ||
    item.id.toString().includes(search)
  )
}