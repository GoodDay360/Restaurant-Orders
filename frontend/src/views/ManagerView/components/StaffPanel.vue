<script setup lang="ts">
/*
 * ManagerStaffPanel
 *
 * Lists the staff accounts (waiter, kitchen, manager) from the same mock
 * file the login page uses. Passwords are stripped in the API helper.
 */
import { onMounted, ref } from 'vue'
import type { Role } from '@/types'
import { GetStaff } from '../api/staff'
import type { StaffMember } from '../api/staff'
import AddStaffDialog from './AddStaffDialog.vue'

const Staff = ref<StaffMember[]>([])
const Loading = ref(true)
const ErrorMessage = ref('')
const AddOpen = ref(false)

onMounted(async () => {
  try {
    Staff.value = await GetStaff()
  } catch {
    ErrorMessage.value = 'Failed to load staff'
  } finally {
    Loading.value = false
  }
})

function Initial(name: string) {
  return name.charAt(0).toUpperCase()
}

function RoleClass(role: Role) {
  if (role === 'waiter') return 'bg-accent/10 text-accent'
  if (role === 'kitchen') return 'bg-success/10 text-success'
  return 'bg-secondary/10 text-secondary'
}

function AddStaff(member: { name: string; email: string; role: Role }) {
  const nextId =
    Staff.value.reduce((max, current) => Math.max(max, current.id), 0) + 1
  Staff.value.push({ id: nextId, ...member })
}
</script>

<template>
  <section
    class="
      overflow-hidden rounded-md border border-secondary/10 bg-surface
      shadow-[0_1px_4px_rgba(0,0,0,0.06)]
    "
  >
    <header class="flex items-center justify-between gap-4 border-b border-secondary/10 px-4 py-3">
      <div>
        <h3 class="m-0 text-lg font-bold text-secondary">Staff</h3>
        <p class="mt-0.5 mb-0 text-xs text-secondary/60">
          Accounts that can log in to the app.
        </p>
      </div>
      <div class="flex shrink-0 items-center gap-2">
        <span
          v-if="!Loading && !ErrorMessage"
          class="rounded-full bg-primary px-3 py-1 text-xs font-semibold text-secondary"
        >
          {{ Staff.length }} staff
        </span>
        <v-btn
          class="font-weight-bold"
          color="accent"
          prepend-icon="mdi-plus"
          rounded="lg"
          size="small"
          @click="AddOpen = true"
        >
          Add staff
        </v-btn>
      </div>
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
      class="divide-y divide-secondary/10"
    >
      <div
        v-for="member in Staff"
        :key="member.id"
        class="flex items-center gap-3 px-4 py-3"
      >
        <div
          class="
            flex size-10 shrink-0 items-center justify-center rounded-full
            bg-primary text-sm font-bold text-secondary
          "
        >
          {{ Initial(member.name) }}
        </div>
        <div class="min-w-0 flex-1">
          <p class="m-0 truncate text-sm font-semibold text-secondary">
            {{ member.name }}
          </p>
          <p class="m-0 truncate text-xs text-secondary/60">
            {{ member.email }}
          </p>
        </div>
        <span
          class="rounded-full px-2.5 py-1 text-xs font-semibold capitalize"
          :class="RoleClass(member.role)"
        >
          {{ member.role }}
        </span>
      </div>
    </div>

    <add-staff-dialog
      v-model="AddOpen"
      :existing-emails="Staff.map((member) => member.email)"
      @save="AddStaff"
    />
  </section>
</template>
