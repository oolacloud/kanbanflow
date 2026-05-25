import { create } from 'zustand';
import api from '../services/api.js';

const STORAGE_KEY = 'kanban_user';

export const useAuthStore = create(set => ({
  user: (() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)); } catch { return null; }
  })(),

  login: async (correo, password) => {
    const { data } = await api.post('/api/login', { correo, password });
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
    set({ user: data });
    return data;
  },

  logout: () => {
    localStorage.removeItem(STORAGE_KEY);
    set({ user: null });
  },
}));
