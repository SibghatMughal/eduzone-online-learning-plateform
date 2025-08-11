<template>
  <!-- Courses page -->
  <div class="courses-page">
    <h2 class="page-title">Browse Courses</h2>
    <div v-if="coursesLoading" class="loading-text">Loading...</div>
    <div v-else class="courses-grid">
      <CourseCard v-for="course in courseStore.courses" :key="course._id" :course="course" />
    </div>
  </div>
</template>

<script setup>
import { onMounted, ref } from 'vue';
import { useCourseStore } from '../stores/course';
import { apiService } from '../services/api';
import CourseCard from '../components/CourseCard.vue';

// Initialize course store
const courseStore = useCourseStore();
const coursesLoading = ref(false);

// Fetch courses
const fetchCourses = async () => {
  coursesLoading.value = true;
  try {
    const response = await apiService.getCourses({ page: 1, limit: 10 });
    courseStore.setCourses(response.data);
  } catch (error) {
    console.error('Failed to fetch courses:', error);
  } finally {
    coursesLoading.value = false;
  }
};

// Load courses on mount
onMounted(fetchCourses);
</script>

<style scoped>
.courses-page {
  padding: 2rem 1rem;
  max-width: 1200px;
  margin: 0 auto;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.page-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: #222;
}

.loading-text {
  color: #6b7280; /* gray-500 */
  text-align: center;
  font-size: 1rem;
}

.courses-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 768px) {
  .courses-grid {
    grid-template-columns: repeat(3, 1fr);
  }
}
</style>
