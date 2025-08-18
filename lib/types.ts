export type NoteCategory = 'all' | 'notes' | 'learning' | 'food' | 'projects' | 'reminders';

export interface Note {
  id: string;
  title: string;
  content: string;
  category: NoteCategory;
  date: string;
  status: 'note' | 'in-progress' | 'summarized';
  position: number;
}
