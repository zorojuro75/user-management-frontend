import axios from 'axios';

const API_BASE_URL = 'https://user-management-backend-tcd5.onrender.com/api';

const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add a request interceptor to include the auth token if available
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

export const register = async (userData) => {
  try {
    const response = await api.post('/auth/register', userData);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const login = async (credentials) => {
  try {
    const response = await api.post('/auth/login', credentials);
    // Store token in localStorage
    localStorage.setItem('token', response.data.token);
    localStorage.setItem('user', JSON.stringify(response.data.user));
    console.log('Login successful, token stored:', response.data);
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const logout = async () => {
  localStorage.removeItem('token');
  localStorage.removeItem('user');
  // You might also want to call the backend logout endpoint if you have one
};

export const getUsers = async () => {
  try {
    const response = await api.get('/users/users');
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const blockUser = async (userId) => {
  try {
    const response = await api.post('/users/block', { userId });
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const unblockUser = async (userId) => {
  try {
    const response = await api.post('/users/unblock', { userId });
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};

export const deleteUser = async (userId) => {
  try {
    const response = await api.post('/users/deleteUser', { userId });
    return response.data;
  } catch (error) {
    throw error.response.data;
  }
};