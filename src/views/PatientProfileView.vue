<script setup>
import { computed } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { patients } from '@/data/patients'
import { ChevronLeftIcon } from '@heroicons/vue/24/outline'
import PatientHeader from '@/components/patient/PatientHeader.vue'
import PatientInfoCard from '@/components/patient/PatientInfoCard.vue'
import MedicalHistoryCard from '@/components/patient/MedicalHistoryCard.vue'
import AppointmentsCard from '@/components/patient/AppointmentsCard.vue'
import ContactCard from '@/components/patient/ContactCard.vue'

const route = useRoute()
const router = useRouter()

const patient = computed(() => {
  return patients.find(p => p.id === route.params.id) || patients[0]
})

const goBack = () => {
  router.push('/patients')
}
</script>

<template>
  <div class="p-6">
    <div class="max-w-7xl mx-auto space-y-6">
      <!-- Back Button -->
      <button
        type="button"
        class="flex items-center gap-2 text-primary-600 hover:text-primary-800 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-500 rounded px-2 py-1"
        @click="goBack"
      >
        <ChevronLeftIcon class="w-4 h-4" />
        <span class="text-sm font-medium">Back to Patients List</span>
      </button>

      <!-- Patient Header -->
      <PatientHeader :patient="patient" />

      <!-- Patient Details Grid -->
      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Left Column: Main Info -->
        <div class="lg:col-span-2 space-y-6">
          <PatientInfoCard :patient="patient" />
          <MedicalHistoryCard :patient="patient" />
          <AppointmentsCard :patient-id="patient.id" />
        </div>

        <!-- Right Column: Sidebar -->
        <div class="space-y-6">
          <ContactCard :patient="patient" />
        </div>
      </div>
    </div>
  </div>
</template>
