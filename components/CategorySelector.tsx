// components/CategorySelector.tsx
'use client';

import React from 'react';
import clsx from 'clsx';
import { NoteCategory } from '@/lib/types';

interface Props {
  selected: NoteCategory;
  onSelect: (category: NoteCategory) => void;
}

const categories: NoteCategory[] = ['all', 'learning', 'food', 'projects', 'reminders'];

export default function CategorySelector({ selected, onSelect }: Props) {
  return (
    <div className="">
      <div className="flex gap-3 w-full justify-center">
        {categories.map((category) => (
          <button
            key={category}
            onClick={() => onSelect(category)}
            className={clsx(
              'capitalize whitespace-nowrap px-1 lg:px-4 py-1 rounded-full border text-sm transition',
              selected === category
                ? 'bg-black text-white border-black'
                : 'bg-white text-gray-700 border-gray-300 hover:bg-gray-100'
            )}
          >
            {category}
          </button>
        ))}
      </div>
    </div>
  );
}
