import { Check, Pencil, Trash2 } from 'lucide-react';

export default function TaskCard({ task, onToggle, onEdit, onDelete }) {
  return (
    <article className={`task-row ${task.status === 'completed' ? 'completed' : ''}`} style={{ backgroundColor: task.color || '#E8F3FF' }}>
      <button className="task-check" onClick={() => onToggle(task)} aria-label="Toggle task">{task.status === 'completed' && <Check size={14} />}</button>
      <div className="task-content"><strong>{task.title}</strong>{task.description && <span>{task.description}</span>}</div>
      <div className="task-actions">
        <button onClick={() => onEdit(task)} aria-label="Edit task"><Pencil size={15} /></button>
        <button onClick={() => onDelete(task)} aria-label="Delete task"><Trash2 size={15} /></button>
      </div>
    </article>
  );
}
