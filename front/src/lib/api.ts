import axios from 'axios'
import { clearAuth } from './auth'

export const api = axios.create({
  baseURL: process.env.NEXT_PUBLIC_API_URL || 'http://localhost:4200/v1',
})

// Add token to requests if available
api.interceptors.request.use((config) => {
  if (typeof window !== 'undefined') {
    const token = localStorage.getItem('token')
    if (token) {
      config.headers.Authorization = `Bearer ${token}`
    }
  }
  return config
})

// Handle responses and errors with new format
api.interceptors.response.use(
  (response) => {
    // Response is already in the format { success, data, ... }
    return response
  },
  (error) => {
    // Handle 401 responses (unauthorized) - redirect to login
    if (error.response?.status === 401 && typeof window !== 'undefined') {
      clearAuth()
      // Only redirect if we're not already on the login page
      if (window.location.pathname !== '/login') {
        window.location.href = '/login'
      }
    }
    
    // The error response from backend is now in format { success: false, data: null, message, statusCode }
    // Extract message from the new format if available
    if (error.response?.data?.message) {
      error.message = error.response.data.message
    }
    
    return Promise.reject(error)
  }
)
