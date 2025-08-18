"use client";
import { Dialog } from "@headlessui/react";
import { useEffect, useState } from "react";
import NoteForm from "./NoteForm";

export default function NoteModal({
  isOpen,
  onClose,
  initialData = null,
}: {
  isOpen: boolean;
  onClose: () => void;
  initialData?: any;
}) {
  return (
    <Dialog open={isOpen} onClose={onClose} className="fixed inset-0 z-50 flex items-center justify-center">
      <div className="fixed inset-0 bg-black/40" aria-hidden="true" />
      <Dialog.Panel className="bg-white rounded-lg p-6 z-50 w-full max-w-md mx-auto">
        <Dialog.Title className="text-lg font-semibold mb-4">
          {initialData ? "Edit Note" : "Create New Note"}
        </Dialog.Title>
        <NoteForm initialData={initialData} onClose={onClose} />
      </Dialog.Panel>
    </Dialog>
  );
}
