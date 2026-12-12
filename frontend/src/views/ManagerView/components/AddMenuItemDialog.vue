<script setup lang="ts">
/*
 * AddMenuItemDialog
 *
 * Form used by the manager to add a dish. It validates the name, price and
 * category before emitting the new item to MenuPanel, which appends it to the
 * local list (prototype: the list is not persisted yet).
 */
import { ref, watch } from 'vue'
import type { Category, OrderItem } from '@/types'
import { Categories } from '@/views/OrderView/categories'

const props = defineProps<{
  modelValue: boolean
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  save: [item: Omit<OrderItem, 'id'>]
}>()

const form = ref()
const Name = ref('')
const Price = ref('')
const Category = ref<Category | ''>('')
const Image = ref('')
const Available = ref(true)

const CategoryOptions = Categories.map((category) => ({
  title: category.label,
  value: category.key,
}))

const NameRules = [
  (value: string) => !!value?.trim() || 'Name is required',
  (value: string) =>
    (value?.trim().length ?? 0) >= 2 || 'Name must be at least 2 characters',
]

const PriceRules = [
  (value: string) => value !== '' || 'Price is required',
  (value: string) =>
    (Number.isInteger(Number(value)) && Number(value) >= 0) ||
    'Use a whole number (0 or more)',
]

function Reset() {
  Name.value = ''
  Price.value = ''
  Category.value = ''
  Image.value = ''
  Available.value = true
  form.value?.resetValidation()
}

// Start every new item from an empty form.
watch(
  () => props.modelValue,
  (open) => {
    if (open) Reset()
  },
)

async function Submit() {
  const { valid } = await form.value.validate()
  if (!valid) return

  emit('save', {
    name: Name.value.trim(),
    price: Number(Price.value),
    image: Image.value.trim() || '/order-items/item-1.jpg',
    category: Category.value as Category,
    available: Available.value,
  })
  emit('update:modelValue', false)
}
</script>

<template>
  <v-dialog
    :model-value="modelValue"
    max-width="520"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <v-card
      class="p-6"
      rounded="lg"
    >
      <h3 class="m-0 text-lg font-bold text-secondary">Add menu item</h3>
      <p class="mt-1 mb-0 text-sm text-secondary/60">
        The new dish appears on the waiter menu.
      </p>

      <v-form
        ref="form"
        class="mt-5 flex flex-col gap-3"
        @submit.prevent="Submit"
      >
        <v-text-field
          v-model="Name"
          :rules="NameRules"
          class="[&_.v-field]:rounded-xl!"
          color="accent"
          density="comfortable"
          label="Name"
          variant="outlined"
        />
        <v-text-field
          v-model="Price"
          :rules="PriceRules"
          class="[&_.v-field]:rounded-xl!"
          color="accent"
          density="comfortable"
          label="Price (៛)"
          min="0"
          type="number"
          variant="outlined"
        />
        <v-select
          v-model="Category"
          :items="CategoryOptions"
          :rules="[(value) => !!value || 'Category is required']"
          class="[&_.v-field]:rounded-xl!"
          color="accent"
          density="comfortable"
          label="Category"
          variant="outlined"
        />
        <v-text-field
          v-model="Image"
          class="[&_.v-field]:rounded-xl!"
          color="accent"
          density="comfortable"
          label="Image path (optional)"
          placeholder="/order-items/item-1.jpg"
          variant="outlined"
        />
        <v-switch
          v-model="Available"
          color="success"
          density="compact"
          hide-details
          inset
          label="Available on the menu"
        />

        <div class="mt-2 flex justify-end gap-2">
          <v-btn
            color="secondary"
            rounded="lg"
            variant="outlined"
            @click="emit('update:modelValue', false)"
          >
            Cancel
          </v-btn>
          <v-btn
            color="accent"
            rounded="lg"
            type="submit"
          >
            Add item
          </v-btn>
        </div>
      </v-form>
    </v-card>
  </v-dialog>
</template>
