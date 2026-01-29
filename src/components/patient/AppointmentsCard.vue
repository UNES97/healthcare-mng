<script setup>
import { computed } from 'vue'
import BaseCard from '@/components/common/BaseCard.vue'
import BaseBadge from '@/components/common/BaseBadge.vue'
import { appointments } from '@/data/appointments'

const props = defineProps({
  patientId: {
    type: String,
    required: true
  }
})

const patientAppointments = computed(() => {
  return appointments
    .filter(apt => apt.patientId === props.patientId)
    .sort((a, b) => new Date(b.date) - new Date(a.date))
})

const statusVariant = (status) => {
  switch (status) {
    case 'confirmed':
      return 'success'
    case 'pending':
      return 'warning'
    case 'cancelled':
      return 'danger'
    case 'completed':
      return 'primary'
    default:
      return 'primary'
  }
}
</script>

<template>
  <BaseCard>
    <template #header>
      <h3 class="text-lg font-semibold text-primary-900">
        Appointment History
      </h3>
    </template>

    <div class="space-y-3">
      <div
        v-for="appointment in patientAppointments"
        :key="appointment.id"
        class="p-3 border border-primary-200 rounded-lg hover:bg-primary-50 transition-colors"
      >
        <div class="flex items-start justify-between">
          <div class="flex-1">
            <div class="flex items-center gap-2 mb-1">
              <p class="text-sm font-medium text-primary-900">
                {{ appointment.doctorName }}
              </p>
              <BaseBadge
                :variant="statusVariant(appointment.status)"
                size="sm"
              >
                {{ appointment.status }}
              </BaseBadge>
            </div>
            <p class="text-xs text-primary-600">
              {{ appointment.specialty }}
            </p>
            <p class="text-xs text-primary-600 mt-1">
              {{ new Date(appointment.date).toLocaleDateString() }} at {{ appointment.startTime }}
            </p>
            <p class="text-xs text-primary-700 mt-2">
              {{ appointment.reason }}
            </p>
          </div>
          <span class="text-xs text-primary-500 capitalize">
            {{ appointment.type }}
          </span>
        </div>
      </div>

      <p
        v-if="patientAppointments.length === 0"
        class="text-sm text-primary-500 italic text-center py-4"
      >
        No appointments on record
      </p>
    </div>
  </BaseCard>
</template>
