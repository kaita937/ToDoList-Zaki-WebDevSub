import { useState, useEffect } from 'react';
import { TASK_CATEGORIES } from '../constants/taskConstants';

export default function TaskEditModal({ task, onSave, onClose }) {
  const [title, setTitle] = useState(task.title || '');
  const [description, setDescription] = useState(task.description || '');
  const [category, setCategory] = useState(task.category || 'kuliah');
  const [dueDate, setDueDate] = useState(task.dueDate || '');
  const [dueTime, setDueTime] = useState(task.dueTime || '');
  const [isUrgent, setIsUrgent] = useState(Boolean(task.isUrgent));
  const [completed, setCompleted] = useState(Boolean(task.completed));
  const [formError, setFormError] = useState('');
  const [isSaving, setIsSaving] = useState(false);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [onClose]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) {
      setFormError('Judul jadwal wajib diisi.');
      return;
    }

    setIsSaving(true);
    setFormError('');
    try {
      await onSave(task.id, {
        title: title.trim(),
        description: description.trim(),
        category,
        dueDate,
        dueTime,
        isUrgent,
        completed,
      });
      onClose();
    } catch (err) {
      setFormError(err.message || 'Gagal menyimpan perubahan jadwal.');
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="edit-task-title"
      className="fixed inset-0 z-[110] flex items-center justify-center bg-on-surface/50 backdrop-blur-xs p-4"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div className="bg-surface-container-lowest rounded-2xl brutalist-border brutalist-shadow max-w-lg w-full p-6 md:p-8 max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6 pb-3 border-b-2 border-on-surface">
          <div className="flex items-center gap-2">
            <span className="w-9 h-9 rounded-lg bg-secondary-container brutalist-border flex items-center justify-center">
              <span className="material-symbols-outlined text-on-secondary-fixed">
                edit_calendar
              </span>
            </span>
            <h2 id="edit-task-title" className="text-headline-md font-headline-md">
              Edit Jadwal
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Tutup modal edit"
            className="w-9 h-9 rounded-lg border-2 border-on-surface bg-surface hover:bg-error-container flex items-center justify-center cursor-pointer"
          >
            <span className="material-symbols-outlined">close</span>
          </button>
        </div>

        {formError && (
          <div className="mb-4 p-3 rounded-xl border-2 border-on-surface bg-error-container text-on-error-container text-sm font-semibold">
            {formError}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label
              htmlFor="edit-title-input"
              className="block text-xs font-bold uppercase tracking-wider mb-1.5"
            >
              Judul Jadwal / Tugas <span className="text-primary">*</span>
            </label>
            <input
              id="edit-title-input"
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              maxLength={150}
              placeholder="Masukkan nama jadwal..."
              autoFocus
              className="w-full bg-surface py-2.5 px-3.5 rounded-xl brutalist-border focus:outline-none focus:border-primary focus:ring-0 font-body-md"
            />
          </div>

          <div>
            <label
              htmlFor="edit-desc-input"
              className="block text-xs font-bold uppercase tracking-wider mb-1.5"
            >
              Catatan / Deskripsi
            </label>
            <textarea
              id="edit-desc-input"
              rows={2}
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              maxLength={500}
              placeholder="Tambahkan detail lokasi, link, atau catatan..."
              className="w-full bg-surface py-2.5 px-3.5 rounded-xl brutalist-border focus:outline-none focus:border-primary focus:ring-0 font-body-md resize-none"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            <div>
              <label
                htmlFor="edit-category-select"
                className="block text-xs font-bold uppercase tracking-wider mb-1.5"
              >
                Kategori
              </label>
              <select
                id="edit-category-select"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full bg-surface py-2.5 px-3 rounded-xl brutalist-border focus:outline-none focus:border-primary focus:ring-0 text-sm font-semibold"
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
                htmlFor="edit-date-input"
                className="block text-xs font-bold uppercase tracking-wider mb-1.5"
              >
                Tanggal
              </label>
              <input
                id="edit-date-input"
                type="date"
                value={dueDate}
                onChange={(e) => setDueDate(e.target.value)}
                className="w-full bg-surface py-2.5 px-3 rounded-xl brutalist-border focus:outline-none focus:border-primary focus:ring-0 text-sm font-semibold"
              />
            </div>

            <div>
              <label
                htmlFor="edit-time-input"
                className="block text-xs font-bold uppercase tracking-wider mb-1.5"
              >
                Waktu
              </label>
              <input
                id="edit-time-input"
                type="time"
                value={dueTime}
                onChange={(e) => setDueTime(e.target.value)}
                className="w-full bg-surface py-2.5 px-3 rounded-xl brutalist-border focus:outline-none focus:border-primary focus:ring-0 text-sm font-semibold"
              />
            </div>
          </div>

          <div className="flex flex-wrap gap-3 pt-1">
            <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border-2 border-on-surface bg-surface cursor-pointer select-none">
              <input
                type="checkbox"
                checked={isUrgent}
                onChange={(e) => setIsUrgent(e.target.checked)}
                className="rounded border-2 border-on-surface text-primary focus:ring-0"
              />
              <span className="text-xs font-bold uppercase">Prioritas Urgent</span>
            </label>

            <label className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl border-2 border-on-surface bg-surface cursor-pointer select-none">
              <input
                type="checkbox"
                checked={completed}
                onChange={(e) => setCompleted(e.target.checked)}
                className="rounded border-2 border-on-surface text-secondary focus:ring-0"
              />
              <span className="text-xs font-bold uppercase">Sudah Selesai</span>
            </label>
          </div>

          <div className="flex flex-col-reverse sm:flex-row justify-end gap-3 pt-4 border-t-2 border-on-surface">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2.5 rounded-xl brutalist-border bg-surface text-on-surface font-label-bold text-label-bold uppercase hover:bg-surface-variant cursor-pointer"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isSaving}
              className="px-6 py-2.5 rounded-xl brutalist-border brutalist-shadow bg-secondary text-on-secondary font-label-bold text-label-bold uppercase brutalist-hover brutalist-active transition-all disabled:opacity-60 cursor-pointer"
            >
              {isSaving ? 'Menyimpan...' : 'Simpan Perubahan'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
