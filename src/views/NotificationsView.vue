<script setup>
import { ref } from 'vue'
import NotificationList from '@/components/notifications/NotificationList.vue'
import NotificationFilter from '@/components/notifications/NotificationFilter.vue'

const filters = ref({
  type: 'all',
  priority: 'all',
  read: 'all'
})
</script>

<template>
  <div class="p-6">
    <div class="max-w-7xl mx-auto">
      <div class="mb-6">
        <h1 class="text-3xl font-bold text-primary-900">
          Notifications Center
        </h1>
        <p class="text-primary-600 mt-2">
          Stay updated with your appointments and system alerts
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <!-- Filters Sidebar -->
        <div class="lg:col-span-1">
          <NotificationFilter v-model="filters" />
        </div>

        <!-- Notifications List -->
        <div class="lg:col-span-3">
          <NotificationList :filters="filters" />
        </div>
      </div>
    </div>
  </div>
</template>
