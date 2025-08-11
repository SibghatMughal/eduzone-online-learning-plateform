// Import Vue.js to create the app
import { createApp } from 'vue';
// Import Pinia for state management
import { createPinia } from 'pinia';
// Import Vue Router for navigation
import router from './router';
// Import the root App component
import App from './App.vue';
// Import global styles
import './index.css';

// Create the Vue app instance
const app = createApp(App);

// Initialize Pinia and add it to the app
app.use(createPinia());
// Add Vue Router to the app
app.use(router);

// Mount the app to the #app element in index.html
app.mount('#app');