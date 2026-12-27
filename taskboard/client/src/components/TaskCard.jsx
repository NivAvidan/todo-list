import { useState } from 'react';
import { STATUS_LABELS, PRIORITY_LABELS, NEXT_STATUS } from '../lib/filters.js';
import { formatDate, isOverdue } from '../lib/dates.js';

const TINTS = ['pink', 'yellow', 'teal', 'lilac', 'mint'];

export default function TaskCard({ task, index, onOpen, onCycleStatus }) {
  const [dragging, setDragging] = useState(false);
  const overdue = isOverdue(task);

  const onDragStart = (e) => {
    e.dataTransfer.setData('text/plain', task.id);
    e.dataTransfer.effectAllowed = 'move';
    setDragging(true);
  };

  return (
    <li
      className={`card tint-${TINTS[index % 5]} ${dragging ? 'dragging' : ''} ${
        task.status === 'done' ? 'is-done' : ''
      }`}
      draggable
      onDragStart={onDragStart}
      onDragEnd={() => setDragging(false)}
      onClick={() => onOpen(task)}
      onKeyDown={(e) => e.key === 'Enter' && e.target === e.currentTarget && onOpen(task)}
      tabIndex={0}
      title="גרירה לעמודה אחרת, או לחיצה לעריכה"
    >
      <div className="card-title">{task.title}</div>
      <div className="card-meta">
        <span className={`prio prio-${task.priority}`}>{PRIORITY_LABELS[task.priority]}</span>
        {task.dueDate && <span className="card-date">{formatDate(task.dueDate)}</span>}
        {overdue && <span className="late">באיחור</span>}
      </div>
      <button
        className={`status status-${task.status} card-status`}
        onClick={(e) => {
          e.stopPropagation();
          onCycleStatus(task);
        }}
        title={`מעבר ל: ${STATUS_LABELS[NEXT_STATUS[task.status]]}`}
      >
        {STATUS_LABELS[task.status]}
        {task.status === 'done' && ' ✓'}
      </button>
    </li>
  );
}
