import { Bell, Moon, Menu } from 'lucide-react';
import { useEffect, useState } from 'react';
import { useAuth } from '../context/AuthContext';

export default function Navbar({ title, onMenu }) {
  const { user, logout } = useAuth();
  const [dark, setDark] = useState(() => localStorage.getItem('listify_theme') === 'dark');
  useEffect(() => {
    document.body.classList.toggle('dark-theme', dark);
    localStorage.setItem('listify_theme', dark ? 'dark' : 'light');
  }, [dark]);
  return (
    <header className="topbar">
      <button className="icon-button mobile-menu" onClick={onMenu} aria-label="Open menu"><Menu size={20} /></button>
      <h1>{title}</h1>
      <div className="topbar-actions">
        <button className="icon-button" aria-label="Toggle theme" onClick={() => setDark((value) => !value)}><Moon size={18} /></button>
        <button className="icon-button" aria-label="Notifications"><Bell size={18} /></button>
        <button className="avatar" title="Log out" onClick={logout}>{user?.name?.charAt(0)?.toUpperCase() || 'U'}</button>
      </div>
    </header>
  );
}
