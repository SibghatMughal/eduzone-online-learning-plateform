<template>
  <!-- Theme toggle button -->
  <button @click="toggleTheme" class="theme-toggle-btn" aria-label="Toggle Theme">
    <svg class="icon" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true">
      <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2"
        d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364 6.364l-.707-.707M6.343 6.343l-.707-.707
           m12.728 0l-.707.707M6.343 17.657l-.707.707M16 12a4 4 0 11-8 0 4 4 0 018 0z" />
    </svg>
  </button>
</template>

<script setup>
import { onMounted } from 'vue';

const toggleTheme = () => {
  document.documentElement.classList.toggle('dark');
  localStorage.setItem('theme', document.documentElement.classList.contains('dark') ? 'dark' : 'light');
};

onMounted(() => {
  if (localStorage.getItem('theme') === 'dark') {
    document.documentElement.classList.add('dark');
  }
});
</script>

<style scoped>
.theme-toggle-btn {
  padding: 0.5rem;
  border-radius: 50%;
  background: linear-gradient(135deg, #667eea, #764ba2);
  border: none;
  cursor: pointer;
  display: inline-flex;
  align-items: center;
  justify-content: center;
  transition: background 0.3s ease, box-shadow 0.3s ease;
  color: white;
  box-shadow: 0 4px 15px rgba(102, 126, 234, 0.4);
}

.theme-toggle-btn:hover {
  background: linear-gradient(135deg, #764ba2, #667eea);
  box-shadow: 0 6px 20px rgba(118, 75, 162, 0.6);
}

.icon {
  width: 1.25rem; /* 20px */
  height: 1.25rem;
  stroke-width: 2.5;
}
</style>
