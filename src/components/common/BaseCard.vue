<script setup>
defineProps({
  padding: {
    type: String,
    default: 'md',
    validator: (value) => ['none', 'sm', 'md', 'lg'].includes(value)
  }
})
</script>

<template>
  <div class="card">
    <div
      v-if="$slots.header"
      :class="[
        'border-b border-primary-200',
        {
          'p-3': padding === 'sm',
          'p-4': padding === 'md',
          'p-6': padding === 'lg'
        }
      ]"
    >
      <slot name="header" />
    </div>

    <div
      :class="{
        'p-0': padding === 'none',
        'p-3': padding === 'sm',
        'p-4': padding === 'md',
        'p-6': padding === 'lg'
      }"
    >
      <slot />
    </div>

    <div
      v-if="$slots.footer"
      :class="[
        'border-t border-primary-200 bg-primary-50',
        {
          'p-3': padding === 'sm',
          'p-4': padding === 'md',
          'p-6': padding === 'lg'
        }
      ]"
    >
      <slot name="footer" />
    </div>
  </div>
</template>
