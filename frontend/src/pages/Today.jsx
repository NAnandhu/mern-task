import { Plus, Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { toast } from 'react-toastify';
import DashboardLayout from '../layouts/DashboardLayout';
import TaskCard from '../components/TaskCard';
import { getListsRequest } from '../services/listService';
import { deleteTaskRequest, getTasksRequest, updateTaskStatusRequest } from '../services/taskService';

export default function Today() {
  const location = useLocation();
  const navigate = useNavigate();
  const selectedList = new URLSearchParams(location.search).get('list') || '';
  const [lists, setLists] = useState([]);
  const [tasks, setTasks] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().slice(0, 10));
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('');

  const load = async () => {
    try {
      const [listsResult, tasksResult] = await Promise.all([
        getListsRequest(),
        getTasksRequest({ date: selectedDate, listId: selectedList || undefined, status: status || undefined, search: search || undefined })
      ]);
      setLists(listsResult.data.data);
      setTasks(tasksResult.data.data);
    } catch (error) { toast.error(error.error || 'Unable to load tasks'); }
  };
  useEffect(() => { load(); }, [selectedDate, selectedList, status]);
  useEffect(() => {
    const timer = setTimeout(load, 300);
    return () => clearTimeout(timer);
  }, [search]);

  const taskDates = useMemo(() => [...new Set(tasks.map(task => task.dueDate?.slice(0, 10)).filter(Boolean))], [tasks]);
  const toggleTask = async (task) => {
    try {
      await updateTaskStatusRequest(task._id, task.status === 'completed' ? 'pending' : 'completed');
      toast.success(task.status === 'completed' ? 'Task reopened' : 'Task completed');
      load();
    } catch (error) { toast.error(error.error || 'Unable to update task'); }
  };
  const deleteTask = async (task) => {
    if (!window.confirm(`Delete "${task.title}"?`)) return;
    try {
      await deleteTaskRequest(task._id);
      toast.success('Task deleted');
      load();
    } catch (error) { toast.error(error.error || 'Unable to delete task'); }
  };

  return (
    <DashboardLayout title="Today" lists={lists} selectedDate={selectedDate} onDateSelect={setSelectedDate}>
      <div className="today-toolbar">
        <div className="search-field"><Search size={16} /><input value={search} onChange={e => setSearch(e.target.value)} placeholder="Search tasks" /></div>
        <select value={status} onChange={e => setStatus(e.target.value)} aria-label="Filter by status">
          <option value="">All tasks</option><option value="pending">Incomplete</option><option value="completed">Completed</option>
        </select>
      </div>
      <div className="task-list">
        {tasks.length ? tasks.map(task => (
          <TaskCard key={task._id} task={task} onToggle={toggleTask} onDelete={deleteTask} onEdit={(item) => navigate(`/new-task?edit=${item._id}`)} />
        )) : <div className="empty-state"><strong>No tasks found</strong><span>Add a task to get started.</span></div>}
      </div>
      <button className="save-fab page-fab" onClick={() => navigate('/new-task')} aria-label="Create task"><Plus size={24} /></button>
    </DashboardLayout>
  );
}
