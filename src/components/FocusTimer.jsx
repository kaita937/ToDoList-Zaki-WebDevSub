import { useState, useEffect } from 'react';

const PRESET_MINUTES = [15, 25, 50];

export default function FocusTimer({ currentFocusTask }) {
  const [totalTime, setTotalTime] = useState(25 * 60);
  const [timeLeft, setTimeLeft] = useState(25 * 60);
  const [isRunning, setIsRunning] = useState(false);

  const changeDuration = (minutes) => {
    setIsRunning(false);
    const newTime = minutes * 60;
    setTotalTime(newTime);
    setTimeLeft(newTime);
  };

  useEffect(() => {
    if (!isRunning) return undefined;

    const interval = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          setIsRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning]);

  const handleStart = () => {
    if (timeLeft === 0) {
      setTimeLeft(totalTime);
    }
    setIsRunning(true);
  };
  const handlePause = () => setIsRunning(false);
  const handleReset = () => {
    setIsRunning(false);
    setTimeLeft(totalTime);
  };

  const minutes = Math.floor(timeLeft / 60).toString().padStart(2, '0');
  const seconds = (timeLeft % 60).toString().padStart(2, '0');

  const radius = 45;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (timeLeft / totalTime) * circumference;

  return (
    <section
      id="fokus"
      aria-labelledby="fokus-heading"
      className="order-2 lg:order-1 col-span-1 lg:col-span-5 bg-surface-container rounded-2xl brutalist-border brutalist-shadow p-6 sm:p-8 flex flex-col items-center justify-between relative overflow-hidden scroll-mt-24"
    >
      {/* Decorative inner border */}
      <div className="absolute inset-2 border-2 border-on-surface rounded-xl pointer-events-none opacity-20" />

      <div className="w-full bg-on-surface text-surface py-2.5 px-4 rounded-lg mb-6 brutalist-border flex justify-between items-center relative z-10">
        <h2
          id="fokus-heading"
          className="font-label-bold text-label-bold uppercase tracking-wider"
        >
          Pomodoro Timer
        </h2>
        <span className="material-symbols-outlined text-secondary-fixed">
          hourglass_top
        </span>
      </div>

      {/* Indikator Target Jadwal Aktif */}
      <div className="w-full mb-5 px-3.5 py-2.5 rounded-xl border-2 border-on-surface bg-surface-container-lowest text-left relative z-10">
        <span className="block text-[10px] font-bold uppercase tracking-wider text-on-surface-variant">
          Target Fokus Utama
        </span>
        <p className="text-sm font-bold text-on-surface truncate mt-0.5">
          {currentFocusTask
            ? currentFocusTask.title
            : 'Semua jadwal selesai — waktunya istirahat!'}
        </p>
      </div>

      <div className="relative w-56 h-56 sm:w-64 sm:h-64 flex items-center justify-center mb-6 z-10">
        <svg className="w-full h-full transform -rotate-90" viewBox="0 0 100 100">
          <circle
            className="svg-ring-bg"
            cx="50"
            cy="50"
            fill="none"
            r="45"
            strokeWidth="8"
          />
          <circle
            className="svg-ring-progress"
            cx="50"
            cy="50"
            fill="none"
            r="45"
            strokeDasharray={`${circumference} ${circumference}`}
            strokeDashoffset={offset}
            strokeLinecap="round"
            strokeWidth="8"
          />
        </svg>
        <div className="absolute flex flex-col items-center">
          <span className="text-5xl sm:text-display-xl font-display-xl text-on-surface">
            {minutes}:{seconds}
          </span>
          <span className="text-label-bold font-label-bold text-on-surface-variant uppercase tracking-widest mt-2">
            {timeLeft === 0 ? 'Selesai!' : isRunning ? 'Fokus...' : 'Siap'}
          </span>
        </div>
      </div>

      <div className="flex gap-3 w-full relative z-10">
        {!isRunning ? (
          <button
            type="button"
            onClick={handleStart}
            className="flex-1 bg-primary text-on-primary brutalist-border brutalist-shadow py-3 rounded-xl font-label-bold text-label-bold uppercase brutalist-hover brutalist-active transition-all cursor-pointer"
          >
            Mulai Fokus
          </button>
        ) : (
          <button
            type="button"
            onClick={handlePause}
            className="flex-1 bg-secondary text-on-secondary brutalist-border brutalist-shadow py-3 rounded-xl font-label-bold text-label-bold uppercase brutalist-hover brutalist-active transition-all cursor-pointer"
          >
            Jeda
          </button>
        )}
        <button
          type="button"
          onClick={handleReset}
          title="Reset timer"
          aria-label="Reset timer"
          className="w-14 bg-surface-container-lowest text-on-surface brutalist-border brutalist-shadow rounded-xl flex items-center justify-center brutalist-hover brutalist-active transition-all cursor-pointer"
        >
          <span className="material-symbols-outlined">refresh</span>
        </button>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-2 relative z-10">
        <span className="text-xs font-bold uppercase text-on-surface-variant flex items-center gap-1 mr-1">
          <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
            timer
          </span>
          Durasi
        </span>
        {PRESET_MINUTES.map((mins) => {
          const isSelected = totalTime === mins * 60;
          return (
            <button
              key={mins}
              type="button"
              onClick={() => changeDuration(mins)}
              className={`px-3.5 py-1 rounded-full text-xs font-bold border-2 border-on-surface transition-all cursor-pointer ${
                isSelected
                  ? 'bg-primary text-on-primary brutalist-shadow -translate-x-0.5 -translate-y-0.5'
                  : 'bg-surface-container-lowest hover:bg-surface-variant'
              }`}
            >
              {mins}m
            </button>
          );
        })}
      </div>
    </section>
  );
}
