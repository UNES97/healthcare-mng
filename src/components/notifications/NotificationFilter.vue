<script setup>
import { ref } from 'vue'

const props = defineProps({
  modelValue: {
    type: Object,
    default: () => ({
      type: 'all',
      priority: 'all',
      read: 'all'
    })
  }
})

const emit = defineEmits(['update:modelValue'])

const filters = ref(props.modelValue)

const updateFilter = (key, value) => {
  filters.value = { ...filters.value, [key]: value }
  emit('update:modelValue', filters.value)
}
</script>

<template>
  <div class="bg-white border border-primary-200 rounded-lg p-4">
    <h3 class="text-sm font-semibold text-primary-900 mb-3">
      Filter Notifications
    </h3>

    <div class="space-y-4">
      <!-- Type Filter -->
      <div>
        <label class="block text-xs font-medium text-primary-700 mb-2">
          Type
        </label>
        <select
          :value="filters.type"
          class="w-full px-3 py-2 border border-primary-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          @change="updateFilter('type', $event.target.value)"
        >
          <option value="all">All Types</option>
          <option value="appointment">Appointment</option>
          <option value="reminder">Reminder</option>
          <option value="alert">Alert</option>
          <option value="system">System</option>
        </select>
      </div>

      <!-- Priority Filter -->
      <div>
        <label class="block text-xs font-medium text-primary-700 mb-2">
          Priority
        </label>
        <select
          :value="filters.priority"
          class="w-full px-3 py-2 border border-primary-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          @change="updateFilter('priority', $event.target.value)"
        >
          <option value="all">All Priorities</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
      </div>

      <!-- Read Status Filter -->
      <div>
        <label class="block text-xs font-medium text-primary-700 mb-2">
          Status
        </label>
        <select
          :value="filters.read"
          class="w-full px-3 py-2 border border-primary-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-primary-500"
          @change="updateFilter('read', $event.target.value)"
        >
          <option value="all">All</option>
          <option value="unread">Unread Only</option>
          <option value="read">Read Only</option>
        </select>
      </div>
    </div>
  </div>
</template>
