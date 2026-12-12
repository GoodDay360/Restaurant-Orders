<script setup lang="ts">
/*
 * Manager page.
 * Same shell as the waiter and kitchen pages: slate top bar with the title and
 * Logout button, then a light content area. The content is split into three
 * tabs (Menu, Staff, Settings) so the manager can keep an eye on the
 * restaurant without leaving the page.
 */
import { ref } from 'vue'
import LogoutButton from '@/components/LogoutButton.vue'
import MenuPanel from './components/MenuPanel.vue'
import StaffPanel from './components/StaffPanel.vue'
import SettingsPanel from './components/SettingsPanel.vue'

type TabKey = 'menu' | 'staff' | 'settings'

const Tabs: { key: TabKey; label: string }[] = [
  { key: 'menu', label: 'Menu' },
  { key: 'staff', label: 'Staff' },
  { key: 'settings', label: 'Settings' },
]

const ActiveTab = ref<TabKey>('menu')
</script>

<template>
  <div class="flex h-dvh w-full flex-col bg-primary">
    <!-- Top bar -->
    <div class="flex w-full items-center justify-between gap-5 bg-secondary px-5 py-2.5">
      <div class="flex items-baseline gap-3">
        <h2 class="text-secondary-text">Manager</h2>
        <span class="hidden text-sm text-secondary-text/60 sm:inline">
          Menu, staff and settings
        </span>
      </div>
      <logout-button />
    </div>

    <!-- Content -->
    <div class="flex w-full flex-1 flex-col overflow-hidden px-4 py-4 md:px-6">
      <div class="mx-auto flex w-full max-w-[1100px] flex-1 flex-col overflow-hidden">
        <!-- Tabs -->
        <div class="flex flex-wrap gap-2">
          <button
            v-for="tab in Tabs"
            :key="tab.key"
            type="button"
            class="
              cursor-pointer rounded-md border px-4 py-2 text-sm font-semibold
              transition-colors
            "
            :class="ActiveTab === tab.key
              ? 'border-secondary bg-secondary text-white'
              : 'border-secondary/10 bg-surface text-secondary hover:bg-primary/60'"
            :aria-pressed="ActiveTab === tab.key"
            @click="ActiveTab = tab.key"
          >
            {{ tab.label }}
          </button>
        </div>

        <!-- Panels stay mounted so their loaded data is kept when switching -->
        <div class="mt-4 flex-1 overflow-auto pb-4">
          <menu-panel v-show="ActiveTab === 'menu'" />
          <staff-panel v-show="ActiveTab === 'staff'" />
          <settings-panel v-show="ActiveTab === 'settings'" />
        </div>
      </div>
    </div>
  </div>
</template>
