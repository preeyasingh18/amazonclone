import axios from 'axios'

// One shared Axios instance for the whole app.
// The backend address comes from frontend/.env (VITE_API_URL).
const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || 'http://localhost:5000',
  timeout: 10000, // give up after 10 seconds instead of waiting forever
})

// GET /api/products -> returns the array of products
export async function getProducts() {
  const response = await api.get('/api/products')
  return response.data
}

export default api
