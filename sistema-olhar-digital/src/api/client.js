import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'https://apis.lojaolhardigitalbambui.com.br'

export const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
  headers: {
    'Content-Type': 'application/json',
  },
})

export const endpoints = {
  list: '/products',
  create: '/products',
  one: (id) => `/products/${id}`,
  update: (id) => `/products/${id}`,
  delete: (id) => `/products/${id}`,
  salesDaily: (days = 7) => `/sales/daily?days=${days}`,
}