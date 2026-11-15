import type { User } from "@/types";

export async function findUser(email: string, password: string): Promise<User | null> {
  const res = await fetch('/mocks/users.json')
  if (!res.ok) throw new Error('Failed to load users')

  const users: User[] = await res.json()
  return users.find((u) => u.email === email && u.password === password) ?? null
}
