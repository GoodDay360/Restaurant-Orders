<script setup lang="ts">
/*
 * ManagerMenuPanel
 *
 * Lists every menu item with its Khmer category and price. The switch hides
 * or shows an item on the waiter menu. This is a prototype: the change lives
 * only in memory and resets on refresh (the real API comes in M3).
 */
import { onMounted, ref } from 'vue'
import type { OrderItem } from '@/types'
import { Categories } from '@/views/OrderView/categories'
import { GetMenuItems } from '../api/menu'
import AddMenuItemDialog from './AddMenuItemDialog.vue'

const Items = ref<OrderItem[]>([])
const Loading = ref(true)
const ErrorMessage = ref('')
const AddOpen = ref(false)

onMounted(async () => {
  try {
    Items.value = await GetMenuItems()
  } catch {
    ErrorMessage.value = 'Failed to load menu items'
  } finally {
    Loading.value = false
  }
})

function CategoryLabel(category: string) {
  return Categories.find((option) => option.key === category)?.label ?? category
}

function AddItem(item: Omit<OrderItem, 'id'>) {
  const nextId =
    Items.value.reduce((max, current) => Math.max(max, current.id), 0) + 1
  Items.value.push({ id: nextId, ...item })
}
</script>

<template>
  <section
    class="
      overflow-hidden rounded-md border border-secondary/10 bg-surface
      shadow-[0_1px_4px_rgba(0,0,0,0.06)]
    "
  >
    <header class="flex items-center justify-between gap-4 border-b border-secondary/10 px-4 py-3">
      <div>
        <h3 class="m-0 text-lg font-bold text-secondary">Menu items</h3>
        <p class="mt-0.5 mb-0 text-xs text-secondary/60">
          Show or hide a dish on the waiter menu.
        </p>
      </div>
      <div class="flex shrink-0 items-center gap-2">
        <span
          v-if="!Loading && !ErrorMessage"
          class="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-secondary"
        >
          {{ Items.length }} items
        </span>
        <v-btn
          class="font-weight-bold"
          color="accent"
          prepend-icon="mdi-plus"
          rounded="lg"
          size="small"
          @click="AddOpen = true"
        >
          Add item
        </v-btn>
      </div>
    </header>

    <div
      v-if="Loading"
      class="flex justify-center p-10"
    >
      <v-progress-circular indeterminate color="secondary" />
    </div>

    <p
      v-else-if="ErrorMessage"
      class="m-0 p-10 text-center text-error"
    >
      {{ ErrorMessage }}
    </p>

    <div
      v-else
      class="divide-y divide-secondary/10"
    >
      <div
        v-for="item in Items"
        :key="item.id"
        class="flex items-center gap-3 px-4 py-3"
      >
        <img
          :src="item.image"
          :alt="item.name"
          class="h-12 w-12 shrink-0 rounded-md object-cover"
        />
        <div class="min-w-0 flex-1">
          <p class="m-0 truncate text-sm font-semibold text-secondary">
            {{ item.name }}
          </p>
          <p class="m-0 text-xs text-secondary/60">
            {{ CategoryLabel(item.category) }}
          </p>
        </div>
        <p class="m-0 shrink-0 text-sm font-semibold text-secondary">
          {{ item.price.toLocaleString('en-US') }}៛
        </p>
        <v-switch
          v-model="item.available"
          :aria-label="`Show ${item.name} on the menu`"
          color="success"
          density="compact"
          hide-details
          inset
        />
      </div>
    </div>

    <p class="m-0 border-t border-secondary/10 px-4 py-2.5 text-xs text-secondary/50">
      Prototype: changes are local and reset on refresh.
    </p>

    <add-menu-item-dialog
      v-model="AddOpen"
      @save="AddItem"
    />
  </section>
</template>
