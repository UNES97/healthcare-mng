<script setup>
import { ChevronLeftIcon, ChevronRightIcon } from '@heroicons/vue/24/outline'
import BaseButton from '@/components/common/BaseButton.vue'

const props = defineProps({
  title: {
    type: String,
    required: true
  },
  viewMode: {
    type: String,
    required: true
  }
})

const emit = defineEmits(['previous', 'next', 'today', 'view-change'])

const viewModes = [
  { value: 'day', label: 'Day' },
  { value: 'week', label: 'Week' },
  { value: 'month', label: 'Month' }
]
</script>

<template>
  <div class="flex items-center justify-between p-4 bg-white border-b border-primary-200">
    <!-- Title & Navigation -->
    <div class="flex items-center gap-4">
      <h2 class="text-2xl font-bold text-primary-900">
        {{ title }}
      </h2>

      <div class="flex items-center gap-2">
        <button
          type="button"
          class="p-2 hover:bg-primary-100 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
          aria-label="Previous period"
          @click="emit('previous')"
        >
          <ChevronLeftIcon class="w-5 h-5 text-primary-700" />
        </button>

        <BaseButton
          variant="secondary"
          size="sm"
          @click="emit('today')"
        >
          Today
        </BaseButton>

        <button
          type="button"
          class="p-2 hover:bg-primary-100 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500"
          aria-label="Next period"
          @click="emit('next')"
        >
          <ChevronRightIcon class="w-5 h-5 text-primary-700" />
        </button>
      </div>
    </div>

    <!-- View Mode Selector -->
    <div class="flex items-center gap-1 bg-primary-100 rounded-lg p-1">
      <button
        v-for="mode in viewModes"
        :key="mode.value"
        type="button"
        :class="[
          'px-4 py-2 rounded-md text-sm font-medium transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500',
          viewMode === mode.value
            ? 'bg-white text-primary-900 shadow-sm'
            : 'text-primary-700 hover:text-primary-900'
        ]"
        @click="emit('view-change', mode.value)"
      >
        {{ mode.label }}
      </button>
    </div>
  </div>
</template>
