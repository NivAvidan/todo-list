import { STATUS_LABELS, PRIORITY_LABELS, NEXT_STATUS } from '../lib/filters.js';
import { formatDate, isOverdue } from '../lib/dates.js';

const ROW_TINTS = ['pink', 'yellow', 'teal', 'lilac', 'mint'];
const TAPES = ['dots-pink', 'check-teal', 'stripe-purple', 'dots-yellow', 'check-pink'];

export default function TaskRow({ task, index, onOpen, onCycleStatus, onToggleDone }) {
  const overdue = isOverdue(task);
  const done = task.status === 'done';

  return (
    <li className={`row tint-${ROW_TINTS[index % 5]} ${done ? 'is-done' : ''}`}>
      <span className={`tape ${TAPES[index % 5]}`} aria-hidden="true" />

      <div className="cell-title">
        <input
          type="checkbox"
          className="check"
          checked={done}
          onChange={() => onToggleDone(task)}
          aria-label={done ? 'סימון כלא הושלם' : 'סימון כהושלם'}
        />
        <button className="title-btn" onClick={() => onOpen(task)} title="עריכה">
          {task.title}
        </button>
      </div>

      <div>
        <span className={`prio prio-${task.priority}`}>{PRIORITY_LABELS[task.priority]}</span>
      </div>

      <div className="cell-date">
        {task.dueDate ? formatDate(task.dueDate) : <span className="muted">—</span>}
        {overdue && <span className="late">באיחור</span>}
      </div>

      <div>
        <button
          className={`status status-${task.status}`}
          onClick={() => onCycleStatus(task)}
          title={`מעבר ל: ${STATUS_LABELS[NEXT_STATUS[task.status]]}`}
        >
          {STATUS_LABELS[task.status]}
          {done && ' ✓'}
        </button>
      </div>
    </li>
  );
}
