<script setup>
import AppHeader from './AppHeader.vue'
import AppSidebar from './AppSidebar.vue'
</script>

<template>
  <div class="flex h-screen overflow-hidden">
    <!-- Sidebar -->
    <AppSidebar />

    <!-- Main Content Area -->
    <div class="flex-1 flex flex-col overflow-hidden">
      <!-- Header -->
      <AppHeader>
        <template #title>
          <slot name="title" />
        </template>
      </AppHeader>

      <!-- Page Content -->
      <main class="flex-1 overflow-y-auto bg-primary-50">
        <slot />
      </main>
    </div>
  </div>
</template>
