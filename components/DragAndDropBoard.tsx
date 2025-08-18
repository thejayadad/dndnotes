'use client';
import { DndContext, useDraggable, useDroppable } from '@dnd-kit/core';
import { useState } from 'react';

const initialData = {
  note: [
    { id: '1', content: 'Grocery list: oranges, carrots', date: '2025-08-16' },
    { id: '2', content: 'Start blog article draft', date: '2025-08-15' },
  ],
  'in-progress': [],
  summarized: [],
};

export default function DragAndDropBoard() {
  const [columns, setColumns] = useState(initialData);

  const onDragEnd = ({ active, over }: any) => {
    if (!over || active.id === over.id) return;

    const fromCol = Object.keys(columns).find(col =>
      columns[col as keyof typeof columns].some(note => note.id === active.id)
    );
    const note = columns[fromCol as keyof typeof columns].find(n => n.id === active.id);

    if (!note || fromCol === over.id) return;

    const updated = { ...columns };
    updated[fromCol as keyof typeof columns] = updated[fromCol as keyof typeof columns].filter(n => n.id !== active.id);
    updated[over.id as keyof typeof columns] = [...updated[over.id as keyof typeof columns], note];

    setColumns(updated);
  };

  return (
    <DndContext onDragEnd={onDragEnd}>
      <div className="grid grid-cols-3 gap-4">
        {Object.entries(columns).map(([status, notes]) => (
          <Column key={status} id={status} notes={notes} />
        ))}
      </div>
    </DndContext>
  );
}

function Column({ id, notes }: { id: string; notes: any[] }) {
  const { setNodeRef } = useDroppable({ id });

  return (
    <div ref={setNodeRef} className="bg-white p-4 rounded shadow min-h-[400px]">
      <h2 className="text-lg font-semibold capitalize mb-4 text-gray-800">{id.replace('-', ' ')}</h2>
      <div className="space-y-3">
        {notes.map(note => (
          <DraggableCard key={note.id} note={note} />
        ))}
      </div>
    </div>
  );
}

function DraggableCard({ note }: { note: any }) {
  const { attributes, listeners, setNodeRef } = useDraggable({ id: note.id });

  return (
    <div
      ref={setNodeRef}
      {...attributes}
      {...listeners}
      className="bg-gray-50 border border-gray-200 p-3 rounded shadow-sm cursor-move text-sm"
    >
      <p className="mb-2">{note.content}</p>
      <p className="text-xs text-gray-400">{note.date}</p>
    </div>
  );
}
