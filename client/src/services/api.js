import axios from 'axios';

const API = axios.create({
  baseURL: 'http://localhost:5000/api',
});

// Request interceptor to add auth token
API.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Response interceptor for error handling
API.interceptors.response.use(
  (response) => response,
  (error) => {
    if (error.response && error.response.status === 401) {
      localStorage.removeItem('token');
      localStorage.removeItem('user');
    }
    return Promise.reject(error);
  }
);

// Auth APIs
export const registerUser = (data) => API.post('/auth/register', data);
export const loginUser = (data) => API.post('/auth/login', data);
export const getMe = () => API.get('/auth/me');

// User APIs
export const getProfile = () => API.get('/users/profile');
export const updateProfile = (data) => API.put('/users/profile', data);

// Item APIs
export const createItem = (data) => API.post('/items', data, { headers: { 'Content-Type': 'multipart/form-data' } });
export const getItems = (params) => API.get('/items', { params });
export const getItem = (id) => API.get(`/items/${id}`);
export const updateItem = (id, data) => API.put(`/items/${id}`, data, { headers: { 'Content-Type': 'multipart/form-data' } });
export const deleteItem = (id) => API.delete(`/items/${id}`);
export const getMyItems = () => API.get('/items/my-items');

// Request APIs
export const createDonationRequest = (data) => API.post('/requests', data);
export const getMyRequests = () => API.get('/requests/my-requests');
export const getReceivedRequests = () => API.get('/requests/received');
export const getRequestById = (id) => API.get(`/requests/${id}`);
export const acceptRequest = (id) => API.put(`/requests/${id}/accept`);
export const rejectRequest = (id) => API.put(`/requests/${id}/reject`);
export const cancelRequest = (id) => API.put(`/requests/${id}/cancel`);
export const completeRequest = (id) => API.put(`/requests/${id}/complete`);

// Admin APIs
export const getAdminDashboard = () => API.get('/admin/dashboard');
export const getAdminUsers = () => API.get('/admin/users');
export const deleteAdminUser = (id) => API.delete(`/admin/users/${id}`);
export const getAdminItems = () => API.get('/admin/items');
export const deleteAdminItem = (id) => API.delete(`/admin/items/${id}`);
export const getAdminRequests = () => API.get('/admin/requests');

// Contact API
export const submitContact = (data) => API.post('/contact', data);

export default API;
