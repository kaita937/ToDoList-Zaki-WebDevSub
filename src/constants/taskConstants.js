export const TASK_CATEGORIES = [
  {
    id: 'kuliah',
    label: 'Kuliah',
    icon: 'school',
    badgeClass: 'bg-tertiary-fixed text-on-tertiary-fixed',
  },
  {
    id: 'organisasi',
    label: 'Organisasi',
    icon: 'groups',
    badgeClass: 'bg-secondary-container text-on-secondary-fixed',
  },
  {
    id: 'kerja',
    label: 'Proyek',
    icon: 'code',
    badgeClass: 'bg-primary-fixed text-on-primary-fixed',
  },
  {
    id: 'pribadi',
    label: 'Pribadi',
    icon: 'person',
    badgeClass: 'bg-surface-variant text-on-surface',
  },
];

export const CATEGORY_MAP = Object.fromEntries(
  TASK_CATEGORIES.map((category) => [category.id, category])
);

export const STATUS_FILTERS = [
  { id: 'all', label: 'Semua' },
  { id: 'active', label: 'Aktif' },
  { id: 'done', label: 'Selesai' },
];

export const SORT_OPTIONS = [
  { id: 'newest', label: 'Terbaru' },
  { id: 'schedule', label: 'Jadwal Terdekat' },
  { id: 'priority', label: 'Prioritas Utama' },
];

export const INITIAL_FALLBACK_TASKS = [
  {
    id: 'seed-task-1',
    title: 'Menyelesaikan Studi Kasus II WebDev GDGoC UNSRI',
    description: 'Pastikan fitur CRUD, REST API Express, dan desain responsif berjalan tanpa bug.',
    category: 'organisasi',
    isUrgent: true,
    dueDate: '2026-12-20',
    dueTime: '23:59',
    completed: false,
    createdAt: '2026-12-19T12:00:00.000Z',
    updatedAt: '2026-12-19T12:00:00.000Z',
  },
  {
    id: 'seed-task-2',
    title: 'Review materi React Hooks & RESTful API',
    description: 'Pelajari pemisahan custom hooks, service layer, dan error handling.',
    category: 'kuliah',
    isUrgent: false,
    dueDate: '2026-12-20',
    dueTime: '16:00',
    completed: false,
    createdAt: '2026-12-19T12:05:00.000Z',
    updatedAt: '2026-12-19T12:05:00.000Z',
  },
  {
    id: 'seed-task-3',
    title: 'Sesi fokus Pomodoro 25 menit',
    description: 'Gunakan Pomodoro Timer di samping untuk menjaga fokus belajar.',
    category: 'pribadi',
    isUrgent: false,
    dueDate: '2026-12-19',
    dueTime: '20:00',
    completed: true,
    createdAt: '2026-12-19T11:30:00.000Z',
    updatedAt: '2026-12-19T12:10:00.000Z',
  },
];
