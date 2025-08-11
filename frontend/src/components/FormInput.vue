<template>
  <!-- Reusable form input -->
  <div class="form-group">
    <label :for="name" class="form-label">{{ label }}</label>
    <input
      :type="type"
      :name="name"
      :value="value"
      @input="$emit('update:value', $event.target.value)"
      :required="required"
      class="form-input"
    >
  </div>
</template>

<script setup>
import { defineProps, defineEmits } from 'vue';

const props = defineProps({
  label: { type: String, required: true },
  type: { type: String, default: 'text' },
  name: { type: String, required: true },
  value: { type: [String, Number], default: '' },
  required: { type: Boolean, default: false },
});

defineEmits(['update:value']);
</script>

<style scoped>
.form-group {
  margin-bottom: 1rem;
}

.form-label {
  display: block;
  font-size: 0.875rem;
  font-weight: 600;
  margin-bottom: 0.25rem;
  color: #333;
  user-select: none;
}

.form-input {
  width: 100%;
  padding: 0.5rem 0.75rem;
  border: 1.8px solid #ccc;
  border-radius: 6px;
  font-size: 1rem;
  color: #222;
  background-color: #fff;
  transition: border-color 0.3s ease, box-shadow 0.3s ease;
  outline: none;
  box-sizing: border-box;
}

/* Focus style */
.form-input:focus {
  border-color: #6c63ff; /* a professional primary color */
  box-shadow: 0 0 8px rgba(108, 99, 255, 0.5);
}

/* Dark mode support */
:root.dark .form-label {
  color: #ddd;
}

:root.dark .form-input {
  background-color: #2c2c2c;
  border-color: #555;
  color: #eee;
}

:root.dark .form-input:focus {
  border-color: #a39cff;
  box-shadow: 0 0 8px rgba(163, 156, 255, 0.7);
}
</style>
