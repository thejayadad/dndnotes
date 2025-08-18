'use client';
import { Plus, Search, MoreVertical, Edit3 } from 'react-feather';

const categories = ['Notes', 'Voiced', 'Food', 'Projects', 'Reminders'];

const dummyNotes = [
  { title: 'Grocery', items: ['Oranges', 'Mangoes', 'Tomatoes'], date: '28/7/2022' },
  { title: 'Projects', items: ['Finish draft', 'Deploy live'], date: '28/7/2022' },
];

export default function MobileNotesView() {
  return (
    <div className="max-w-md mx-auto min-h-screen bg-gray-50 p-4 relative">
      {/* Header */}
      <div className="flex justify-between items-center mb-4">
        <h1 className="text-2xl font-bold">Notes</h1>
        <div className="flex gap-3 text-gray-600">
          <Search size={20} />
          <MoreVertical size={20} />
        </div>
      </div>

      {/* Category Filter */}
      <div className="flex space-x-4 overflow-x-auto pb-2 mb-4">
        {categories.map((cat) => (
          <button
            key={cat}
            className="text-sm bg-white px-3 py-1 rounded-full border border-gray-300 shadow text-gray-600 whitespace-nowrap"
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Notes List */}
      <div className="space-y-4 pb-20">
        {dummyNotes.map((note, idx) => (
          <div
            key={idx}
            className="bg-white rounded-lg p-4 shadow-sm border border-gray-200 relative"
          >
            <div className="flex justify-between items-center mb-2">
              <h2 className="font-semibold text-gray-800">{note.title}</h2>
              <Edit3 className="w-4 h-4 text-gray-400" />
            </div>
            <ul className="text-sm text-gray-700 list-disc list-inside space-y-1 mb-2">
              {note.items.map((item, i) => <li key={i}>{item}</li>)}
            </ul>
            <p className="text-xs text-gray-400">{note.date}</p>
          </div>
        ))}
      </div>

      {/* Floating Button */}
      <button className="fixed bottom-6 right-6 bg-blue-600 text-white p-4 rounded-full shadow-lg hover:bg-blue-700 transition">
        <Plus size={24} />
      </button>
    </div>
  );
}
