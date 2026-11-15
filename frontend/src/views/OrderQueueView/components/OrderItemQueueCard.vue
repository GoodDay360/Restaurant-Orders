<script setup lang="ts">
import type { OrderItemQueue } from '@/types';

defineProps<{
  orderItemQueue: OrderItemQueue
}>()

const emit = defineEmits<{
  ready: []
}>()
</script>

<template>

  <v-carousel-item>
    <div
      class="
        flex w-full h-full flex-1
        justify-center items-center 
        flex-col px-20 gap-8
      "
    >
      <div
        class="
          flex flex-col bg-surface rounded-md
          w-full h-fit overflow-clip
        "
      >
        
        <div
          class="w-full flex flex-row overflow-hidden h-[350px]"
        >
          <div 
            class="flex flex-1"
          >
            <v-img :src="orderItemQueue.image"
              cover
            />
          </div>
          
          <v-divider vertical/>
          <div
            class="flex flex-1 flex-col items-center"
          >
            <h3
              class="text-3xl m-0 p-2.5 bg-secondary w-full text-center"
            >Table</h3>
            
            <div
              class="
                flex flex-1 justify-center items-center
                w-full
                "
            >
              <span
                class="
                  text-9xl text-accent m-0 font-semibold
                "
              >{{ orderItemQueue.table }}</span>
            </div>

          </div>


        </div>
        <v-divider/>
        <div
          class="flex flex-row overflow-hidden max-h-[350px]"
        >
          <div
            class="flex flex-1"
          >
            <div
              class="
                flex flex-1 flex-col gap-2.5 break-all text-3xl
                p-2.5
              "
            >
              <span><span class="font-semibold">Name: </span>{{ orderItemQueue.name }}</span>
              <span><span class="font-semibold">Amount: </span>{{ orderItemQueue.amount }}</span>
              <span><span class="font-semibold">Ready: </span>{{ orderItemQueue.ready }}</span>

            </div>
            
          </div>

          <v-divider vertical/>
          <div
            class="flex flex-1 flex-col items-center overflow-hidden"
          >
            <h3
              class="underline text-3xl m-0 p-2.5 w-full text-center"
            >Note</h3>
            
            <div
              class="flex-1 w-full h-full p-2.5 overflow-auto"
            >
              <div
                class="
                  flex flex-1 p-2.5
                  w-full h-auto bg-primary rounded-sm 
                  "
              >
                <p
                  class="m-0 whitespace-pre-line text-[1.15rem]"
                >{{ orderItemQueue.note || 'No note' }}</p>
              </div>
            </div>

          </div>
        </div>
      </div>

      <!-- Button Container -->
      <div
        class="flex w-full justify-around items-center"
      >
        <v-btn color="success" class="text-2xl p-6" @click="emit('ready')">Ready Order x1</v-btn>

      </div>
    </div>
  </v-carousel-item>
</template>