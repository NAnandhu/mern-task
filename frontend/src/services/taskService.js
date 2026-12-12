import api from './api';

export const getTasksRequest = (params = {}) => api.get('/tasks', { params });
export const getTaskRequest = (id) => api.get(`/tasks/${id}`);
export const createTaskRequest = (payload) => api.post('/tasks', payload);
export const updateTaskRequest = (id, payload) => api.put(`/tasks/${id}`, payload);
export const updateTaskStatusRequest = (id, status) => api.patch(`/tasks/${id}/status`, { status });
export const deleteTaskRequest = (id) => api.delete(`/tasks/${id}`);
