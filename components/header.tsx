import React from 'react'
import { Plus, Search, MoreVertical, Edit3 } from 'react-feather';

const Header = () => {
  return (
    <header className='w-full h-full border-dotted border-b border-neutral-200 z-50 px-12'>
        <nav className='mx-auto max-w-screen-lg px-4 bg-neutral-50 h-full flex items-center justify-between'>
            <div>
            <h1 className="text-2xl font-bold">Notes</h1>

            </div>
             <div className="flex gap-3 text-gray-600">
                    <Search size={20} />
                    <MoreVertical size={20} />
                  </div>
        </nav>
    </header>
  )
}

export default Header