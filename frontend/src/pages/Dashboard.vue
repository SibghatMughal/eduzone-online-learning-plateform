<template>
  <!-- Role-based dashboard -->
  <div class="dashboard-page">
    <h2 class="page-title">Dashboard</h2>

    <!-- Student dashboard -->
    <div v-if="authStore.user?.role === 'student'">
      <h3 class="section-title">Your Enrolled Courses</h3>
      <div v-if="enrollmentsLoading" class="loading-text">Loading...</div>
      <div v-else class="courses-grid">
        <CourseCard
          v-for="enrollment in enrollments"
          :key="enrollment._id"
          :course="enrollment.course"
        />
      </div>
    </div>

    <!-- Instructor dashboard -->
    <div v-if="authStore.user?.role === 'instructor'">
      <h3 class="section-title">Your Courses</h3>
      <router-link
        to="/courses/new"
        class="btn-primary mb-4"
      >
        Create New Course
      </router-link>
      <div v-if="coursesLoading" class="loading-text">Loading...</div>
      <div v-else class="courses-grid">
        <CourseCard
          v-for="course in courseStore.courses"
          :key="course._id"
          :course="course"
        />
      </div>
    </div>

    <!-- Admin dashboard -->
    <div v-if="authStore.user?.role === 'admin'">
      <h3 class="section-title">Admin Controls</h3>
      <router-link
        to="/admin"
        class="btn-primary"
      >
        Manage Users & Courses
      </router-link>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useCourseStore } from '../stores/course';
import { apiService } from '../services/api';
import CourseCard from '../components/CourseCard.vue';

// Initialize stores
const authStore = useAuthStore();
const courseStore = useCourseStore();

const enrollments = ref([]);
const enrollmentsLoading = ref(false);
const coursesLoading = ref(false);

// Fetch enrollments for students
const fetchEnrollments = async () => {
  if (authStore.user?.role !== 'student') return;
  enrollmentsLoading.value = true;
  try {
    const response = await apiService.getEnrollments();
    enrollments.value = response.data;
  } catch (error) {
    console.error('Failed to fetch enrollments:', error);
  } finally {
    enrollmentsLoading.value = false;
  }
};

// Fetch courses for instructors
const fetchCourses = async () => {
  if (authStore.user?.role !== 'instructor') return;
  coursesLoading.value = true;
  try {
    const response = await apiService.getCourses({ page: 1, limit: 10 });
    courseStore.setCourses(
      response.data.filter(course => course.instructor._id === authStore.user.id)
    );
  } catch (error) {
    console.error('Failed to fetch courses:', error);
  } finally {
    coursesLoading.value = false;
  }
};

// Load data on mount
onMounted(() => {
  fetchEnrollments();
  fetchCourses();
});
</script>

<style scoped>
.dashboard-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.page-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: #222;
}

.section-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #333;
}

.loading-text {
  color: #6b7280; /* gray-500 */
  font-size: 1rem;
  margin-bottom: 1rem;
}

.courses-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
  margin-bottom: 2rem;
}

@media (min-width: 768px) {
  .courses-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}

.btn-primary {
  display: inline-block;
  background-color: #2563eb; /* blue-600 */
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  text-decoration: none;
  font-weight: 600;
  cursor: pointer;
  transition: background-color 0.2s ease-in-out;
}

.btn-primary:hover {
  background-color: #1d4ed8; /* blue-700 */
}
</style>
