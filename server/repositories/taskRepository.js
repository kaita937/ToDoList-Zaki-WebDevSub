import fs from 'node:fs/promises';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const DATA_DIR = path.join(__dirname, '..', 'data');
const DATA_FILE = path.join(DATA_DIR, 'tasks.json');

const INITIAL_SEED_TASKS = [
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

// Antrean tulis berurutan untuk mencegah race condition pada file JSON
let writeQueue = Promise.resolve();

async function ensureDataFile() {
  await fs.mkdir(DATA_DIR, { recursive: true });
  try {
    await fs.access(DATA_FILE);
  } catch {
    await fs.writeFile(DATA_FILE, JSON.stringify(INITIAL_SEED_TASKS, null, 2), 'utf-8');
  }
}

async function readTasksFromDisk() {
  await ensureDataFile();
  const raw = await fs.readFile(DATA_FILE, 'utf-8');
  try {
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

function enqueueWrite(updater) {
  const nextOp = writeQueue.then(async () => {
    const currentTasks = await readTasksFromDisk();
    const { nextTasks, result } = await updater(currentTasks);
    await fs.writeFile(DATA_FILE, JSON.stringify(nextTasks, null, 2), 'utf-8');
    return result;
  });
  writeQueue = nextOp.catch(() => {});
  return nextOp;
}

export async function findAllTasks() {
  return readTasksFromDisk();
}

export async function findTaskById(id) {
  const tasks = await readTasksFromDisk();
  return tasks.find((task) => String(task.id) === String(id)) || null;
}

export async function insertTask(taskData) {
  return enqueueWrite((tasks) => {
    const now = new Date().toISOString();
    const newTask = {
      id: crypto.randomUUID(),
      ...taskData,
      createdAt: now,
      updatedAt: now,
    };
    const nextTasks = [newTask, ...tasks];
    return { nextTasks, result: newTask };
  });
}

export async function updateTaskById(id, updates) {
  return enqueueWrite((tasks) => {
    const index = tasks.findIndex((task) => String(task.id) === String(id));
    if (index === -1) {
      return { nextTasks: tasks, result: null };
    }
    const updatedTask = {
      ...tasks[index],
      ...updates,
      id: tasks[index].id,
      createdAt: tasks[index].createdAt,
      updatedAt: new Date().toISOString(),
    };
    const nextTasks = [...tasks];
    nextTasks[index] = updatedTask;
    return { nextTasks, result: updatedTask };
  });
}

export async function removeTaskById(id) {
  return enqueueWrite((tasks) => {
    const existing = tasks.find((task) => String(task.id) === String(id));
    if (!existing) {
      return { nextTasks: tasks, result: null };
    }
    const nextTasks = tasks.filter((task) => String(task.id) !== String(id));
    return { nextTasks, result: existing };
  });
}

export async function removeCompletedTasks() {
  return enqueueWrite((tasks) => {
    const nextTasks = tasks.filter((task) => !task.completed);
    const deletedCount = tasks.length - nextTasks.length;
    return { nextTasks, result: { deletedCount } };
  });
}
