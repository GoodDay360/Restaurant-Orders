<script setup lang="ts">
/*
 * LogoutButton
 * Red button for the top bar. It opens a confirmation dialog; confirming
 * clears the auth and order stores and returns to the login page.
 */
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { useOrderStore } from '@/stores/order'

const router = useRouter()
const auth = useAuthStore()
const order = useOrderStore()

const ConfirmOpen = ref(false)

function ConfirmLogout() {
  ConfirmOpen.value = false
  auth.logout()
  order.Clear()
  router.push({ name: 'login' })
}
</script>

<template>
  <v-btn
    class="rounded-md font-weight-bold"
    color="error"
    height="40"
    prepend-icon="mdi-logout"
    variant="flat"
    @click="ConfirmOpen = true"
  >
    Logout
  </v-btn>

  <v-dialog
    v-model="ConfirmOpen"
    max-width="400"
  >
    <v-card
      class="p-6"
      rounded="lg"
    >
      <div class="flex items-start gap-3">
        <div
          class="
            flex size-10 shrink-0 items-center justify-center rounded-full
            bg-error/10 text-error
          "
        >
          <v-icon icon="mdi-logout" size="20" />
        </div>

        <div>
          <h3 class="m-0 text-lg font-bold text-secondary">Log out?</h3>
          <p class="mt-1 mb-0 text-sm leading-relaxed text-secondary/70">
            You will be returned to the login page and need to sign in again.
          </p>
        </div>
      </div>

      <div class="mt-6 flex justify-end gap-2">
        <v-btn
          class="font-weight-bold"
          color="secondary"
          variant="text"
          @click="ConfirmOpen = false"
        >
          Cancel
        </v-btn>
        <v-btn
          class="font-weight-bold"
          color="error"
          rounded="lg"
          @click="ConfirmLogout"
        >
          Log out
        </v-btn>
      </div>
    </v-card>
  </v-dialog>
</template>
