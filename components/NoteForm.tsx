"use client";
import { useState } from "react";

export default function NoteForm({ initialData, onClose }: { initialData?: any; onClose: () => void }) {
  const [title, setTitle] = useState(initialData?.title || "");
  const [description, setDescription] = useState(initialData?.description || "");
  const [category, setCategory] = useState(initialData?.category || "note");
  const [status, setStatus] = useState(initialData?.status || "todo");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const note = { title, description, category, status };
    console.log("Submitting:", note);
    // TODO: trigger createNote or updateNote based on initialData
    onClose();
  };

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-4">
      <input
        type="text"
        placeholder="Title"
        className="p-2 border rounded"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />
      <textarea
        placeholder="Description"
        className="p-2 border rounded"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
      />
      <select value={category} onChange={(e) => setCategory(e.target.value)} className="p-2 border rounded">
        <option value="note">Note</option>
        <option value="food">Food</option>
        <option value="project">Project</option>
        <option value="learning">Learning</option>
      </select>
      <select value={status} onChange={(e) => setStatus(e.target.value)} className="p-2 border rounded">
        <option value="todo">To Do</option>
        <option value="in progress">In Progress</option>
        <option value="done">Done</option>
      </select>
      <button type="submit" className="bg-orange-500 text-white py-2 px-4 rounded hover:bg-orange-600">
        {initialData ? "Update" : "Create"}
      </button>
    </form>
  );
}
