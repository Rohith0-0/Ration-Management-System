import axios from 'axios'

const BASE_URL = 'http://localhost:8000/api'

export const getStock = async () => {
  const res = await axios.get(`${BASE_URL}/stock`)
  return res.data
}

export const createStock = async (data) => {
  const res = await axios.post(`${BASE_URL}/stock`, data)
  return res.data
}

export const updateStock = async (id, data) => {
  const res = await axios.put(`${BASE_URL}/stock/${id}`, data)
  return res.data
}