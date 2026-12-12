import { useState } from 'react';
import Navbar from '../components/Navbar';
import Sidebar from '../components/Sidebar';

export default function DashboardLayout({ title, lists = [], selectedDate, onDateSelect, children }) {
  const [drawerOpen, setDrawerOpen] = useState(false);
  return (
    <div className="dashboard-shell">
      <Sidebar lists={lists} selectedDate={selectedDate} onDateSelect={onDateSelect} open={drawerOpen} onClose={() => setDrawerOpen(false)} />
      <div className="dashboard-main">
        <Navbar title={title} onMenu={() => setDrawerOpen(true)} />
        <main className="dashboard-content">{children}</main>
      </div>
    </div>
  );
}
