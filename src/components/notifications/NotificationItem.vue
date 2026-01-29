<script setup>
import { computed } from 'vue'
import { useRouter } from 'vue-router'
import { BellIcon, CheckCircleIcon, ExclamationTriangleIcon, InformationCircleIcon } from '@heroicons/vue/24/outline'
import BaseBadge from '@/components/common/BaseBadge.vue'
import BaseButton from '@/components/common/BaseButton.vue'

const props = defineProps({
  notification: {
    type: Object,
    required: true
  }
})

const emit = defineEmits(['mark-read', 'mark-unread'])

const router = useRouter()

const iconComponent = computed(() => {
  switch (props.notification.type) {
    case 'appointment':
      return BellIcon
    case 'alert':
      return ExclamationTriangleIcon
    case 'system':
      return InformationCircleIcon
    default:
      return CheckCircleIcon
  }
})

const priorityVariant = computed(() => {
  switch (props.notification.priority) {
    case 'high':
      return 'danger'
    case 'medium':
      return 'warning'
    default:
      return 'primary'
  }
})

const formattedTime = computed(() => {
  const date = new Date(props.notification.timestamp)
  const now = new Date()
  const diffMs = now - date
  const diffMins = Math.floor(diffMs / 60000)
  const diffHours = Math.floor(diffMs / 3600000)
  const diffDays = Math.floor(diffMs / 86400000)

  if (diffMins < 1) return 'Just now'
  if (diffMins < 60) return `${diffMins}m ago`
  if (diffHours < 24) return `${diffHours}h ago`
  if (diffDays < 7) return `${diffDays}d ago`
  return date.toLocaleDateString()
})

const handleAction = () => {
  if (props.notification.actionUrl) {
    router.push(props.notification.actionUrl)
  }
}

const toggleRead = () => {
  if (props.notification.read) {
    emit('mark-unread', props.notification.id)
  } else {
    emit('mark-read', props.notification.id)
  }
}
</script>

<template>
  <div
    :class="[
      'p-4 border-b border-primary-200 hover:bg-primary-50 transition-colors',
      { 'bg-white': notification.read, 'bg-primary-50': !notification.read }
    ]"
  >
    <div class="flex gap-4">
      <!-- Icon -->
      <div class="flex-shrink-0">
        <div
          :class="[
            'w-10 h-10 rounded-full flex items-center justify-center',
            {
              'bg-danger-100 text-danger-600': notification.priority === 'high',
              'bg-warning-100 text-warning-600': notification.priority === 'medium',
              'bg-primary-100 text-primary-600': notification.priority === 'low'
            }
          ]"
        >
          <component :is="iconComponent" class="w-5 h-5" />
        </div>
      </div>

      <!-- Content -->
      <div class="flex-1 min-w-0">
        <div class="flex items-start justify-between gap-2">
          <div class="flex-1">
            <div class="flex items-center gap-2 mb-1">
              <h4 class="text-sm font-semibold text-primary-900">
                {{ notification.title }}
              </h4>
              <BaseBadge
                v-if="!notification.read"
                variant="primary"
                size="sm"
              >
                New
              </BaseBadge>
            </div>
            <p class="text-sm text-primary-700 mb-2">
              {{ notification.message }}
            </p>
            <div class="flex items-center gap-3">
              <span class="text-xs text-primary-500">
                {{ formattedTime }}
              </span>
              <BaseBadge
                :variant="priorityVariant"
                size="sm"
              >
                {{ notification.priority }}
              </BaseBadge>
              <span class="text-xs text-primary-500 capitalize">
                {{ notification.type }}
              </span>
            </div>
          </div>

          <!-- Actions -->
          <div class="flex gap-2">
            <button
              type="button"
              class="text-primary-500 hover:text-primary-700 text-xs underline focus:outline-none focus:ring-2 focus:ring-primary-500 rounded px-1"
              @click="toggleRead"
            >
              {{ notification.read ? 'Mark unread' : 'Mark read' }}
            </button>
          </div>
        </div>

        <!-- Action Button -->
        <div v-if="notification.actionUrl" class="mt-3">
          <BaseButton
            variant="secondary"
            size="sm"
            @click="handleAction"
          >
            {{ notification.actionLabel || 'View Details' }}
          </BaseButton>
        </div>
      </div>
    </div>
  </div>
</template>
