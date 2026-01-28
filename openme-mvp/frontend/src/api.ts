import axios from 'axios'

const api = axios.create({
  baseURL: '/api/v1'
})

api.interceptors.request.use(config => {
  const token = localStorage.getItem('token')
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

export const auth = {
  register: (email: string, password: string) =>
    api.post('/auth/register', { email, password }),
  
  login: (email: string, password: string) =>
    api.post('/auth/login', { email, password }),
  
  generateApiKey: (name: string) =>
    api.post('/auth/api-keys', { name })
}

export const dataSources = {
  list: () => api.get('/data-sources'),
  
  connect: (data: any) => api.post('/data-sources', data),
  
  sync: (id: string) => api.post(`/data-sources/${id}/sync`),
  
  refreshToken: (id: string) => api.post(`/data-sources/${id}/refresh-token`),
  
  delete: (id: string) => api.delete(`/data-sources/${id}`)
}

export const query = {
  search: (q: string, sourceTypes?: string[]) =>
    api.post('/query', { query: q, source_types: sourceTypes })
}

export const emailConfig = {
  presets: () => api.get('/email-config/presets'),
  
  test: (config: any) => api.post('/email-config/test', config)
}

export default api
