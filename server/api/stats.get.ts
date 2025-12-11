import fs from 'node:fs'
import path from 'node:path'

const DATA_DIR = path.resolve(process.cwd(), 'data')
const STATS_FILE = path.join(DATA_DIR, 'stats.json')

export default defineEventHandler(async (event) => {
  if (fs.existsSync(STATS_FILE)) {
    const stats = JSON.parse(fs.readFileSync(STATS_FILE, 'utf-8'))
    return stats
  } else {
    return {
      totalSubmissions: 0,
      questionStats: {},
      recentSubmissions: []
    }
  }
})