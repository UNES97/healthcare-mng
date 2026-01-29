<script setup>
import { ref, computed } from 'vue'
import { useRoute, RouterLink } from 'vue-router'
import { CalendarIcon, UserGroupIcon, UserCircleIcon, BellIcon } from '@heroicons/vue/24/outline'

const route = useRoute()

const navigation = [
  { name: 'Calendar', path: '/calendar', icon: CalendarIcon },
  { name: 'Patients', path: '/patients', icon: UserCircleIcon },
  { name: 'Doctors', path: '/doctors', icon: UserGroupIcon },
  { name: 'Notifications', path: '/notifications', icon: BellIcon }
]

const isActive = (path) => {
  if (path === '/calendar') {
    return route.path === path
  }
  if (path === '/patients') {
    return route.path.startsWith('/patients')
  }
  return route.path.startsWith(path)
}
</script>

<template>
  <aside class="w-64 bg-white border-r border-primary-200 h-full">
    <div class="flex flex-col h-full">
      <!-- Logo / Brand -->
      <div class="p-6 border-b border-primary-200">
        <h1 class="text-xl font-bold text-primary-800">
          Healthcare
        </h1>
        <p class="text-sm text-primary-600 mt-1">
          Appointment Management
        </p>
      </div>

      <!-- Navigation -->
      <nav class="flex-1 p-4" aria-label="Main navigation">
        <ul class="space-y-2">
          <li v-for="item in navigation" :key="item.name">
            <RouterLink
              :to="item.path"
              :class="[
                'flex items-center gap-3 px-4 py-3 rounded-lg text-sm font-medium transition-colors',
                'focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2',
                isActive(item.path)
                  ? 'bg-primary-100 text-primary-800'
                  : 'text-primary-600 hover:bg-primary-50 hover:text-primary-800'
              ]"
              :aria-current="isActive(item.path) ? 'page' : undefined"
            >
              <component :is="item.icon" class="w-5 h-5" />
              {{ item.name }}
            </RouterLink>
          </li>
        </ul>
      </nav>

      <!-- Footer -->
      <div class="p-4 border-t border-primary-200">
        <p class="text-xs text-primary-500 text-center">
          © 2026 Healthcare System
        </p>
      </div>
    </div>
  </aside>
</template>
