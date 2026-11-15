export interface OrderItem{
  id: number,
  name: string,
  price: number,
  image: string
}

export interface OrderItemQueue{
  id: number,
  table: number,
  name: string,
  image: string,
  amount: number,
  ready: number,
  note: string
}

export type Role = 'waiter' | 'kitchen'

export interface User {
  id: number,
  name: string,
  email: string,
  password: string,
  role: Role
}

export interface Settings{
  tax: number,
  discount: number
}
