import { useCallback, useEffect, useState } from 'react';
import { load, save, TASKS_KEY } from '../lib/storage.js';
import { NEXT_STATUS } from '../lib/filters.js';

function initial() {
  return load(TASKS_KEY, [], Array.isArray);
}

export function useTasks() {
  const [{ value: tasks, error: loadError }, setState] = useState(initial);

  useEffect(() => {
    save(TASKS_KEY, tasks);
  }, [tasks]);

  const setTasks = useCallback((fn) => {
    setState((s) => ({ ...s, value: fn(s.value) }));
  }, []);

  const addTask = useCallback(
    (data) => {
      const now = new Date().toISOString();
      setTasks((ts) => [...ts, { ...data, id: crypto.randomUUID(), createdAt: now, updatedAt: now }]);
    },
    [setTasks]
  );

  const updateTask = useCallback(
    (id, patch) => {
      const now = new Date().toISOString();
      setTasks((ts) => ts.map((t) => (t.id === id ? { ...t, ...patch, updatedAt: now } : t)));
    },
    [setTasks]
  );

  const deleteTask = useCallback((id) => setTasks((ts) => ts.filter((t) => t.id !== id)), [setTasks]);

  const cycleStatus = useCallback(
    (task) => updateTask(task.id, { status: NEXT_STATUS[task.status] }),
    [updateTask]
  );

  const toggleDone = useCallback(
    (task) => updateTask(task.id, { status: task.status === 'done' ? 'todo' : 'done' }),
    [updateTask]
  );

  return { tasks, loadError, addTask, updateTask, deleteTask, cycleStatus, toggleDone };
}
