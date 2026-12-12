<script setup lang="ts">
/*
 * FilterDialog
 * Popup used by the waiter to pick a menu category. The labels are Khmer and
 * the selected key ('soup', 'dry', ...) is sent back to OrderView, which
 * reloads the list and writes ?category= into the URL.
 */
import type { Category } from '@/types'
import { Categories } from '../categories'

defineProps<{
  modelValue: boolean
  selected: Category | ''
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  select: [value: Category | '']
}>()

const Options: { key: Category | ''; label: string }[] = [
  { key: '', label: 'ទាំងអស់' },
  ...Categories,
]
</script>

<template>
  <v-dialog
    :model-value="modelValue"
    max-width="460"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <v-card
      class="p-6"
      rounded="lg"
    >
      <div class="flex items-start justify-between gap-4">
        <div>
          <h3 class="m-0 text-lg font-bold text-secondary">Filter</h3>
          <p class="mt-1 mb-0 text-sm text-secondary/70">
            Select a category
          </p>
        </div>
        <v-btn
          aria-label="Close filter"
          color="secondary"
          icon="mdi-close"
          size="small"
          variant="text"
          @click="emit('update:modelValue', false)"
        />
      </div>

      <div class="mt-5 grid grid-cols-3 gap-2.5">
        <button
          v-for="option in Options"
          :key="option.key || 'all'"
          type="button"
          class="
            relative flex aspect-square cursor-pointer items-center justify-center
            rounded-xl border px-2 text-center text-sm font-medium transition-colors
          "
          :class="option.key === selected
            ? 'border-secondary bg-secondary text-white'
            : 'border-secondary/15 bg-primary/40 text-secondary hover:bg-primary/70'"
          @click="emit('select', option.key)"
        >
          <span class="px-1">{{ option.label }}</span>
          <v-icon
            v-if="option.key === selected"
            class="absolute top-2 right-2"
            icon="mdi-check"
            size="16"
          />
        </button>
      </div>
    </v-card>
  </v-dialog>
</template>
