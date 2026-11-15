<script setup lang="ts">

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
      >សម្លរម្ជូរ</p>
      <div 
        class="
          flex flex-row items-center gap-1.5
        "
      >
        <v-icon-btn icon="mdi-plus" color="blue" size="25"/>
        <input
          type="number"
          value="1"
          class="w-[50px] h-[30px] text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
        <v-icon-btn icon="mdi-minus" color="red" size="25"/>

      </div>
    </div>
    <p
      class="
        w-full text-right m-0 text-[1.25rem]
      "
    >10,000៛</p>
    <v-divider class="w-[95%]"/>
  </div>
  
</template>