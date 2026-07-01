import axios from 'axios'

const BASE_URL = 'http://localhost:8000/api'

export const getDistributions = async () => {
  const res = await axios.get(`${BASE_URL}/distribution`)
  return res.data
}

export const createDistribution = async (data) => {
  const res = await axios.post(`${BASE_URL}/distribution`, data)
  return res.data
}

export const updateDistribution = async (id, data) => {
  const res = await axios.put(`${BASE_URL}/distribution/${id}`, data)
  return res.data
}