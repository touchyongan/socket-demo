import { defineStore } from 'pinia';
import { useToast } from 'primevue/usetoast';
import { Client } from '@stomp/stompjs';
import { ref, computed } from 'vue';

export const useNotificationStore = defineStore('notifications', () => {
  const toast = useToast();
  const client = ref<Client | null>(null);
  const notifications = ref<any[]>([]);
  const isConnected = ref(false);

  // Unread count based on a 'read' property
  const unreadCount = computed(() => notifications.value.filter(n => !n.read).length);

  const connect = (token: string) => {
    if (client.value?.active) return; // Prevent multiple connections

    client.value = new Client({
      brokerURL: 'ws://localhost:8080/ws',
      connectHeaders: { Authorization: `Bearer ${token}` },
      reconnectDelay: 5000,
      heartbeatIncoming: 4000,
      heartbeatOutgoing: 4000,
    });

    client.value.onConnect = () => {
      isConnected.value = true;

      // Global Broadcast
      client.value!.subscribe('/topic/all', (message) => {
        addNotification(JSON.parse(message.body), 'info');
      });

      // Private Notifications
      client.value!.subscribe('/user/queue/notifications', (message) => {
        addNotification(JSON.parse(message.body), 'success');
      });
    };

    client.value.onDisconnect = () => { isConnected.value = false; };
    client.value.activate();
  };


  const addNotification = (data: any, severity: string) => {
    const newNotif = { ...data, id: Date.now(), read: false, time: new Date() };
    notifications.value.unshift(newNotif); // Add to the start of the list

    // Trigger the PrimeVue Toast globally
    toast.add({
      severity: severity,
      summary: data.title || 'Notification',
      detail: data.message,
      life: 5000
    });
  };

  const markAsRead = () => {
    notifications.value.forEach(n => n.read = true);
  };

  return { notifications, isConnected, unreadCount, connect, markAsRead };
});
