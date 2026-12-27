const VIEWS = [
  { id: 'list', label: 'רשימה', icon: '☰' },
  { id: 'board', label: 'לוח', icon: '▦' },
];

export default function ViewToggle({ value, onChange }) {
  return (
    <div className="view-toggle" role="group" aria-label="תצוגה">
      {VIEWS.map((v) => (
        <button
          key={v.id}
          className={value === v.id ? 'active' : ''}
          aria-pressed={value === v.id}
          onClick={() => onChange(v.id)}
        >
          <span aria-hidden="true">{v.icon}</span> {v.label}
        </button>
      ))}
    </div>
  );
}
