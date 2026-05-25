import { create } from 'zustand';
import api from '../services/api.js';

export const useUsuariosStore = create(set => ({
  usuarios: [],

  fetchUsuarios: async () => {
    const { data } = await api.get('/api/usuarios');
    set({ usuarios: data });
  },

  createUsuario: async (payload) => {
    const { data } = await api.post('/api/usuarios', payload);
    set(s => ({ usuarios: [...s.usuarios, data] }));
    return data;
  },

  updateUsuario: async (id, payload) => {
    const { data } = await api.put(`/api/usuarios/${id}`, payload);
    set(s => ({ usuarios: s.usuarios.map(u => u.id === id ? data : u) }));
    return data;
  },

  deleteUsuario: async (id) => {
    await api.delete(`/api/usuarios/${id}`);
    set(s => ({ usuarios: s.usuarios.filter(u => u.id !== id) }));
  },
}));
