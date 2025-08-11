<template>
  <!-- Home page with course catalog -->
  <div class="home-page">
    <h2 class="page-title">Welcome to EduZone</h2>
    <div v-if="coursesLoading" class="loading-text">Loading...</div>
    <div v-else class="courses-grid">
      <CourseCard
        v-for="course in courseStore.courses"
        :key="course._id"
        :course="course"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useCourseStore } from '../stores/course';
import CourseCard from '../components/CourseCard.vue';
import { apiService } from '../services/api';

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
.home-page {
  max-width: 1200px;
  margin: 0 auto;
  padding: 2rem 1rem;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.page-title {
  font-size: 2rem; /* text-3xl */
  font-weight: 700;
  margin-bottom: 1.5rem;
  text-align: center;
  color: #222;
}

.loading-text {
  color: #6b7280; /* gray-500 */
  font-size: 1rem;
  text-align: center;
  margin-bottom: 1rem;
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
