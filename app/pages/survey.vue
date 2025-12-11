<template>
  <div class="survey-container" v-if="currentQuestion">
    
    <!-- Main Content Area -->
    <div class="stimulus-area">
      <div v-if="currentQuestion.resourceType === 'image'" class="image-container">
        <img :src="currentQuestion.resourcePath" alt="Survey Image" />
      </div>
      <div v-else-if="currentQuestion.resourceType === 'html'" class="iframe-container">
        <iframe :src="currentQuestion.resourcePath" title="Survey Content"></iframe>
      </div>
    </div>

    <!-- Bottom Controls Overlay -->
    <div class="controls-overlay glass-card">
      <div class="progress-bar">
        <div class="progress-fill" :style="{ width: ((currentQuestionIndex + 1) / questions.length * 100) + '%' }"></div>
      </div>
      
      <div class="question-header">
        <span class="q-number">Q{{ currentQuestionIndex + 1 }}</span>
        <h2>{{ currentQuestion.question }}</h2>
      </div>

      <div class="input-area">
        <!-- Rating Input -->
        <div v-if="currentQuestion.type === 'rating'" class="rating-input">
          <span 
            v-for="star in 5" 
            :key="star" 
            @click="setAnswer(star)"
            :class="{ active: currentAnswer >= star }"
            class="star"
          >★</span>
        </div>

        <!-- Choice Input -->
        <div v-if="currentQuestion.type === 'choice'" class="choice-input">
          <div v-for="(option, idx) in currentQuestion.options" :key="idx" 
               class="option-item" 
               :class="{ selected: currentAnswer === option }"
               @click="setAnswer(option)">
            {{ option }}
          </div>
        </div>

        <!-- Boolean Input -->
        <div v-if="currentQuestion.type === 'boolean'" class="boolean-input">
          <button 
            @click="setAnswer(true)" 
            :class="{ selected: currentAnswer === true }"
          >Yes</button>
          <button 
            @click="setAnswer(false)" 
            :class="{ selected: currentAnswer === false }"
          >No</button>
        </div>
      </div>

      <button @click="nextQuestion" :disabled="currentAnswer === null" class="next-btn">
        {{ isLastQuestion ? 'Submit' : 'Next' }}
      </button>
    </div>

  </div>
  <div v-else class="loading glass-card">
    Loading...
  </div>
</template>

<script setup>
import questionsData from '~/assets/questions.json'

const router = useRouter()
const userInfo = useState('userInfo')
const questions = ref(questionsData)
const currentQuestionIndex = ref(0)
const answers = ref({})
const currentAnswer = ref(null)

const currentQuestion = computed(() => questions.value[currentQuestionIndex.value])
const isLastQuestion = computed(() => currentQuestionIndex.value === questions.value.length - 1)

// Initialize answers
questionsData.forEach(q => {
  answers.value[q.id] = null
})

const setAnswer = (val) => {
  currentAnswer.value = val
}

const nextQuestion = async () => {
  answers.value[currentQuestion.value.id] = currentAnswer.value
  
  if (isLastQuestion.value) {
    await submitSurvey()
  } else {
    currentQuestionIndex.value++
    currentAnswer.value = null
  }
}

const submitSurvey = async () => {
  const payload = {
    userInfo: userInfo.value,
    answers: answers.value,
    submittedAt: new Date().toISOString()
  }

  try {
    await $fetch('/api/submit', {
      method: 'POST',
      body: payload
    })
    alert('Thank you for completing the survey!')
    router.push('/')
  } catch (error) {
    console.error('Submission failed', error)
    alert('Submission failed. Please try again.')
  }
}
</script>

<style scoped>
.survey-container {
  display: flex;
  flex-direction: column;
  height: 100vh; /* Full viewport height */
  position: relative;
  overflow: hidden;
}

.stimulus-area {
  flex: 1;
  overflow-y: auto; /* Allow scrolling if content is large */
  display: flex;
  justify-content: center;
  align-items: flex-start; /* Start from top */
  padding-bottom: 300px; /* Space for overlay */
  background: rgba(255,255,255,0.5);
}

.image-container, .iframe-container {
  width: 100%;
  display: flex;
  justify-content: center;
}

.image-container img {
  max-width: 100%;
  height: auto;
  object-fit: contain;
}

.iframe-container iframe {
  width: 100%;
  height: 100vh;
  border: none;
}

.controls-overlay {
  position: absolute;
  bottom: 20px;
  left: 50%;
  transform: translateX(-50%);
  width: 90%;
  max-width: 600px;
  max-height: 60vh;
  overflow-y: auto;
  display: flex;
  flex-direction: column;
  gap: 15px;
  z-index: 100;
}

.progress-bar {
  height: 4px;
  background: rgba(0,0,0,0.1);
  border-radius: 2px;
  overflow: hidden;
}

.progress-fill {
  height: 100%;
  background: #667eea;
  transition: width 0.3s ease;
}

.question-header {
  display: flex;
  align-items: center;
  gap: 10px;
}

.q-number {
  background: #667eea;
  color: white;
  padding: 2px 8px;
  border-radius: 12px;
  font-size: 0.8rem;
  font-weight: bold;
}

.question-header h2 {
  margin: 0;
  font-size: 1.1rem;
  color: #333;
}

.input-area {
  display: flex;
  justify-content: center;
  width: 100%;
}

/* Rating */
.rating-input {
  display: flex;
  gap: 5px;
}
.star {
  font-size: 40px;
  cursor: pointer;
  color: rgba(0,0,0,0.2);
  transition: all 0.2s;
}
.star.active {
  color: #FFD700;
  transform: scale(1.1);
  text-shadow: 0 0 10px rgba(255, 215, 0, 0.5);
}

/* Choice */
.choice-input {
  display: flex;
  flex-direction: column;
  gap: 8px;
  width: 100%;
}
.option-item {
  padding: 12px 15px;
  background: rgba(255,255,255,0.5);
  border: 1px solid rgba(0,0,0,0.1);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
  font-size: 1rem;
}
.option-item.selected {
  background: #667eea;
  color: white;
  border-color: #667eea;
  box-shadow: 0 4px 10px rgba(102, 126, 234, 0.3);
}

/* Boolean */
.boolean-input {
  display: flex;
  gap: 20px;
  width: 100%;
}
.boolean-input button {
  flex: 1;
  padding: 15px;
  font-size: 1.1rem;
  border: 1px solid rgba(0,0,0,0.1);
  background: rgba(255,255,255,0.5);
  border-radius: 8px;
  cursor: pointer;
  transition: all 0.2s;
}
.boolean-input button.selected {
  background: #667eea;
  color: white;
  border-color: #667eea;
  box-shadow: 0 4px 10px rgba(102, 126, 234, 0.3);
}

.next-btn {
  width: 100%;
  padding: 15px;
  background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
  color: white;
  border: none;
  border-radius: 8px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: opacity 0.2s;
}
.next-btn:disabled {
  opacity: 0.5;
  cursor: not-allowed;
}

.loading {
  display: flex;
  justify-content: center;
  align-items: center;
  height: 200px;
  font-size: 1.2rem;
  color: #666;
}
</style>