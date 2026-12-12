import type { Role } from '@/types'

export interface StaffMember {
  id: number
  name: string
  email: string
  role: Role
}

interface MockUser extends StaffMember {
  password: string
}

// Mock staff endpoint: reads the same user list the login page uses and
// drops the password before returning it.
export async function GetStaff(): Promise<StaffMember[]> {
  const res = await fetch('/mocks/users.json')
  if (!res.ok) throw new Error('Failed to load staff')

  await new Promise((resolve) => setTimeout(resolve, 300))

  const users: MockUser[] = await res.json()
  return users.map(({ id, name, email, role }) => ({ id, name, email, role }))
}
