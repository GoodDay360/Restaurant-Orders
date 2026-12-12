<script setup lang="ts">
/*
 * ItemDetailDialog
 * Popup shown when the waiter clicks an item in the menu. It shows the image,
 * name, price and the default Khmer note, and lets the waiter add the item to
 * the current order instead of navigating to a separate page.
 */
import type { OrderItem } from '@/types'

defineProps<{
  item: OrderItem | null
  modelValue: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  add: []
}>()
</script>

<template>
  <v-dialog
    :model-value="modelValue"
    max-width="760"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <v-card
      v-if="item"
      class="overflow-hidden"
      rounded="lg"
    >
      <div class="flex flex-col md:flex-row">
        <div
          class="
            h-[240px] w-full shrink-0 bg-primary
            md:h-auto md:min-h-[320px] md:w-[45%]
          "
        >
          <v-img
            :src="item.image"
            cover
            class="h-full w-full"
          />
        </div>

        <div class="flex flex-1 flex-col gap-4 p-6">
          <div>
            <h2 class="m-0 text-2xl font-bold text-secondary">{{ item.name }}</h2>
            <p class="mt-2 mb-0 text-2xl font-semibold text-accent">
              {{ item.price.toLocaleString('en-US') }}៛
            </p>
          </div>

          <div class="rounded-lg bg-primary/60 px-3.5 py-3">
            <p class="m-0 mb-2 text-[13px] font-semibold text-secondary">
              Default Note
            </p>
            <div class="flex flex-col gap-1 text-[13.5px] leading-relaxed text-secondary/80">
              <span>ស្ករ៖ ធម្មតា</span>
              <span>អំបិល៖ ធម្មតា</span>
              <span>ប៊ីចេង៖ ធម្មតា</span>
            </div>
          </div>

          <p class="m-0 text-sm leading-relaxed text-secondary/70">
            Add this item to the current order.
          </p>

          <div class="mt-auto flex flex-wrap gap-2">
            <v-btn
              color="accent"
              @click="emit('add')"
            >
              Add to order
            </v-btn>
            <v-btn
              color="secondary"
              variant="outlined"
              @click="emit('update:modelValue', false)"
            >
              Close
            </v-btn>
          </div>
        </div>
      </div>
    </v-card>
  </v-dialog>
</template>
