<template>
  <!-- Course details page -->
  <div class="container">
    <h2 class="title">{{ courseStore.currentCourse?.title }}</h2>
    <div v-if="courseLoading" class="loading">Loading...</div>
    <div v-else>
      <p class="description">{{ courseStore.currentCourse?.description }}</p>
      <p class="instructor">Instructor: {{ courseStore.currentCourse?.instructor.username }}</p>
      <p class="price">{{ courseStore.currentCourse?.price === 0 ? 'Free' : `$${courseStore.currentCourse?.price}` }}</p>
      <button
        v-if="authStore.user?.role === 'student' && !isEnrolled"
        @click="enroll"
        class="enroll-button"
      >
        Enroll Now
      </button>
      <!-- Sections and lessons -->
      <div v-for="(section, sectionIndex) in courseStore.currentCourse?.sections" :key="sectionIndex" class="section">
        <h3 class="section-title">{{ section.title }}</h3>
        <div v-for="(lesson, lessonIndex) in section.lessons" :key="lessonIndex" class="lesson">
          <div class="lesson-header">
            <span>{{ lesson.title }}</span>
            <div class="lesson-actions">
              <VideoPlayer :video-url="lesson.videoUrl" />
              <button
                v-if="isEnrolled"
                @click="updateProgress(`${sectionIndex}.${lessonIndex}`, !progress[`${sectionIndex}.${lessonIndex}`]?.completed)"
                class="progress-button"
              >
                {{ progress[`${sectionIndex}.${lessonIndex}`]?.completed ? 'Mark Incomplete' : 'Mark Complete' }}
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRoute } from 'vue-router';
import { useAuthStore } from '../stores/auth';
import { useCourseStore } from '../stores/course';
import { apiService } from '../services/api';
import VideoPlayer from '../components/VideoPlayer.vue';

// Initialize stores and route
const route = useRoute();
const authStore = useAuthStore();
const courseStore = useCourseStore();
const courseLoading = ref(false);
const enrollment = ref(null);

// Compute if user is enrolled
const isEnrolled = computed(() => !!enrollment.value);

// Fetch course details
const fetchCourse = async () => {
  courseLoading.value = true;
  try {
    const response = await apiService.getCourse(route.params.id);
    courseStore.setCurrentCourse(response.data);
  } catch (error) {
    console.error('Failed to fetch course:', error);
  } finally {
    courseLoading.value = false;
  }
};

// Fetch enrollment status
const fetchEnrollment = async () => {
  if (authStore.user?.role !== 'student') return;
  try {
    const response = await apiService.getEnrollments();
    enrollment.value = response.data.find(e => e.course._id === route.params.id);
    if (enrollment.value) {
      const progressMap = {};
      enrollment.value.progress.forEach(p => {
        progressMap[p.lessonId] = p;
      });
      courseStore.setProgress(progressMap);
    }
  } catch (error) {
    console.error('Failed to fetch enrollment:', error);
  }
};

// Enroll in course
const enroll = async () => {
  try {
    await apiService.enroll({ courseId: route.params.id });
    await fetchEnrollment();
  } catch (error) {
    console.error('Failed to enroll:', error);
  }
};

// Update lesson progress
const updateProgress = async (lessonId, completed) => {
  try {
    await apiService.updateProgress(enrollment.value._id, { lessonId, completed });
    await fetchEnrollment();
  } catch (error) {
    console.error('Failed to update progress:', error);
  }
};

// Load data on mount
onMounted(() => {
  fetchCourse();
  fetchEnrollment();
});
</script>

<style scoped>
.container {
  max-width: 800px;
  margin: 2rem auto;
  padding: 0 1rem;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #222;
}

.title {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: #3a3a8c;
}

.loading {
  color: #888;
  font-style: italic;
  text-align: center;
  margin: 2rem 0;
}

.description,
.instructor,
.price {
  margin-bottom: 1rem;
  line-height: 1.5;
  color: #444;
}

.price {
  font-weight: 700;
  color: #222;
}

.enroll-button {
  cursor: pointer;
  padding: 0.6rem 1.25rem;
  border: none;
  border-radius: 6px;
  font-weight: 600;
  background-color: #6c63ff;
  color: white;
  user-select: none;
  transition: background-color 0.3s ease;
  margin-bottom: 1.5rem;
}

.enroll-button:hover {
  background-color: #5148c8;
}

.section {
  margin-bottom: 1.5rem;
}

.section-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 0.75rem;
  color: #4a47a3;
}

.lesson {
  margin-left: 1rem;
}

.lesson-header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background-color: #f5f5f5;
  padding: 0.6rem 1rem;
  border-radius: 8px;
  margin-bottom: 0.75rem;
  transition: background-color 0.3s ease;
}

.lesson-header:hover {
  background-color: #e0e0ff;
}

.lesson-actions {
  display: flex;
  align-items: center;
}

.progress-button {
  background-color: #6c63ff;
  color: white;
  padding: 0.3rem 0.8rem;
  font-size: 0.9rem;
  border-radius: 6px;
  border: none;
  font-weight: 600;
  margin-left: 0.5rem;
  user-select: none;
  transition: background-color 0.3s ease;
  cursor: pointer;
}

.progress-button:hover {
  background-color: #5148c8;
}
</style>
