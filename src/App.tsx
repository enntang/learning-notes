import { useEffect, useState } from 'react';
import NoteForm from './components/NoteForm';
import NoteList from './components/NoteList';
import { supabase } from './lib/supabaseClient';
import type { Note } from './types/note';

function App() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchNotes = async () => {
      const { data, error } = await supabase
        .from('notes')
        .select('*')
        .order('created_at', { ascending: false });

      if (error) {
        setError('讀取筆記失敗，請稍後再試。');
        return;
      }
      setNotes(data ?? []);
    };

    fetchNotes();
  }, []);

  const handleAddNote = async (content: string) => {
    const { data, error } = await supabase
      .from('notes')
      .insert({ content })
      .select()
      .single();

    if (error || !data) {
      setError('新增筆記失敗，請稍後再試。');
      return;
    }
    setNotes((prevNotes) => [data, ...prevNotes]);
    setError('');
  };

  const handleDeleteNote = async (id: string) => {
    const { error } = await supabase.from('notes').delete().eq('id', id);

    if (error) {
      setError('刪除筆記失敗，請稍後再試。');
      return;
    }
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
        {error && <p className="app__error">{error}</p>}
        <NoteList notes={notes} onDelete={handleDeleteNote} />
      </main>
    </div>
  );
}

export default App;
