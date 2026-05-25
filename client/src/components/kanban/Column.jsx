import { SortableContext, verticalListSortingStrategy } from '@dnd-kit/sortable';
import { useDroppable } from '@dnd-kit/core';
import Card from './Card.jsx';

export default function Column({ id, title, historias, usuarios, onCardClick }) {
  const { setNodeRef, isOver } = useDroppable({ id });

  return (
    <div className={`flex flex-col w-64 shrink-0 bg-gray-50 dark:bg-gray-800 rounded-2xl p-3 transition-colors ${isOver ? 'ring-2 ring-indigo-400' : ''}`}>
      <div className="flex items-center justify-between mb-3">
        <h3 className="text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wide leading-tight">{title}</h3>
        <span className="text-xs bg-gray-200 dark:bg-gray-700 text-gray-600 dark:text-gray-300 rounded-full px-2 py-0.5 font-medium">
          {historias.length}
        </span>
      </div>
      <div ref={setNodeRef} className="flex flex-col gap-2 min-h-[60px]">
        <SortableContext items={historias.map(h => h.id)} strategy={verticalListSortingStrategy}>
          {historias.length === 0
            ? <p className="text-xs text-gray-400 dark:text-gray-500 text-center py-4">Sin historias</p>
            : historias.map(h => (
                <Card key={h.id} historia={h} usuarios={usuarios} onClick={() => onCardClick(h)} />
              ))
          }
        </SortableContext>
      </div>
    </div>
  );
}
