// Import Vue Router
import { useAuthStore } from '@/stores/auth';
import { createRouter, createWebHistory } from 'vue-router';
// Import Pinia store for auth

// Lazy-load page components to reduce initial bundle size
const Home = () => import('../pages/Home.vue');
const Auth = () => import('../pages/Auth.vue');
const Dashboard = () => import('../pages/Dashboard.vue');
const Courses = () => import('../pages/Courses.vue');
const CourseDetail = () => import('../pages/CourseDetail.vue');
const CourseForm = () => import('../pages/CourseForm.vue');
const Profile = () => import('../pages/Profile.vue');
const Admin = () => import('../pages/Admin.vue');
const NotFound = () => import('../pages/NotFound.vue');

// Define routes
const routes = [
  { path: '/', name: 'Home', component: Home },
  { path: '/auth', name: 'Auth', component: Auth },
  {
    path: '/dashboard',
    name: 'Dashboard',
    component: Dashboard,
    meta: { requiresAuth: true }, // Protected route
  },
  { path: '/courses', name: 'Courses', component: Courses },
  {
    path: '/courses/:id',
    name: 'CourseDetail',
    component: CourseDetail,
    meta: { requiresAuth: true },
  },
  {
    path: '/courses/new',
    name: 'CourseNew',
    component: CourseForm,
    meta: { requiresAuth: true, roles: ['instructor'] },
  },
  {
    path: '/courses/:id/edit',
    name: 'CourseEdit',
    component: CourseForm,
    meta: { requiresAuth: true, roles: ['instructor'] },
  },
  {
    path: '/profile',
    name: 'Profile',
    component: Profile,
    meta: { requiresAuth: true },
  },
  {
    path: '/admin',
    name: 'Admin',
    component: Admin,
    meta: { requiresAuth: true, roles: ['admin'] },
  },
  { path: '/:pathMatch(.*)*', name: 'NotFound', component: NotFound },
];

// Create router instance
const router = createRouter({
  history: createWebHistory(), // Use browser history for clean URLs
  routes,
});

// Route guard for authentication and RBAC
router.beforeEach((to, from, next) => {
  const authStore = useAuthStore();

  console.log("authStore", authStore);
  const isAuthenticated = !!authStore.token;
  const userRole = authStore.user?.role;

  // Check if route requires authentication
  if (to.meta.requiresAuth && !isAuthenticated) {
    return next({ name: 'Auth' }); // Redirect to Auth if not logged in
  }

  // Check if route is restricted to specific roles
  if (to.meta.roles && !to.meta.roles.includes(userRole)) {
    return next({ name: 'Home' }); // Redirect to Home if unauthorized
  }

  next(); // Proceed to the route
});

export default router;