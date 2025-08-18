import Header from '@/components/header';
import React from 'react'

const layout = ({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) => {
  return (
    <div className='h-full w-full grid grid-cols-1 grid-rows-12 '>
        <div className='grid row-span-1 px-4 h-full'>
            <Header />
        </div>
        <main className='h-full grid row-span-10 w-full px-16 col-span-1'>
          {children}
        </main>
    </div>
  )
}

export default layout