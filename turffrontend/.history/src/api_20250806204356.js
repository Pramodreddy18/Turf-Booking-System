import axios from 'axios';

// 1. Create a new axios instance with a base URL
const apiClient = axios.create({
  baseURL: 'http://localhost:8080/api',
});

// 2. Use an interceptor to add the token to every request
// This function will run BEFORE every API call is sent.
apiClient.interceptors.request.use(
  (config) => {
    // Get the token from local storage
    const token = localStorage.getItem('token');
    if (token) {
      // If the token exists, add it to the Authorization header
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    // Handle any errors
    return Promise.reject(error);
  }
);

export default apiClient;
