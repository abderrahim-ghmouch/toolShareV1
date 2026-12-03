import axios from 'axios'

export const TOKEN_KEY = 'authToken'


export const USER_KEY = 'currentUser'

const api = axios.create({

  baseURL: import.meta.env.VITE_API_URL || '/api',

  headers: {

    'Content-Type': 'application/json',
 
  },
  
})

api.interceptors.request.use((config) => {
  
  const token = localStorage.getItem(TOKEN_KEY)

  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const status = error.response?.status

    if (status === 401) {
      localStorage.removeItem(TOKEN_KEY)
      localStorage.removeItem(USER_KEY)
      window.location.href = '/login'
    }

    if (status === 403) {
      window.location.href = '/unauthorized'
    }

    return Promise.reject(error)
  }
)


export default api 
