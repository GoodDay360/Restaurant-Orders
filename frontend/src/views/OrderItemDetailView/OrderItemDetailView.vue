<script setup lang="ts">
import type { OrderItem } from '@/types.ts';
import { nextTick, onMounted, ref } from 'vue';
import AOS from 'aos';
import { useRoute, useRouter } from 'vue-router';
import { GetOrderItemById } from './api/order_item.ts';
import { useOrderStore } from '@/stores/order';

const route = useRoute()
const router = useRouter()
const order = useOrderStore()

const Item = ref<OrderItem | null>(null)
const Loading = ref(true)
const ErrorMessage = ref('')

onMounted(async ()=>{
  const id = Number(route.params.id)

  if (!Number.isInteger(id) || id <= 0) {
    ErrorMessage.value = 'Invalid item id'
    Loading.value = false
    return
  }

  try {
    Item.value = await GetOrderItemById(id)
    if (!Item.value) ErrorMessage.value = 'Item not found'
  } catch {
    ErrorMessage.value = 'Failed to load item'
  } finally {
    Loading.value = false
    nextTick(() => AOS.refreshHard())
  }
})

function GoBack() {
  router.push({ name: 'order' })
}

function AddToOrder() {
  if (!Item.value) return
  order.AddItem(Item.value)
  router.push({ name: 'order' })
}
</script>

<template>
  <div
    class="
      w-full min-h-dvh
      flex flex-col items-center
      bg-primary
    "
  >
    <!-- Top Bar -->
    <div
      class="w-full bg-secondary px-5 flex flex-row items-center gap-5 justify-between"
    >
      <h2 class="text-secondary-text">Item Detail</h2>
      <v-icon-btn
        color="primary"
        icon="mdi-arrow-left"
        icon-color="primary-text"
        class="rounded-sm"
        @click="GoBack"
      />
    </div>

    <!-- Main -->
    <div
      class="flex flex-1 w-full items-center justify-center p-5"
    >
      <div
        v-if="Loading"
        class="flex justify-center"
      >
        <v-progress-circular indeterminate color="secondary"/>
      </div>

      <p
        v-else-if="ErrorMessage"
        class="text-error text-xl m-0"
      >{{ ErrorMessage }}</p>

      <div
        v-else-if="Item"
        class="
          flex flex-col md:flex-row
          bg-surface rounded-md overflow-hidden
          w-full max-w-[800px]
        "
        data-aos="zoom-in"
      >
        <v-img
          :src="Item.image"
          cover
          class="w-full md:w-1/2 h-[300px]"
        />
        <div
          class="flex flex-col flex-1 gap-5 p-5"
        >
          <h1 class="text-2xl m-0">{{ Item.name }}</h1>
          <p class="text-[1.75rem] m-0">{{ Item.price.toLocaleString('en-US') }}៛</p>

          <div class="flex flex-row gap-2.5 mt-auto">
            <v-btn color="accent" @click="AddToOrder">Add</v-btn>
            <v-btn variant="outlined" @click="GoBack">Back</v-btn>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
