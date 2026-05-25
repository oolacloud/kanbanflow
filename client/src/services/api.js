import axios from 'axios';

const api = axios.create({
  baseURL: import.meta.env.VITE_API_URL ?? '',
});

api.interceptors.request.use(config => {
  const raw = localStorage.getItem('kanban_user');
  if (raw) {
    const user = JSON.parse(raw);
    config.headers['X-User-Id'] = user.id;
  }
  return config;
});

export default api;
