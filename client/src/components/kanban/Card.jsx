import { useSortable } from '@dnd-kit/sortable';
import { CSS } from '@dnd-kit/utilities';
import Avatar from '../Avatar.jsx';

const prioridadColor = {
  Alta: 'bg-red-100 text-red-700',
  Media: 'bg-yellow-100 text-yellow-700',
  Baja: 'bg-green-100 text-green-700',
};

export default function Card({ historia, usuarios, onClick }) {
  const { attributes, listeners, setNodeRef, transform, transition, isDragging } = useSortable({ id: historia.id });
  const style = { transform: CSS.Transform.toString(transform), transition, opacity: isDragging ? 0.5 : 1 };
  const asignado = usuarios.find(u => u.id === historia.asignadoA);

  return (
    <div
      ref={setNodeRef} style={style} {...attributes} {...listeners}
      onClick={onClick}
      className="bg-white dark:bg-gray-700 rounded-xl shadow-sm p-3 cursor-grab active:cursor-grabbing hover:shadow-md transition-shadow border border-gray-100 dark:border-gray-600"
    >
      <div className="flex items-start justify-between gap-2 mb-2">
        <p className="text-sm font-medium leading-snug line-clamp-2">{historia.titulo}</p>
        <span className={`text-xs px-2 py-0.5 rounded-full font-medium shrink-0 ${prioridadColor[historia.prioridad] ?? prioridadColor.Media}`}>
          {historia.prioridad}
        </span>
      </div>
      {historia.etiquetas?.length > 0 && (
        <div className="flex flex-wrap gap-1 mb-2">
          {historia.etiquetas.map(tag => (
            <span key={tag} className="text-xs bg-indigo-50 text-indigo-600 dark:bg-indigo-900 dark:text-indigo-300 px-1.5 py-0.5 rounded">
              {tag}
            </span>
          ))}
        </div>
      )}
      {asignado && (
        <div className="flex items-center gap-1.5 mt-1">
          <Avatar nombre={asignado.nombre} size="sm" />
          <span className="text-xs text-gray-500 dark:text-gray-400 truncate">{asignado.nombre}</span>
        </div>
      )}
    </div>
  );
}
