<template>
  <div class="app-background">
    <div class="app-container">
      <NuxtPage />
    </div>
  </div>
</template>

<style>
:root {
  --bg-gradient-start: #667eea;
  --bg-gradient-end: #764ba2;
  --text-color: #333;
  --glass-bg: rgba(255, 255, 255, 0.7);
  --glass-border: rgba(255, 255, 255, 0.3);
  --glass-shadow: rgba(0, 0, 0, 0.1);
  --card-bg: rgba(255, 255, 255, 0.5);
}

@media (prefers-color-scheme: dark) {
  :root {
    --bg-gradient-start: #0f2027;
    --bg-gradient-end: #2c5364;
    --text-color: #e0e0e0;
    --glass-bg: rgba(30, 30, 30, 0.7);
    --glass-border: rgba(255, 255, 255, 0.1);
    --glass-shadow: rgba(0, 0, 0, 0.3);
    --card-bg: rgba(50, 50, 50, 0.5);
  }
}

body {
  font-family: 'Segoe UI', Tahoma, Geneva, Verdana, sans-serif;
  margin: 0;
  padding: 0;
  color: var(--text-color);
  background-color: var(--bg-gradient-start); /* Fallback */
}

.app-background {
  min-height: 100vh;
  background: linear-gradient(135deg, var(--bg-gradient-start) 0%, var(--bg-gradient-end) 100%);
  background-attachment: fixed;
  display: flex;
  justify-content: center;
  align-items: center;
  padding: 20px;
  box-sizing: border-box;
}

.app-container {
  width: 100%;
  max-width: 1000px;
}

/* Global Glass Class */
.glass-card {
  background: var(--glass-bg);
  backdrop-filter: blur(10px);
  -webkit-backdrop-filter: blur(10px);
  border-radius: 16px;
  border: 1px solid var(--glass-border);
  box-shadow: 0 4px 30px var(--glass-shadow);
  padding: 30px;
  color: var(--text-color);
}

@media (max-width: 600px) {
  .app-background {
    padding: 10px;
    align-items: flex-start;
  }
  .glass-card {
    padding: 20px;
  }
}
</style>