
import type { Category, OrderItem } from "@/types";

// Mock server search: pretends the server does the filtering.
export async function GetOrderItem(keyword: string, category?: Category | ''): Promise<OrderItem[]>{

  const res = await fetch('/mocks/order-items.json')
  if (!res.ok) throw new Error('Failed to load order items')
  const data: OrderItem[] = await res.json()

  // Fake network delay so the loading state is visible
  await new Promise((resolve)=> setTimeout(resolve, 500))

  const byCategory = category ? data.filter((item)=> item.category === category) : data

  const search = keyword.trim().toLowerCase()
  if (!search) return byCategory
  return byCategory.filter((item)=>
    item.name.toLowerCase().includes(search) ||
    item.price.toString().includes(search.replaceAll(',', '')) ||
    item.id.toString().includes(search)
  )
}
