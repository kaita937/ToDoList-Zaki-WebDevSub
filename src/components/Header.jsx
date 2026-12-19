import { useState, useEffect } from 'react';
import { getTimeGreeting, formatFullDateId } from '../utils/dateUtils';

export default function Header({
  userName,
  onEditName,
  activeCount = 0,
  urgentCount = 0,
}) {
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const interval = setInterval(() => {
      setNow(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const hours = now.getHours().toString().padStart(2, '0');
  const minutes = now.getMinutes().toString().padStart(2, '0');
  const greeting = getTimeGreeting(now);
  const fullDate = formatFullDateId(now);

  return (
    <header className="col-span-1 lg:col-span-12 flex flex-col md:flex-row justify-between items-start md:items-end gap-4 mb-2 border-b-4 border-on-surface pb-5">
      <div>
        <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1 flex items-center gap-1.5">
          <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
            calendar_today
          </span>
          {fullDate}
        </p>
        <h1 className="text-4xl sm:text-5xl md:text-display-xl font-display-xl text-primary leading-none">
          {hours}:{minutes}
        </h1>
        <div className="flex flex-wrap items-center gap-2 mt-2.5">
          <p className="text-xl sm:text-headline-md font-headline-md text-on-surface">
            {greeting},{' '}
            <span className="text-secondary underline decoration-2 underline-offset-4">
              {userName || 'Pengguna'}
            </span>
          </p>
          <button
            type="button"
            onClick={onEditName}
            title="Ubah nama pengguna"
            aria-label="Ubah nama pengguna"
            className="w-7 h-7 rounded-lg border-2 border-on-surface bg-surface-container-lowest hover:bg-secondary-container flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '15px' }}>
              edit
            </span>
          </button>
        </div>
      </div>

      <div className="flex flex-wrap gap-2">
        <span className="inline-flex items-center gap-1.5 bg-surface-container-lowest text-on-surface text-xs font-bold uppercase px-3.5 py-2 rounded-full brutalist-border">
          <span
            className="material-symbols-outlined text-secondary"
            style={{ fontSize: '16px' }}
          >
            pending_actions
          </span>
          {activeCount} Jadwal Aktif
        </span>

        {urgentCount > 0 && (
          <span className="inline-flex items-center gap-1 bg-error-container text-on-error-container text-xs font-bold uppercase px-3.5 py-2 rounded-full brutalist-border">
            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
              priority_high
            </span>
            {urgentCount} Urgent
          </span>
        )}

        <span className="inline-flex items-center gap-1.5 bg-secondary-container text-on-secondary-fixed text-xs font-bold uppercase px-3.5 py-2 rounded-full brutalist-border">
          <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
            bolt
          </span>
          Deep Work Mode
        </span>
      </div>
    </header>
  );
}
