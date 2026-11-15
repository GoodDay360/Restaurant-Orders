
import type { OrderItemQueue } from "@/types";

export async function GetOrderItemQueue(): Promise<OrderItemQueue[]>{

  const res = await fetch('/mocks/order-item-queue.json')
  if (!res.ok) throw new Error('Failed to load order item queue')
  return res.json()
}
