<template>
  <!-- Video player for lesson videos -->
  <div class="video-wrapper">
    <video controls class="video-player" :src="videoUrl"></video>
  </div>
</template>

<script setup>
import { defineProps } from 'vue';

const props = defineProps({
  videoUrl: {
    type: String,
    required: true,
  },
});
</script>

<style scoped>
.video-wrapper {
  width: 100%;
  max-width: 900px;
  margin: 1.5rem auto;
  padding: 0.25rem;
  /* Linear gradient border */
  background: linear-gradient(90deg, #6a11cb, #2575fc);
  border-radius: 12px;
  box-shadow: 0 6px 20px rgba(38, 35, 57, 0.3);
  transition: box-shadow 0.3s ease;
}

.video-wrapper:hover {
  box-shadow: 0 10px 30px rgba(38, 35, 57, 0.5);
}

.video-player {
  width: 100%;
  display: block;
  border-radius: 10px;
  outline: none;
  box-shadow: 0 2px 10px rgba(0,0,0,0.15);
  background-color: #000;
}

/* Responsive for smaller screens */
@media (max-width: 600px) {
  .video-wrapper {
    max-width: 100%;
    padding: 0.15rem;
  }
}
</style>
