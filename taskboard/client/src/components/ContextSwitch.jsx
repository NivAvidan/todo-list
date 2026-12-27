const TABS = [
  { id: 'business', label: 'עסקי', icon: '💼' },
  { id: 'personal', label: 'אישי', icon: '🏠' },
];

export default function ContextSwitch({ value, onChange }) {
  return (
    <div className="ctx-switch" role="tablist" aria-label="הקשר">
      {TABS.map((t) => (
        <button
          key={t.id}
          role="tab"
          aria-selected={value === t.id}
          className={`ctx-tab ctx-${t.id} ${value === t.id ? 'active' : ''}`}
          onClick={() => onChange(t.id)}
        >
          <span className="ctx-icon" aria-hidden="true">
            {t.icon}
          </span>
          {t.label}
        </button>
      ))}
    </div>
  );
}
