import TaskRow from './TaskRow.jsx';

export default function TaskList({
  tasks,
  totalInContext,
  filtered,
  onOpen,
  onCycleStatus,
  onToggleDone,
  onNew,
  onClearFilters,
}) {
  return (
    <section className="table">
      <div className="thead">
        <span>משימה</span>
        <span>עדיפות</span>
        <span>תאריך יעד</span>
        <span>סטטוס</span>
      </div>

      {totalInContext === 0 ? (
        <div className="empty">
          <p>אין עדיין משימות כאן. זה הזמן להתחיל!</p>
          <button className="btn-new" onClick={onNew}>
            + משימה ראשונה
          </button>
        </div>
      ) : tasks.length === 0 ? (
        <div className="empty">
          <p>אין משימות שמתאימות לסינון.</p>
          {filtered && (
            <button className="btn-ghost" onClick={onClearFilters}>
              ניקוי סינון
            </button>
          )}
        </div>
      ) : (
        <ul className="rows">
          {tasks.map((t, i) => (
            <TaskRow
              key={t.id}
              task={t}
              index={i}
              onOpen={onOpen}
              onCycleStatus={onCycleStatus}
              onToggleDone={onToggleDone}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
