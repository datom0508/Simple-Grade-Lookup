import api from './api'

export const examScoreService = {
  getScoreById: async (id: string): Promise<any> => {
    const response = await api.get(`/exam-scores/get-score-by-id/${id}`)
    return response.data
  },

  getTop10GroupA: async (): Promise<any[]> => {
    const response = await api.get('/exam-scores/get-top-10-group-A')
    return response.data
  },

  getScoreDistribution: async (subject: string): Promise<any> => {
    const response = await api.get(`/exam-scores/get-score-distribution/${subject}`)
    return response.data
  },
}
