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
  isTodayDate: {
    type: Function,
    required: true
  },
  formatDate: {
    type: Function,
    required: true
  }
})

const timeSlots = computed(() => {
  const slots = []
  for (let hour = 8; hour <= 18; hour++) {
    slots.push({
      hour,
      label: `${hour > 12 ? hour - 12 : hour}:00 ${hour >= 12 ? 'PM' : 'AM'}`
    })
  }
  return slots
})

const getAppointmentsForDay = (day) => {
  const dayStr = props.formatDate(day)
  return props.appointments.filter(apt => apt.date === dayStr)
}
</script>

<template>
  <div class="bg-white rounded-lg border border-primary-200 overflow-hidden">
    <!-- Week Days Header -->
    <div class="grid grid-cols-8 border-b border-primary-200 sticky top-0 bg-white z-10">
      <div class="p-3 bg-primary-50 border-r border-primary-200">
        <span class="text-sm font-semibold text-primary-700">Time</span>
      </div>
      <div
        v-for="(day, index) in days"
        :key="index"
        :class="[
          'p-3 text-center border-r border-primary-200',
          { 'bg-primary-100': isTodayDate(day), 'bg-primary-50': !isTodayDate(day) }
        ]"
      >
        <div class="text-xs font-medium text-primary-600">
          {{ new Date(day).toLocaleDateString('en-US', { weekday: 'short' }) }}
        </div>
        <div
          :class="[
            'text-lg font-bold mt-1',
            { 'text-primary-900': isTodayDate(day), 'text-primary-700': !isTodayDate(day) }
          ]"
        >
          {{ new Date(day).getDate() }}
        </div>
      </div>
    </div>

    <!-- Time Slots Grid -->
    <div class="overflow-y-auto max-h-[600px]">
      <div
        v-for="slot in timeSlots"
        :key="slot.hour"
        class="grid grid-cols-8 border-b border-primary-200"
      >
        <!-- Time Label -->
        <div class="p-3 bg-primary-50 border-r border-primary-200 text-center">
          <span class="text-xs font-medium text-primary-600">
            {{ slot.label }}
          </span>
        </div>

        <!-- Day Cells -->
        <div
          v-for="(day, index) in days"
          :key="index"
          class="p-2 border-r border-primary-200 min-h-[80px]"
        >
          <!-- Appointments in this time slot -->
          <div class="space-y-1">
            <AppointmentCard
              v-for="appointment in getAppointmentsForDay(day).filter(apt => {
                const hour = parseInt(apt.startTime.split(':')[0])
                return hour === slot.hour
              })"
              :key="appointment.id"
              :appointment="appointment"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
