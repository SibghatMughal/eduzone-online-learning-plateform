// Import Axios for HTTP requests
import axios from 'axios';
// Import auth store to get token
import { useAuthStore } from '../stores/auth';

// Create Axios instance with base URL
const api = axios.create({
  baseURL: 'http://localhost:5000/api', // Backend API URL
});

// Add interceptor to include JWT token in headers
api.interceptors.request.use((config) => {
  const authStore = useAuthStore();
  if (authStore.token) {
    config.headers.Authorization = `Bearer ${authStore.token}`;
  }
  return config;
});

// API methods for all endpoints
export const apiService = {
  // Auth endpoints
  signup(formData) {
    return api.post('/auth/signup', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  login(data) {
    return api.post('/auth/login', data);
  },

  // User endpoints
  getUser(id) {
    return api.get(`/users/${id}`);
  },
  updateUser(id, formData) {
    return api.put(`/users/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  deleteUser(id) {
    return api.delete(`/users/${id}`);
  },

  // Course endpoints
  createCourse(formData) {
    return api.post('/courses', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  getCourses({ page = 1, limit = 10 }) {
    return api.get(`/courses?page=${page}&limit=${limit}`);
  },
  getCourse(id) {
    return api.get(`/courses/${id}`);
  },
  updateCourse(id, formData) {
    return api.put(`/courses/${id}`, formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
  },
  deleteCourse(id) {
    return api.delete(`/courses/${id}`);
  },

  // Enrollment endpoints
  enroll(data) {
    return api.post('/enrollments', data);
  },
  getEnrollments() {
    return api.get('/enrollments');
  },
  getEnrollment(id) {
    return api.get(`/enrollments/${id}`);
  },
  updateProgress(id, data) {
    return api.post(`/enrollments/${id}/progress`, data);
  },

  // Admin endpoints
  getUsers({ page = 1, limit = 10 }) {
    return api.get(`/admin/users?page=${page}&limit=${limit}`);
  },
  updateUserRole(id, data) {
    return api.put(`/admin/users/${id}`, data);
  },
  getAllCourses({ page = 1, limit = 10 }) {
    return api.get(`/admin/courses?page=${page}&limit=${limit}`);
  },
  approveCourse(id) {
    return api.put(`/admin/courses/${id}/approve`);
  },
};