import axios from './axios'

export async function getRecommendations(payload) {
  // payload: { marks, feedback, weakAreas }
  const res = await axios.post('/ai/recommendations', payload)
  return res.data
}

export const fetchLatestRecommendations = () => axios.get('/student/ai-recommendations')
export const generateAIText = (prompt) => axios.post('/ai/generate', { prompt })
