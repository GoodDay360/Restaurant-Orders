<script setup lang="ts">
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { findUser } from './api/users'

const router = useRouter()
const auth = useAuthStore()

const form = ref()
const email = ref('')
const password = ref('')
const error = ref('')

const emailRules = [
  (v: string) => !!v || 'Email is required',
  (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) || 'Email is not valid',
]

const passwordRules = [
  (v: string) => !!v || 'Password is required',
  (v: string) => v.length >= 6 || 'Password must be at least 6 characters',
]

async function onSubmit() {
  const { valid } = await form.value.validate()
  if (!valid) return

  error.value = ''
  const user = await findUser(email.value, password.value)
  if (!user) {
    error.value = 'Wrong email or password'
    return
  }

  auth.login(user)

  if (user.role === 'waiter') router.push({ name: 'order' })
  else if (user.role === 'kitchen') router.push({ name: 'orderqueue' })
}
</script>

<template>
  <div class="bg"></div>
  <div class="bg bg2"></div>
  <div class="bg bg3"></div>
  <div
    class="
      w-full min-h-dvh p-5
      flex flex-col items-center justify-center
    "
  >
    <v-form
      ref="form"
      class="
        flex flex-col p-8 pt-0 rounded-md
        max-w-[500px] min-w-[250px] w-[60%]
        bg-primary
        shadow-[0_7px_29px_0_rgba(100,100,111,0.2)]
      "
      @submit.prevent="onSubmit"
    >
      <h2
        class="p-5 m-0 text-center text-secondary"
      >Restaurant Orders</h2>
      <div>
        <v-text-field
          v-model="email"
          :rules="emailRules"
          color="secondary"
          label="Email"
          type="email"
          variant="outlined"
        />
        <v-text-field
          v-model="password"
          :rules="passwordRules"
          color="secondary"
          label="Password"
          type="password"
          variant="outlined"
        />

      </div>
      <p
        v-if="error"
        class="text-error m-0 mb-4 text-center"
      >{{ error }}</p>
      <v-btn
        type="submit"
        class="bg-secondary text-[17.5px]"
      >
        Login
      </v-btn>
    </v-form>

  </div>

</template>

<style scoped src="./LoginView.css"></style>
