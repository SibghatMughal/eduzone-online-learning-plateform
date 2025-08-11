<template>
  <!-- Course creation/edit form -->
  <div class="form-container">
    <h2 class="form-title">{{ isEdit ? 'Edit Course' : 'Create Course' }}</h2>
    <form @submit.prevent="handleSubmit" class="form">
      <FormInput
        label="Title"
        type="text"
        name="title"
        v-model="formData.title"
        required
      />
      <FormInput
        label="Description"
        type="text"
        name="description"
        v-model="formData.description"
      />
      <FormInput
        label="Price"
        type="number"
        name="price"
        v-model="formData.price"
      />
      <!-- Sections -->
      <div v-for="(section, sectionIndex) in formData.sections" :key="sectionIndex" class="section">
        <FormInput
          :label="`Section ${sectionIndex + 1} Title`"
          type="text"
          :name="`sections[${sectionIndex}].title`"
          v-model="section.title"
          required
        />
        <!-- Lessons -->
        <div v-for="(lesson, lessonIndex) in section.lessons" :key="lessonIndex" class="lesson">
          <FormInput
            :label="`Lesson ${lessonIndex + 1} Title`"
            type="text"
            :name="`sections[${sectionIndex}].lessons[${lessonIndex}].title`"
            v-model="lesson.title"
            required
          />
          <FormInput
            :label="`Lesson ${lessonIndex + 1} Duration (seconds)`"
            type="number"
            :name="`sections[${sectionIndex}].lessons[${lessonIndex}].duration`"
            v-model="lesson.duration"
            required
          />
          <div class="file-input-wrapper">
            <label class="file-label">Lesson {{ lessonIndex + 1 }} Video</label>
            <input
              type="file"
              @change="handleFileChange($event, sectionIndex, lessonIndex)"
              class="file-input"
            >
          </div>
          <button
            type="button"
            @click="removeLesson(sectionIndex, lessonIndex)"
            class="remove-lesson-btn"
          >
            Remove Lesson
          </button>
        </div>
        <button
          type="button"
          @click="addLesson(sectionIndex)"
          class="add-lesson-btn"
        >
          Add Lesson
        </button>
      </div>
      <button
        type="button"
        @click="addSection"
        class="add-section-btn"
      >
        Add Section
      </button>
      <button type="submit" class="submit-btn">
        {{ isEdit ? 'Update Course' : 'Create Course' }}
      </button>
    </form>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { useCourseStore } from '../stores/course';
import { apiService } from '../services/api';
import FormInput from '../components/FormInput.vue';

// Initialize router and stores
const route = useRoute();
const router = useRouter();
const courseStore = useCourseStore();
const isEdit = ref(route.name === 'CourseEdit');

// Reactive form data
const formData = ref({
  title: '',
  description: '',
  price: 0,
  sections: [{ title: '', lessons: [{ title: '', duration: 0, video: null }] }],
});

// Handle file input for lessons
const handleFileChange = (event, sectionIndex, lessonIndex) => {
  formData.value.sections[sectionIndex].lessons[lessonIndex].video = event.target.files[0];
};

// Add a new section
const addSection = () => {
  formData.value.sections.push({ title: '', lessons: [{ title: '', duration: 0, video: null }] });
};

// Add a new lesson to a section
const addLesson = (sectionIndex) => {
  formData.value.sections[sectionIndex].lessons.push({ title: '', duration: 0, video: null });
};

// Remove a lesson
const removeLesson = (sectionIndex, lessonIndex) => {
  formData.value.sections[sectionIndex].lessons.splice(lessonIndex, 1);
};

// Fetch course for editing
const fetchCourse = async () => {
  if (!isEdit.value) return;
  try {
    const response = await apiService.getCourse(route.params.id);
    formData.value = {
      title: response.data.title,
      description: response.data.description,
      price: response.data.price,
      sections: response.data.sections,
    };
  } catch (error) {
    console.error('Failed to fetch course:', error);
  }
};

// Handle form submission
const handleSubmit = async () => {
  try {
    const data = new FormData();
    data.append('title', formData.value.title);
    data.append('description', formData.value.description);
    data.append('price', formData.value.price);
    data.append('sections', JSON.stringify(formData.value.sections.map(section => ({
      ...section,
      lessons: section.lessons.map(lesson => ({
        title: lesson.title,
        duration: lesson.duration,
      })),
    }))));

    // Append video files
    formData.value.sections.forEach((section, sectionIndex) => {
      section.lessons.forEach((lesson, lessonIndex) => {
        if (lesson.video) {
          data.append(`sections[${sectionIndex}].lessons[${lessonIndex}].video`, lesson.video);
        }
      });
    });

    if (isEdit.value) {
      await apiService.updateCourse(route.params.id, data);
    } else {
      await apiService.createCourse(data);
    }
    router.push('/dashboard');
  } catch (error) {
    console.error('Failed to save course:', error);
  }
};

// Load course data on mount
onMounted(fetchCourse);
</script>

<style scoped>
.form-container {
  max-width: 640px;
  margin: 2.5rem auto;
  padding: 1.5rem 2rem;
  background-color: #fff;
  border-radius: 10px;
  box-shadow: 0 8px 16px rgb(0 0 0 / 0.1);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #222;
}

.form-title {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 1.5rem;
  color: #3a3a8c;
}

.form {
  display: flex;
  flex-direction: column;
}

.section {
  margin-bottom: 1.5rem;
  border-top: 1px solid #ddd;
  padding-top: 1rem;
}

.lesson {
  margin-left: 1rem;
  margin-bottom: 1rem;
  padding: 0.75rem;
  background-color: #f9f9f9;
  border-radius: 8px;
  border: 1px solid #ddd;
}

.file-input-wrapper {
  margin-bottom: 0.5rem;
}

.file-label {
  display: block;
  font-weight: 600;
  margin-bottom: 0.25rem;
  color: #555;
}

.file-input {
  width: 100%;
  padding: 0.5rem;
  border-radius: 6px;
  border: 1px solid #ccc;
  font-size: 0.9rem;
  outline-offset: 2px;
  background-color: #fff;
  transition: border-color 0.3s ease;
}

.file-input:focus {
  border-color: #6c63ff;
  outline: none;
}

.remove-lesson-btn {
  background: none;
  border: none;
  color: #d9534f;
  cursor: pointer;
  font-weight: 600;
  margin-top: 0.25rem;
  padding: 0;
}

.remove-lesson-btn:hover {
  text-decoration: underline;
}

.add-lesson-btn,
.add-section-btn {
  background: none;
  border: none;
  color: #6c63ff;
  font-weight: 600;
  cursor: pointer;
  margin-bottom: 1rem;
  padding: 0;
  align-self: flex-start;
}

.add-lesson-btn:hover,
.add-section-btn:hover {
  text-decoration: underline;
}

.submit-btn {
  cursor: pointer;
  background-color: #6c63ff;
  color: white;
  padding: 0.8rem 0;
  border: none;
  border-radius: 8px;
  font-weight: 700;
  font-size: 1rem;
  user-select: none;
  transition: background-color 0.3s ease;
  margin-top: 1rem;
}

.submit-btn:hover {
  background-color: #5148c8;
}
</style>
