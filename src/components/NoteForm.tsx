import { useState } from 'react';
import type { FormEvent } from 'react';

interface NoteFormProps {
  onAddNote: (content: string) => void | Promise<void>;
}

function NoteForm({ onAddNote }: NoteFormProps) {
  const [content, setContent] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const trimmed = content.trim();
    if (trimmed === '') {
      setError('筆記內容不能是空白，請輸入一些文字再新增。');
      return;
    }

    onAddNote(trimmed);
    setContent('');
    setError('');
  };

  return (
    <form className="note-form" onSubmit={handleSubmit}>
      <label className="note-form__label" htmlFor="note-content">
        今天學到了什麼？
      </label>
      <textarea
        id="note-content"
        className="note-form__textarea"
        value={content}
        onChange={(event) => setContent(event.target.value)}
        placeholder="例如：今天學會了 React useState 的基本用法..."
        rows={4}
      />
      {error && <p className="note-form__error">{error}</p>}
      <button type="submit" className="note-form__button">
        新增筆記
      </button>
    </form>
  );
}

export default NoteForm;
