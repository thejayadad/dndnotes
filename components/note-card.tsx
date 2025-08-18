'use client';

import { useDraggable } from '@dnd-kit/core';
import { useState } from 'react';
import ConfirmModal from './confirm-modal';

type Note = {
  id: string;
  content: string;
};

type NoteCardProps = {
  note: Note;
  onDelete: (id: string) => void;
};

export default function NoteCard({ note, onDelete }: NoteCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);
  const { attributes, listeners, setNodeRef } = useDraggable({ id: note.id });

  const handleDelete = () => {
    onDelete(note.id);
    setIsModalOpen(false);
  };

  return (
    <div
      ref={setNodeRef}
      {...listeners}
      {...attributes}
      className="relative bg-white rounded shadow p-4 cursor-grab"
    >
      <p className="text-sm text-gray-600">{note.content}</p>

      <button
        onClick={() => setIsModalOpen(true)}
        className="absolute top-2 right-2 text-gray-500 hover:text-red-600"
      >
        🧷
      </button>

      <ConfirmModal
        isOpen={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
