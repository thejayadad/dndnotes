'use client'
import { useState } from "react";
import ConfirmModal from "./confirm-modal";

type Note = {
  id: string;
  title: string;
  content: string;
};

type NoteCardProps = {
  note: Note;
  onDelete: (id: string) => void;
};

export default function NoteCard({ note, onDelete }: NoteCardProps) {
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleDelete = () => {
    console.log("Deleting note:", note.id);
    onDelete(note.id);
    setIsModalOpen(false);
  };

  return (
    <div className="relative bg-white rounded shadow p-4">
      {/* Note Content */}
      <h3 className="text-lg font-semibold">{note.title}</h3>
      <p className="text-sm text-gray-600">{note.content}</p>

      {/* Pin/Delete Button */}
      <button
        onClick={() => setIsModalOpen(true)}
        className="absolute top-2 right-2 text-gray-500 hover:text-red-600"
      >
        🧷
      </button>

      {/* Confirmation Modal */}
      <ConfirmModal
        isOpen={isModalOpen}
        onCancel={() => setIsModalOpen(false)}
        onConfirm={handleDelete}
      />
    </div>
  );
}
