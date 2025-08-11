<template>
  <div class="app-container">
    <Navbar />
    <div class="content-container">
      <router-view />
    </div>
  </div>
</template>

<script setup>
import Navbar from './components/Navbar.vue';
import router from './router';
import { useAuthStore } from './stores/auth';
import { onMounted } from 'vue';
const authStore = useAuthStore();

onMounted(() => {
  // if user is logged in then it should redirect to dashboard
  if (authStore.token) {
    router.push('/dashboard');
  } else {
    router.push('/auth');
  }
});

</script>

<style scoped>
.app-container {
  min-height: 100vh;
  /* Elegant linear gradient background */
  background: linear-gradient(135deg, #6a11cb 0%, #2575fc 100%);
  color: #f0f0f5; /* Soft light text */
  display: flex;
  flex-direction: column;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  transition: background 0.5s ease;
  overflow: scroll;
}

/* Dark mode override with a smooth gradient */
@media (prefers-color-scheme: dark) {
  .app-container {
    background: linear-gradient(135deg, #0f2027, #203a43, #2c5364);
    color: #d0d0d8;
  }
}



/* Optional scrollbar styling for modern look */
.content-container::-webkit-scrollbar {
  width: 8px;
}
.content-container::-webkit-scrollbar-thumb {
  background: rgba(255, 255, 255, 0.3);
  border-radius: 4px;
}
</style>
