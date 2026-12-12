<script setup lang="ts">
/*
 * AddStaffDialog
 *
 * Form used by the manager to add a staff member. Name, email and role are
 * validated (including duplicate emails) before emitting the new member to
 * StaffPanel. Prototype: the member is added to this page's list only; login
 * accounts are handled by the API from M3.
 */
import { ref, watch } from 'vue'
import type { Role } from '@/types'

const props = defineProps<{
  modelValue: boolean
  existingEmails: string[]
}>()

const emit = defineEmits<{
  'update:modelValue': [value: boolean]
  save: [member: { name: string; email: string; role: Role }]
}>()

const form = ref()
const Name = ref('')
const Email = ref('')
const Role = ref<Role | ''>('waiter')

const RoleOptions = [
  { title: 'Waiter', value: 'waiter' },
  { title: 'Kitchen', value: 'kitchen' },
  { title: 'Manager', value: 'manager' },
]

const NameRules = [
  (value: string) => !!value?.trim() || 'Name is required',
  (value: string) =>
    (value?.trim().length ?? 0) >= 2 || 'Name must be at least 2 characters',
]

const EmailRules = [
  (value: string) => !!value?.trim() || 'Email is required',
  (value: string) =>
    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value) || 'Email is not valid',
  (value: string) =>
    !props.existingEmails
      .map((email) => email.toLowerCase())
      .includes(value.trim().toLowerCase()) || 'This email already exists',
]

function Reset() {
  Name.value = ''
  Email.value = ''
  Role.value = 'waiter'
  form.value?.resetValidation()
}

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
    email: Email.value.trim().toLowerCase(),
    role: Role.value as Role,
  })
  emit('update:modelValue', false)
}
</script>

<template>
  <v-dialog
    :model-value="modelValue"
    max-width="480"
    @update:model-value="emit('update:modelValue', $event)"
  >
    <v-card
      class="p-6"
      rounded="lg"
    >
      <h3 class="m-0 text-lg font-bold text-secondary">Add staff</h3>
      <p class="mt-1 mb-0 text-sm text-secondary/60">
        Add a team member to the staff list.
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
          v-model="Email"
          :rules="EmailRules"
          class="[&_.v-field]:rounded-xl!"
          color="accent"
          density="comfortable"
          label="Email"
          type="email"
          variant="outlined"
        />
        <v-select
          v-model="Role"
          :items="RoleOptions"
          :rules="[(value) => !!value || 'Role is required']"
          class="[&_.v-field]:rounded-xl!"
          color="accent"
          density="comfortable"
          label="Role"
          variant="outlined"
        />

        <p class="m-0 text-xs text-secondary/50">
          Prototype: the member is added to this list only.
        </p>

        <div class="mt-1 flex justify-end gap-2">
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
            Add staff
          </v-btn>
        </div>
      </v-form>
    </v-card>
  </v-dialog>
</template>
