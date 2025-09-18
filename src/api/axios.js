import axios from 'axios';

// Create an axios instance with base URL set to your backend API root
const axiosInstance = axios.create({
  baseURL: 'https://mini-proj-backend-r5sf.onrender.com/api/',  // Correct API root URL
  headers: {
    'Content-Type': 'application/json',
    Accept: 'application/json',
  },
});

// Axios request interceptor to attach JWT token from localStorage as Authorization header
axiosInstance.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('jwt');  // Retrieve token from localStorage
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;  // Set Bearer token in Authorization header
    }
    return config;
  },
  (error) => Promise.reject(error)
);

export default axiosInstance;
