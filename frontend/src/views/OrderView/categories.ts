/*
 * Menu categories shared by the order page and the filter dialog.
 * The keys are stable values stored in the backend/mock data; the labels are
 * the Khmer text shown to the user (ready to be swapped for i18n later).
 */
import type { Category } from '@/types'

export interface CategoryOption {
  key: Category
  label: string
}

// Khmer labels for the menu categories.
export const Categories: CategoryOption[] = [
  { key: 'soup', label: 'សម្ល' },
  { key: 'dry', label: 'ម្ហូបស្ងួត' },
  { key: 'spicy', label: 'ហឹរ' },
  { key: 'fried', label: 'ឆា' },
  { key: 'steamed', label: 'ចំហុយ' },
  { key: 'drinks', label: 'ភេសជ្ជៈ' },
]

export function IsCategory(value: string): value is Category {
  return Categories.some((category) => category.key === value)
}
