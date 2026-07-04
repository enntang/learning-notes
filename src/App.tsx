import { useState } from 'react';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import type { Note } from './types/note';

function App() {
  const [notes, setNotes] = useState<Note[]>([]);

  const handleAddNote = (content: string) => {
    const newNote: Note = {
      id: crypto.randomUUID(),
      content,
      createdAt: new Date().toLocaleString(),
    };
    setNotes((prevNotes) => [newNote, ...prevNotes]);
  };

  const handleDeleteNote = (id: string) => {
    setNotes((prevNotes) => prevNotes.filter((note) => note.id !== id));
  };

  return (
    <div className="app">
      <header className="app__header">
        <h1 className="app__title">Learning Notes</h1>
        <p className="app__subtitle">記錄你每天學到的東西</p>
      </header>

      <main className="app__main">
        <NoteForm onAddNote={handleAddNote} />
        <NoteList notes={notes} onDelete={handleDeleteNote} />
      </main>
    </div>
  );
}

export default App;
