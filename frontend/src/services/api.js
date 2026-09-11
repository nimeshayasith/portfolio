import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL || '/api',
  timeout: 10000,
});

api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});

api.interceptors.response.use(
  (res) => res.data,
  (err) => {
    const isLoginRequest = err.config?.url?.includes('/auth/login');
    if (err.response?.status === 401 && !isLoginRequest) {
      localStorage.removeItem('token');
      window.location.href = '/admin/login';
    }
    return Promise.reject(err.response?.data || err);
  }
);

export const projectsApi = {
  getAll: (params) => api.get('/projects', { params }),
  getOne: (id) => api.get(`/projects/${id}`),
  create: (data) => api.post('/projects', data),
  update: (id, data) => api.put(`/projects/${id}`, data),
  delete: (id) => api.delete(`/projects/${id}`),
  uploadImage: (formData) => api.post('/projects/upload/image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  addScreenshot: (id, formData) => api.post(`/projects/${id}/screenshots`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  deleteScreenshot: (id, screenshotId) => api.delete(`/projects/${id}/screenshots/${screenshotId}`),
  uploadReadme: (id, formData) => api.post(`/projects/${id}/readme`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  deleteReadme: (id) => api.delete(`/projects/${id}/readme`),
};

export const categoriesApi = {
  getAll: () => api.get('/categories'),
  create: (data) => api.post('/categories', data),
  update: (id, data) => api.put(`/categories/${id}`, data),
  delete: (id) => api.delete(`/categories/${id}`),
};

export const subCategoriesApi = {
  getAll: (params) => api.get('/subcategories', { params }),
  create: (data) => api.post('/subcategories', data),
  update: (id, data) => api.put(`/subcategories/${id}`, data),
  delete: (id) => api.delete(`/subcategories/${id}`),
};

export const experiencesApi = {
  getAll: () => api.get('/experiences'),
  create: (data) => api.post('/experiences', data),
  update: (id, data) => api.put(`/experiences/${id}`, data),
  delete: (id) => api.delete(`/experiences/${id}`),
  addPhoto: (id, formData) => api.post(`/experiences/${id}/photos`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  deletePhoto: (id, photoId) => api.delete(`/experiences/${id}/photos/${photoId}`),
};

export const certificationsApi = {
  getAll: () => api.get('/certifications'),
  create: (data) => api.post('/certifications', data),
  update: (id, data) => api.put(`/certifications/${id}`, data),
  delete: (id) => api.delete(`/certifications/${id}`),
  uploadImage: (formData) => api.post('/certifications/upload/image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
};

export const galleryApi = {
  getAll: (params) => api.get('/gallery', { params }),
  create: (data) => api.post('/gallery', data),
  update: (id, data) => api.put(`/gallery/${id}`, data),
  delete: (id) => api.delete(`/gallery/${id}`),
  uploadImage: (formData) => api.post('/gallery/upload/image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
};

export const libraryApi = {
  getAll:  (params) => api.get('/library', { params }),
  getOne:  (id)     => api.get(`/library/${id}`),
  create:  (data)   => api.post('/library', data),
  update:  (id, data) => api.put(`/library/${id}`, data),
  delete:  (id)     => api.delete(`/library/${id}`),
  uploadDocument: (formData) => api.post('/library/upload/document', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  uploadThumbnail: (formData) => api.post('/library/upload/thumbnail', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
};

export const freelanceApi = {
  getAll: (params) => api.get('/freelance', { params }),
  getOne: (id)     => api.get(`/freelance/${id}`),
  create: (data)   => api.post('/freelance', data),
  update: (id, data) => api.put(`/freelance/${id}`, data),
  delete: (id)     => api.delete(`/freelance/${id}`),
  uploadImage: (formData) => api.post('/freelance/upload/image', formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  addScreenshot: (id, formData) => api.post(`/freelance/${id}/screenshots`, formData, {
    headers: { 'Content-Type': 'multipart/form-data' },
  }),
  deleteScreenshot: (id, screenshotId) => api.delete(`/freelance/${id}/screenshots/${screenshotId}`),
};

export const authApi = {
  login: (data) => api.post('/auth/login', data),
  me: () => api.get('/auth/me'),
};

export const mediumApi = {
  getPosts: () => api.get('/medium/posts'),
};

export default api;
