import { ref } from 'vue'
import { defineStore } from 'pinia'
import type { Role, User } from '@/types'

export const useAuthStore = defineStore('auth', () => {
  const email = ref('')
  const password = ref('')
  const role = ref<Role | null>(null)

  function login(user: User) {
    email.value = user.email
    password.value = user.password
    role.value = user.role
  }

  function logout() {
    email.value = ''
    password.value = ''
    role.value = null
  }

  return { email, password, role, login, logout }
})
