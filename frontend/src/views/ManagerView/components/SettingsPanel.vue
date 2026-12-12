<script setup lang="ts">
/*
 * ManagerSettingsPanel
 *
 * Shows the default tax and discount used for new orders. The form is a
 * prototype: saving only shows a confirmation, the values are not persisted
 * until the frontend calls PATCH /api/settings in M3.
 */
import { onMounted, ref, watch } from 'vue'
import type { Settings } from '@/types'
import { GetManagerSettings } from '../api/settings'

const Values = ref<Settings>({ tax: 0, discount: 0 })
const Loading = ref(true)
const ErrorMessage = ref('')
const Saved = ref('')

onMounted(async () => {
  try {
    Values.value = await GetManagerSettings()
  } catch {
    ErrorMessage.value = 'Failed to load settings'
  } finally {
    Loading.value = false
  }
})

// Hide the old success message as soon as a value changes.
watch(
  Values,
  () => {
    Saved.value = ''
  },
  { deep: true },
)

function Save() {
  Saved.value = 'Settings saved (prototype only).'
}
</script>

<template>
  <section
    class="
      overflow-hidden rounded-md border border-secondary/10 bg-surface
      shadow-[0_1px_4px_rgba(0,0,0,0.06)]
    "
  >
    <header class="border-b border-secondary/10 px-4 py-3">
      <h3 class="m-0 text-lg font-bold text-secondary">Settings</h3>
      <p class="mt-0.5 mb-0 text-xs text-secondary/60">
        Default tax and discount for new orders.
      </p>
    </header>

    <div
      v-if="Loading"
      class="flex justify-center p-10"
    >
      <v-progress-circular indeterminate color="secondary" />
    </div>

    <p
      v-else-if="ErrorMessage"
      class="m-0 p-10 text-center text-error"
    >
      {{ ErrorMessage }}
    </p>

    <div
      v-else
      class="p-4 md:p-5"
    >
      <div class="grid gap-4 md:grid-cols-2">
        <label class="block">
          <span class="text-sm font-medium text-secondary">Tax (៛)</span>
          <input
            v-model.number="Values.tax"
            type="number"
            min="0"
            class="
              mt-1 h-11 w-full rounded-xl border border-secondary/20
              bg-surface px-3 text-secondary outline-none
              focus:border-accent focus:ring-2 focus:ring-accent/20
            "
          />
        </label>

        <label class="block">
          <span class="text-sm font-medium text-secondary">Discount (៛)</span>
          <input
            v-model.number="Values.discount"
            type="number"
            min="0"
            class="
              mt-1 h-11 w-full rounded-xl border border-secondary/20
              bg-surface px-3 text-secondary outline-none
              focus:border-accent focus:ring-2 focus:ring-accent/20
            "
          />
        </label>
      </div>

      <p
        v-if="Saved"
        class="mt-3 mb-0 text-sm text-success"
      >
        {{ Saved }}
      </p>

      <div class="mt-4 flex flex-wrap items-center justify-between gap-3">
        <p class="m-0 text-xs text-secondary/50">
          Prototype: values are not stored yet.
        </p>
        <v-btn
          color="accent"
          rounded="lg"
          @click="Save"
        >
          Save changes
        </v-btn>
      </div>
    </div>
  </section>
</template>
