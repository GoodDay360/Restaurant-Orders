import { computed, ref } from 'vue'
import { defineStore } from 'pinia'
import type { OrderItem, OrderLine } from '@/types'

export const useOrderStore = defineStore('order', () => {
  const Lines = ref<OrderLine[]>([])
  const Note = ref('')
  const Tax = ref(0)
  const Discount = ref(0)
  const DefaultsLoaded = ref(false)

  const Subtotal = computed(() =>
    Lines.value.reduce((sum, line) => sum + line.item.price * line.amount, 0)
  )
  const Total = computed(() =>
    Math.max(Subtotal.value + Tax.value - Discount.value, 0)
  )

  function AddItem(item: OrderItem) {
    const line = Lines.value.find((n) => n.item.id === item.id)
    if (line) line.amount++
    else Lines.value.push({ item, amount: 1 })
  }

  function Increase(itemId: number) {
    const line = Lines.value.find((n) => n.item.id === itemId)
    if (line) line.amount++
  }

  function Decrease(itemId: number) {
    const line = Lines.value.find((n) => n.item.id === itemId)
    if (!line) return
    if (line.amount > 1) line.amount--
    else RemoveItem(itemId)
  }

  function SetAmount(itemId: number, amount: number) {
    const line = Lines.value.find((n) => n.item.id === itemId)
    if (!line) return

    const nextAmount = Math.floor(amount)
    if (!Number.isFinite(nextAmount) || nextAmount < 1) {
      RemoveItem(itemId)
      return
    }
    line.amount = nextAmount
  }

  function RemoveItem(itemId: number) {
    Lines.value = Lines.value.filter((n) => n.item.id !== itemId)
  }

  function SetDefaults(tax: number, discount: number) {
    if (DefaultsLoaded.value) return
    Tax.value = tax
    Discount.value = discount
    DefaultsLoaded.value = true
  }

  function Clear() {
    Lines.value = []
    Note.value = ''
  }

  return {
    Lines,
    Note,
    Tax,
    Discount,
    Subtotal,
    Total,
    AddItem,
    Increase,
    Decrease,
    SetAmount,
    RemoveItem,
    SetDefaults,
    Clear,
  }
})
