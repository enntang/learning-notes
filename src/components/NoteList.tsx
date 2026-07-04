import type { Note } from '../types/note';
import NoteItem from './NoteItem';

interface NoteListProps {
  notes: Note[];
  onDelete: (id: string) => void;
}

function NoteList({ notes, onDelete }: NoteListProps) {
  if (notes.length === 0) {
    return (
      <div className="note-list__empty">
        <p>目前還沒有筆記，開始記錄你今天學到的東西吧！</p>
      </div>
    );
  }

  return (
    <ul className="note-list">
      {notes.map((note) => (
        <NoteItem key={note.id} note={note} onDelete={onDelete} />
      ))}
    </ul>
  );
}

export default NoteList;
