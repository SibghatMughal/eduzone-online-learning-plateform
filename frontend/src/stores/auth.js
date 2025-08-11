// Import Pinia for state management
import { defineStore } from 'pinia';

// Define the auth store
export const useAuthStore = defineStore('auth', {
  // State: holds user and token
  state: () => ({
    user:  localStorage.getItem('user')? JSON.parse(localStorage.getItem('user')) : null, // User object
    token: localStorage.getItem('token') || null, // JWT token
  }),
  // Actions: methods to update state
  actions: {
    // Set user and token after login/signup
    setCredentials({ user, token }) {
      this.user = user;
      this.token = token;
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('token', token);
    },
    // Clear user and token on logout
    logout() {
      this.user = null;
      this.token = null;
      localStorage.removeItem('user');
      localStorage.removeItem('token');
    },
  },
});