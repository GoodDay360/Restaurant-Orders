<script setup lang="ts">
/*
 * OrderItemQueueCard
 *
 * One order in the kitchen carousel. It keeps the original structure:
 * image + table number on top, quantity/ready and note below, and a
 * "Ready Order x1" button underneath. The ready progress bar is derived
 * from `ready / amount` so the cook can see how much is left.
 */
import { computed } from 'vue';
import type { OrderItemQueue } from '@/types';

const props = defineProps<{
  orderItemQueue: OrderItemQueue
}>()

const emit = defineEmits<{
  ready: []
}>()

const ReadyPercent = computed(() => {
  const { ready, amount } = props.orderItemQueue
  return amount > 0 ? Math.min(Math.round((ready / amount) * 100), 100) : 0
})
</script>

<template>
  <v-carousel-item>
    <div
      class="
        flex h-full w-full flex-col overflow-y-auto
        px-4 py-5 md:px-10
      "
    >
      <div class="m-auto flex w-full flex-col items-center gap-5">
      <div
        class="
          w-full max-w-[980px] overflow-hidden rounded-2xl border
          border-secondary/10 bg-surface
          shadow-[0_24px_60px_-32px_rgba(38,44,58,0.45)]
        "
      >
        <!-- Image and table number -->
        <div class="flex flex-col md:flex-row">
          <div class="h-[220px] w-full bg-primary md:h-[300px] md:w-1/2">
            <v-img
              :src="orderItemQueue.image"
              cover
              class="h-full w-full"
            />
          </div>

          <div class="flex flex-1 flex-col">
            <div class="bg-secondary px-5 py-2.5">
              <p class="m-0 text-center text-xs font-semibold uppercase tracking-[0.2em] text-white/70">
                Table
              </p>
            </div>
            <div class="flex flex-1 items-center justify-center py-4">
              <span class="text-7xl leading-none font-extrabold text-accent md:text-8xl">
                {{ orderItemQueue.table }}
              </span>
            </div>
          </div>
        </div>

        <!-- Details and note -->
        <div class="grid grid-cols-1 border-t border-secondary/10 md:grid-cols-2">
          <div
            class="
              flex flex-col gap-3 p-5
              md:border-r md:border-secondary/10
            "
          >
            <div class="flex items-baseline justify-between gap-4">
              <span class="text-xs font-medium uppercase tracking-[0.14em] text-secondary/50">
                Name
              </span>
              <span class="text-right text-base font-semibold break-words text-secondary">
                {{ orderItemQueue.name }}
              </span>
            </div>

            <div class="flex items-baseline justify-between gap-4">
              <span class="text-xs font-medium uppercase tracking-[0.14em] text-secondary/50">
                Amount
              </span>
              <span class="text-base font-semibold text-secondary">
                {{ orderItemQueue.amount }}
              </span>
            </div>

            <div class="flex flex-col gap-1.5">
              <div class="flex items-baseline justify-between gap-4">
                <span class="text-xs font-medium uppercase tracking-[0.14em] text-secondary/50">
                  Ready
                </span>
                <span class="text-base font-semibold text-secondary">
                  {{ orderItemQueue.ready }} / {{ orderItemQueue.amount }}
                </span>
              </div>
              <div class="h-1.5 w-full overflow-hidden rounded-full bg-secondary/10">
                <div
                  class="h-full rounded-full bg-success transition-all duration-300"
                  :style="{ width: `${ReadyPercent}%` }"
                />
              </div>
            </div>
          </div>

          <div class="flex flex-col p-5">
            <p class="m-0 text-xs font-medium uppercase tracking-[0.14em] text-secondary/50">
              Note
            </p>
            <div class="mt-2 flex-1 rounded-lg bg-primary/40 p-3">
              <p class="m-0 text-[15px] leading-relaxed whitespace-pre-line text-secondary">
                {{ orderItemQueue.note || 'No note' }}
              </p>
            </div>
          </div>
        </div>
      </div>

      <!-- Action -->
      <v-btn
        class="px-8 font-weight-bold"
        color="success"
        rounded="lg"
        size="large"
        @click="emit('ready')"
      >
        Ready Order x1
      </v-btn>
      </div>
    </div>
  </v-carousel-item>
</template>
