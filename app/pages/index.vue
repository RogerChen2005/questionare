<template>
  <div class="welcome-container glass-card">
    <h1>UI Age-Friendliness Survey</h1>
    <p>Welcome! We are conducting a survey to evaluate the age-friendliness of various user interfaces. Please fill in your basic information to start.</p>
    
    <form @submit.prevent="startSurvey" class="user-form">
      <div class="form-group">
        <label>Age:</label>
        <input v-model="userInfo.age" type="number" required min="50" max="120" placeholder="Enter your age">
      </div>
      
      <div class="form-group">
        <label>Gender:</label>
        <select v-model="userInfo.gender" required>
          <option value="">Select Gender</option>
          <option value="male">Male</option>
          <option value="female">Female</option>
          <option value="other">Other</option>
        </select>
      </div>

      <button type="submit" class="start-btn">Start Survey</button>
    </form>
  </div>
</template>

<script setup>
const router = useRouter()
const userInfo = useState('userInfo', () => ({
  age: '',
  gender: '',
  startTime: null,
  userAgent: ''
}))

onMounted(() => {
  userInfo.value.userAgent = navigator.userAgent
})

const startSurvey = () => {
  userInfo.value.startTime = new Date().toISOString()
  router.push('/survey')
}
</script>

<style scoped>
.welcome-container {
  text-align: center;
  max-width: 500px;
  margin: 0 auto;
}
h1 {
  color: #2c3e50;
  margin-bottom: 10px;
}
p {
  color: #555;
  margin-bottom: 30px;
  line-height: 1.5;
}
.user-form {
  text-align: left;
}
.form-group {
  margin-bottom: 25px;
}
label {
  display: block;
  margin-bottom: 8px;
  font-weight: 600;
  color: #444;
}
input, select {
  width: 100%;
  padding: 12px;
  border: 1px solid rgba(0,0,0,0.1);
  background: rgba(255,255,255,0.5);
  border-radius: 8px;
  font-size: 16px;
  box-sizing: border-box;
  transition: all 0.3s ease;
}
input:focus, select:focus {
  outline: none;
  background: rgba(255,255,255,0.8);
  border-color: #667eea;
  box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.2);
}
.start-btn {
  width: 100%;
  padding: 15px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 18px;
  font-weight: bold;
  cursor: pointer;
  margin-top: 20px;
  transition: transform 0.2s, box-shadow 0.2s;
}
.start-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 5px 15px rgba(0,0,0,0.2);
}
.start-btn:active {
  transform: translateY(0);
}
</style>