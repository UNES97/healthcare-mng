import { ref, computed } from 'vue'
import {
  startOfMonth,
  endOfMonth,
  startOfWeek,
  endOfWeek,
  eachDayOfInterval,
  format,
  addMonths,
  subMonths,
  addWeeks,
  subWeeks,
  addDays,
  subDays,
  isSameMonth,
  isSameDay,
  isToday,
  startOfDay
} from 'date-fns'

export function useCalendar() {
  const currentDate = ref(new Date())
  const viewMode = ref('month') // 'day', 'week', 'month'

  // Month view logic
  const monthDays = computed(() => {
    const start = startOfWeek(startOfMonth(currentDate.value))
    const end = endOfWeek(endOfMonth(currentDate.value))
    return eachDayOfInterval({ start, end })
  })

  const formattedMonth = computed(() => {
    return format(currentDate.value, 'MMMM yyyy')
  })

  // Week view logic
  const weekDays = computed(() => {
    const start = startOfWeek(currentDate.value)
    const end = endOfWeek(currentDate.value)
    return eachDayOfInterval({ start, end })
  })

  const formattedWeek = computed(() => {
    const start = startOfWeek(currentDate.value)
    const end = endOfWeek(currentDate.value)
    return `${format(start, 'MMM d')} - ${format(end, 'MMM d, yyyy')}`
  })

  // Day view logic
  const formattedDay = computed(() => {
    return format(currentDate.value, 'EEEE, MMMM d, yyyy')
  })

  // Navigation
  const nextPeriod = () => {
    if (viewMode.value === 'month') {
      currentDate.value = addMonths(currentDate.value, 1)
    } else if (viewMode.value === 'week') {
      currentDate.value = addWeeks(currentDate.value, 1)
    } else {
      currentDate.value = addDays(currentDate.value, 1)
    }
  }

  const previousPeriod = () => {
    if (viewMode.value === 'month') {
      currentDate.value = subMonths(currentDate.value, 1)
    } else if (viewMode.value === 'week') {
      currentDate.value = subWeeks(currentDate.value, 1)
    } else {
      currentDate.value = subDays(currentDate.value, 1)
    }
  }

  const goToToday = () => {
    currentDate.value = new Date()
  }

  // Helper functions
  const isCurrentMonth = (date) => {
    return isSameMonth(date, currentDate.value)
  }

  const isTodayDate = (date) => {
    return isToday(date)
  }

  const isSameDayAs = (date1, date2) => {
    return isSameDay(date1, date2)
  }

  const formatDate = (date, formatStr = 'yyyy-MM-dd') => {
    return format(date, formatStr)
  }

  return {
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
    isSameDayAs,
    formatDate
  }
}
