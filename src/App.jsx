import { useState, useMemo } from 'react';
import Navigation from './components/Navigation';
import Header from './components/Header';
import FocusTimer from './components/FocusTimer';
import TodoList from './components/TodoList';
import QuickLinks from './components/QuickLinks';
import WelcomeModal from './components/WelcomeModal';
import { useLocalStorage } from './hooks/useLocalStorage';
import { useTasks } from './hooks/useTasks';

function App() {
  const [userName, setUserName] = useLocalStorage('life_dashboard_username', '');
  const [isEditingName, setIsEditingName] = useState(false);

  const {
    tasks,
    isLoading,
    error,
    setError,
    storageMode,
    addTask,
    editTask,
    toggleTaskStatus,
    toggleTaskUrgent,
    removeTask,
    clearCompleted,
  } = useTasks();

  const activeTasks = useMemo(
    () => tasks.filter((task) => !task.completed),
    [tasks]
  );

  const urgentActiveCount = useMemo(
    () => activeTasks.filter((task) => task.isUrgent).length,
    [activeTasks]
  );

  // Pilih jadwal prioritas tertinggi atau teratas sebagai target fokus saat ini
  const currentFocusTask = useMemo(() => {
    if (activeTasks.length === 0) return null;
    return activeTasks.find((task) => task.isUrgent) || activeTasks[0];
  }, [activeTasks]);

  const handleSaveName = (name) => {
    setUserName(name);
    setIsEditingName(false);
  };

  return (
    <>
      {(!userName || isEditingName) && (
        <WelcomeModal
          initialName={userName}
          onSave={handleSaveName}
          onCancel={userName ? () => setIsEditingName(false) : undefined}
        />
      )}

      {/* Elemen Dekoratif Neo-Brutalist */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-10 right-6 sm:right-10 w-14 h-14 sm:w-16 sm:h-16 bg-secondary-container brutalist-border star-dec z-0 opacity-50 rotate-12"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-40 left-6 sm:left-10 w-20 h-20 sm:w-24 sm:h-24 bg-primary-container rounded-full brutalist-border z-0 opacity-20"
      />

      <Navigation activeTaskCount={activeTasks.length} />

      {/* Kontainer Utama */}
      <main className="max-w-container-max mx-auto px-4 sm:px-gutter py-6 sm:py-margin grid grid-cols-1 lg:grid-cols-12 gap-6 sm:gap-gutter relative z-10">
        <Header
          userName={userName}
          onEditName={() => setIsEditingName(true)}
          activeCount={activeTasks.length}
          urgentCount={urgentActiveCount}
        />

        <FocusTimer currentFocusTask={currentFocusTask} />

        <TodoList
          tasks={tasks}
          isLoading={isLoading}
          error={error}
          setError={setError}
          storageMode={storageMode}
          onAddTask={addTask}
          onEditTask={editTask}
          onToggleStatus={toggleTaskStatus}
          onToggleUrgent={toggleTaskUrgent}
          onDeleteTask={removeTask}
          onClearCompleted={clearCompleted}
        />

        <QuickLinks />
      </main>

      <footer className="max-w-container-max mx-auto px-4 sm:px-gutter py-6 text-center text-xs font-semibold text-on-surface-variant border-t-2 border-on-surface/15 relative z-10">
        Life Dashboard • Aplikasi Pengatur Jadwal &amp; Fokus Harian
      </footer>

      {/* Spacer untuk navigasi bawah pada layar mobile */}
      <div className="h-20 md:hidden" />
    </>
  );
}

export default App;
