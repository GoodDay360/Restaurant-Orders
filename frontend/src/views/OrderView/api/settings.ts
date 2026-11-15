
import type { Settings } from "@/types";

export async function GetSettings(): Promise<Settings>{

  const res = await fetch('/mocks/settings.json')
  if (!res.ok) throw new Error('Failed to load settings')
  return res.json()
}
