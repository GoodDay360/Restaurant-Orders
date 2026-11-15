<script setup lang="ts">
import type { OrderItem } from '@/types.ts';
import ItemCard from './components/ItemCard.vue';
import ItemDetailTile from './components/ItemDetailTile.vue';
import { onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { GetOrderItem } from './api/order_items.ts';
import { GetSettings } from './api/settings.ts';

const route = useRoute()
const router = useRouter()

const OrderItemData = ref<OrderItem[]>([])
const Search = ref(typeof route.query.search === 'string' ? route.query.search : '')
const Loading = ref(false)
const Tax = ref(0)
const Discount = ref(0)

async function LoadOrderItem(keyword: string){
  Loading.value = true;
  OrderItemData.value = await GetOrderItem(keyword);
  Loading.value = false;
}

onMounted(async ()=>{
  LoadOrderItem(Search.value);

  const settings = await GetSettings();
  Tax.value = settings.tax;
  Discount.value = settings.discount;
})

// Wait until the user stops typing for 300ms, then ask the server
let SearchTimer: ReturnType<typeof setTimeout> | undefined
watch(Search, (keyword)=>{
  clearTimeout(SearchTimer);
  SearchTimer = setTimeout(()=>{
    router.replace({ query: keyword ? { search: keyword } : {} });
    LoadOrderItem(keyword);
  }, 300);
})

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
      >Manage Orders</h2>
      <v-icon-btn color="primary" icon="mdi-menu" icon-color="primary-text" class="rounded-sm"/>

    </div>

    <!-- Main -->
    <div
      class="
        flex flex-row flex-1 w-full overflow-hidden
        flex-wrap
      "
    >
      <!-- Order Items Section -->
      <div
        class="flex flex-1 flex-col p-2.5 h-full gap-5"
      >
        <!-- Search/Filter Bar -->
        <div class="flex flex-row gap-1.5">
          <v-text-field
            v-model="Search"
            prepend-inner-icon="mdi-magnify"
            density="compact"
            label="Search"
            variant="solo"
            hide-details
            single-line
            clearable
            @click:clear="Search = ''"
          />
          
          <v-icon-btn icon="mdi-filter-multiple" color="secondary" icon-color="secondary-text"
            class="rounded-md"
          />
        </div>

        <div
          class="
            w-full flex-1
            grid grid-cols-[repeat(auto-fill,200px)]
            justify-center gap-10 content-start
            overflow-auto
          "
        >
          <div
            v-if="Loading"
            class="col-span-full flex justify-center"
          >
            <v-progress-circular indeterminate color="secondary"/>
          </div>
          <template v-else>
            <item-card
              v-for="n in OrderItemData"
              :key="n.id"
              :order-item="n"
            />
            <p
              v-if="!OrderItemData.length"
              class="col-span-full text-center text-xl m-0"
            >No items found</p>
          </template>
        </div>

        
      </div>

      <v-divider vertical></v-divider>

      <!-- Order Details Section -->
      <div
        class="
          w-[30%] max-w-[400px] min-w-[200px] h-full
          flex flex-col items-center 
          overflow-hidden
        "
      >
        <h2
          class="border-b border-stroke w-full m-0 p-2.5 text-secondary"
        >Order Details</h2>

        <div
          class="
            flex flex-1 flex-col overflow-auto w-full
          "
        >
          <item-detail-tile
            v-for="n in 10"
            :key="n"
          />
        </div>

        <v-divider class="w-full"/>

        <div
          class="flex flex-col p-2.5 w-full"
        >
          <v-text-field label="Note" variant="outlined"></v-text-field>
          <v-divider class="w-[95%]"/>

          <div
            class="flex flex-col gap-2.5 py-2.5"
          >
            <div
              class="flex flex-row justify-between items-center"
            >
              <p class="font-semibold m-0">Subtotal: </p>
              <p class="m-0">10,000៛</p>
            </div>

            <div
              class="flex flex-row justify-between items-center"
            >
              <p class="font-semibold m-0">Tax(៛): </p>
              <input
                v-model.number="Tax"
                type="number"
                class="w-[50px] h-[30px] text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
            </div>

            <div
              class="flex flex-row justify-between items-center"
            >
              <p class="font-semibold m-0">Discount(៛): </p>
              <input
                v-model.number="Discount"
                type="number"
                class="w-[50px] h-[30px] text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
            </div>
          </div>
          <v-divider class="w-[95%]"/>
        
          <div
            class="flex flex-row justify-between items-center w-full"
          >
            <p class="font-semibold m-0 text-[1.25rem]">Total: </p>
            <p class="font-semibold m-0 text-[1.25rem]">10,000៛</p>

          </div>
        </div>
        <div
          class="w-full flex items-center justify-center p-2.5"
        >
          <v-btn
            class="w-[95%] bg-accent text-secondary-text"
          >Submit</v-btn>
        </div>
        
      </div>
    </div>
  </div>

</template>

<style scoped src="./OrderView.css"></style>