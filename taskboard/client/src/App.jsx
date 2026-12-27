import { useEffect, useMemo, useRef, useState } from 'react';
import { useTasks } from './hooks/useTasks.js';
import { useUiState } from './hooks/useUiState.js';
import { applyFilters, sortTasks, isFiltered } from './lib/filters.js';
import ContextSwitch from './components/ContextSwitch.jsx';
import FilterBar from './components/FilterBar.jsx';
import TaskList from './components/TaskList.jsx';
import TaskModal from './components/TaskModal.jsx';
import TaskBoard from './components/TaskBoard.jsx';
import ViewToggle from './components/ViewToggle.jsx';
import { fireConfetti } from './lib/confetti.js';

const RINGS = Array.from({ length: 18 });

export default function App() {
  const { tasks, loadError, addTask, updateTask, deleteTask, cycleStatus, toggleDone } = useTasks();
  const { activeContext, filters, view, setActiveContext, setView, setFilters, resetFilters } =
    useUiState();
  const [modal, setModal] = useState(null); // null | { task: Task | null }
  const [notice, setNotice] = useState(
    loadError ? 'המידע השמור היה פגום, ולכן הרשימה התחילה מחדש.' : ''
  );

  useEffect(() => {
    const onKey = (e) => {
      if (!e.altKey) return;
      if (e.code === 'Digit1') {
        e.preventDefault();
        setActiveContext('business');
      } else if (e.code === 'Digit2') {
        e.preventDefault();
        setActiveContext('personal');
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [setActiveContext]);

  // Confetti whenever an existing task moves into "done", whatever caused it.
  const prevStatus = useRef(null);
  useEffect(() => {
    const prev = prevStatus.current;
    if (prev && tasks.some((t) => t.status === 'done' && prev.has(t.id) && prev.get(t.id) !== 'done')) {
      fireConfetti();
    }
    prevStatus.current = new Map(tasks.map((t) => [t.id, t.status]));
  }, [tasks]);

  const contextTasks = useMemo(
    () => tasks.filter((t) => t.context === activeContext),
    [tasks, activeContext]
  );
  const visible = useMemo(() => sortTasks(applyFilters(contextTasks, filters)), [contextTasks, filters]);

  const handleSave = (data) => {
    if (modal.task) updateTask(modal.task.id, data);
    else addTask(data);
    setModal(null);
  };

  const handleDelete = () => {
    deleteTask(modal.task.id);
    setModal(null);
  };

  return (
    <div className="notebook">
      <div className="spiral" aria-hidden="true">
        {RINGS.map((_, i) => (
          <span key={i} />
        ))}
      </div>

      <div className="page">
        <header className="topbar">
          <div className="logo">
            <span className="logo-check">☑</span>
            <span>TaskBoard</span>
          </div>
          <ContextSwitch value={activeContext} onChange={setActiveContext} />
          <button className="btn-new" onClick={() => setModal({ task: null })}>
            + משימה חדשה
          </button>
        </header>

        <h1 className="title">
          <span>המשימות שלי</span>
        </h1>

        {notice && (
          <div className="notice" role="status">
            {notice}
            <button onClick={() => setNotice('')} aria-label="סגירה">
              ✕
            </button>
          </div>
        )}

        <FilterBar filters={filters} onChange={setFilters}>
          <ViewToggle value={view} onChange={setView} />
        </FilterBar>

        {view === 'board' ? (
          <TaskBoard
            tasks={visible}
            totalInContext={contextTasks.length}
            filtered={isFiltered(filters)}
            onOpen={(task) => setModal({ task })}
            onCycleStatus={cycleStatus}
            onMove={(id, status) => {
              const t = tasks.find((x) => x.id === id);
              if (t && t.status !== status) updateTask(id, { status });
            }}
            onNew={() => setModal({ task: null })}
            onClearFilters={resetFilters}
          />
        ) : (
          <TaskList
            tasks={visible}
            totalInContext={contextTasks.length}
            filtered={isFiltered(filters)}
            onOpen={(task) => setModal({ task })}
            onCycleStatus={cycleStatus}
            onToggleDone={toggleDone}
            onNew={() => setModal({ task: null })}
            onClearFilters={resetFilters}
          />
        )}

        <footer className="hint">קיצורים: Alt+1 עסקי · Alt+2 אישי</footer>
      </div>

      {modal && (
        <TaskModal
          task={modal.task}
          defaultContext={activeContext}
          onSave={handleSave}
          onDelete={handleDelete}
          onClose={() => setModal(null)}
        />
      )}
    </div>
  );
}
