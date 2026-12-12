<script setup lang="ts">
/*
 * Kitchen queue page.
 * Loads the pending order lines and shows one at a time in a carousel.
 * A cook can mark one portion ready; when ready reaches amount the line
 * leaves the queue. Loading, error and empty states are handled here.
 */
import type { OrderItemQueue } from '@/types.ts';
import OrderItemQueueCard from './components/OrderItemQueueCard.vue';
import { nextTick, onMounted, ref } from 'vue';
import AOS from 'aos';
import { GetOrderItemQueue } from './api/order_item_queue.ts';
import LogoutButton from '@/components/LogoutButton.vue';

const OrderItemQueueData = ref<OrderItemQueue[]>([])
const CurrentSlide = ref(0)
const Loading = ref(true)
const ErrorMessage = ref('')

onMounted(async ()=>{
  try {
    OrderItemQueueData.value = await GetOrderItemQueue();
  } catch {
    ErrorMessage.value = 'Failed to load the order queue';
  } finally {
    Loading.value = false;
    nextTick(() => AOS.refreshHard())
  }
})

function ReadyOrderItem(item: OrderItemQueue){
  item.ready++;

  if (item.ready >= item.amount){
    OrderItemQueueData.value = OrderItemQueueData.value.filter((n)=> n.id !== item.id);

    // If we removed the last slide, go back one so the carousel isn't empty
    if (CurrentSlide.value >= OrderItemQueueData.value.length){
      CurrentSlide.value = Math.max(OrderItemQueueData.value.length - 1, 0);
    }
  }
}

</script>

<template>
  <div class="flex h-dvh w-full flex-col items-center bg-primary">
    <!-- Top bar -->
    <div class="flex w-full items-center justify-between gap-5 bg-secondary px-5 py-2.5">
      <div class="flex items-baseline gap-3">
        <h2 class="text-secondary-text">Order Queues</h2>
        <span
          v-if="!Loading && !ErrorMessage && OrderItemQueueData.length"
          class="text-sm text-secondary-text/60"
        >
          {{ CurrentSlide + 1 }} / {{ OrderItemQueueData.length }}
        </span>
      </div>
      <logout-button />
    </div>

    <!-- Loading -->
    <div
      v-if="Loading"
      class="m-auto flex flex-col items-center gap-3"
    >
      <v-progress-circular indeterminate color="secondary" />
      <p class="m-0 text-sm text-secondary/60">Loading queue...</p>
    </div>

    <!-- Error -->
    <div
      v-else-if="ErrorMessage"
      class="m-auto flex flex-col items-center gap-2 px-6 text-center"
    >
      <v-icon icon="mdi-alert-circle-outline" color="error" size="40" />
      <p class="m-0 text-xl font-semibold text-error">{{ ErrorMessage }}</p>
    </div>

    <!-- Queue -->
    <v-carousel
      v-else-if="OrderItemQueueData.length"
      v-model="CurrentSlide"
      data-aos="fade-up"
      data-aos-delay="80"
      hide-delimiters
      height="100%"
      progress="accent"
    >
      <order-item-queue-card
        v-for="n in OrderItemQueueData"
        :key="n.id"
        :order-item-queue="n"
        @ready="ReadyOrderItem(n)"
      />
    </v-carousel>

    <!-- Empty -->
    <div
      v-else
      class="m-auto flex flex-col items-center gap-2 px-6 text-center"
    >
      <v-icon icon="mdi-clipboard-check-outline" color="secondary" size="44" />
      <p class="m-0 text-2xl font-semibold text-secondary">No orders</p>
      <p class="m-0 text-sm text-secondary/60">New orders will appear here.</p>
    </div>
  </div>
</template>
