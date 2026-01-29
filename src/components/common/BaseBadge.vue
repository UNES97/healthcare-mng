<script setup>
defineProps({
  variant: {
    type: String,
    default: 'primary',
    validator: (value) => ['primary', 'success', 'danger', 'warning'].includes(value)
  },
  size: {
    type: String,
    default: 'md',
    validator: (value) => ['sm', 'md', 'lg'].includes(value)
  }
})
</script>

<template>
  <span
    :class="[
      'inline-flex items-center font-medium rounded-full',
      {
        'badge-primary': variant === 'primary',
        'badge-success': variant === 'success',
        'badge-danger': variant === 'danger',
        'badge-warning': variant === 'warning',
        'px-2 py-0.5 text-xs': size === 'sm',
        'px-2.5 py-0.5 text-xs': size === 'md',
        'px-3 py-1 text-sm': size === 'lg'
      }
    ]"
  >
    <slot />
  </span>
</template>
