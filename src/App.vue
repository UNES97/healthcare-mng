<script setup>
import { RouterView } from 'vue-router'
import MainLayout from './layouts/MainLayout.vue'
</script>

<template>
  <div id="app" class="min-h-screen">
    <MainLayout>
      <RouterView />
    </MainLayout>
  </div>
</template>

