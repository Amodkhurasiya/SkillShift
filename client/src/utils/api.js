import axios from 'axios';

const api = axios.create({
  // baseURL: 'http://localhost:5000/api', for local ye chalao verna neeche wala for deployment hai 
  baseURL: 'https://skillshift.onrender.com/api', // ye deplyment wali link hai jo render main deploy hai backend or hum frontend ko github mi deploy kar rahe hai 
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to add token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers['x-auth-token'] = token;
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default api;
