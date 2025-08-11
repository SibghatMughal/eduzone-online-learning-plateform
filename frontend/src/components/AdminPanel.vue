<template>
  <div class="admin-panel">
    <h2 class="heading-main">Admin Panel</h2>

    <section class="section">
      <h3 class="heading-secondary">Manage Users</h3>
      <div v-if="usersLoading" class="loading">Loading...</div>
      <div v-else class="grid">
        <div v-for="user in users" :key="user._id" class="card">
          <p><strong>{{ user.username }}</strong> ({{ user.email }})</p>
          <p>Role: {{ user.role }}</p>
          <p>Status: <span :class="user.isBanned ? 'banned' : 'active'">{{ user.isBanned ? 'Banned' : 'Active' }}</span></p>
          <div class="button-group">
            <button @click="updateUserRole(user._id, { role: user.role === 'student' ? 'instructor' : 'student' })" class="btn btn-primary">
              Toggle Role
            </button>
            <button @click="updateUserRole(user._id, { isBanned: !user.isBanned })" class="btn btn-danger">
              {{ user.isBanned ? 'Unban' : 'Ban' }}
            </button>
          </div>
        </div>
      </div>
    </section>

    <section class="section">
      <h3 class="heading-secondary">Manage Courses</h3>
      <div v-if="coursesLoading" class="loading">Loading...</div>
      <div v-else class="grid">
        <div v-for="course in courses" :key="course._id" class="card">
          <p><strong>{{ course.title }}</strong></p>
          <p>Instructor: {{ course.instructor.username }}</p>
          <p>Status: <span :class="course.isPublished ? 'published' : 'pending'">{{ course.isPublished ? 'Published' : 'Pending' }}</span></p>
          <button
            v-if="!course.isPublished"
            @click="approveCourse(course._id)"
            class="btn btn-primary"
          >
            Approve
          </button>
        </div>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { apiService } from '../services/api';

const users = ref([]);
const usersLoading = ref(false);
const courses = ref([]);
const coursesLoading = ref(false);

const fetchUsers = async () => {
  usersLoading.value = true;
  try {
    const response = await apiService.getUsers({ page: 1, limit: 10 });
    users.value = response.data;
  } catch (error) {
    console.error('Failed to fetch users:', error);
  } finally {
    usersLoading.value = false;
  }
};

const fetchCourses = async () => {
  coursesLoading.value = true;
  try {
    const response = await apiService.getAllCourses({ page: 1, limit: 10 });
    courses.value = response.data;
  } catch (error) {
    console.error('Failed to fetch courses:', error);
  } finally {
    coursesLoading.value = false;
  }
};

const updateUserRole = async (id, data) => {
  try {
    await apiService.updateUserRole(id, data);
    await fetchUsers();
  } catch (error) {
    console.error('Failed to update user:', error);
  }
};

const approveCourse = async (id) => {
  try {
    await apiService.approveCourse(id);
    await fetchCourses();
  } catch (error) {
    console.error('Failed to approve course:', error);
  }
};

onMounted(() => {
  fetchUsers();
  fetchCourses();
});
</script>

<style scoped>
.admin-panel {
  max-width: 900px;
  margin: 2rem auto;
  padding: 0 1rem;
  color: #222;
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
}

.heading-main {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 2rem;
  background: linear-gradient(45deg, #6c63ff, #a39cff);
  -webkit-background-clip: text;
  -webkit-text-fill-color: transparent;
}

.heading-secondary {
  font-size: 1.5rem;
  font-weight: 600;
  margin-bottom: 1rem;
  color: #4b4b6a;
}

.loading {
  font-style: italic;
  color: #999;
  margin-bottom: 1rem;
}

.grid {
  display: grid;
  grid-template-columns: 1fr;
  gap: 1rem;
}

@media (min-width: 768px) {
  .grid {
    grid-template-columns: repeat(2, 1fr);
  }
}

.card {
  background-color: #fff;
  border-radius: 12px;
  padding: 1rem 1.25rem;
  box-shadow: 0 4px 10px rgba(108, 99, 255, 0.15);
  transition: box-shadow 0.3s ease;
  color: #222;
}

.card:hover {
  box-shadow: 0 6px 20px rgba(108, 99, 255, 0.3);
}

.banned {
  color: #e74c3c;
  font-weight: 600;
}

.active {
  color: #27ae60;
  font-weight: 600;
}

.published {
  color: #2980b9;
  font-weight: 600;
}

.pending {
  color: #f39c12;
  font-weight: 600;
}

.button-group {
  margin-top: 0.75rem;
}

.btn {
  cursor: pointer;
  border: none;
  border-radius: 8px;
  padding: 0.4rem 1rem;
  font-weight: 600;
  color: #fff;
  transition: background 0.3s ease;
  user-select: none;
  margin-right: 0.5rem;
}

.btn-primary {
  background: linear-gradient(45deg, #6c63ff, #a39cff);
}

.btn-primary:hover {
  background: linear-gradient(45deg, #594de5, #8a82cc);
}

.btn-danger {
  background-color: #e74c3c;
}

.btn-danger:hover {
  background-color: #c0392b;
}

/* Dark mode support */
:root.dark .admin-panel {
  color: #ddd;
}

:root.dark .card {
  background-color: #2f2f3b;
  box-shadow: 0 4px 12px rgba(108, 99, 255, 0.2);
  color: #ddd;
}

:root.dark .card:hover {
  box-shadow: 0 6px 20px rgba(108, 99, 255, 0.4);
}

:root.dark .banned {
  color: #ff6f6f;
}

:root.dark .active {
  color: #7fe87f;
}

:root.dark .published {
  color: #7fbaff;
}

:root.dark .pending {
  color: #ffc857;
}

:root.dark .btn-primary {
  background: linear-gradient(45deg, #9188ff, #c6c3ff);
  color: #222;
}

:root.dark .btn-primary:hover {
  background: linear-gradient(45deg, #7b73e6, #a9a7e9);
}

:root.dark .btn-danger {
  background-color: #ff6f6f;
}

:root.dark .btn-danger:hover {
  background-color: #d85c5c;
}
</style>
