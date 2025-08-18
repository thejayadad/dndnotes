'use client';

import { useState, useEffect } from 'react';
import { DndContext, useDraggable, useDroppable } from '@dnd-kit/core';
import CategorySelector from '@/components/CategorySelector';
import { Note, NoteCategory } from '@/lib/types';
import { v4 as uuidv4 } from 'uuid';
import { PiPushPinSlashDuotone } from 'react-icons/pi';
import ConfirmModal from '@/components/confirm-modal';
import NoteCard from '@/components/note-card';


type StatusType = 'note' | 'in-progress' | 'summarized';

const initialNotes: Note[] = [
  {
    id: '1',
    title: 'Test',
    content: 'Buy oranges',
    category: 'food',
    date: '2025-08-01',
    status: 'note',
    position: 0,
  },
  {
    id: '2',
     title: 'Test',
    content: 'Project draft',
    category: 'projects',
    date: '2025-08-02',
    status: 'note',
    position: 1,
  },
  {
    id: '3',
    title: 'Test',
    content: 'Voice memo summary',
    category: 'learning',
    date: '2025-08-03',
    status: 'in-progress',
    position: 0,
  },
];

export default function Home() {
  const [selectedCategory, setSelectedCategory] = useState<NoteCategory>('all');
  const [notes, setNotes] = useState<Note[]>([]);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [newNote, setNewNote] = useState({
    title: '',
    content: '',
    category: 'note',
    status: 'note',
  });

  useEffect(() => {
    const saved = localStorage.getItem('notes');
    if (saved) {
      setNotes(JSON.parse(saved));
    } else {
      setNotes(initialNotes);
    }
  }, []);

  useEffect(() => {
    if (notes.length > 0) {
      localStorage.setItem('notes', JSON.stringify(notes));
    }
  }, [notes]);

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (!active || !over) return;

    const draggedNote = notes.find(n => n.id === active.id);
    if (!draggedNote) return;

    const newStatus = over.id as StatusType;
    const columnCount = notes.filter(n => n.status === newStatus).length;

    const updated = notes.map(note =>
      note.id === active.id
        ? { ...note, status: newStatus, position: columnCount }
        : note
    );

    setNotes(updated);
  };

  const handleCreateNote = (e: React.FormEvent) => {
    e.preventDefault();

    const id = uuidv4();
    const date = new Date().toISOString().split('T')[0];
    const position = notes.filter(n => n.status === newNote.status).length;

    const createdNote: Note = {
      id,
      title: newNote.title,
      content: newNote.content,
      category: newNote.category as NoteCategory,
      date,
      status: newNote.status as StatusType,
      position,
    };

    setNotes(prev => [...prev, createdNote]);
    setIsModalOpen(false);
    setNewNote({ title: '', content: '', category: 'note', status: 'note' });
  };

  const filteredNotes = (status: StatusType) =>
    notes
      .filter(
        n =>
          n.status === status &&
          (selectedCategory === 'all' || n.category === selectedCategory)
      )
      .sort((a, b) => a.position - b.position);

const handleDelete = (id: string) => {
  const updatedNotes = notes.filter((n) => n.id !== id);
  setNotes(updatedNotes);
  localStorage.setItem("notes", JSON.stringify(updatedNotes));
};


  return (
    <main className="mx-auto max-w-screen-lg w-full px-4 bg-gray-50">
      <div className="bg-white py-8 px-2 mt-2 space-y-4">
        <CategorySelector
          selected={selectedCategory}
          onSelect={setSelectedCategory}
        />

        <div className="flex justify-between items-center">
          <h1 className="text-xl font-bold">Your Notes</h1>
          <button
            onClick={() => setIsModalOpen(true)}
            className="bg-black text-white px-4 py-2 rounded hover:bg-neutral-800 transition"
          >
            + Create Note
          </button>
        </div>

        <div className="text-sm text-gray-600">
          Currently showing:{' '}
          <span className="font-medium">{selectedCategory}</span>
        </div>
      </div>

      <div className="mt-4 h-[600px] bg-white">
        <DndContext onDragEnd={handleDragEnd}>
          <div className="grid grid-cols-1 lg:grid-cols-3 h-full gap-2">
            {(['note', 'in-progress', 'summarized'] as StatusType[]).map(
              status => (
                <Column
                  key={status}
                  id={status}
                  title={status.replace('-', ' ')}
                  notes={filteredNotes(status)}
                    onDelete={handleDelete}

                />
              )
            )}
          </div>
        </DndContext>
      </div>

      {/* Modal */}
    {isModalOpen && (
  <div
    className="fixed inset-0 bg-black/40 z-50 flex items-center justify-center"
    aria-modal="true"
    role="dialog"
    tabIndex={-1}
  >
    <div className="bg-white w-full max-w-md rounded-lg p-6 space-y-4 shadow-xl">
      <h2 className="text-lg font-bold">Create a New Note</h2>

      <form onSubmit={handleCreateNote} className="space-y-4">
        <textarea
          required
          placeholder="What's on your mind?"
          className="w-full border px-3 py-2 rounded text-sm"
          value={newNote.content}
          onChange={(e) => setNewNote({ ...newNote, content: e.target.value })}
        />

        <select
          className="w-full border px-3 py-2 rounded text-sm"
          value={newNote.category}
          onChange={(e) => setNewNote({ ...newNote, category: e.target.value })}
        >
          <option value="note">Note</option>
          <option value="food">Food</option>
          <option value="projects">Projects</option>
          <option value="learning">Learning</option>
        </select>

        <select
          className="w-full border px-3 py-2 rounded text-sm"
          value={newNote.status}
          onChange={(e) => setNewNote({ ...newNote, status: e.target.value })}
        >
          <option value="note">Note</option>
          <option value="in-progress">In Progress</option>
          <option value="summarized">Summarized</option>
        </select>

        <div className="flex justify-end gap-2">
          <button
            type="button"
            onClick={() => setIsModalOpen(false)}
            className="px-4 py-2 rounded bg-gray-200 text-sm hover:bg-gray-300"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="px-4 py-2 rounded bg-black text-white text-sm hover:bg-neutral-800"
          >
            Save
          </button>
        </div>
      </form>
    </div>
  </div>
)}

    </main>
  );
}

// COLUMN + NOTE CARD COMPONENTS
function Column({
  id,
  title,
  notes,
  onDelete,
}: {
  id: string;
  title: string;
  notes: Note[];
  onDelete: (id: string) => void;
}) {
  const { setNodeRef } = useDroppable({ id });

  return (
    <div
      ref={setNodeRef}
      className="bg-neutral-100 p-4 rounded col-span-1 shadow"
    >
      <h2 className="text-lg font-semibold capitalize mb-4 text-gray-800">
        {title}
      </h2>

      <div className="space-y-3">
        {notes.map(note => (
         <NoteCard key={note.id} note={note} onDelete={onDelete} />

        ))}
      </div>
    </div>
  );
}


