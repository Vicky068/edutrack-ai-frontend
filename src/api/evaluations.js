import api from './axios'

export const fetchPending = () => api.get('/evaluator/pending')
export const getSubmission = (id) => api.get(`/evaluator/evaluations/${id}`)
export const submitEvaluation = (id, data) => api.post(`/evaluator/evaluations/${id}`, data)
export const fetchEvaluations = () => api.get('/evaluator/evaluations')

export default { fetchPending, getSubmission, submitEvaluation, fetchEvaluations }
