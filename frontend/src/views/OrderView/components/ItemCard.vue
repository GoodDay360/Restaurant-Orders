<script setup lang="ts">
import type { OrderItem } from '@/types';

defineProps<{
  orderItem: OrderItem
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
    <v-img src="/order-items/item-1.jpg" cover
      class="flex-1 w-full h-[175px]"
    />    
    <div
      class="flex flex-col p-2.5 gap-2.5"
    >
      <h3 class="text-primary-text m-0">{{ orderItem.name }}</h3>
      <div
        class="flex flex-row w-full justify-between items-center"
      >
        <p class="text-primary-text text-[1.25rem] m-0">{{ orderItem.price.toLocaleString('en-US') }}៛</p>
        <v-btn color="accent">Add</v-btn>
      </div>
      
    </div>
  </div>
</template>