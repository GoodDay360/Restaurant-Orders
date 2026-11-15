<script setup lang="ts">
import type { OrderItemQueue } from '@/types.ts';
import OrderItemQueueCard from './components/OrderItemQueueCard.vue';
import { onMounted, ref } from 'vue';
import { GetOrderItemQueue } from './api/order_item_queue.ts';

const OrderItemQueueData = ref<OrderItemQueue[]>([])
const CurrentSlide = ref(0)

onMounted(async ()=>{
  const data = await GetOrderItemQueue();
  OrderItemQueueData.value = data;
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
  <div 
    class="
      w-full h-dvh
      flex flex-col items-center
      bg-primary 
    "
  >
    <!-- Top Bar -->
    <div
      class="w-full bg-secondary px-5 flex flex-row items-center gap-5 justify-between"
    >
      <h2
        class="text-secondary-text"
      >Order Queues</h2>
      <v-icon-btn color="primary" icon="mdi-menu" icon-color="primary-text" class="rounded-sm"/>

    </div>

    <!-- Main -->
    <v-carousel 
      v-if="OrderItemQueueData.length"
      v-model="CurrentSlide"
      hide-delimiters progress="accent" height="100%"
    >
      <order-item-queue-card
        v-for="n in OrderItemQueueData"
        :key="n.id"
        :order-item-queue="n"
        @ready="ReadyOrderItem(n)"
      />
    </v-carousel>
    <p
      v-else
      class="m-auto text-2xl"
    >No orders</p>


  </div>

</template>

<style scoped src="./OrderQueueView.css"></style>