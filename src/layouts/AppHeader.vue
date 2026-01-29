<script setup>
import { ref, computed } from 'vue'
import { BellIcon, UserCircleIcon } from '@heroicons/vue/24/outline'
import { notifications } from '@/data/notifications'
import BaseBadge from '@/components/common/BaseBadge.vue'

const unreadCount = computed(() => {
  return notifications.filter(n => !n.read).length
})
</script>

<template>
  <header class="bg-white border-b border-primary-200">
    <div class="px-6 py-4">
      <div class="flex items-center justify-between">
        <!-- Page Title / Breadcrumb Area -->
        <div>
          <h2 class="text-2xl font-semibold text-primary-900">
            <slot name="title">Dashboard</slot>
          </h2>
        </div>

        <!-- Header Actions -->
        <div class="flex items-center gap-4">
          <!-- Notifications -->
          <button
            type="button"
            class="relative p-2 text-primary-600 hover:text-primary-800 hover:bg-primary-50 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
            aria-label="View notifications"
          >
            <BellIcon class="w-6 h-6" />
            <span
              v-if="unreadCount > 0"
              class="absolute top-0 right-0 inline-flex items-center justify-center w-5 h-5 text-xs font-bold text-white bg-danger-600 rounded-full"
            >
              {{ unreadCount }}
            </span>
          </button>

          <!-- User Profile -->
          <div class="flex items-center gap-3">
            <div class="text-right">
              <p class="text-sm font-medium text-primary-900">
                Admin User
              </p>
              <p class="text-xs text-primary-600">
                Administrator
              </p>
            </div>
            <button
              type="button"
              class="p-1 text-primary-600 hover:text-primary-800 rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
              aria-label="User menu"
            >
              <UserCircleIcon class="w-8 h-8" />
            </button>
          </div>
        </div>
      </div>
    </div>
  </header>
</template>
