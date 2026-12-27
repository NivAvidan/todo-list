import { useEffect, useRef, useState } from 'react';
import { STATUS_LABELS, PRIORITY_LABELS, CONTEXT_LABELS } from '../lib/filters.js';

const MAX_TITLE = 120;

export default function TaskModal({ task, defaultContext, onSave, onDelete, onClose }) {
  const [form, setForm] = useState(() => ({
    title: task?.title ?? '',
    description: task?.description ?? '',
    context: task?.context ?? defaultContext,
    priority: task?.priority ?? 'medium',
    dueDate: task?.dueDate ?? '',
    status: task?.status ?? 'todo',
  }));
  const [error, setError] = useState('');
  const [confirmDelete, setConfirmDelete] = useState(false);
  const titleRef = useRef(null);

  useEffect(() => {
    titleRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && onClose();
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const set = (field) => (e) => setForm((f) => ({ ...f, [field]: e.target.value }));

  const submit = (e) => {
    e.preventDefault();
    const title = form.title.trim();
    if (!title) {
      setError('חייבים לתת למשימה כותרת.');
      return;
    }
    onSave({ ...form, title, description: form.description.trim(), dueDate: form.dueDate || null });
  };

  return (
    <div className="overlay" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <form className="modal" onSubmit={submit} role="dialog" aria-modal="true" aria-labelledby="modal-title">
        <h2 id="modal-title">{task ? 'עריכת משימה' : 'משימה חדשה'}</h2>

        <label className="field">
          כותרת *
          <input ref={titleRef} value={form.title} maxLength={MAX_TITLE} onChange={set('title')} />
          {error && <span className="field-error">{error}</span>}
        </label>

        <label className="field">
          תיאור
          <textarea rows={3} value={form.description} onChange={set('description')} />
        </label>

        <div className="field-grid">
          <label className="field">
            הקשר
            <select value={form.context} onChange={set('context')}>
              {Object.entries(CONTEXT_LABELS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            עדיפות
            <select value={form.priority} onChange={set('priority')}>
              {Object.entries(PRIORITY_LABELS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>
          <label className="field">
            תאריך יעד
            <input type="date" value={form.dueDate} onChange={set('dueDate')} />
          </label>
          <label className="field">
            סטטוס
            <select value={form.status} onChange={set('status')}>
              {Object.entries(STATUS_LABELS).map(([k, v]) => (
                <option key={k} value={k}>
                  {v}
                </option>
              ))}
            </select>
          </label>
        </div>

        <div className="modal-actions">
          <button type="submit" className="btn-new">
            שמירה
          </button>
          <button type="button" className="btn-ghost" onClick={onClose}>
            ביטול
          </button>
          {task &&
            (confirmDelete ? (
              <span className="confirm">
                למחוק לצמיתות?
                <button type="button" className="btn-danger" onClick={onDelete}>
                  כן, למחוק
                </button>
                <button type="button" className="btn-ghost" onClick={() => setConfirmDelete(false)}>
                  לא
                </button>
              </span>
            ) : (
              <button type="button" className="btn-danger push" onClick={() => setConfirmDelete(true)}>
                מחיקה
              </button>
            ))}
        </div>
      </form>
    </div>
  );
}
