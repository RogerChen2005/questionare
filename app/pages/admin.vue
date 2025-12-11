<template>
  <div class="admin-container glass-card">
    <h1>Survey Results Dashboard</h1>
    <div v-if="stats">
      <div class="summary-card">
        <h3>Total Submissions</h3>
        <div class="big-number">{{ stats.totalSubmissions }}</div>
      </div>

      <div class="charts-grid">
        <div v-for="question in questions" :key="question.id" class="chart-card glass-card">
          <h3>{{ question.question }}</h3>
          <ClientOnly>
            <QuestionChart 
              :question="question" 
              :stats="stats.questionStats[question.id] || { counts: {} }" 
            />
          </ClientOnly>
        </div>
      </div>

      <h2>Recent Submissions</h2>
      <div class="submissions-list">
        <div v-for="(sub, idx) in stats.recentSubmissions" :key="idx" class="submission-item">
          <div class="sub-header">
            <span class="sub-user">Age: {{ sub.userInfo.age }} | {{ sub.userInfo.gender }}</span>
            <span class="sub-time">{{ new Date(sub.submittedAt).toLocaleString() }}</span>
          </div>
          <div class="sub-answers">
            <span v-for="(ans, qId) in sub.answers" :key="qId" class="ans-tag">
              Q{{ qId }}: {{ ans }}
            </span>
          </div>
        </div>
      </div>
    </div>
    <div v-else class="loading">
      Loading stats...
    </div>
  </div>
</template>

<script setup>
import questionsData from '~/assets/questions.json'

const questions = ref(questionsData)
const { data: stats } = await useFetch('/api/stats')
</script>

<style scoped>
.admin-container {
  padding: 30px;
  max-width: 1200px;
  margin: 0 auto;
}

h1 {
  margin-bottom: 30px;
  text-align: center;
  color: var(--text-color);
}

.summary-card {
  text-align: center;
  margin-bottom: 40px;
  padding: 20px;
  background: var(--card-bg);
  border-radius: 12px;
  border: 1px solid var(--glass-border);
}

.big-number {
  font-size: 4rem;
  font-weight: bold;
  color: #667eea;
}

.charts-grid {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(350px, 1fr));
  gap: 20px;
  margin-bottom: 40px;
}

.chart-card {
  padding: 20px;
  background: var(--card-bg);
  display: flex;
  flex-direction: column;
}

.chart-card h3 {
  margin-top: 0;
  margin-bottom: 15px;
  font-size: 1rem;
  color: var(--text-color);
  height: 40px; /* Fixed height for alignment */
  overflow: hidden;
  text-overflow: ellipsis;
}

.submissions-list {
  background: var(--card-bg);
  border-radius: 12px;
  overflow: hidden;
  border: 1px solid var(--glass-border);
}

.submission-item {
  padding: 15px;
  border-bottom: 1px solid var(--glass-border);
}

.submission-item:last-child {
  border-bottom: none;
}

.sub-header {
  display: flex;
  justify-content: space-between;
  margin-bottom: 8px;
  font-size: 0.9rem;
  color: var(--text-color);
  opacity: 0.8;
}

.sub-user {
  font-weight: bold;
}

.sub-answers {
  display: flex;
  flex-wrap: wrap;
  gap: 5px;
}

.ans-tag {
  background: rgba(102, 126, 234, 0.1);
  color: #667eea;
  padding: 2px 8px;
  border-radius: 4px;
  font-size: 0.8rem;
}

@media (prefers-color-scheme: dark) {
  .ans-tag {
    background: rgba(102, 126, 234, 0.3);
    color: #a3bffa;
  }
  .big-number {
    color: #a3bffa;
  }
}
</style>