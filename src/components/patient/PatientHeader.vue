<script setup>
import BaseAvatar from '@/components/common/BaseAvatar.vue'
import BaseBadge from '@/components/common/BaseBadge.vue'

defineProps({
  patient: {
    type: Object,
    required: true
  }
})
</script>

<template>
  <div class="bg-white rounded-lg border border-primary-200 p-6">
    <div class="flex items-start gap-6">
      <!-- Avatar -->
      <BaseAvatar
        :name="patient.fullName"
        :alt="patient.fullName"
        size="xl"
      />

      <!-- Patient Info -->
      <div class="flex-1">
        <div class="flex items-start justify-between">
          <div>
            <h1 class="text-2xl font-bold text-primary-900">
              {{ patient.fullName }}
            </h1>
            <div class="flex items-center gap-3 mt-2">
              <span class="text-sm text-primary-600">
                {{ patient.age }} years old
              </span>
              <span class="text-primary-300">•</span>
              <span class="text-sm text-primary-600">
                {{ patient.gender }}
              </span>
              <span class="text-primary-300">•</span>
              <span class="text-sm text-primary-600">
                Blood Type: {{ patient.bloodType }}
              </span>
            </div>
          </div>

          <!-- Quick Stats -->
          <div class="flex gap-3">
            <div class="text-center">
              <div class="text-2xl font-bold text-primary-900">
                {{ patient.medicalHistory?.length || 0 }}
              </div>
              <div class="text-xs text-primary-600">
                Conditions
              </div>
            </div>
            <div class="text-center">
              <div class="text-2xl font-bold text-primary-900">
                {{ patient.medications?.length || 0 }}
              </div>
              <div class="text-xs text-primary-600">
                Medications
              </div>
            </div>
            <div class="text-center">
              <div class="text-2xl font-bold text-primary-900">
                {{ patient.allergies?.length || 0 }}
              </div>
              <div class="text-xs text-primary-600">
                Allergies
              </div>
            </div>
          </div>
        </div>

        <!-- Allergies Alert -->
        <div
          v-if="patient.allergies && patient.allergies.length > 0"
          class="mt-4 p-3 bg-danger-50 border border-danger-200 rounded-lg"
        >
          <div class="flex items-center gap-2">
            <svg class="w-5 h-5 text-danger-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" />
            </svg>
            <span class="text-sm font-semibold text-danger-900">
              Allergies:
            </span>
            <div class="flex gap-2">
              <BaseBadge
                v-for="allergy in patient.allergies"
                :key="allergy"
                variant="danger"
              >
                {{ allergy }}
              </BaseBadge>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>
