<script setup>
import BaseCard from '@/components/common/BaseCard.vue'
import BaseBadge from '@/components/common/BaseBadge.vue'

defineProps({
  patient: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <BaseCard>
    <template #header>
      <h3 class="text-lg font-semibold text-primary-900">
        Medical History
      </h3>
    </template>

    <div class="space-y-6">
      <!-- Medical Conditions -->
      <div>
        <h4 class="text-sm font-semibold text-primary-900 mb-3">
          Conditions
        </h4>
        <div
          v-if="patient.medicalHistory && patient.medicalHistory.length > 0"
          class="space-y-3"
        >
          <div
            v-for="(condition, index) in patient.medicalHistory"
            :key="index"
            class="flex items-start justify-between p-3 bg-primary-50 rounded-lg"
          >
            <div>
              <p class="text-sm font-medium text-primary-900">
                {{ condition.condition }}
              </p>
              <p class="text-xs text-primary-600 mt-1">
                Diagnosed: {{ new Date(condition.diagnosedDate).toLocaleDateString() }}
              </p>
            </div>
            <BaseBadge
              :variant="condition.status === 'Ongoing' ? 'warning' : 'success'"
              size="sm"
            >
              {{ condition.status }}
            </BaseBadge>
          </div>
        </div>
        <p
          v-else
          class="text-sm text-primary-500 italic"
        >
          No medical conditions on record
        </p>
      </div>

      <!-- Medications -->
      <div>
        <h4 class="text-sm font-semibold text-primary-900 mb-3">
          Current Medications
        </h4>
        <div
          v-if="patient.medications && patient.medications.length > 0"
          class="space-y-3"
        >
          <div
            v-for="(medication, index) in patient.medications"
            :key="index"
            class="p-3 border border-primary-200 rounded-lg"
          >
            <div class="flex items-start justify-between">
              <div>
                <p class="text-sm font-medium text-primary-900">
                  {{ medication.name }}
                </p>
                <p class="text-xs text-primary-600 mt-1">
                  {{ medication.dosage }} - {{ medication.frequency }}
                </p>
              </div>
              <span class="text-xs text-primary-500">
                Since {{ new Date(medication.prescribedDate).getFullYear() }}
              </span>
            </div>
          </div>
        </div>
        <p
          v-else
          class="text-sm text-primary-500 italic"
        >
          No current medications
        </p>
      </div>

      <!-- Allergies -->
      <div>
        <h4 class="text-sm font-semibold text-primary-900 mb-3">
          Known Allergies
        </h4>
        <div
          v-if="patient.allergies && patient.allergies.length > 0"
          class="flex flex-wrap gap-2"
        >
          <BaseBadge
            v-for="allergy in patient.allergies"
            :key="allergy"
            variant="danger"
          >
            {{ allergy }}
          </BaseBadge>
        </div>
        <p
          v-else
          class="text-sm text-primary-500 italic"
        >
          No known allergies
        </p>
      </div>
    </div>
  </BaseCard>
</template>
