<script setup>
import { computed } from 'vue'
import AppointmentCard from './AppointmentCard.vue'

const props = defineProps({
  date: {
    type: Date,
    required: true
  },
  appointments: {
    type: Array,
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

const dayAppointments = computed(() => {
  const dayStr = props.formatDate(props.date)
  return props.appointments.filter(apt => apt.date === dayStr)
})

const getAppointmentsForHour = (hour) => {
  return dayAppointments.value.filter(apt => {
    const aptHour = parseInt(apt.startTime.split(':')[0])
    return aptHour === hour
  })
}
</script>

<template>
  <div class="bg-white rounded-lg border border-primary-200 overflow-hidden">
    <!-- Day Header -->
    <div class="p-4 bg-primary-50 border-b border-primary-200">
      <h3 class="text-lg font-semibold text-primary-900">
        {{ new Date(date).toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) }}
      </h3>
      <p class="text-sm text-primary-600 mt-1">
        {{ dayAppointments.length }} appointment{{ dayAppointments.length !== 1 ? 's' : '' }} scheduled
      </p>
    </div>

    <!-- Time Slots -->
    <div class="overflow-y-auto max-h-[600px]">
      <div
        v-for="slot in timeSlots"
        :key="slot.hour"
        class="flex border-b border-primary-200"
      >
        <!-- Time Label -->
        <div class="w-24 p-4 bg-primary-50 border-r border-primary-200 flex-shrink-0">
          <span class="text-sm font-medium text-primary-700">
            {{ slot.label }}
          </span>
        </div>

        <!-- Appointments -->
        <div class="flex-1 p-3 min-h-[100px]">
          <div class="space-y-2">
            <AppointmentCard
              v-for="appointment in getAppointmentsForHour(slot.hour)"
              :key="appointment.id"
              :appointment="appointment"
            />
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
