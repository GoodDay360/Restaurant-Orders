<script setup lang="ts">
import type { Category, OrderItem } from '@/types.ts';
import ItemCard from './components/ItemCard.vue';
import ItemDetailTile from './components/ItemDetailTile.vue';
import FilterDialog from './components/FilterDialog.vue';
import { onMounted, ref, watch } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { GetOrderItem } from './api/order_items.ts';
import { GetSettings } from './api/settings.ts';
import { useOrderStore } from '@/stores/order';
import LogoutButton from '@/components/LogoutButton.vue';
import ItemDetailDialog from './components/ItemDetailDialog.vue';
import { IsCategory } from './categories';

const route = useRoute()
const router = useRouter()
const order = useOrderStore()

const OrderItemData = ref<OrderItem[]>([])
const Search = ref(typeof route.query.search === 'string' ? route.query.search : '')
const initialCategory = typeof route.query.category === 'string' && IsCategory(route.query.category)
  ? route.query.category
  : ''
const SelectedCategory = ref<Category | ''>(initialCategory)
const FilterOpen = ref(false)
const Loading = ref(false)
const ErrorMessage = ref('')
const SubmitMessage = ref('')
const SubmitError = ref('')

async function LoadOrderItem(keyword: string, category: Category | ''){
  Loading.value = true;
  ErrorMessage.value = '';
  try {
    OrderItemData.value = await GetOrderItem(keyword, category);
  } catch {
    OrderItemData.value = [];
    ErrorMessage.value = 'Failed to load menu items';
  } finally {
    Loading.value = false;
  }
}

function UpdateQuery(keyword: string, category: Category | '') {
  router.replace({
    query: {
      ...(keyword ? { search: keyword } : {}),
      ...(category ? { category } : {}),
    },
  });
}

function SetCategory(category: Category | '') {
  SelectedCategory.value = category;
  FilterOpen.value = false;
}

onMounted(async ()=>{
  LoadOrderItem(Search.value, SelectedCategory.value);

  try {
    const settings = await GetSettings();
    order.SetDefaults(settings.tax, settings.discount);
  } catch {
    ErrorMessage.value = ErrorMessage.value || 'Failed to load settings';
  }
})

// Wait until the user stops typing for 300ms, then ask the server
let SearchTimer: ReturnType<typeof setTimeout> | undefined
watch(Search, (keyword)=>{
  clearTimeout(SearchTimer);
  SearchTimer = setTimeout(()=>{
    UpdateQuery(keyword, SelectedCategory.value);
    LoadOrderItem(keyword, SelectedCategory.value);
  }, 300);
})

watch(SelectedCategory, (category)=>{
  UpdateQuery(Search.value, category);
  LoadOrderItem(Search.value, category);
})

const DetailOpen = ref(false)
const DetailItem = ref<OrderItem | null>(null)

function OpenDetail(item: OrderItem) {
  DetailItem.value = item
  DetailOpen.value = true
}

function AddDetailItem() {
  if (DetailItem.value) order.AddItem(DetailItem.value)
  DetailOpen.value = false
}

function SubmitOrder() {
  SubmitMessage.value = '';
  SubmitError.value = '';

  if (!order.Lines.length) {
    SubmitError.value = 'Add at least one item before submitting';
    return;
  }

  SubmitMessage.value = 'Order saved. Sending it to the kitchen comes with the backend.';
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
      >Manage Orders</h2>
      <logout-button />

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
        <div
          class="flex flex-row gap-1.5"
          data-aos="fade-up"
        >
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
          
          <v-icon-btn
            :color="SelectedCategory ? 'accent' : 'secondary'"
            icon="mdi-filter-multiple"
            icon-color="secondary-text"
            class="rounded-md"
            @click="FilterOpen = true"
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
          <p
            v-else-if="ErrorMessage"
            class="col-span-full text-center text-error text-xl m-0"
          >{{ ErrorMessage }}</p>
          <template v-else>
            <item-card
              v-for="n in OrderItemData"
              :key="n.id"
              :order-item="n"
              @add="order.AddItem(n)"
              @open="OpenDetail(n)"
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
        data-aos="fade-left"
        data-aos-delay="80"
      >
        <h2
          class="border-b border-stroke w-full m-0 p-2.5 text-secondary"
        >Order Details</h2>

        <div
          class="
            flex flex-1 flex-col overflow-auto w-full
          "
        >
          <p
            v-if="!order.Lines.length"
            class="m-auto text-center text-primary-text"
          >No items in this order</p>
          <item-detail-tile
            v-for="line in order.Lines"
            :key="line.item.id"
            :line="line"
            @increase="order.Increase(line.item.id)"
            @decrease="order.Decrease(line.item.id)"
            @set-amount="order.SetAmount(line.item.id, $event)"
          />
        </div>

        <v-divider class="w-full"/>

        <div
          class="flex flex-col p-2.5 w-full"
        >
          <v-text-field v-model="order.Note" label="Note" variant="outlined"></v-text-field>
          <v-divider class="w-[95%]"/>

          <div
            class="flex flex-col gap-2.5 py-2.5"
          >
            <div
              class="flex flex-row justify-between items-center"
            >
              <p class="font-semibold m-0">Subtotal: </p>
              <p class="m-0">{{ order.Subtotal.toLocaleString('en-US') }}៛</p>
            </div>

            <div
              class="flex flex-row justify-between items-center"
            >
              <p class="font-semibold m-0">Tax(៛): </p>
              <input
                v-model.number="order.Tax"
                type="number"
                min="0"
                class="w-[50px] h-[30px] text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
            </div>

            <div
              class="flex flex-row justify-between items-center"
            >
              <p class="font-semibold m-0">Discount(៛): </p>
              <input
                v-model.number="order.Discount"
                type="number"
                min="0"
                class="w-[50px] h-[30px] text-center [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
              />
            </div>
          </div>
          <v-divider class="w-[95%]"/>
        
          <div
            class="flex flex-row justify-between items-center w-full"
          >
            <p class="font-semibold m-0 text-[1.25rem]">Total: </p>
            <p class="font-semibold m-0 text-[1.25rem]">{{ order.Total.toLocaleString('en-US') }}៛</p>

          </div>
        </div>
        <div
          class="w-full flex items-center justify-center p-2.5"
        >
          <div class="w-[95%] flex flex-col gap-2.5">
            <p
              v-if="SubmitError"
              class="text-error m-0 text-center"
            >{{ SubmitError }}</p>
            <p
              v-if="SubmitMessage"
              class="text-success m-0 text-center"
            >{{ SubmitMessage }}</p>
            <v-btn
              class="w-full bg-accent text-secondary-text"
              :disabled="!order.Lines.length"
              @click="SubmitOrder"
            >Submit</v-btn>
          </div>
        </div>
        
      </div>
    </div>

    <filter-dialog
      v-model="FilterOpen"
      :selected="SelectedCategory"
      @select="SetCategory"
    />

    <item-detail-dialog
      v-model="DetailOpen"
      :item="DetailItem"
      @add="AddDetailItem"
    />
  </div>

</template>

<style scoped src="./OrderView.css"></style>