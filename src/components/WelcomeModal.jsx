import { useState } from 'react';

export default function WelcomeModal({ initialName = '', onSave, onCancel }) {
  const [name, setName] = useState(initialName);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      onSave(name.trim());
    }
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="welcome-modal-title"
      className="fixed inset-0 z-[120] flex items-center justify-center bg-on-surface/50 backdrop-blur-xs p-4"
    >
      <div className="bg-surface-container-lowest p-6 sm:p-8 rounded-2xl brutalist-border brutalist-shadow max-w-md w-full">
        <h2
          id="welcome-modal-title"
          className="text-headline-md font-headline-md mb-2 text-primary"
        >
          {initialName ? 'Ubah Nama Panggilan ✏️' : 'Halo! Selamat Datang 👋'}
        </h2>
        <p className="font-body-md text-on-surface-variant mb-6">
          {initialName
            ? 'Perbarui nama yang ditampilkan pada beranda Life Dashboard.'
            : 'Sebelum mulai mengatur jadwal dan fokus hari ini, siapa nama panggilanmu?'}
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <label htmlFor="user-name-input" className="sr-only">
            Nama panggilan
          </label>
          <input
            id="user-name-input"
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            maxLength={40}
            placeholder="Ketik nama panggilanmu..."
            className="w-full bg-surface py-3 px-4 rounded-xl brutalist-border focus:outline-none focus:border-primary focus:ring-0 font-body-md shadow-[inset_2px_2px_0px_rgba(30,27,27,0.1)]"
            autoFocus
          />

          <div className="flex gap-3">
            {onCancel && (
              <button
                type="button"
                onClick={onCancel}
                className="flex-1 bg-surface text-on-surface py-3 rounded-xl brutalist-border font-label-bold text-label-bold uppercase hover:bg-surface-variant cursor-pointer"
              >
                Batal
              </button>
            )}
            <button
              type="submit"
              disabled={!name.trim()}
              className="flex-1 bg-primary text-on-primary py-3 rounded-xl brutalist-border brutalist-shadow font-label-bold text-label-bold uppercase brutalist-hover brutalist-active transition-all disabled:opacity-50 cursor-pointer"
            >
              {initialName ? 'Simpan Nama' : 'Mulai Dashboard'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
