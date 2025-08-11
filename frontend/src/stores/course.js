// Import Pinia for state management
import { defineStore } from 'pinia';

// Define the course store
export const useCourseStore = defineStore('course', {
  // State: holds course data and progress
  state: () => ({
    courses: [], // List of courses
    currentCourse: null, // Selected course details
    progress: [], // Enrollment progress
  }),
  // Actions: methods to update state
  actions: {
    // Set list of courses
    setCourses(courses) {
      this.courses = courses;
    },
    // Set current course details
    setCurrentCourse(course) {
      this.currentCourse = course;
    },
    // Set enrollment progress
    setProgress(progress) {
      this.progress = progress;
    },
  },
});