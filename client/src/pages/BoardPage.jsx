import { useEffect } from 'react';
import { useHistoriasStore } from '../store/historiasStore.js';
import { useUsuariosStore } from '../store/usuariosStore.js';
import { useUiStore } from '../store/uiStore.js';
import KanbanBoard from '../components/kanban/KanbanBoard.jsx';
import FilterBar from '../components/historias/FilterBar.jsx';
import HistoriaModal from '../components/historias/HistoriaModal.jsx';

export default function BoardPage() {
  const { historias, fetchHistorias } = useHistoriasStore();
  const { usuarios, fetchUsuarios } = useUsuariosStore();
  const { filters, modalOpen } = useUiStore();

  useEffect(() => { fetchHistorias(); fetchUsuarios(); }, []);

  const filtered = historias.filter(h => {
    if (filters.search && !h.titulo.toLowerCase().includes(filters.search.toLowerCase())) return false;
    if (filters.usuarioId && h.asignadoA !== parseInt(filters.usuarioId, 10)) return false;
    if (filters.status && h.status !== filters.status) return false;
    if (filters.prioridad && h.prioridad !== filters.prioridad) return false;
    return true;
  });

  return (
    <div>
      <FilterBar usuarios={usuarios} />
      <KanbanBoard historias={filtered} usuarios={usuarios} />
      {modalOpen && <HistoriaModal usuarios={usuarios} />}
    </div>
  );
}
