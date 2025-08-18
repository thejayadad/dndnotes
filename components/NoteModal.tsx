// components/NoteModal.tsx
'use client'
import { useState } from "react";
import { Note } from "@/lib/types";
import NoteForm from "./NoteForm";

interface NoteModalProps {
  isOpen: boolean;
  onClose: () => void;
  existingNote?: Note; // ✅ match the prop name
}

export default function NoteModal({ isOpen, onClose, existingNote }: NoteModalProps) {
  if (!isOpen) return null;
const isEditing = !!existingNote;
const [newNote, setNewNote] = useState({
  content: existingNote?.content || "",
  category: existingNote?.category || "note",
  status: existingNote?.status || "note",
});

  return (
    <div className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center">
      <div className="bg-white rounded-lg p-6 z-50 w-full max-w-md mx-auto shadow-xl">
        <h2 className="text-lg font-semibold mb-4">
          {existingNote ? "Edit Note" : "Create New Note"}
        </h2>
        <NoteForm initialData={existingNote} onClose={onClose} />
      </div>
    </div>
  );
}
