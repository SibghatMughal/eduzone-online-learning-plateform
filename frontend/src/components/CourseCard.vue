<template>
  <div class="course-card">
    <img
      :src="course?.instructor?.avatar || 'https://via.placeholder.com/150'"
      alt="Instructor"
      class="course-image"
    />
    <h3 class="course-title">{{ course?.title }}</h3>
    <p class="course-description">{{ course?.description?.slice(0, 100) }}...</p>
    <p class="course-instructor">By {{ course?.instructor?.username }}</p>
    <p class="course-price">{{ course?.price === 0 ? 'Free' : `$${course?.price}` }}</p>
    <router-link :to="`/courses/${course?._id}`" class="btn-view-course">
      View Course
    </router-link>
  </div>
</template>

<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  course: {
    type: Object,
    required: true,
  },
});
</script>

<style scoped>
.course-card {
  background-color: #fff;
  padding: 1rem;
  border-radius: 12px;
  box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
  margin-bottom: 1rem;
  transition: box-shadow 0.3s ease;
  color: #222;
}

.course-card:hover {
  box-shadow: 0 6px 20px rgba(0, 0, 0, 0.15);
}

.course-image {
  width: 100%;
  height: 10rem; /* 160px */
  object-fit: cover;
  border-radius: 8px;
  margin-bottom: 0.5rem;
}

.course-title {
  font-size: 1.25rem;
  font-weight: 700;
  margin-bottom: 0.25rem;
}

.course-description {
  color: #666;
  font-size: 0.9rem;
  margin-bottom: 0.5rem;
  min-height: 3rem;
}

.course-instructor {
  font-size: 0.85rem;
  color: #888;
  margin-bottom: 0.5rem;
}

.course-price {
  font-weight: 700;
  font-size: 1rem;
  margin-bottom: 0.75rem;
}

/* Gradient button */
.btn-view-course {
  display: inline-block;
  padding: 0.5rem 1.25rem;
  background: linear-gradient(45deg, #6c63ff, #a39cff);
  color: white;
  font-weight: 600;
  border-radius: 8px;
  text-decoration: none;
  transition: background 0.3s ease;
  user-select: none;
}

.btn-view-course:hover {
  background: linear-gradient(45deg, #5a52d4, #8a82cc);
}

/* Dark mode */
:root.dark .course-card {
  background-color: #2f2f3b;
  color: #ddd;
  box-shadow: 0 4px 12px rgba(255, 255, 255, 0.05);
}

:root.dark .course-description,
:root.dark .course-instructor {
  color: #aaa;
}

:root.dark .btn-view-course {
  background: linear-gradient(45deg, #9188ff, #c6c3ff);
  color: #222;
}

:root.dark .btn-view-course:hover {
  background: linear-gradient(45deg, #7b73e6, #a9a7e9);
}
</style>
