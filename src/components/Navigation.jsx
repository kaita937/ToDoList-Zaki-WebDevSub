import { useState } from 'react';

const NAV_ITEMS = [
  { id: 'jadwal', label: 'Jadwal', icon: 'event_note', href: '#jadwal' },
  { id: 'fokus', label: 'Fokus', icon: 'hourglass_top', href: '#fokus' },
  { id: 'tautan', label: 'Tautan', icon: 'grid_view', href: '#tautan' },
];

export default function Navigation({ activeTaskCount = 0 }) {
  const [activeTab, setActiveTab] = useState('jadwal');

  return (
    <>
      {/* Desktop Navigation */}
      <nav
        aria-label="Navigasi utama"
        className="hidden md:flex justify-between items-center w-full px-gutter h-20 max-w-container-max mx-auto bg-surface border-b-4 border-on-surface z-40 relative"
      >
        <a
          href="#"
          className="flex items-center gap-2.5 text-headline-md font-headline-md font-black tracking-tighter text-primary uppercase"
        >
          <span className="w-9 h-9 rounded-lg bg-primary text-on-primary brutalist-border flex items-center justify-center">
            <span className="material-symbols-outlined" style={{ fontSize: '20px' }}>
              dashboard_customize
            </span>
          </span>
          <span>Life Dashboard</span>
        </a>

        <div className="flex items-center gap-3">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setActiveTab(item.id)}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl border-2 border-on-surface bg-surface-container-lowest hover:bg-secondary-container text-xs font-bold uppercase transition-colors"
            >
              <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
                {item.icon}
              </span>
              <span>{item.label}</span>
              {item.id === 'jadwal' && activeTaskCount > 0 && (
                <span className="ml-0.5 px-1.5 py-0.2 rounded-full bg-primary text-on-primary text-[10px]">
                  {activeTaskCount}
                </span>
              )}
            </a>
          ))}
        </div>
      </nav>

      {/* Mobile Bottom Navigation */}
      <nav
        aria-label="Navigasi mobile"
        className="md:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-3 py-2.5 bg-surface border-t-4 border-on-surface"
      >
        {NAV_ITEMS.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <a
              key={item.id}
              href={item.href}
              onClick={() => setActiveTab(item.id)}
              className={`flex flex-col items-center justify-center min-w-[76px] py-1.5 px-3 rounded-xl transition-all ${
                isActive
                  ? 'bg-primary text-on-primary border-2 border-on-surface shadow-[2px_2px_0px_0px_rgba(30,27,27,1)] -translate-y-0.5'
                  : 'text-on-surface-variant hover:bg-surface-variant'
              }`}
            >
              <span
                className="material-symbols-outlined"
                style={{
                  fontSize: '20px',
                  fontVariationSettings: isActive ? '"FILL" 1' : '"FILL" 0',
                }}
              >
                {item.icon}
              </span>
              <span className="text-[10px] font-bold uppercase mt-0.5">
                {item.label}
              </span>
            </a>
          );
        })}
      </nav>
    </>
  );
}
