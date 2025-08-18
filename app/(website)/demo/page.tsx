'use client';

import DragAndDropBoard from "@/components/DragAndDropBoard";
import MobileNotesView from "@/components/MobileNotesView";


export default function Home() {
  return (
    <div className="max-w-7xl mx-auto p-4">
      {/* Mobile layout */}
      <div className="md:hidden">
        <MobileNotesView />
      </div>

      {/* Desktop layout */}
      <div className="hidden md:block">
        <DragAndDropBoard />
      </div>
    </div>
  );
}
