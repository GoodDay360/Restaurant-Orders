<script setup lang="ts">
/*
 * ItemCard
 * One menu item on the order page. Clicking the image or name emits `open`
 * (the parent shows ItemDetailDialog); the Add button emits `add`.
 */
import type { OrderItem } from '@/types';

defineProps<{
  orderItem: OrderItem
}>()

const emit = defineEmits<{
  add: []
  open: []
}>()
</script>

<template>
  
  <div
    class="
      min-w-[200px] h-fit
      bg-surface rounded-md gap-0 overflow-clip
      shadow-[0_1px_4px_rgba(0,0,0,0.16)]
    "
  >
    <a
      href="#"
      class="block"
      :aria-label="`View ${orderItem.name}`"
      @click.prevent="emit('open')"
    >
      <v-img :src="orderItem.image" cover
        class="flex-1 w-full h-[175px]"
      />
    </a>
    <div
      class="flex flex-col p-2.5 gap-2.5"
    >
      <a
        href="#"
        class="block text-primary-text no-underline"
        @click.prevent="emit('open')"
      >
        <h3 class="text-primary-text m-0">{{ orderItem.name }}</h3>
      </a>
      <div
        class="flex flex-row w-full justify-between items-center"
      >
        <p class="text-primary-text text-[1.25rem] m-0">{{ orderItem.price.toLocaleString('en-US') }}៛</p>
        <v-btn color="accent" @click="emit('add')">Add</v-btn>
      </div>
      
    </div>
  </div>
</template>