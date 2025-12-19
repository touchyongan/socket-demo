<script setup lang="ts">
import AppTopbar from '../components/layout/AppTopbar.vue';
import AppSidebar from '../components/layout/AppSidebar.vue';
import AppFooter from '../components/layout/AppFooter.vue';
</script>

<template>
  <div class="min-h-screen flex flex-col bg-surface-50 dark:bg-surface-950">

    <AppTopbar />

    <div class="flex flex-1">
      <AppSidebar />

      <main class="flex-1 flex flex-col">
        <div class="flex-1 p-6">
          <router-view />
        </div>
        <Toast />
        <AppFooter />
      </main>
    </div>

  </div>
</template>
