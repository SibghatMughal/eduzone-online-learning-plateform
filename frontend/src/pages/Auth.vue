<template>
  <div class="auth-container">
    <h2 class="auth-heading">{{ isSignup ? 'Sign Up' : 'Login' }}</h2>
    <form @submit.prevent="handleSubmit" class="auth-form">
      <FormInput
        label="Email"
        type="email"
        name="email"
        v-model="formData.email"
        required
      />
      <FormInput
        label="Password"
        type="password"
        name="password"
        v-model="formData.password"
        required
      />
      <FormInput
        v-if="isSignup"
        label="Username"
        type="text"
        name="username"
        v-model="formData.username"
        required
      />
      <FormInput
        v-if="isSignup"
        label="Bio"
        type="text"
        name="bio"
        v-model="formData.bio"
      />
      <div v-if="isSignup" class="form-group">
        <label class="form-label">Avatar</label>
        <input type="file" @change="handleFileChange" class="form-file" />
      </div>
      <button type="submit" class="submit-btn">Submit</button>
    </form>
    <p class="switch-text">
      {{ isSignup ? 'Already have an account?' : "Don't have an account?" }}
      <button @click="isSignup = !isSignup" class="switch-btn">
        Switch to {{ isSignup ? 'Login' : 'Sign Up' }}
      </button>
    </p>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import FormInput from '../components/FormInput.vue';

const isSignup = ref(false);

const formData = ref({
  email: '',
  password: '',
  username: '',
  bio: '',
  avatar: null,
});

const handleFileChange = (event) => {
  formData.value.avatar = event.target.files[0];
};

const handleSubmit = async () => {
  // Implement form submission logic here
  console.log('Submitting:', formData.value);
};
</script>


<style scoped>
.auth-container {
  max-width: 400px;
  margin: 4rem auto;
  padding: 2.5rem 2rem;
  background: white;
  border-radius: 12px;
  box-shadow: 0 8px 30px rgba(0,0,0,0.1);
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  color: #222;
  position: relative;
  overflow: hidden;
}

/* Gradient overlay */
.auth-container::before {
  content: '';
  position: absolute;
  top: -50%;
  left: -50%;
  width: 200%;
  height: 200%;
  background: linear-gradient(135deg, #6c63ff 0%, #a39cff 100%);
  opacity: 0.1;
  z-index: 0;
  border-radius: 12px;
}

.auth-heading {
  font-size: 2rem;
  font-weight: 700;
  margin-bottom: 2rem;
  position: relative;
  z-index: 1;
  text-align: center;
  color: #4a47a3;
}

.auth-form {
  position: relative;
  z-index: 1;
}

.form-group {
  margin-bottom: 1.25rem;
}

.form-label {
  display: block;
  font-weight: 600;
  margin-bottom: 0.5rem;
  color: #555;
}

.form-file {
  width: 100%;
  padding: 0.5rem 0.5rem;
  border: 1px solid #ccc;
  border-radius: 6px;
  font-size: 1rem;
  cursor: pointer;
  transition: border-color 0.3s ease;
}

.form-file:hover,
.form-file:focus {
  border-color: #6c63ff;
  outline: none;
}

.submit-btn {
  width: 100%;
  background: #6c63ff;
  color: white;
  font-weight: 700;
  padding: 0.75rem;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  cursor: pointer;
  transition: background 0.3s ease;
  margin-top: 1rem;
  position: relative;
  z-index: 1;
}

.submit-btn:hover {
  background: #5148c8;
}

.switch-text {
  margin-top: 1.5rem;
  text-align: center;
  font-size: 0.95rem;
  color: #555;
  position: relative;
  z-index: 1;
}

.switch-btn {
  background: none;
  border: none;
  color: #6c63ff;
  font-weight: 600;
  cursor: pointer;
  margin-left: 0.3rem;
  text-decoration: underline;
  font-size: 1rem;
}

.switch-btn:hover {
  color: #5148c8;
}
</style>
