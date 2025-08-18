
## DND 
- npm i @dnd-kit/core
- bring in imports

```
const initialNotes: Note[] = [
  { id: '1', content: 'Buy oranges', category: 'food', date: '2025-08-01', status: 'note' },
  { id: '2', content: 'Project draft', category: 'projects', date: '2025-08-02', status: 'note' },
  { id: '3', content: 'Voice memo summary', category: 'voiced', date: '2025-08-03', status: 'in-progress' },
];

type StatusType = 'note' | 'in-progress' | 'summarized';
```

```
  const [notes, setNotes] = useState(initialNotes);

  const handleDragEnd = (event: any) => {
    const { active, over } = event;
    if (!active || !over) return;

    const updated = notes.map(note =>
      note.id === active.id ? { ...note, status: over.id as StatusType } : note
    );

    setNotes(updated);
  };


```