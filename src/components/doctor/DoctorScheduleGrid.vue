<script setup>
import { computed } from 'vue'
import BaseBadge from '@/components/common/BaseBadge.vue'

const props = defineProps({
  doctor: {
    type: Object,
    required: true
  }
})

const daysOfWeek = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']

const scheduleByDay = computed(() => {
  const schedule = {}
  daysOfWeek.forEach((day, index) => {
    schedule[day] = {
      dayIndex: index,
      slots: []
    }
  })

  props.doctor.availability.forEach(avail => {
    const dayName = daysOfWeek[avail.dayOfWeek]
    schedule[dayName].slots = avail.slots
  })

  return schedule
})

const hasAvailability = (day) => {
  return scheduleByDay.value[day].slots.length > 0
}
</script>

<template>
  <div class="bg-white rounded-lg border border-primary-200 overflow-hidden">
    <div class="border-b border-primary-200 p-4 bg-primary-50">
      <h3 class="text-lg font-semibold text-primary-900">
        Weekly Schedule
      </h3>
      <p class="text-sm text-primary-600 mt-1">
        {{ doctor.fullName }}
      </p>
    </div>

    <div class="divide-y divide-primary-200">
      <div
        v-for="day in daysOfWeek"
        :key="day"
        class="p-4"
      >
        <div class="flex items-start gap-4">
          <!-- Day Name -->
          <div class="w-24 flex-shrink-0">
            <h4 class="text-sm font-semibold text-primary-900">
              {{ day }}
            </h4>
          </div>

          <!-- Time Slots -->
          <div class="flex-1">
            <div
              v-if="hasAvailability(day)"
              class="space-y-2"
            >
              <div
                v-for="(slot, index) in scheduleByDay[day].slots"
                :key="index"
                class="flex items-center gap-2"
              >
                <div class="flex items-center gap-2 bg-success-50 border border-success-200 rounded px-3 py-2">
                  <svg class="w-4 h-4 text-success-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                  </svg>
                  <span class="text-sm font-medium text-success-900">
                    {{ slot.startTime }} - {{ slot.endTime }}
                  </span>
                </div>
                <BaseBadge
                  :variant="slot.available ? 'success' : 'danger'"
                  size="sm"
                >
                  {{ slot.available ? 'Available' : 'Unavailable' }}
                </BaseBadge>
              </div>
            </div>
            <p
              v-else
              class="text-sm text-primary-500 italic"
            >
              Not available
            </p>
          </div>
        </div>
      </div>
    </div>

    <!-- Blocked Dates -->
    <div
      v-if="doctor.blockedDates && doctor.blockedDates.length > 0"
      class="border-t border-primary-200 p-4 bg-danger-50"
    >
      <h4 class="text-sm font-semibold text-danger-900 mb-2">
        Blocked Dates (Vacation/Out of Office)
      </h4>
      <div class="flex flex-wrap gap-2">
        <BaseBadge
          v-for="date in doctor.blockedDates"
          :key="date"
          variant="danger"
        >
          {{ new Date(date).toLocaleDateString() }}
        </BaseBadge>
      </div>
    </div>
  </div>
</template>
