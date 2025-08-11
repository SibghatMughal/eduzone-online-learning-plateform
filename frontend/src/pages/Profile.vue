<template>
  <!-- Profile page -->
  <div class="profile-container">
    <h2 class="page-title">Profile</h2>

    <div class="profile-header">
      <img
        :src="authStore.user?.avatar || 'https://via.placeholder.com/100'"
        alt="Avatar"
        class="avatar"
      />
      <div>
        <h3 class="username">{{ authStore.user?.username }}</h3>
        <p class="bio">{{ authStore.user?.bio || 'No bio yet' }}</p>
      </div>
    </div>

    <button @click="editMode = !editMode" class="btn-primary toggle-btn">
      {{ editMode ? 'Cancel' : 'Edit Profile' }}
    </button>

    <form v-if="editMode" @submit.prevent="updateProfile" class="edit-form">
      <FormInput
        label="Bio"
        type="text"
        name="bio"
        v-model="formData.bio"
      />
      <div class="file-input-group">
        <label class="file-label">Avatar</label>
        <input
          type="file"
          @change="handleFileChange"
          class="file-input"
        />
      </div>
      <button type="submit" class="btn-primary save-btn">Save</button>
    </form>

    <div class="courses-section">
      <h3 class="section-title">
        {{ authStore.user?.role === 'student' ? 'Enrolled Courses' : 'Your Courses' }}
      </h3>
      <div v-if="coursesLoading" class="loading-text">Loading...</div>
      <div v-else class="courses-grid">
        <CourseCard
          v-for="course in courseStore.courses"
          :key="course._id"
          :course="course"
        />
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useAuthStore } from '../stores/auth';
import { useCourseStore } from '../stores/course';
import { apiService } from '../services/api';
import FormInput from '../components/FormInput.vue';
import CourseCard from '../components/CourseCard.vue';

const authStore = useAuthStore();
const courseStore = useCourseStore();
const editMode = ref(false);
const coursesLoading = ref(false);
const formData = ref({
  bio: authStore.user?.bio || '',
  avatar: null,
});

const handleFileChange = (event) => {
  formData.value.avatar = event.target.files[0];
};

const updateProfile = async () => {
  try {
    const data = new FormData();
    data.append('bio', formData.value.bio);
    if (formData.value.avatar) data.append('avatar', formData.value.avatar);
    await apiService.updateUser(authStore.user.id, data);
    const response = await apiService.getUser(authStore.user.id);
    authStore.setCredentials({ user: response.data, token: authStore.token });
    editMode.value = false;
  } catch (error) {
    console.error('Failed to update profile:', error);
  }
};

const fetchCourses = async () => {
  coursesLoading.value = true;
  try {
    if (authStore.user?.role === 'student') {
      const response = await apiService.getEnrollments();
      courseStore.setCourses(response.data.map(e => e.course));
    } else if (authStore.user?.role === 'instructor') {
      const response = await apiService.getCourses({ page: 1, limit: 10 });
      courseStore.setCourses(response.data.filter(course => course.instructor._id === authStore.user.id));
    }
  } catch (error) {
    console.error('Failed to fetch courses:', error);
  } finally {
    coursesLoading.value = false;
  }
};

onMounted(fetchCourses);
</script>

<style scoped>
.profile-container {
  max-width: 640px;
  margin: 2.5rem auto 0;
  padding: 1.5rem;
  background-color: white;
  border-radius: 0.5rem;
  box-shadow: 0 4px 8px rgb(0 0 0 / 0.1);
  color: #222;
}

@media (prefers-color-scheme: dark) {
  .profile-container {
    background-color: #2d3748;
    color: #e2e8f0;
  }
}

.page-title {
  font-size: 1.5rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
}

.profile-header {
  display: flex;
  align-items: center;
  margin-bottom: 1rem;
}

.avatar {
  width: 6rem;
  height: 6rem;
  border-radius: 9999px;
  margin-right: 1rem;
  object-fit: cover;
  background-color: #cbd5e1;
}

.username {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
}

.bio {
  font-size: 1rem;
  color: #4a5568;
}

@media (prefers-color-scheme: dark) {
  .bio {
    color: #a0aec0;
  }
}

.btn-primary {
  background-color: #3b82f6; /* blue-500 */
  color: white;
  padding: 0.5rem 1rem;
  border-radius: 0.375rem;
  cursor: pointer;
  transition: background-color 0.2s ease;
  border: none;
  display: inline-block;
  font-weight: 600;
}

.btn-primary:hover {
  background-color: #2563eb; /* blue-600 */
}

.toggle-btn {
  margin-bottom: 1rem;
}

.edit-form {
  margin-bottom: 1.5rem;
}

.file-input-group {
  margin-bottom: 1rem;
}

.file-label {
  display: block;
  font-weight: 500;
  font-size: 0.875rem;
  margin-bottom: 0.25rem;
  color: #374151;
}

@media (prefers-color-scheme: dark) {
  .file-label {
    color: #cbd5e1;
  }
}

.file-input {
  width: 100%;
  padding: 0.5rem;
  border: 1px solid #d1d5db;
  border-radius: 0.375rem;
  background-color: white;
  color: #374151;
  cursor: pointer;
}

@media (prefers-color-scheme: dark) {
  .file-input {
    background-color: #4a5568;
    border-color: #6b7280;
    color: #e2e8f0;
  }
}

.save-btn {
  margin-top: 0.5rem;
}

.courses-section {
  margin-top: 1.5rem;
}

.section-title {
  font-size: 1.25rem;
  font-weight: 600;
  margin-bottom: 0.5rem;
}

.loading-text {
  color: #6b7280;
  font-size: 1rem;
  margin-bottom: 1rem;
}

.courses-grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 768px) {
  .courses-grid {
    grid-template-columns: repeat(2, 1fr);
  }
}
</style>
