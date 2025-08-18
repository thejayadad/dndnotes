"use client";
import { useState } from "react";
import { Plus } from "lucide-react";

export default function CreateNoteButton({ onClick }: { onClick: () => void }) {
  return (
    <button
      onClick={onClick}
      className="fixed md:static bottom-6 right-6 md:mb-4 md:ml-auto bg-orange-500 hover:bg-orange-600 text-white p-4 rounded-full shadow-md transition"
    >
      <Plus className="h-6 w-6" />
    </button>
  );
}

