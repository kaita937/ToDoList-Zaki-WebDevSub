import { INITIAL_FALLBACK_TASKS } from '../constants/taskConstants';

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL || '/api';
const FORCE_LOCAL_STORAGE = import.meta.env.VITE_STORAGE_MODE === 'local';
const STORAGE_KEY = 'life_dashboard_tasks_v1';
let apiUnavailable = FORCE_LOCAL_STORAGE;

class ApiValidationError extends Error {
  constructor(message) {
    super(message);
    this.name = 'ApiValidationError';
  }
}

function readLocalTasks() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(INITIAL_FALLBACK_TASKS));
      return [...INITIAL_FALLBACK_TASKS];
    }
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [...INITIAL_FALLBACK_TASKS];
  }
}

function writeLocalTasks(tasks) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch {
    // Abaikan jika storage penuh atau diblokir browser
  }
}

function generateLocalId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `task_${Date.now()}_${Math.random().toString(36).slice(2, 8)}`;
}

async function requestApi(endpoint, options = {}) {
  if (apiUnavailable) {
    throw new Error('API_UNAVAILABLE');
  }

  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 3500);

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
    });

    const contentType = response.headers.get('content-type') || '';
    if (!contentType.includes('application/json')) {
      apiUnavailable = true;
      throw new Error('NON_JSON_RESPONSE');
    }

    const payload = await response.json();

    if (!response.ok) {
      if (response.status >= 400 && response.status < 500 && payload?.success === false) {
        throw new ApiValidationError(payload.message || 'Permintaan tidak valid.');
      }
      if (response.status === 404) {
        apiUnavailable = true;
      }
      throw new Error(payload?.message || 'Gagal menghubungi server API.');
    }

    return payload;
  } finally {
    clearTimeout(timeoutId);
  }
}

export async function fetchAllTasks() {
  try {
    const payload = await requestApi('/tasks', { method: 'GET' });
    const tasks = Array.isArray(payload.data) ? payload.data : [];
    writeLocalTasks(tasks);
    return { data: tasks, mode: 'api' };
  } catch (error) {
    if (error instanceof ApiValidationError) throw error;
    const localTasks = readLocalTasks();
    return { data: localTasks, mode: 'local' };
  }
}

export async function createTaskRequest(taskInput) {
  const cleanPayload = {
    title: String(taskInput.title || '').trim(),
    description: String(taskInput.description || '').trim(),
    category: taskInput.category || 'kuliah',
    isUrgent: Boolean(taskInput.isUrgent),
    dueDate: taskInput.dueDate || '',
    dueTime: taskInput.dueTime || '',
    completed: false,
  };

  if (!cleanPayload.title) {
    throw new ApiValidationError('Judul jadwal tidak boleh kosong.');
  }

  try {
    const payload = await requestApi('/tasks', {
      method: 'POST',
      body: JSON.stringify(cleanPayload),
    });
    const currentLocal = readLocalTasks();
    writeLocalTasks([payload.data, ...currentLocal.filter((t) => t.id !== payload.data.id)]);
    return { data: payload.data, mode: 'api' };
  } catch (error) {
    if (error instanceof ApiValidationError) throw error;

    const now = new Date().toISOString();
    const newTask = {
      id: generateLocalId(),
      ...cleanPayload,
      createdAt: now,
      updatedAt: now,
    };
    const nextTasks = [newTask, ...readLocalTasks()];
    writeLocalTasks(nextTasks);
    return { data: newTask, mode: 'local' };
  }
}

export async function updateTaskRequest(id, updates) {
  if (updates.title !== undefined && !String(updates.title).trim()) {
    throw new ApiValidationError('Judul jadwal tidak boleh kosong.');
  }

  try {
    const payload = await requestApi(`/tasks/${encodeURIComponent(id)}`, {
      method: 'PUT',
      body: JSON.stringify(updates),
    });
    const nextTasks = readLocalTasks().map((t) =>
      String(t.id) === String(id) ? payload.data : t
    );
    writeLocalTasks(nextTasks);
    return { data: payload.data, mode: 'api' };
  } catch (error) {
    if (error instanceof ApiValidationError) throw error;

    const currentTasks = readLocalTasks();
    const index = currentTasks.findIndex((t) => String(t.id) === String(id));
    if (index === -1) {
      throw new ApiValidationError('Jadwal tidak ditemukan.');
    }

    const updatedTask = {
      ...currentTasks[index],
      ...updates,
      title:
        updates.title !== undefined
          ? String(updates.title).trim()
          : currentTasks[index].title,
      description:
        updates.description !== undefined
          ? String(updates.description).trim()
          : currentTasks[index].description || '',
      updatedAt: new Date().toISOString(),
    };
    const nextTasks = [...currentTasks];
    nextTasks[index] = updatedTask;
    writeLocalTasks(nextTasks);
    return { data: updatedTask, mode: 'local' };
  }
}

export async function deleteTaskRequest(id) {
  try {
    await requestApi(`/tasks/${encodeURIComponent(id)}`, {
      method: 'DELETE',
    });
    writeLocalTasks(readLocalTasks().filter((t) => String(t.id) !== String(id)));
    return { mode: 'api' };
  } catch (error) {
    if (error instanceof ApiValidationError) throw error;
    writeLocalTasks(readLocalTasks().filter((t) => String(t.id) !== String(id)));
    return { mode: 'local' };
  }
}

export async function clearCompletedTasksRequest() {
  try {
    const payload = await requestApi('/tasks/completed', {
      method: 'DELETE',
    });
    writeLocalTasks(readLocalTasks().filter((t) => !t.completed));
    return { deletedCount: payload.data?.deletedCount ?? 0, mode: 'api' };
  } catch (error) {
    if (error instanceof ApiValidationError) throw error;
    const current = readLocalTasks();
    const nextTasks = current.filter((t) => !t.completed);
    writeLocalTasks(nextTasks);
    return { deletedCount: current.length - nextTasks.length, mode: 'local' };
  }
}
