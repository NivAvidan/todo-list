import { useState } from 'react';
import TaskCard from './TaskCard.jsx';
import { STATUS_LABELS } from '../lib/filters.js';

const COLUMNS = ['todo', 'in_progress', 'done'];

export default function TaskBoard({
  tasks,
  totalInContext,
  filtered,
  onOpen,
  onCycleStatus,
  onMove,
  onNew,
  onClearFilters,
}) {
  const [over, setOver] = useState(null);

  if (totalInContext === 0) {
    return (
      <div className="empty">
        <p>אין עדיין משימות כאן. זה הזמן להתחיל!</p>
        <button className="btn-new" onClick={onNew}>
          + משימה ראשונה
        </button>
      </div>
    );
  }

  const handleDrop = (status) => (e) => {
    e.preventDefault();
    setOver(null);
    const id = e.dataTransfer.getData('text/plain');
    if (id) onMove(id, status);
  };

  return (
    <>
      {filtered && tasks.length === 0 && (
        <div className="empty small">
          <p>אין משימות שמתאימות לסינון.</p>
          <button className="btn-ghost" onClick={onClearFilters}>
            ניקוי סינון
          </button>
        </div>
      )}
      <section className="board">
        {COLUMNS.map((status) => {
          const items = tasks.filter((t) => t.status === status);
          return (
            <div
              key={status}
              className={`column col-${status} ${over === status ? 'drag-over' : ''}`}
              onDragOver={(e) => {
                e.preventDefault();
                e.dataTransfer.dropEffect = 'move';
                if (over !== status) setOver(status);
              }}
              onDragLeave={(e) => {
                if (!e.currentTarget.contains(e.relatedTarget)) setOver(null);
              }}
              onDrop={handleDrop(status)}
            >
              <h2 className="column-head">
                {STATUS_LABELS[status]}
                <span className="count">{items.length}</span>
              </h2>
              <ul className="cards">
                {items.map((t, i) => (
                  <TaskCard key={t.id} task={t} index={i} onOpen={onOpen} onCycleStatus={onCycleStatus} />
                ))}
              </ul>
              {items.length === 0 && <p className="column-empty">אפשר לגרור לכאן משימה</p>}
            </div>
          );
        })}
      </section>
    </>
  );
}
