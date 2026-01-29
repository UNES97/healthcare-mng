<script setup>
import { ref, computed } from 'vue'
import { notifications as mockNotifications } from '@/data/notifications'
import NotificationItem from './NotificationItem.vue'

const props = defineProps({
  filters: {
    type: Object,
    default: () => ({
      type: 'all',
      priority: 'all',
      read: 'all'
    })
  }
})

const notifications = ref([...mockNotifications])

const filteredNotifications = computed(() => {
  return notifications.value.filter(notification => {
    // Type filter
    if (props.filters.type !== 'all' && notification.type !== props.filters.type) {
      return false
    }

    // Priority filter
    if (props.filters.priority !== 'all' && notification.priority !== props.filters.priority) {
      return false
    }

    // Read status filter
    if (props.filters.read === 'unread' && notification.read) {
      return false
    }
    if (props.filters.read === 'read' && !notification.read) {
      return false
    }

    return true
  })
})

const markAsRead = (id) => {
  const notification = notifications.value.find(n => n.id === id)
  if (notification) {
    notification.read = true
  }
}

const markAsUnread = (id) => {
  const notification = notifications.value.find(n => n.id === id)
  if (notification) {
    notification.read = false
  }
}

const markAllAsRead = () => {
  notifications.value.forEach(notification => {
    notification.read = true
  })
}
</script>

<template>
  <div class="bg-white rounded-lg border border-primary-200 overflow-hidden">
    <!-- Header -->
    <div class="border-b border-primary-200 p-4 flex items-center justify-between">
      <div>
        <h3 class="text-lg font-semibold text-primary-900">
          Notifications
        </h3>
        <p class="text-sm text-primary-600 mt-0.5">
          {{ filteredNotifications.length }} notification{{ filteredNotifications.length !== 1 ? 's' : '' }}
        </p>
      </div>
      <button
        v-if="filteredNotifications.some(n => !n.read)"
        type="button"
        class="text-sm text-primary-600 hover:text-primary-800 underline focus:outline-none focus:ring-2 focus:ring-primary-500 rounded px-2 py-1"
        @click="markAllAsRead"
      >
        Mark all as read
      </button>
    </div>

    <!-- Notifications List -->
    <div class="divide-y divide-primary-200 max-h-[600px] overflow-y-auto">
      <NotificationItem
        v-for="notification in filteredNotifications"
        :key="notification.id"
        :notification="notification"
        @mark-read="markAsRead"
        @mark-unread="markAsUnread"
      />

      <!-- Empty State -->
      <div
        v-if="filteredNotifications.length === 0"
        class="p-8 text-center"
      >
        <p class="text-primary-500">
          No notifications match your filters
        </p>
      </div>
    </div>
  </div>
</template>
