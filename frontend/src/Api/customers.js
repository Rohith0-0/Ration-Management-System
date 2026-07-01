import axios from 'axios'

const BASE_URL = 'http://localhost:8000/api'

export const getCustomers = async () => {
  const res = await axios.get(`${BASE_URL}/customers`)
  return res.data
}

export const createCustomer = async (data) => {
  const res = await axios.post(`${BASE_URL}/customers`, data)
  return res.data
}

export const updateCustomer = async (id, data) => {
  const res = await axios.put(`${BASE_URL}/customers/${id}`, data)
  return res.data
}

export const deleteCustomer = async (id) => {
  const res = await axios.delete(`${BASE_URL}/customers/${id}`)
  return res.data
}