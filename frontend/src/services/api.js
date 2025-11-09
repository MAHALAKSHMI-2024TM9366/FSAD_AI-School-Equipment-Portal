import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000';

// Create axios instance
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
api.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor to handle common errors
api.interceptors.response.use(
  (response) => {
    return response.data;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Token expired or invalid
      localStorage.removeItem('token');
      localStorage.removeItem('user');
      window.location.href = '/login';
    }
    
    const message = error.response?.data?.error || error.message || 'An error occurred';
    return Promise.reject(new Error(message));
  }
);

// Generic API request function
export const apiRequest = async (endpoint, options = {}) => {
  try {
    const config = {
      url: endpoint,
      method: options.method || 'GET',
      ...options,
    };

    if (options.body) {
      config.data = options.body;
    }

    const response = await api(config);
    return response;
  } catch (error) {
    throw error;
  }
};

// Authentication API calls
export const authAPI = {
  login: (credentials) => apiRequest('/api/auth/login', {
    method: 'POST',
    body: credentials,
  }),

  register: (userData) => apiRequest('/api/auth/register', {
    method: 'POST',
    body: userData,
  }),
};

// Equipment API calls
export const equipmentAPI = {
  getAll: (params = {}) => {
    const queryParams = new URLSearchParams();
    Object.keys(params).forEach(key => {
      if (params[key]) queryParams.append(key, params[key]);
    });
    const queryString = queryParams.toString();
    return apiRequest(`/api/equipment${queryString ? `?${queryString}` : ''}`);
  },

  getById: (id) => apiRequest(`/api/equipment/${id}`),

  create: (equipmentData) => apiRequest('/api/equipment', {
    method: 'POST',
    body: equipmentData,
  }),

  update: (id, equipmentData) => apiRequest(`/api/equipment/${id}`, {
    method: 'PUT',
    body: equipmentData,
  }),

  delete: (id) => apiRequest(`/api/equipment/${id}`, {
    method: 'DELETE',
  }),
};

// Requests API calls
export const requestsAPI = {
  getAll: () => apiRequest('/api/requests'),

  create: (requestData) => apiRequest('/api/requests', {
    method: 'POST',
    body: requestData,
  }),

  approve: (id) => apiRequest(`/api/requests/${id}/approve`, {
    method: 'PUT',
  }),

  reject: (id) => apiRequest(`/api/requests/${id}/reject`, {
    method: 'PUT',
  }),

  markReturned: (id) => apiRequest(`/api/requests/${id}/return`, {
    method: 'PUT',
  }),
};

// Users API calls
export const usersAPI = {
  getAll: () => apiRequest('/api/users'),
  getById: (id) => apiRequest(`/api/users/${id}`),
  create: (userData) => apiRequest('/api/users', {
    method: 'POST',
    body: userData,
  }),
  update: (id, userData) => apiRequest(`/api/users/${id}`, {
    method: 'PUT',
    body: userData,
  }),
  delete: (id) => apiRequest(`/api/users/${id}`, {
    method: 'DELETE',
  }),
};

// Analytics API calls
export const analyticsAPI = {
  getDashboard: () => apiRequest('/api/analytics/dashboard'),
  getOverdue: () => apiRequest('/api/overdue'),
};

// AI / ML API calls
export const aiAPI = {
  getRecommendations: (limit = 5) => apiRequest(`/api/ai/recommendations${limit ? `?limit=${limit}` : ''}`),
};

// Health check
export const healthCheck = () => apiRequest('/api/health');

export default api;
