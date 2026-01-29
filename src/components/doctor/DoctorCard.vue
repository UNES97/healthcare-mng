<script setup>
import BaseCard from '@/components/common/BaseCard.vue'
import BaseAvatar from '@/components/common/BaseAvatar.vue'
import BaseBadge from '@/components/common/BaseBadge.vue'

defineProps({
  doctor: {
    type: Object,
    required: true
  }
})

const daysOfWeek = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat']

const getAvailableDays = (doctor) => {
  return doctor.availability.map(avail => daysOfWeek[avail.dayOfWeek])
}
</script>

<template>
  <BaseCard padding="md">
    <div class="flex items-start gap-4">
      <!-- Avatar -->
      <BaseAvatar
        :name="doctor.fullName"
        :alt="doctor.fullName"
        size="lg"
      />

      <!-- Doctor Info -->
      <div class="flex-1">
        <h3 class="text-lg font-semibold text-primary-900">
          {{ doctor.fullName }}
        </h3>
        <p class="text-sm text-primary-600 mt-1">
          {{ doctor.specialty }}
        </p>

        <!-- Contact -->
        <div class="mt-3 space-y-1">
          <p class="text-xs text-primary-700">
            <span class="font-medium">Email:</span> {{ doctor.email }}
          </p>
          <p class="text-xs text-primary-700">
            <span class="font-medium">Phone:</span> {{ doctor.phone }}
          </p>
        </div>

        <!-- Availability Summary -->
        <div class="mt-3">
          <p class="text-xs font-medium text-primary-600 mb-2">
            Available Days:
          </p>
          <div class="flex flex-wrap gap-1">
            <BaseBadge
              v-for="day in getAvailableDays(doctor)"
              :key="day"
              variant="success"
              size="sm"
            >
              {{ day }}
            </BaseBadge>
          </div>
        </div>

        <!-- Appointment Duration -->
        <div class="mt-3">
          <p class="text-xs text-primary-600">
            <span class="font-medium">Appointment Duration:</span> {{ doctor.appointmentDuration }} minutes
          </p>
        </div>
      </div>
    </div>
  </BaseCard>
</template>
