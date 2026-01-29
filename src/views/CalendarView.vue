<script setup>
import { computed } from 'vue'
import { useCalendar } from '@/composables/useCalendar'
import { appointments } from '@/data/appointments'
import CalendarHeader from '@/components/calendar/CalendarHeader.vue'
import MonthView from '@/components/calendar/MonthView.vue'
import WeekView from '@/components/calendar/WeekView.vue'
import DayView from '@/components/calendar/DayView.vue'

const {
  currentDate,
  viewMode,
  monthDays,
  formattedMonth,
  weekDays,
  formattedWeek,
  formattedDay,
  nextPeriod,
  previousPeriod,
  goToToday,
  isCurrentMonth,
  isTodayDate,
  formatDate
} = useCalendar()

const headerTitle = computed(() => {
  if (viewMode.value === 'month') return formattedMonth.value
  if (viewMode.value === 'week') return formattedWeek.value
  return formattedDay.value
})

const changeView = (newView) => {
  viewMode.value = newView
}
</script>

<template>
  <div class="flex flex-col h-full">
    <!-- Calendar Header -->
    <CalendarHeader
      :title="headerTitle"
      :view-mode="viewMode"
      @previous="previousPeriod"
      @next="nextPeriod"
      @today="goToToday"
      @view-change="changeView"
    />

    <!-- Calendar Body -->
    <div class="flex-1 overflow-auto p-6">
      <div class="max-w-7xl mx-auto">
        <!-- Month View -->
        <MonthView
          v-if="viewMode === 'month'"
          :days="monthDays"
          :appointments="appointments"
          :is-current-month="isCurrentMonth"
          :is-today-date="isTodayDate"
          :format-date="formatDate"
        />

        <!-- Week View -->
        <WeekView
          v-else-if="viewMode === 'week'"
          :days="weekDays"
          :appointments="appointments"
          :is-today-date="isTodayDate"
          :format-date="formatDate"
        />

        <!-- Day View -->
        <DayView
          v-else
          :date="currentDate"
          :appointments="appointments"
          :format-date="formatDate"
        />
      </div>
    </div>
  </div>
</template>
