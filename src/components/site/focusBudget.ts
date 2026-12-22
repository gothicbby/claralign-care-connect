export type Priority = "High" | "Normal" | "Low";
export type FocusTask = { id: number; name: string; hours: number; priority: Priority };
export function planFocus(total: number, commitments: number, buffer: number, tasks: FocusTask[]) {
  if (![total, commitments, buffer].every(Number.isFinite) || total < 0 || total > 168 || commitments < 0 || commitments > 168 || buffer < 0 || buffer > 100 || tasks.some(t => !Number.isFinite(t.hours) || t.hours <= 0 || t.hours > 168)) throw new Error("Enter valid hours and a buffer from 0 to 100%.");
  const usable = Math.max(0, total - commitments) * (1 - buffer / 100);
  let remaining = usable;
  const planned: FocusTask[] = [], deferred: FocusTask[] = [];
  const order = { High: 0, Normal: 1, Low: 2 };
  const sorted = tasks.map((task, index) => ({ task, index })).sort((a,b) => order[a.task.priority] - order[b.task.priority] || a.index - b.index);
  for (const { task } of sorted) {
    if (task.hours <= remaining + 0.000001) { planned.push(task); remaining = Math.max(0, remaining - task.hours); }
    else deferred.push(task);
  }
  return { usable, remaining, planned, deferred, assigned: usable - remaining };
}
