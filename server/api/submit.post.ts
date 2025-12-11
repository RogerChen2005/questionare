import fs from 'node:fs'
import path from 'node:path'

const DATA_DIR = path.resolve(process.cwd(), 'data')
const SUBMISSIONS_DIR = path.join(DATA_DIR, 'submissions')
const STATS_FILE = path.join(DATA_DIR, 'stats.json')

// Ensure directories exist
if (!fs.existsSync(SUBMISSIONS_DIR)) {
  fs.mkdirSync(SUBMISSIONS_DIR, { recursive: true })
}

export default defineEventHandler(async (event) => {
  const body = await readBody(event)
  
  // 1. Save individual submission
  const filename = `submission-${Date.now()}-${Math.random().toString(36).substr(2, 9)}.json`
  const filePath = path.join(SUBMISSIONS_DIR, filename)
  
  fs.writeFileSync(filePath, JSON.stringify(body, null, 2))
  
  // 2. Update stats
  let stats: {
    totalSubmissions: number
    questionStats: Record<string, { counts: Record<string, number> }>
    recentSubmissions: unknown[]
  } = {
    totalSubmissions: 0,
    questionStats: {},
    recentSubmissions: []
  }
  
  if (fs.existsSync(STATS_FILE)) {
    try {
      stats = JSON.parse(fs.readFileSync(STATS_FILE, 'utf-8'))
    } catch (e) {
      console.error('Error reading stats file', e)
    }
  }
  
  stats.totalSubmissions++
  
  // Update question stats
  const answers = body.answers
  for (const [qId, answer] of Object.entries(answers)) {
    if (!stats.questionStats[qId]) {
      stats.questionStats[qId] = { counts: {} }
    }
    
    // Simple counting for all types
    const key = String(answer)
    stats.questionStats[qId].counts[key] = (stats.questionStats[qId].counts[key] || 0) + 1
  }
  
  // Keep recent 10 submissions
  stats.recentSubmissions.unshift(body)
  if (stats.recentSubmissions.length > 10) {
    stats.recentSubmissions.pop()
  }
  
  fs.writeFileSync(STATS_FILE, JSON.stringify(stats, null, 2))
  
  return { success: true }
})