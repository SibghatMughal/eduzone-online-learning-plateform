<template>
  <!-- Navbar -->
  <nav class="navbar">
    <div class="container">
      <!-- Logo -->
      <router-link to="/" class="logo">EduZone</router-link>

      <!-- Hamburger menu for mobile -->
      <button @click="isOpen = !isOpen" class="hamburger" aria-label="Toggle menu" :aria-expanded="isOpen.toString()">
        <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path
            :d="isOpen ? 'M6 18L18 6M6 6l12 12' : 'M4 6h16M4 12h16m-7 6h7'"
            stroke-linecap="round"
            stroke-linejoin="round"
            stroke-width="2"
          />
        </svg>
      </button>

      <!-- Navigation links -->
      <div :class="['nav-links', { 'open': isOpen }]">
        <router-link to="/courses" class="nav-link">Courses</router-link>
        <router-link v-if="authStore.user" to="/dashboard" class="nav-link">Dashboard</router-link>
        <router-link v-if="authStore.user" to="/profile" class="nav-link">Profile</router-link>
        <router-link v-if="authStore.user?.role === 'admin'" to="/admin" class="nav-link">Admin</router-link>
        <button v-if="authStore.user" @click="logout" class="nav-link button-link">Logout</button>
        <router-link v-else to="/auth" class="nav-link">Login/Signup</router-link>
        <ThemeToggle />
      </div>
    </div>
  </nav>
</template>

<script setup>
import { ref } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useRouter } from 'vue-router';
import ThemeToggle from './ThemeToggle.vue';

const isOpen = ref(false);
const authStore = useAuthStore();
const router = useRouter();

const logout = () => {
  authStore.logout();
  router.push('/auth');
};
</script>

<style scoped>
.navbar {
  background: linear-gradient(135deg, #667eea, #764ba2);
  color: white;
  padding: 1rem 0;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.5);
  position: sticky;
  top: 0;
  z-index: 100;
}

.container {
  max-width: 1024px;
  margin: 0 auto;
  padding: 0 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
}

.logo {
  font-size: 1.75rem;
  font-weight: 700;
  color: white;
  text-decoration: none;
  user-select: none;
  transition: color 0.3s ease;
}
.logo:hover {
  color: #dcd6f7;
}

.hamburger {
  background: none;
  border: none;
  color: white;
  cursor: pointer;
  display: none;
  padding: 0.25rem;
  transition: color 0.3s ease;
}

.hamburger:hover {
  color: #dcd6f7;
}

.icon {
  width: 24px;
  height: 24px;
  stroke-width: 2.5;
}

/* Navigation links */
.nav-links {
  display: flex;
  align-items: center;
  gap: 1.25rem;
}

.nav-link {
  color: white;
  text-decoration: none;
  font-weight: 500;
  cursor: pointer;
  user-select: none;
  transition: color 0.3s ease;
}
.nav-link:hover,
.button-link:hover {
  color: #dcd6f7;
}

.button-link {
  background: none;
  border: none;
  font: inherit;
  padding: 0;
}

/* Responsive for mobile */
@media (max-width: 768px) {
  .hamburger {
    display: inline-flex;
  }
  .nav-links {
    position: absolute;
    top: 64px; /* navbar height + some margin */
    left: 0;
    right: 0;
    background: linear-gradient(135deg, #667eea, #764ba2);
    flex-direction: column;
    align-items: flex-start;
    padding: 1rem 1.5rem;
    gap: 1rem;
    max-height: 0;
    overflow: hidden;
    transition: max-height 0.3s ease;
    z-index: 99;
  }
  .nav-links.open {
    max-height: 300px; /* enough height for menu */
  }
}
</style>
