<template>
  <div class="admin-dashboard">
    <h2 class="heading-main">Admin Dashboard</h2>
    <AdminPanel />
  </div>
</template>

<script setup>
import AdminPanel from '../components/AdminPanel.vue';
</script>

<style scoped>
.admin-dashboard {
  max-width: 900px;
  margin: 2rem auto;
  padding: 0 1rem;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #222;
}

.heading-main {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 2rem;
  background: linear-gradient(45deg, #6c63ff, #a39cff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}
</style>
