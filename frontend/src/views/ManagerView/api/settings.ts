import type { Settings } from '@/types'

// Mock settings endpoint used by the manager settings panel.
export async function GetManagerSettings(): Promise<Settings> {
  const res = await fetch('/mocks/settings.json')
  if (!res.ok) throw new Error('Failed to load settings')

  await new Promise((resolve) => setTimeout(resolve, 300))
  return res.json()
}
