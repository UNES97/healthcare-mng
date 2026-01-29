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
        Patient Information
      </h3>
    </template>

    <div class="space-y-4">
      <!-- Contact Information -->
      <div>
        <h4 class="text-sm font-semibold text-primary-900 mb-3">
          Contact Information
        </h4>
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="text-xs font-medium text-primary-600">Email</label>
            <p class="text-sm text-primary-900 mt-1">
              {{ patient.email }}
            </p>
          </div>
          <div>
            <label class="text-xs font-medium text-primary-600">Phone</label>
            <p class="text-sm text-primary-900 mt-1">
              {{ patient.phone }}
            </p>
          </div>
        </div>
      </div>

      <!-- Address -->
      <div>
        <h4 class="text-sm font-semibold text-primary-900 mb-3">
          Address
        </h4>
        <p class="text-sm text-primary-900">
          {{ patient.address.street }}<br>
          {{ patient.address.city }}, {{ patient.address.state }} {{ patient.address.zip }}
        </p>
      </div>

      <!-- Personal Details -->
      <div>
        <h4 class="text-sm font-semibold text-primary-900 mb-3">
          Personal Details
        </h4>
        <div class="grid grid-cols-2 gap-4">
          <div>
            <label class="text-xs font-medium text-primary-600">Date of Birth</label>
            <p class="text-sm text-primary-900 mt-1">
              {{ new Date(patient.dateOfBirth).toLocaleDateString() }}
            </p>
          </div>
          <div>
            <label class="text-xs font-medium text-primary-600">Gender</label>
            <p class="text-sm text-primary-900 mt-1">
              {{ patient.gender }}
            </p>
          </div>
          <div>
            <label class="text-xs font-medium text-primary-600">Blood Type</label>
            <p class="text-sm text-primary-900 mt-1">
              {{ patient.bloodType }}
            </p>
          </div>
        </div>
      </div>
    </div>
  </BaseCard>
</template>
