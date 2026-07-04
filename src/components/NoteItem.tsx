import type { Note } from '../types/note';

interface NoteItemProps {
  note: Note;
  onDelete: (id: string) => void;
}

function NoteItem({ note, onDelete }: NoteItemProps) {
  return (
    <li className="note-item">
      <p className="note-item__content">{note.content}</p>
      <div className="note-item__footer">
        <span className="note-item__date">
          {new Date(note.created_at).toLocaleString()}
        </span>
        <button
          type="button"
          className="note-item__delete"
          onClick={() => onDelete(note.id)}
          aria-label="刪除這則筆記"
        >
          刪除
        </button>
      </div>
    </li>
  );
}

export default NoteItem;
