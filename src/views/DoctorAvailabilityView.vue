<script setup>
import { ref } from 'vue'
import { doctors } from '@/data/doctors'
import DoctorCard from '@/components/doctor/DoctorCard.vue'
import DoctorScheduleGrid from '@/components/doctor/DoctorScheduleGrid.vue'

const selectedDoctor = ref(doctors[0])
</script>

<template>
  <div class="p-6">
    <div class="max-w-7xl mx-auto">
      <div class="mb-6">
        <h1 class="text-3xl font-bold text-primary-900">
          Doctor Availability
        </h1>
        <p class="text-primary-600 mt-2">
          View and manage doctor schedules and availability
        </p>
      </div>

      <div class="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <!-- Doctors List -->
        <div class="lg:col-span-1">
          <div class="bg-white rounded-lg border border-primary-200 p-4">
            <h3 class="text-lg font-semibold text-primary-900 mb-4">
              All Doctors
            </h3>
            <div class="space-y-3">
              <button
                v-for="doctor in doctors"
                :key="doctor.id"
                type="button"
                :class="[
                  'w-full text-left p-3 rounded-lg border transition-colors',
                  'focus:outline-none focus:ring-2 focus:ring-primary-500',
                  selectedDoctor.id === doctor.id
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-primary-200 hover:bg-primary-50'
                ]"
                @click="selectedDoctor = doctor"
              >
                <p class="text-sm font-semibold text-primary-900">
                  {{ doctor.fullName }}
                </p>
                <p class="text-xs text-primary-600 mt-1">
                  {{ doctor.specialty }}
                </p>
              </button>
            </div>
          </div>
        </div>

        <!-- Doctor Details & Schedule -->
        <div class="lg:col-span-2 space-y-6">
          <DoctorCard :doctor="selectedDoctor" />
          <DoctorScheduleGrid :doctor="selectedDoctor" />
        </div>
      </div>
    </div>
  </div>
</template>
