import { useUiStore } from '../../store/uiStore.js';

const COLUMNS = [
  'Product Backlog','Ready to Start','Backlog Refinement','Current Sprint',
  'Working On','Ready for Review','Review','Ready for Delivery','Done','Ready to Delivery'
];

export default function FilterBar({ usuarios }) {
  const { filters, setFilter, clearFilters, openModal } = useUiStore();

  return (
    <div className="flex flex-wrap items-center gap-2 mb-4">
      <input
        type="text" placeholder="Buscar historia..."
        value={filters.search} onChange={e => setFilter('search', e.target.value)}
        className="border rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:bg-gray-700 dark:border-gray-600"
      />
      <select value={filters.usuarioId} onChange={e => setFilter('usuarioId', e.target.value)}
        className="border rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:bg-gray-700 dark:border-gray-600">
        <option value="">Todos los usuarios</option>
        {usuarios.map(u => <option key={u.id} value={u.id}>{u.nombre}</option>)}
      </select>
      <select value={filters.status} onChange={e => setFilter('status', e.target.value)}
        className="border rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:bg-gray-700 dark:border-gray-600">
        <option value="">Todos los status</option>
        {COLUMNS.map(c => <option key={c} value={c}>{c}</option>)}
      </select>
      <select value={filters.prioridad} onChange={e => setFilter('prioridad', e.target.value)}
        className="border rounded-lg px-3 py-1.5 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-400 dark:bg-gray-700 dark:border-gray-600">
        <option value="">Todas las prioridades</option>
        <option value="Alta">Alta</option>
        <option value="Media">Media</option>
        <option value="Baja">Baja</option>
      </select>
      <button onClick={clearFilters} className="text-sm text-gray-500 hover:text-red-500 underline">Limpiar</button>
      <button onClick={() => openModal()} className="ml-auto bg-indigo-600 text-white px-3 py-1.5 rounded-lg text-sm hover:bg-indigo-700 transition font-medium">
        + Nueva historia
      </button>
    </div>
  );
}
