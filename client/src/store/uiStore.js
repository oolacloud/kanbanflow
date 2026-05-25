import { create } from 'zustand';

export const useUiStore = create(set => ({
  modalOpen: false,
  activeHistoria: null,
  openModal: (historia = null) => set({ modalOpen: true, activeHistoria: historia }),
  closeModal: () => set({ modalOpen: false, activeHistoria: null }),

  toasts: [],
  addToast: (message, type = 'success') => {
    const id = Date.now();
    set(s => ({ toasts: [...s.toasts, { id, message, type }] }));
    setTimeout(() => set(s => ({ toasts: s.toasts.filter(t => t.id !== id) })), 3500);
  },

  darkMode: localStorage.getItem('kanban_dark') === 'true',
  toggleDarkMode: () => set(s => {
    const next = !s.darkMode;
    localStorage.setItem('kanban_dark', String(next));
    return { darkMode: next };
  }),

  filters: { search: '', usuarioId: '', status: '', prioridad: '' },
  setFilter: (key, value) => set(s => ({ filters: { ...s.filters, [key]: value } })),
  clearFilters: () => set({ filters: { search: '', usuarioId: '', status: '', prioridad: '' } }),

  loading: {},
  setLoading: (key, value) => set(s => ({ loading: { ...s.loading, [key]: value } })),
}));
