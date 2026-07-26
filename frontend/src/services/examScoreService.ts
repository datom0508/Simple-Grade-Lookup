import api from './api'

const cache = new Map<string, any>()

export const examScoreService = {
  getScoreById: async (id: string): Promise<any> => {
    const response = await api.get(`/exam-scores/get-score-by-id/${id}`)
    return response.data
  },

  getTop10GroupA: async (): Promise<any[]> => {
    if (cache.has('top10GroupA')) return cache.get('top10GroupA')
    const response = await api.get('/exam-scores/get-top-10-group-A')
    cache.set('top10GroupA', response.data)
    return response.data
  },

  getScoreDistribution: async (subject: string): Promise<any> => {
    const cacheKey = `distribution_${subject}`
    if (cache.has(cacheKey)) return cache.get(cacheKey)
    const response = await api.get(`/exam-scores/get-score-distribution/${subject}`)
    cache.set(cacheKey, response.data)
    return response.data
  },
}
