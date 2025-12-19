<script lang="ts" setup>
import { useNotificationStore } from '@/stores/notificationStore';
import { storeToRefs } from 'pinia';
import { ref } from 'vue';

const username = ref(null);
const store = useNotificationStore();
const { unreadCount, isConnected } = storeToRefs(store);
const { connect } = store;

// When user clicks connect
const handleConnect = () => {
  const token = username.value; // Get from auth logic
  connect(token);
};


const toggleDark = () => document.documentElement.classList.toggle('p-dark');
</script>

<template>
  <header
    class="h-16 flex items-center justify-between px-6 bg-surface-0 dark:bg-surface-900 border-b border-surface-200 dark:border-surface-800 sticky top-0 z-50">
    <div class="font-bold text-xl text-primary">Vue WebSocket Demo</div>

    <div class="flex flex-nowrap items-center gap-2">
      <InputGroup>
        <InputGroupAddon>
          <i class="pi pi-user"></i>
        </InputGroupAddon>
        <InputText v-model="username" placeholder="Username" />
      </InputGroup>
      <Button label="Connect" @click="handleConnect" />
    </div>

    <div class="flex items-center gap-2">
      <div :class="['w-2 h-2 rounded-full', isConnected ? 'bg-green-500' : 'bg-red-500']"></div>

      <OverlayBadge :pt="{
        pcBadge: {
          root: {
            // If unreadCount is 0, add the 'hidden' class
            class: [unreadCount === 0 ? 'hidden' : '']
          }
        }
      }" :value="unreadCount" severity="danger">
        <Button icon="pi pi-bell" text rounded @click="store.markAsRead()" />
      </OverlayBadge>

      <Button icon="pi pi-moon" text rounded @click="toggleDark" />
    </div>
  </header>
</template>

<style scoped>
:deep(.p-overlaybadge .p-badge) {
  transform: translate(15%, -15%) !important;
}
</style>
