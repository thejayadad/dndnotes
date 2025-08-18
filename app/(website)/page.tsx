
'use client';

import CategorySelector from '@/components/CategorySelector';
import { NoteCategory } from '@/lib/types';
import { useState } from 'react';



export default function Home() {
    const [selectedCategory, setSelectedCategory] = useState<NoteCategory>('all');

  return (
    <main className="mx-auto max-w-screen-lg w-full px-4 bg-gray-50 ">
      <div className="bg-white py-8 px-2 mt-2">
           {/* Category Filter Section */}
        <CategorySelector selected={selectedCategory} onSelect={setSelectedCategory} />
 {/* You can place note list or drag-and-drop board here based on selectedCategory */}
        <div className="text-sm text-gray-600">
          Currently showing: <span className="font-medium">{selectedCategory}</span>
        </div>
      
      </div>
      <div className='mt-4 h-[600px] bg-white'>
        <div className='grid grid-cols-1 lg:grid-cols-3 h-full gap-2'>
          <div className='grid col-span-1 bg-orange-200'>
              1
          </div>
             <div className='grid col-span-1 bg-blue-200'>
              3
          </div>
             <div className='grid col-span-1 bg-purple-200'>
              4
          </div>
        </div>
      </div>
    </main>
  );
}
