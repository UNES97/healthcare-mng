<script setup>
import { computed } from 'vue'

const props = defineProps({
  src: {
    type: String,
    default: ''
  },
  alt: {
    type: String,
    required: true
  },
  name: {
    type: String,
    default: ''
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg', 'xl'].includes(value)
  }
})

const initials = computed(() => {
  if (!props.name) return '?'

  const names = props.name.trim().split(' ')
  if (names.length >= 2) {
    return `${names[0][0]}${names[names.length - 1][0]}`.toUpperCase()
  }
  return names[0][0].toUpperCase()
})

const sizeClasses = {
  sm: 'w-8 h-8 text-xs',
  md: 'w-10 h-10 text-sm',
  lg: 'w-12 h-12 text-base',
  xl: 'w-16 h-16 text-lg'
}
</script>

<template>
  <div
    :class="[
      'inline-flex items-center justify-center rounded-full overflow-hidden',
      sizeClasses[size]
    ]"
  >
    <img
      v-if="src"
      :src="src"
      :alt="alt"
      class="w-full h-full object-cover"
    >
    <div
      v-else
      class="w-full h-full flex items-center justify-center bg-primary-500 text-white font-semibold"
    >
      {{ initials }}
    </div>
  </div>
</template>
