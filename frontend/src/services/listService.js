import api from './api';

export const getListsRequest = () => api.get('/lists');
export const createListRequest = (name) => api.post('/lists', { name });
export const updateListRequest = (id, name) => api.put(`/lists/${id}`, { name });
export const deleteListRequest = (id) => api.delete(`/lists/${id}`);
