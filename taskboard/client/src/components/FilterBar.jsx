import { useEffect, useRef, useState } from 'react';
import { STATUS_LABELS, PRIORITY_LABELS, DUE_LABELS } from '../lib/filters.js';

function MultiSelect({ label, options, selected, onChange }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    if (!open) return;
    const close = (e) => {
      if (!ref.current?.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', close);
    return () => document.removeEventListener('mousedown', close);
  }, [open]);

  const summary =
    selected.length === 0
      ? 'הכול'
      : selected.length === 1
        ? options[selected[0]]
        : `${selected.length} נבחרו`;

  const toggle = (key) =>
    onChange(selected.includes(key) ? selected.filter((k) => k !== key) : [...selected, key]);

  return (
    <div className="filter-drop" ref={ref}>
      <button className="filter-btn" onClick={() => setOpen((o) => !o)} aria-expanded={open}>
        {label}: {summary}
        <span className="chev">⌄</span>
      </button>
      {open && (
        <div className="drop-menu">
          {Object.entries(options).map(([key, text]) => (
            <label key={key} className="drop-item">
              <input type="checkbox" checked={selected.includes(key)} onChange={() => toggle(key)} />
              {text}
            </label>
          ))}
        </div>
      )}
    </div>
  );
}

export default function FilterBar({ filters, onChange, children }) {
  return (
    <div className="filters">
      <label className="search">
        <span aria-hidden="true">🔍</span>
        <input
          type="search"
          placeholder="חיפוש משימות"
          value={filters.q}
          onChange={(e) => onChange({ q: e.target.value })}
        />
      </label>
      <MultiSelect
        label="סטטוס"
        options={STATUS_LABELS}
        selected={filters.status}
        onChange={(status) => onChange({ status })}
      />
      <MultiSelect
        label="עדיפות"
        options={PRIORITY_LABELS}
        selected={filters.priority}
        onChange={(priority) => onChange({ priority })}
      />
      <label className="filter-btn select-wrap">
        תאריך יעד:
        <select value={filters.due} onChange={(e) => onChange({ due: e.target.value })}>
          {Object.entries(DUE_LABELS).map(([k, v]) => (
            <option key={k} value={k}>
              {v}
            </option>
          ))}
        </select>
      </label>
      {children}
    </div>
  );
}
