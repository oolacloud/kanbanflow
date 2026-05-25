import { DndContext, closestCorners, DragOverlay, PointerSensor, useSensor, useSensors } from '@dnd-kit/core';
import { useState } from 'react';
import Column from './Column.jsx';
import Card from './Card.jsx';
import { useHistoriasStore } from '../../store/historiasStore.js';
import { useUiStore } from '../../store/uiStore.js';

const COLUMNS = [
  'Product Backlog','Ready to Start','Backlog Refinement','Current Sprint',
  'Working On','Ready for Review','Review','Ready for Delivery','Done','Ready to Delivery'
];

export default function KanbanBoard({ historias, usuarios }) {
  const moveHistoria = useHistoriasStore(s => s.moveHistoria);
  const openModal = useUiStore(s => s.openModal);
  const addToast = useUiStore(s => s.addToast);
  const [activeCard, setActiveCard] = useState(null);

  const sensors = useSensors(useSensor(PointerSensor, { activationConstraint: { distance: 5 } }));

  const handleDragStart = ({ active }) => {
    const h = historias.find(x => x.id === active.id);
    setActiveCard(h ?? null);
  };

  const handleDragEnd = async ({ active, over }) => {
    setActiveCard(null);
    if (!over) return;
    const targetColumn = COLUMNS.includes(over.id) ? over.id : historias.find(h => h.id === over.id)?.status;
    if (!targetColumn) return;
    const historia = historias.find(h => h.id === active.id);
    if (!historia || historia.status === targetColumn) return;
    try {
      await moveHistoria(active.id, targetColumn);
      addToast(`Historia movida a "${targetColumn}"`, 'success');
    } catch {
      addToast('Error al mover historia', 'error');
    }
  };

  return (
    <DndContext sensors={sensors} collisionDetection={closestCorners} onDragStart={handleDragStart} onDragEnd={handleDragEnd}>
      <div className="flex gap-3 overflow-x-auto pb-4 snap-x snap-mandatory">
        {COLUMNS.map(col => (
          <div key={col} className="snap-start">
            <Column
              id={col} title={col}
              historias={historias.filter(h => h.status === col)}
              usuarios={usuarios}
              onCardClick={openModal}
            />
          </div>
        ))}
      </div>
      <DragOverlay>
        {activeCard && <Card historia={activeCard} usuarios={usuarios} onClick={() => {}} />}
      </DragOverlay>
    </DndContext>
  );
}
