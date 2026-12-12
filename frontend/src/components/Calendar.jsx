import { ChevronLeft, ChevronRight } from 'lucide-react';
import { useMemo, useState } from 'react';

export default function Calendar({ selectedDate, onSelect, taskDates = [] }) {
  const [viewDate, setViewDate] = useState(selectedDate ? new Date(`${selectedDate}T12:00:00`) : new Date());
  const month = viewDate.toLocaleString('en-US', { month: 'long', year: 'numeric' });
  const days = useMemo(() => {
    const year = viewDate.getFullYear();
    const monthIndex = viewDate.getMonth();
    const first = new Date(year, monthIndex, 1).getDay();
    const count = new Date(year, monthIndex + 1, 0).getDate();
    return [...Array(first).fill(null), ...Array.from({ length: count }, (_, i) => i + 1)];
  }, [viewDate]);
  const dateString = (day) => {
    const d = new Date(viewDate.getFullYear(), viewDate.getMonth(), day);
    return `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}-${String(d.getDate()).padStart(2, '0')}`;
  };

  return (
    <div className="calendar">
      <div className="calendar-header">
        <strong>{month}</strong>
        <div>
          <button onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() - 1, 1))}><ChevronLeft size={15} /></button>
          <button onClick={() => setViewDate(new Date(viewDate.getFullYear(), viewDate.getMonth() + 1, 1))}><ChevronRight size={15} /></button>
        </div>
      </div>
      <div className="calendar-grid weekdays">{['Su','Mo','Tu','We','Th','Fr','Sa'].map(d => <span key={d}>{d}</span>)}</div>
      <div className="calendar-grid">
        {days.map((day, index) => {
          if (!day) return <span key={`empty-${index}`} />;
          const value = dateString(day);
          return (
            <button
              key={value}
              className={`calendar-day ${selectedDate === value ? 'selected' : ''}`}
              onClick={() => onSelect(value)}
            >
              {day}
              {taskDates.includes(value) && <i />}
            </button>
          );
        })}
      </div>
    </div>
  );
}
