import { useState, useMemo } from 'react';
import {
  TASK_CATEGORIES,
  STATUS_FILTERS,
  SORT_OPTIONS,
} from '../constants/taskConstants';
import { getScheduleTimestamp } from '../utils/dateUtils';
import TaskItem from './TaskItem';
import TaskEditModal from './TaskEditModal';

export default function TodoList({
  tasks,
  isLoading,
  error,
  setError,
  storageMode,
  onAddTask,
  onEditTask,
  onToggleStatus,
  onToggleUrgent,
  onDeleteTask,
  onClearCompleted,
}) {
  // Form state untuk tambah jadwal baru
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory] = useState('kuliah');
  const [dueDate, setDueDate] = useState('');
  const [dueTime, setDueTime] = useState('');
  const [isUrgent, setIsUrgent] = useState(false);
  const [showDetailsForm, setShowDetailsForm] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Filter, pencarian, dan urutan
  const [statusFilter, setStatusFilter] = useState('all');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [searchQuery, setSearchQuery] = useState('');

  // Modal edit & pesan feedback
  const [editingTask, setEditingTask] = useState(null);
  const [feedbackMessage, setFeedbackMessage] = useState('');

  const showFeedback = (msg) => {
    setFeedbackMessage(msg);
    window.clearTimeout(showFeedback.timerId);
    showFeedback.timerId = window.setTimeout(() => {
      setFeedbackMessage('');
    }, 2800);
  };

  const completedCount = useMemo(
    () => tasks.filter((t) => t.completed).length,
    [tasks]
  );
  const activeCount = tasks.length - completedCount;
  const progressPercent =
    tasks.length === 0 ? 0 : Math.round((completedCount / tasks.length) * 100);

  const handleAddSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setError('Judul jadwal wajib diisi sebelum menambahkan.');
      return;
    }

    setIsSubmitting(true);
    try {
      await onAddTask({
        title: title.trim(),
        description: description.trim(),
        category,
        dueDate,
        dueTime,
        isUrgent,
      });
      setTitle('');
      setDescription('');
      setDueDate('');
      setDueTime('');
      setIsUrgent(false);
      showFeedback('Jadwal baru berhasil ditambahkan!');
    } catch (err) {
      setError(err.message || 'Gagal menambahkan jadwal.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleSaveEdit = async (id, updates) => {
    await onEditTask(id, updates);
    showFeedback('Perubahan jadwal berhasil disimpan!');
  };

  const handleDelete = async (id) => {
    try {
      await onDeleteTask(id);
      showFeedback('Jadwal berhasil dihapus.');
    } catch (err) {
      setError(err.message || 'Gagal menghapus jadwal.');
    }
  };

  const handleClearCompleted = async () => {
    try {
      const count = await onClearCompleted();
      if (count > 0) {
        showFeedback(`${count} jadwal selesai dibersihkan.`);
      }
    } catch (err) {
      setError(err.message || 'Gagal membersihkan jadwal selesai.');
    }
  };

  const displayedTasks = useMemo(() => {
    const keyword = searchQuery.trim().toLowerCase();

    const filtered = tasks.filter((task) => {
      if (statusFilter === 'active' && task.completed) return false;
      if (statusFilter === 'done' && !task.completed) return false;
      if (categoryFilter !== 'all' && task.category !== categoryFilter) return false;
      if (keyword) {
        const matchTitle = task.title.toLowerCase().includes(keyword);
        const matchDesc = (task.description || '').toLowerCase().includes(keyword);
        if (!matchTitle && !matchDesc) return false;
      }
      return true;
    });

    return [...filtered].sort((a, b) => {
      // Jadwal aktif selalu di atas jadwal yang sudah selesai
      if (a.completed !== b.completed) return a.completed ? 1 : -1;

      if (sortBy === 'priority') {
        if (a.isUrgent !== b.isUrgent) return a.isUrgent ? -1 : 1;
        return getScheduleTimestamp(a) - getScheduleTimestamp(b);
      }

      if (sortBy === 'schedule') {
        return getScheduleTimestamp(a) - getScheduleTimestamp(b);
      }

      // Default: terbaru
      return new Date(b.createdAt || 0).getTime() - new Date(a.createdAt || 0).getTime();
    });
  }, [tasks, statusFilter, categoryFilter, sortBy, searchQuery]);

  return (
    <section
      id="jadwal"
      aria-labelledby="jadwal-heading"
      className="order-1 lg:order-2 col-span-1 lg:col-span-7 bg-surface-container-lowest rounded-2xl brutalist-border brutalist-shadow p-5 sm:p-7 flex flex-col scroll-mt-24"
    >
      {/* Header Kartu Pengatur Jadwal */}
      <div className="flex flex-wrap justify-between items-center gap-3 mb-4">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 bg-secondary-container brutalist-border rounded-xl flex items-center justify-center shrink-0">
            <span className="material-symbols-outlined text-on-secondary-fixed">
              event_note
            </span>
          </div>
          <div>
            <h2 id="jadwal-heading" className="text-headline-md font-headline-md">
              Pengatur Jadwal
            </h2>
            <p className="text-xs text-on-surface-variant font-medium">
              Kelola agenda harian, prioritas, dan targetmu
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span
            title={
              storageMode === 'api'
                ? 'Terhubung ke Backend Express REST API'
                : 'Menggunakan penyimpanan lokal browser (localStorage)'
            }
            className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full border-2 border-on-surface text-[11px] font-bold uppercase ${
              storageMode === 'api'
                ? 'bg-secondary-container text-on-secondary-fixed'
                : 'bg-surface-variant text-on-surface'
            }`}
          >
            <span
              className={`w-2 h-2 rounded-full ${
                storageMode === 'api' ? 'bg-secondary' : 'bg-outline'
              }`}
            />
            {storageMode === 'api' ? 'REST API' : 'Local Mode'}
          </span>

          <div className="bg-surface-variant px-3.5 py-1.5 rounded-full border-2 border-on-surface font-label-bold text-xs flex items-center gap-1.5">
            <span>
              {completedCount}/{tasks.length}
            </span>
            <span
              className="material-symbols-outlined text-secondary"
              style={{ fontSize: '16px', fontVariationSettings: '"FILL" 1' }}
            >
              check_circle
            </span>
          </div>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mb-5">
        <div className="flex justify-between text-xs font-bold uppercase mb-1 text-on-surface-variant">
          <span>Progres Penyelesaian</span>
          <span>{progressPercent}%</span>
        </div>
        <div className="w-full h-3 bg-surface-variant rounded-full border-2 border-on-surface overflow-hidden">
          <div
            className="h-full bg-secondary transition-all duration-300"
            style={{ width: `${progressPercent}%` }}
          />
        </div>
      </div>

      {/* Banner Error / Feedback */}
      {error && (
        <div
          role="alert"
          className="mb-4 p-3 rounded-xl border-2 border-on-surface bg-error-container text-on-error-container text-sm font-semibold flex items-center justify-between gap-2"
        >
          <span className="flex items-center gap-2">
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
              error
            </span>
            {error}
          </span>
          <button
            type="button"
            onClick={() => setError('')}
            aria-label="Tutup pesan error"
            className="font-bold px-2 cursor-pointer"
          >
            ✕
          </button>
        </div>
      )}

      {feedbackMessage && !error && (
        <div
          role="status"
          className="mb-4 p-2.5 px-3.5 rounded-xl border-2 border-on-surface bg-secondary-container text-on-secondary-fixed text-xs font-bold uppercase tracking-wide flex items-center gap-2"
        >
          <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
            task_alt
          </span>
          {feedbackMessage}
        </div>
      )}

      {/* Form Tambah Jadwal (Create) */}
      <form
        onSubmit={handleAddSubmit}
        className="mb-6 bg-surface-container rounded-xl brutalist-border p-3.5 sm:p-4"
      >
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="flex-1">
            <label htmlFor="new-task-title" className="sr-only">
              Judul jadwal baru
            </label>
            <input
              id="new-task-title"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={150}
              placeholder="Apa jadwal atau target yang ingin dikerjakan?"
              className="w-full bg-surface-container-lowest py-3 px-4 rounded-xl brutalist-border focus:outline-none focus:border-primary focus:ring-0 font-body-md shadow-[inset_2px_2px_0px_rgba(30,27,27,0.08)]"
            />
          </div>
          <button
            type="submit"
            disabled={isSubmitting}
            className="bg-secondary text-on-secondary py-3 px-6 rounded-xl brutalist-border brutalist-shadow font-label-bold text-label-bold uppercase brutalist-hover brutalist-active transition-all disabled:opacity-60 cursor-pointer shrink-0 flex items-center justify-center gap-1.5"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
              add_task
            </span>
            <span>{isSubmitting ? 'Proses...' : 'Tambah'}</span>
          </button>
        </div>

        {/* Baris Kontrol Detail Jadwal */}
        <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
          <button
            type="button"
            onClick={() => setShowDetailsForm((prev) => !prev)}
            className="inline-flex items-center gap-1 text-xs font-bold uppercase text-on-surface hover:text-primary cursor-pointer"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '16px' }}>
              {showDetailsForm ? 'expand_less' : 'tune'}
            </span>
            {showDetailsForm
              ? 'Sembunyikan Detail Jadwal'
              : 'Atur Tanggal, Kategori & Catatan'}
          </button>

          <label className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full border-2 border-on-surface bg-surface-container-lowest cursor-pointer select-none">
            <input
              type="checkbox"
              checked={isUrgent}
              onChange={(e) => setIsUrgent(e.target.checked)}
              className="rounded border-on-surface text-primary focus:ring-0"
            />
            <span className="text-[11px] font-bold uppercase text-primary">
              Urgent
            </span>
          </label>
        </div>

        {showDetailsForm && (
          <div className="mt-3 pt-3 border-t-2 border-on-surface/20 space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
              <div>
                <label
                  htmlFor="new-task-category"
                  className="block text-[11px] font-bold uppercase mb-1"
                >
                  Kategori
                </label>
                <select
                  id="new-task-category"
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  className="w-full bg-surface-container-lowest py-2 px-3 rounded-xl border-2 border-on-surface text-sm font-semibold focus:outline-none focus:border-primary focus:ring-0"
                >
                  {TASK_CATEGORIES.map((cat) => (
                    <option key={cat.id} value={cat.id}>
                      {cat.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label
                  htmlFor="new-task-date"
                  className="block text-[11px] font-bold uppercase mb-1"
                >
                  Tanggal Tenggat
                </label>
                <input
                  id="new-task-date"
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                  className="w-full bg-surface-container-lowest py-2 px-3 rounded-xl border-2 border-on-surface text-sm font-semibold focus:outline-none focus:border-primary focus:ring-0"
                />
              </div>

              <div>
                <label
                  htmlFor="new-task-time"
                  className="block text-[11px] font-bold uppercase mb-1"
                >
                  Jam
                </label>
                <input
                  id="new-task-time"
                  type="time"
                  value={dueTime}
                  onChange={(e) => setDueTime(e.target.value)}
                  className="w-full bg-surface-container-lowest py-2 px-3 rounded-xl border-2 border-on-surface text-sm font-semibold focus:outline-none focus:border-primary focus:ring-0"
                />
              </div>
            </div>

            <div>
              <label
                htmlFor="new-task-desc"
                className="block text-[11px] font-bold uppercase mb-1"
              >
                Catatan Singkat (Opsional)
              </label>
              <input
                id="new-task-desc"
                type="text"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                maxLength={500}
                placeholder="Contoh: Ruang rapat Zoom / kumpulkan file ZIP..."
                className="w-full bg-surface-container-lowest py-2 px-3 rounded-xl border-2 border-on-surface text-sm focus:outline-none focus:border-primary focus:ring-0"
              />
            </div>
          </div>
        )}
      </form>

      {/* Bar Pencarian, Filter Status, Kategori & Pengurutan */}
      <div className="space-y-3 mb-4 pb-3 border-b-2 border-on-surface">
        <div className="flex flex-col sm:flex-row gap-2.5">
          <div className="relative flex-1">
            <span
              className="material-symbols-outlined absolute left-3 top-1/2 -translate-y-1/2 text-on-surface-variant pointer-events-none"
              style={{ fontSize: '18px' }}
            >
              search
            </span>
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Cari jadwal..."
              aria-label="Cari jadwal"
              className="w-full bg-surface py-2 pl-9 pr-3 rounded-xl border-2 border-on-surface text-sm focus:outline-none focus:border-primary focus:ring-0"
            />
          </div>

          <div className="flex gap-2">
            <select
              value={categoryFilter}
              onChange={(e) => setCategoryFilter(e.target.value)}
              aria-label="Filter berdasarkan kategori"
              className="flex-1 sm:flex-none bg-surface py-2 pl-3 pr-8 rounded-xl border-2 border-on-surface text-xs font-bold uppercase focus:outline-none focus:border-primary focus:ring-0"
            >
              <option value="all">Semua Kategori</option>
              {TASK_CATEGORIES.map((cat) => (
                <option key={cat.id} value={cat.id}>
                  {cat.label}
                </option>
              ))}
            </select>

            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              aria-label="Urutkan jadwal"
              className="flex-1 sm:flex-none bg-surface py-2 pl-3 pr-8 rounded-xl border-2 border-on-surface text-xs font-bold uppercase focus:outline-none focus:border-primary focus:ring-0"
            >
              {SORT_OPTIONS.map((opt) => (
                <option key={opt.id} value={opt.id}>
                  Urut: {opt.label}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter status jadwal">
            {STATUS_FILTERS.map((tab) => {
              const count =
                tab.id === 'all'
                  ? tasks.length
                  : tab.id === 'active'
                    ? activeCount
                    : completedCount;
              const isSelected = statusFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => setStatusFilter(tab.id)}
                  className={`px-3 py-1.5 rounded-full border-2 border-on-surface text-xs font-bold uppercase transition-colors cursor-pointer ${
                    isSelected
                      ? 'bg-on-surface text-surface'
                      : 'bg-surface text-on-surface hover:bg-surface-variant'
                  }`}
                >
                  {tab.label} ({count})
                </button>
              );
            })}
          </div>

          {completedCount > 0 && (
            <button
              type="button"
              onClick={handleClearCompleted}
              className="text-xs font-bold uppercase text-primary hover:underline flex items-center gap-1 cursor-pointer"
            >
              <span className="material-symbols-outlined" style={{ fontSize: '15px' }}>
                delete_sweep
              </span>
              Bersihkan Selesai ({completedCount})
            </button>
          )}
        </div>
      </div>

      {/* Daftar Jadwal (Read) */}
      {isLoading ? (
        <div className="py-12 text-center text-on-surface-variant font-semibold">
          Memuat daftar jadwal...
        </div>
      ) : displayedTasks.length === 0 ? (
        <div className="py-10 px-4 text-center bg-surface rounded-xl border-2 border-dashed border-on-surface/40">
          <span
            className="material-symbols-outlined text-on-surface-variant mb-2"
            style={{ fontSize: '36px' }}
          >
            event_available
          </span>
          <p className="font-bold text-on-surface">
            {tasks.length === 0
              ? 'Belum ada jadwal yang tercatat'
              : 'Tidak ada jadwal yang cocok dengan filter'}
          </p>
          <p className="text-sm text-on-surface-variant mt-1">
            {tasks.length === 0
              ? 'Tambahkan jadwal pertamamu melalui formulir di atas!'
              : 'Coba ubah kata kunci pencarian atau pilih tab Semua.'}
          </p>
        </div>
      ) : (
        <ul className="flex-1 overflow-y-auto space-y-3 pr-1 custom-scrollbar max-h-[460px]">
          {displayedTasks.map((task) => (
            <TaskItem
              key={task.id}
              task={task}
              onToggleStatus={onToggleStatus}
              onToggleUrgent={onToggleUrgent}
              onEdit={setEditingTask}
              onDelete={handleDelete}
            />
          ))}
        </ul>
      )}

      {/* Modal Update / Edit Jadwal */}
      {editingTask && (
        <TaskEditModal
          task={editingTask}
          onSave={handleSaveEdit}
          onClose={() => setEditingTask(null)}
        />
      )}
    </section>
  );
}
