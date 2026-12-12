<script setup lang="ts">
import type { OrderLine } from '@/types';

defineProps<{
  line: OrderLine
}>()

const emit = defineEmits<{
  increase: []
  decrease: []
  setAmount: [amount: number]
}>()

function OnAmountChange(event: Event) {
  const target = event.target as HTMLInputElement
  emit('setAmount', Number(target.value))
}
</script>

<template>
  <div
    class="flex flex-col items-center w-full"
  >
    <div
      class="
        flex flex-row justify-between items-center w-full
        p-2.5
      "
    >
      <p
        class="text-primary-text text-[1.2rem] font-semibold"
      >{{ line.item.name }}</p>
      <div
        class="
          flex flex-row items-center gap-1.5
        "
      >
        <v-icon-btn icon="mdi-plus" color="blue" size="25" @click="emit('increase')"/>
        <input
          type="number"
          min="1"
          :value="line.amount"
          class="w-[50px] h-[30px] text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
          @change="OnAmountChange"
        />
        <v-icon-btn icon="mdi-minus" color="red" size="25" @click="emit('decrease')"/>

      </div>
    </div>
    <p
      class="
        w-full text-right m-0 text-[1.25rem]
      "
    >{{ (line.item.price * line.amount).toLocaleString('en-US') }}៛</p>
    <v-divider class="w-[95%]"/>
  </div>

</template>
