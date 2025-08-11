<template>
  <!-- 404 page -->
  <div class="container">
    <h2 class="title">404 - Page Not Found</h2>
    <p class="message">The page you're looking for doesn't exist.</p>
    <router-link to="/" class="btn-primary">
      Go Home
    </router-link>
  </div>
</template>

<script setup>
// No logic needed for 404 page
</script>

<style scoped>
.container {
  text-align: center;
  margin-top: 5rem;
}

.title {
  font-size: 1.875rem; /* text-3xl */
  font-weight: 700;
  margin-bottom: 1rem;
}

.message {
  color: #6b7280; /* gray-500 */
  font-size: 1rem;
}

.btn-primary {
  display: inline-block;
  margin-top: 1rem;
  background-color: #3b82f6; /* blue-500 */
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  font-weight: 600;
  text-decoration: none;
  cursor: pointer;
  transition: background-color 0.2s ease;
}

.btn-primary:hover {
  background-color: #2563eb; /* blue-600 */
}
</style>
