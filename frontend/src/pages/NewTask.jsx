import { CheckSquare2 } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import { toast } from 'react-toastify';
import DashboardLayout from '../layouts/DashboardLayout';
import TaskForm from '../components/TaskForm';
import { createListRequest, getListsRequest } from '../services/listService';
import { createTaskRequest, getTaskRequest, updateTaskRequest } from '../services/taskService';

export default function NewTask() {
  const [lists, setLists] = useState([]);
  const [selectedDate, setSelectedDate] = useState(new Date().toISOString().slice(0, 10));
  const [initialTask, setInitialTask] = useState(null);
  const [loading, setLoading] = useState(false);
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const editId = params.get('edit');

  const loadLists = async () => {
    try { const { data } = await getListsRequest(); setLists(data.data); }
    catch (error) { toast.error(error.error || 'Unable to load lists'); }
  };
  useEffect(() => { loadLists(); }, []);
  useEffect(() => {
    if (!editId) { setInitialTask(null); return; }
    getTaskRequest(editId).then(({ data }) => setInitialTask(data.data)).catch((error) => toast.error(error.error || 'Unable to load task'));
  }, [editId]);

  const createList = async () => {
    const name = window.prompt('List name');
    if (!name?.trim()) return;
    try { await createListRequest(name); toast.success('List created'); loadLists(); }
    catch (error) { toast.error(error.error || 'Unable to create list'); }
  };
  const submit = async (payload) => {
    setLoading(true);
    try {
      if (editId) {
        await updateTaskRequest(editId, payload);
        toast.success('Task updated');
      } else {
        await createTaskRequest(payload);
        toast.success('Task created');
      }
      navigate('/today');
    } catch (error) { toast.error(error.error || 'Unable to save task'); }
    finally { setLoading(false); }
  };
  return (
    <DashboardLayout title={editId ? 'Edit Task' : 'New Task'} lists={lists} selectedDate={selectedDate} onDateSelect={setSelectedDate}>
      <div className="page-heading"><CheckSquare2 size={18} /><h2>{editId ? 'Edit Task' : 'New Task'}</h2></div>
      <TaskForm lists={lists} initialTask={initialTask} onSubmit={submit} onCreateList={createList} loading={loading} />
    </DashboardLayout>
  );
}
