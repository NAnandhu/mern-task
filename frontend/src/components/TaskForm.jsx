import { Check, Plus } from 'lucide-react';
import { useEffect, useState } from 'react';

const colors = ['#DDF7E8','#FFE1EB','#FFD9C8','#DDF7FA','#FFF4BD','#EADCF9','#DCEAFF','#DED5FF','#FFD8D8','#ECECEC'];
const weekdays = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday','Sunday'];

export default function TaskForm({ lists, initialTask, onSubmit, onCreateList, loading }) {
  const [form, setForm] = useState({
    title: '', description: '', color: colors[3], repeat: 'none', repeatDays: [],
    listId: '', dueDate: '', reminder: ''
  });
  useEffect(() => {
    if (initialTask) setForm({
      title: initialTask.title || '',
      description: initialTask.description || '',
      color: initialTask.color || colors[3],
      repeat: initialTask.repeat || 'none',
      repeatDays: initialTask.repeatDays || [],
      listId: initialTask.listId?._id || initialTask.listId || '',
      dueDate: initialTask.dueDate ? initialTask.dueDate.slice(0, 10) : '',
      reminder: initialTask.reminder ? initialTask.reminder.slice(0, 16) : ''
    });
  }, [initialTask]);
  const set = (key, value) => setForm((current) => ({ ...current, [key]: value }));
  const toggleDay = (day) => set('repeatDays', form.repeatDays.includes(day) ? form.repeatDays.filter(d => d !== day) : [...form.repeatDays, day]);
  const submit = (event) => {
    event.preventDefault();
    onSubmit({
      ...form,
      dueDate: form.dueDate ? new Date(`${form.dueDate}T12:00:00.000Z`) : null,
      reminder: form.reminder ? new Date(form.reminder).toISOString() : null,
      listId: form.listId || null
    });
  };
  return (
    <form className="task-form-card" onSubmit={submit}>
      <div className="form-main">
        <label>Task Name<input value={form.title} onChange={e => set('title', e.target.value)} placeholder="Name your new task" required /></label>
        <label>Task Description<input value={form.description} onChange={e => set('description', e.target.value)} placeholder="Describe your new task" required /></label>
        <div className="form-section"><span>Card Color</span><div className="color-options">{colors.map(color => <button type="button" key={color} className={form.color === color ? 'selected' : ''} style={{ backgroundColor: color }} onClick={() => set('color', color)}>{form.color === color && <Check size={12} />}</button>)}</div></div>
        <div className="form-section"><span>Repeat</span><div className="repeat-options">{['none','daily','weekly','monthly','custom'].map(option => <button type="button" key={option} className={form.repeat === option ? 'selected' : ''} onClick={() => set('repeat', option)}>{option === 'none' ? 'Does not repeat' : option.charAt(0).toUpperCase() + option.slice(1)}</button>)}</div></div>
        {(form.repeat === 'weekly' || form.repeat === 'custom') && <div className="form-section"><span>Repeat schedule</span><div className="weekday-options">{weekdays.map(day => <button type="button" key={day} className={form.repeatDays.includes(day) ? 'selected' : ''} onClick={() => toggleDay(day)}>{day.slice(0, 3)}</button>)}</div></div>}
      </div>
      <aside className="form-side">
        <label>Task List<select value={form.listId} onChange={e => set('listId', e.target.value)}><option value="">No list</option>{lists.map(list => <option key={list._id} value={list._id}>{list.name}</option>)}</select></label>
        <button type="button" className="add-list-button" onClick={onCreateList}><Plus size={15} /> Add a new list</button>
        <label>Due date<input type="date" value={form.dueDate} onChange={e => set('dueDate', e.target.value)} /></label>
        <label>Reminder<input type="datetime-local" value={form.reminder} onChange={e => set('reminder', e.target.value)} /></label>
      </aside>
      <button className="save-fab" disabled={loading} aria-label="Save task" type="submit"><Check size={21} /></button>
    </form>
  );
}
