<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import BaseBadge from '@/components/common/BaseBadge.vue'

const props = defineProps({
  appointment: {
    type: Object,
    required: true
  },
  compact: {
    type: Boolean,
    default: false
  }
})

const router = useRouter()

const statusVariant = computed(() => {
  switch (props.appointment.status) {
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
})

const viewPatient = () => {
  router.push(`/patients/${props.appointment.patientId}`)
}
</script>

<template>
  <div
    :class="[
      'p-3 rounded-lg border transition-all cursor-pointer',
      compact ? 'border-l-4' : 'border-l-4 hover:shadow-md',
      {
        'border-l-success-500 bg-success-50 border-success-200': appointment.status === 'confirmed',
        'border-l-warning-500 bg-warning-50 border-warning-200': appointment.status === 'pending',
        'border-l-danger-500 bg-danger-50 border-danger-200': appointment.status === 'cancelled',
        'border-l-primary-500 bg-primary-50 border-primary-200': appointment.status === 'completed'
      }
    ]"
    @click="viewPatient"
  >
    <div class="flex items-start justify-between gap-2">
      <div class="flex-1 min-w-0">
        <div class="flex items-center gap-2 mb-1">
          <p class="text-sm font-semibold text-primary-900 truncate">
            {{ appointment.patientName }}
          </p>
          <BaseBadge
            v-if="!compact"
            :variant="statusVariant"
            size="sm"
          >
            {{ appointment.status }}
          </BaseBadge>
        </div>

        <p class="text-xs text-primary-700 truncate">
          {{ appointment.doctorName }}
        </p>

        <div class="flex items-center gap-2 mt-1">
          <svg class="w-3 h-3 text-primary-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
          </svg>
          <span class="text-xs text-primary-600">
            {{ appointment.startTime }} - {{ appointment.endTime }}
          </span>
        </div>

        <p
          v-if="!compact"
          class="text-xs text-primary-600 mt-2 line-clamp-2"
        >
          {{ appointment.reason }}
        </p>
      </div>
    </div>
  </div>
</template>
