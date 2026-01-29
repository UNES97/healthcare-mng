<script setup>
import { computed } from 'vue'
import AppointmentCard from './AppointmentCard.vue'

const props = defineProps({
  days: {
    type: Array,
    required: true
  },
  appointments: {
    type: Array,
    required: true
  },
  isCurrentMonth: {
    type: Function,
    required: true
  },
  isTodayDate: {
    type: Function,
    required: true
  },
  formatDate: {
    type: Function,
    required: true
  }
})

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const getAppointmentsForDay = (day) => {
  const dayStr = props.formatDate(day)
  return props.appointments.filter(apt => apt.date === dayStr)
}
</script>

<template>
  <div class="bg-white rounded-lg border border-primary-200 overflow-hidden">
    <!-- Days of Week Header -->
    <div class="grid grid-cols-7 border-b border-primary-200">
      <div
        v-for="day in daysOfWeek"
        :key="day"
        class="p-3 text-center bg-primary-50"
      >
        <span class="text-sm font-semibold text-primary-700">
          {{ day }}
        </span>
      </div>
    </div>

    <!-- Calendar Grid -->
    <div class="grid grid-cols-7">
      <div
        v-for="(day, index) in days"
        :key="index"
        :class="[
          'min-h-[120px] p-2 border-r border-b border-primary-200',
          { 'bg-primary-25': !isCurrentMonth(day) },
          { 'bg-primary-100': isTodayDate(day) }
        ]"
      >
        <!-- Day Number -->
        <div class="flex items-center justify-between mb-2">
          <span
            :class="[
              'text-sm font-medium',
              {
                'text-primary-400': !isCurrentMonth(day),
                'text-primary-900': isCurrentMonth(day),
                'text-primary-900 font-bold': isTodayDate(day)
              }
            ]"
          >
            {{ new Date(day).getDate() }}
          </span>
        </div>

        <!-- Appointments -->
        <div class="space-y-1">
          <AppointmentCard
            v-for="appointment in getAppointmentsForDay(day).slice(0, 2)"
            :key="appointment.id"
            :appointment="appointment"
            compact
          />

          <!-- More indicator -->
          <div
            v-if="getAppointmentsForDay(day).length > 2"
            class="text-xs text-primary-600 font-medium px-2"
          >
            +{{ getAppointmentsForDay(day).length - 2 }} more
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
