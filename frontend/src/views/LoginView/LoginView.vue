<script setup lang="ts">
/*
 * Login page.
 * Validates the form, checks the selected mock user and then sends the user
 * to their role's page (waiter -> /order, kitchen -> /orderqueue).
 */
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '@/stores/auth'
import { findUser } from './api/users'

const router = useRouter()
const auth = useAuthStore()

const form = ref()
const email = ref('')
const password = ref('')
const showPassword = ref(false)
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
  try {
    const user = await findUser(email.value, password.value)
    if (!user) {
      error.value = 'Wrong email or password'
      return
    }

    auth.login(user)

    if (user.role === 'waiter') router.push({ name: 'order' })
    else if (user.role === 'kitchen') router.push({ name: 'orderqueue' })
    else if (user.role === 'manager') router.push({ name: 'manager' })
  } catch {
    error.value = 'Failed to load users'
  }
}
</script>

<template>
  <main
    class="
      relative grid min-h-dvh place-items-center overflow-hidden
      bg-linear-to-br from-[#f8fafd] via-[#e8edf6] to-primary
      px-3 py-4 sm:px-5 sm:py-8
    "
  >
    <div
      class="pointer-events-none absolute -top-36 -right-24 size-[400px] rounded-full bg-accent/15 blur-3xl"
      aria-hidden="true"
    />
    <div
      class="pointer-events-none absolute -bottom-52 -left-36 size-[480px] rounded-full bg-secondary/20 blur-3xl"
      aria-hidden="true"
    />

    <section
      class="
        relative z-10 grid w-full max-w-[440px] grid-cols-1 overflow-hidden
        rounded-[22px] border border-secondary/10 bg-surface
        shadow-[0_40px_80px_-32px_rgba(38,44,58,0.38),0_18px_36px_-28px_rgba(38,44,58,0.32)]
        min-[880px]:max-w-[920px] min-[880px]:grid-cols-[1fr_1.05fr] min-[880px]:rounded-[26px]
      "
      data-aos="fade-up"
    >
      <aside
        class="
          relative hidden flex-col gap-[30px] overflow-hidden px-10 py-[46px]
          bg-linear-to-br from-[#5b6478] via-secondary to-[#3f4659] text-white
          min-[880px]:flex
        "
      >
        <div
          class="pointer-events-none absolute -top-24 -right-20 size-64 rounded-full bg-white/15 blur-3xl"
          aria-hidden="true"
        />
        <div
          class="pointer-events-none absolute -bottom-28 -left-20 size-72 rounded-full bg-accent/40 blur-3xl"
          aria-hidden="true"
        />

        <div
          class="
            relative z-10 flex size-14 shrink-0 items-center justify-center
            rounded-2xl bg-accent text-white
            shadow-[0_12px_24px_-10px_rgba(234,88,12,0.8)]
          "
        >
          <v-icon icon="mdi-silverware-fork-knife" size="26" />
        </div>

        <div class="relative z-10 mt-1.5">
          <p class="mb-2.5 text-[11px] font-bold uppercase tracking-[0.2em] text-white/60">
            Restaurant service
          </p>
          <h1 class="m-0 text-[clamp(30px,3.4vw,38px)] leading-[1.08] font-extrabold tracking-[-0.02em]">
            Restaurant<br />Orders
          </h1>
          <p class="mt-4 max-w-[30ch] text-[15px] leading-[1.65] text-white/70">
            From the table to the kitchen — one simple flow for every order.
          </p>
        </div>

        <div class="relative z-10 mt-auto flex flex-wrap gap-2">
          <span
            class="
              inline-flex items-center gap-1.5 rounded-full border border-white/20
              bg-white/10 px-3 py-[7px] text-[13px] font-medium text-white/90
            "
          >
            <v-icon icon="mdi-account-tie" size="16" /> Waiter
          </span>
          <span
            class="
              inline-flex items-center gap-1.5 rounded-full border border-white/20
              bg-white/10 px-3 py-[7px] text-[13px] font-medium text-white/90
            "
          >
            <v-icon icon="mdi-chef-hat" size="16" /> Kitchen
          </span>
        </div>
      </aside>

      <div
        class="
          flex flex-col justify-center bg-surface
          px-6 py-8 sm:px-7 sm:py-9 min-[880px]:px-11 min-[880px]:py-12
        "
      >
        <div class="mb-7 flex items-center gap-2.5 font-bold text-secondary min-[880px]:hidden">
          <span
            class="
              flex size-10 shrink-0 items-center justify-center rounded-xl
              bg-accent text-white shadow-[0_10px_20px_-10px_rgba(234,88,12,0.8)]
            "
          >
            <v-icon icon="mdi-silverware-fork-knife" size="20" />
          </span>
          <span>Restaurant Orders</span>
        </div>

        <header>
          <p class="m-0 text-[11px] font-bold uppercase tracking-[0.18em] text-accent">
            Staff sign in
          </p>
          <h2 class="mt-1.5 mb-0 text-[28px] leading-tight font-extrabold tracking-[-0.02em] text-secondary">
            Welcome back
          </h2>
          <p class="mt-2 mb-0 text-[14.5px] text-secondary/70">
            Sign in with your work account to continue.
          </p>
        </header>

        <v-form
          ref="form"
          class="mt-7 flex flex-col gap-3.5"
          @submit.prevent="onSubmit"
        >
          <v-text-field
            v-model="email"
            :rules="emailRules"
            autocomplete="email"
            class="[&_.v-field]:rounded-xl!"
            color="accent"
            density="comfortable"
            label="Email"
            prepend-inner-icon="mdi-email-outline"
            type="email"
            variant="outlined"
          />
          <v-text-field
            v-model="password"
            :append-inner-icon="showPassword ? 'mdi-eye-off-outline' : 'mdi-eye-outline'"
            :rules="passwordRules"
            :type="showPassword ? 'text' : 'password'"
            autocomplete="current-password"
            class="[&_.v-field]:rounded-xl!"
            color="accent"
            density="comfortable"
            label="Password"
            prepend-inner-icon="mdi-lock-outline"
            variant="outlined"
            @click:append-inner="showPassword = !showPassword"
          />

          <div
            v-if="error"
            class="
              flex items-start gap-2 rounded-[10px] border border-error/25
              bg-error/5 px-3 py-2.5 text-[13.5px] leading-[1.45] text-error/90
            "
            role="alert"
          >
            <v-icon icon="mdi-alert-circle-outline" size="18" />
            <span>{{ error }}</span>
          </div>

          <v-btn
            block
            class="mt-1 font-weight-bold"
            color="accent"
            height="48"
            rounded="lg"
            type="submit"
          >
            Login
          </v-btn>
        </v-form>
      </div>
    </section>
  </main>
</template>
