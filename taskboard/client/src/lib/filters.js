import { todayISO, addDaysISO, isOverdue } from './dates.js';

export const STATUS_LABELS = { todo: 'לביצוע', in_progress: 'בתהליך', done: 'הושלם' };
export const PRIORITY_LABELS = { high: 'גבוהה', medium: 'בינונית', low: 'נמוכה' };
export const DUE_LABELS = { all: 'הכול', today: 'היום', week: 'השבוע', overdue: 'באיחור' };
export const CONTEXT_LABELS = { business: 'עסקי', personal: 'אישי' };

export const NEXT_STATUS = { todo: 'in_progress', in_progress: 'done', done: 'todo' };
const PRIORITY_RANK = { high: 0, medium: 1, low: 2 };

export function defaultFilters() {
  return { status: [], priority: [], due: 'all', q: '' };
}

export function isFiltered(f) {
  return f.status.length > 0 || f.priority.length > 0 || f.due !== 'all' || f.q.trim() !== '';
}

export function applyFilters(tasks, f) {
  const today = todayISO();
  const weekEnd = addDaysISO(today, 6);
  const q = f.q.trim().toLowerCase();

  return tasks.filter((t) => {
    if (f.status.length && !f.status.includes(t.status)) return false;
    if (f.priority.length && !f.priority.includes(t.priority)) return false;
    if (f.due === 'today' && t.dueDate !== today) return false;
    if (f.due === 'week' && !(t.dueDate && t.dueDate >= today && t.dueDate <= weekEnd)) return false;
    if (f.due === 'overdue' && !isOverdue(t, today)) return false;
    if (q && !`${t.title} ${t.description}`.toLowerCase().includes(q)) return false;
    return true;
  });
}

// Done tasks last, then by due date (empty last), then by priority.
export function sortTasks(tasks) {
  return [...tasks].sort((a, b) => {
    const doneDiff = (a.status === 'done') - (b.status === 'done');
    if (doneDiff) return doneDiff;
    if (a.dueDate !== b.dueDate) {
      if (!a.dueDate) return 1;
      if (!b.dueDate) return -1;
      return a.dueDate < b.dueDate ? -1 : 1;
    }
    return PRIORITY_RANK[a.priority] - PRIORITY_RANK[b.priority];
  });
}
