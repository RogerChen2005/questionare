<template>
  <div class="chart-wrapper">
    <Bar v-if="chartType === 'bar'" :data="chartData" :options="chartOptions" />
    <Pie v-else-if="chartType === 'pie'" :data="chartData" :options="chartOptions" />
  </div>
</template>

<script setup>
import {
  Chart as ChartJS,
  Title,
  Tooltip,
  Legend,
  BarElement,
  CategoryScale,
  LinearScale,
  ArcElement
} from 'chart.js'
import { Bar, Pie } from 'vue-chartjs'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend, ArcElement)

const props = defineProps({
  question: Object,
  stats: Object
})

const chartType = computed(() => {
  if (props.question.type === 'rating') return 'bar'
  return 'pie'
})

const chartData = computed(() => {
  const labels = []
  const data = []
  const backgroundColors = [
    '#FF6384', '#36A2EB', '#FFCE56', '#4BC0C0', '#9966FF', '#FF9F40'
  ]
  
  if (props.question.type === 'rating') {
    for (let i = 1; i <= 5; i++) {
      labels.push(i + ' Stars')
      data.push(props.stats.counts[i] || 0)
    }
  } else if (props.question.type === 'choice') {
    props.question.options.forEach(opt => {
      labels.push(opt)
      data.push(props.stats.counts[opt] || 0)
    })
  } else if (props.question.type === 'boolean') {
    labels.push('Yes', 'No')
    data.push(props.stats.counts['true'] || 0)
    data.push(props.stats.counts['false'] || 0)
  }

  return {
    labels,
    datasets: [{
      label: 'Responses',
      data,
      backgroundColor: chartType.value === 'bar' ? 'rgba(102, 126, 234, 0.8)' : backgroundColors,
      borderColor: chartType.value === 'bar' ? 'rgba(102, 126, 234, 1)' : '#fff',
      borderWidth: 1,
      borderRadius: 5
    }]
  }
})

const textColor = '#888'
const gridColor = 'rgba(128, 128, 128, 0.1)'

const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  plugins: {
    legend: {
      position: 'bottom',
      labels: {
        color: textColor
      }
    }
  },
  scales: chartType.value === 'bar' ? {
    y: {
      beginAtZero: true,
      ticks: { color: textColor, stepSize: 1 },
      grid: { color: gridColor }
    },
    x: {
      ticks: { color: textColor },
      grid: { display: false }
    }
  } : {}
}))
</script>

<style scoped>
.chart-wrapper {
  height: 300px;
  position: relative;
  width: 100%;
}
</style>