<script setup>
import BaseCard from '@/components/common/BaseCard.vue'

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
        Emergency Contact & Insurance
      </h3>
    </template>

    <div class="space-y-6">
      <!-- Emergency Contact -->
      <div>
        <h4 class="text-sm font-semibold text-primary-900 mb-3">
          Emergency Contact
        </h4>
        <div class="space-y-2">
          <div>
            <label class="text-xs font-medium text-primary-600">Name</label>
            <p class="text-sm text-primary-900 mt-1">
              {{ patient.emergencyContact.name }}
            </p>
          </div>
          <div>
            <label class="text-xs font-medium text-primary-600">Relationship</label>
            <p class="text-sm text-primary-900 mt-1">
              {{ patient.emergencyContact.relationship }}
            </p>
          </div>
          <div>
            <label class="text-xs font-medium text-primary-600">Phone</label>
            <p class="text-sm text-primary-900 mt-1">
              {{ patient.emergencyContact.phone }}
            </p>
          </div>
        </div>
      </div>

      <!-- Insurance Information -->
      <div>
        <h4 class="text-sm font-semibold text-primary-900 mb-3">
          Insurance Information
        </h4>
        <div class="space-y-2">
          <div>
            <label class="text-xs font-medium text-primary-600">Provider</label>
            <p class="text-sm text-primary-900 mt-1">
              {{ patient.insurance.provider }}
            </p>
          </div>
          <div>
            <label class="text-xs font-medium text-primary-600">Policy Number</label>
            <p class="text-sm text-primary-900 mt-1 font-mono">
              {{ patient.insurance.policyNumber }}
            </p>
          </div>
          <div>
            <label class="text-xs font-medium text-primary-600">Group Number</label>
            <p class="text-sm text-primary-900 mt-1 font-mono">
              {{ patient.insurance.groupNumber }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </BaseCard>
</template>
