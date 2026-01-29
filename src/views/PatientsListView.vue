<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { patients } from '@/data/patients'
import BaseCard from '@/components/common/BaseCard.vue'
import BaseAvatar from '@/components/common/BaseAvatar.vue'
import BaseBadge from '@/components/common/BaseBadge.vue'
import BaseInput from '@/components/common/BaseInput.vue'

const router = useRouter()
const searchQuery = ref('')

const filteredPatients = computed(() => {
  if (!searchQuery.value) return patients

  const query = searchQuery.value.toLowerCase()
  return patients.filter(patient =>
    patient.fullName.toLowerCase().includes(query) ||
    patient.email.toLowerCase().includes(query) ||
    patient.phone.includes(query)
  )
})

const viewPatient = (patientId) => {
  router.push(`/patients/${patientId}`)
}
</script>

<template>
  <div class="p-6">
    <div class="max-w-7xl mx-auto">
      <!-- Header -->
      <div class="mb-6">
        <h1 class="text-3xl font-bold text-primary-900">
          Patients
        </h1>
        <p class="text-primary-600 mt-2">
          Browse and manage patient records
        </p>
      </div>

      <!-- Search -->
      <div class="mb-6">
        <BaseInput
          v-model="searchQuery"
          type="text"
          placeholder="Search by name, email, or phone..."
          label="Search Patients"
        />
      </div>

      <!-- Stats -->
      <div class="grid grid-cols-1 md:grid-cols-4 gap-4 mb-6">
        <BaseCard padding="md">
          <div class="text-center">
            <div class="text-3xl font-bold text-primary-900">
              {{ patients.length }}
            </div>
            <div class="text-sm text-primary-600 mt-1">
              Total Patients
            </div>
          </div>
        </BaseCard>

        <BaseCard padding="md">
          <div class="text-center">
            <div class="text-3xl font-bold text-success-600">
              {{ patients.filter(p => p.medicalHistory?.length === 0).length }}
            </div>
            <div class="text-sm text-primary-600 mt-1">
              No Conditions
            </div>
          </div>
        </BaseCard>

        <BaseCard padding="md">
          <div class="text-center">
            <div class="text-3xl font-bold text-warning-600">
              {{ patients.filter(p => p.allergies?.length > 0).length }}
            </div>
            <div class="text-sm text-primary-600 mt-1">
              With Allergies
            </div>
          </div>
        </BaseCard>

        <BaseCard padding="md">
          <div class="text-center">
            <div class="text-3xl font-bold text-primary-600">
              {{ patients.filter(p => p.medications?.length > 0).length }}
            </div>
            <div class="text-sm text-primary-600 mt-1">
              On Medications
            </div>
          </div>
        </BaseCard>
      </div>

      <!-- Patients List -->
      <div class="grid grid-cols-1 gap-2">
        <div
          v-for="patient in filteredPatients"
          :key="patient.id"
          class="bg-white border border-primary-200 rounded-lg p-3 cursor-pointer hover:bg-primary-50 hover:border-primary-300 transition-all"
          @click="viewPatient(patient.id)"
        >
          <div class="flex items-center gap-3">
            <!-- Avatar -->
            <BaseAvatar
              :name="patient.fullName"
              :alt="patient.fullName"
              size="md"
            />

            <!-- Patient Info -->
            <div class="flex-1 min-w-0">
              <div class="flex items-center justify-between gap-2">
                <div class="flex items-center gap-3 min-w-0">
                  <h3 class="text-base font-semibold text-primary-900 truncate">
                    {{ patient.fullName }}
                  </h3>
                  <span class="text-xs text-primary-500 flex-shrink-0">
                    {{ patient.age }}y • {{ patient.gender }} • {{ patient.bloodType }}
                  </span>
                </div>

                <!-- Quick Stats & Badges -->
                <div class="flex items-center gap-2 flex-shrink-0">
                  <BaseBadge
                    v-if="patient.allergies && patient.allergies.length > 0"
                    variant="danger"
                    size="sm"
                  >
                    {{ patient.allergies.length }} Allergy
                  </BaseBadge>
                  <BaseBadge
                    v-if="patient.medicalHistory && patient.medicalHistory.length > 0"
                    variant="warning"
                    size="sm"
                  >
                    {{ patient.medicalHistory.length }} Condition{{ patient.medicalHistory.length !== 1 ? 's' : '' }}
                  </BaseBadge>
                </div>
              </div>

              <!-- Contact - Inline -->
              <div class="flex items-center gap-4 mt-1 text-xs text-primary-600">
                <span class="truncate">{{ patient.email }}</span>
                <span class="text-primary-300">•</span>
                <span class="flex-shrink-0">{{ patient.phone }}</span>
              </div>
            </div>
          </div>
        </div>

        <!-- Empty State -->
        <div
          v-if="filteredPatients.length === 0"
          class="text-center py-12"
        >
          <p class="text-primary-500">
            No patients found matching "{{ searchQuery }}"
          </p>
        </div>
      </div>
    </div>
  </div>
</template>
