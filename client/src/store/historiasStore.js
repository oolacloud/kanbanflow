import { create } from 'zustand';
import api from '../services/api.js';

export const useHistoriasStore = create(set => ({
  historias: [],

  fetchHistorias: async () => {
    const { data } = await api.get('/api/historias');
    set({ historias: data });
  },

  createHistoria: async (payload) => {
    const { data } = await api.post('/api/historias', payload);
    set(s => ({ historias: [...s.historias, data] }));
    return data;
  },

  updateHistoria: async (id, payload) => {
    const { data } = await api.put(`/api/historias/${id}`, payload);
    set(s => ({ historias: s.historias.map(h => h.id === id ? data : h) }));
    return data;
  },

  deleteHistoria: async (id) => {
    await api.delete(`/api/historias/${id}`);
    set(s => ({ historias: s.historias.filter(h => h.id !== id) }));
  },

  moveHistoria: async (id, newStatus) => {
    const { data } = await api.put(`/api/historias/${id}`, { status: newStatus });
    set(s => ({ historias: s.historias.map(h => h.id === id ? data : h) }));
  },
}));
