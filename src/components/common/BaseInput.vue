<script setup>
import { computed } from 'vue'

const props = defineProps({
  modelValue: {
    type: [String, Number],
    default: ''
  },
  type: {
    type: String,
    default: 'text'
  },
  label: {
    type: String,
    default: ''
  },
  placeholder: {
    type: String,
    default: ''
  },
  error: {
    type: String,
    default: ''
  },
  disabled: {
    type: Boolean,
    default: false
  },
  required: {
    type: Boolean,
    default: false
  }
})

const emit = defineEmits(['update:modelValue'])

const inputId = computed(() => `input-${Math.random().toString(36).substr(2, 9)}`)
const errorId = computed(() => `error-${inputId.value}`)

const handleInput = (event) => {
  emit('update:modelValue', event.target.value)
}
</script>

<template>
  <div class="w-full">
    <label
      v-if="label"
      :for="inputId"
      class="input-label"
    >
      {{ label }}
      <span v-if="required" class="text-danger-600">*</span>
    </label>

    <input
      :id="inputId"
      :type="type"
      :value="modelValue"
      :placeholder="placeholder"
      :disabled="disabled"
      :required="required"
      :aria-describedby="error ? errorId : undefined"
      :aria-invalid="!!error"
      :class="[
        'input-field',
        {
          'border-danger-500 focus:ring-danger-500': error,
          'opacity-50 cursor-not-allowed': disabled
        }
      ]"
      @input="handleInput"
    >

    <p
      v-if="error"
      :id="errorId"
      class="mt-1 text-sm text-danger-600"
      role="alert"
    >
      {{ error }}
    </p>
  </div>
</template>
