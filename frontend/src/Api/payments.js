import axios from 'axios'

const BASE_URL = 'http://localhost:8000/api'

export const getPayments = async () => {
  const res = await axios.get(`${BASE_URL}/payments`)
  return res.data
}

export const createPayment = async (data) => {
  const res = await axios.post(`${BASE_URL}/payments`, data)
  return res.data
}