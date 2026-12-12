import { CalendarDays, CheckSquare2, LogOut, Plus, X } from 'lucide-react';
import { NavLink } from 'react-router-dom';
import Calendar from './Calendar';
import { useAuth } from '../context/AuthContext';

export default function Sidebar({ lists, selectedDate, onDateSelect, open, onClose }) {
  const { user, logout } = useAuth();
  return (
    <>
      {open && <button className="drawer-backdrop" onClick={onClose} aria-label="Close menu" />}
      <aside className={`sidebar ${open ? 'open' : ''}`}>
        <div className="sidebar-brand">
          <NavLink to="/today" className="brand">Listify</NavLink>
          <button className="icon-button drawer-close" onClick={onClose}><X size={18} /></button>
        </div>
        <Calendar selectedDate={selectedDate} onSelect={onDateSelect} />
        <nav className="sidebar-nav">
          <div className="nav-heading"><span>Tasks</span></div>
          <NavLink to="/today" className={({ isActive }) => `nav-item ${isActive ? 'active' : ''}`}>
            <CalendarDays size={16} /><span>Today</span>
          </NavLink>
          <div className="nav-heading"><span>Lists</span><NavLink to="/new-task"><Plus size={15} /></NavLink></div>
          {lists.map(list => (
            <NavLink key={list._id} to={`/today?list=${list._id}`} className="nav-item">
              <CheckSquare2 size={16} /><span>{list.name}</span><small>{list.taskCount || 0}</small>
            </NavLink>
          ))}
        </nav>
        <button className="sidebar-user" onClick={logout}>
          <span className="avatar small">{user?.name?.charAt(0)?.toUpperCase()}</span>
          <span>{user?.name}</span><LogOut size={15} />
        </button>
      </aside>
    </>
  );
}
