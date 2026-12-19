import { useState, useEffect, useCallback } from 'react';
import {
  fetchAllTasks,
  createTaskRequest,
  updateTaskRequest,
  deleteTaskRequest,
  clearCompletedTasksRequest,
} from '../services/taskService';

export function useTasks() {
  const [tasks, setTasks] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState('');
  const [storageMode, setStorageMode] = useState('api');

  useEffect(() => {
    let isCancelled = false;

    fetchAllTasks()
      .then((result) => {
        if (!isCancelled) {
          setTasks(result.data);
          setStorageMode(result.mode);
        }
      })
      .catch((err) => {
        if (!isCancelled) {
          setError(err.message || 'Gagal memuat daftar jadwal.');
        }
      })
      .finally(() => {
        if (!isCancelled) {
          setIsLoading(false);
        }
      });

    return () => {
      isCancelled = true;
    };
  }, []);

  const reloadTasks = useCallback(async () => {
    setIsLoading(true);
    setError('');
    try {
      const result = await fetchAllTasks();
      setTasks(result.data);
      setStorageMode(result.mode);
    } catch (err) {
      setError(err.message || 'Gagal memuat daftar jadwal.');
    } finally {
      setIsLoading(false);
    }
  }, []);

  const addTask = async (taskInput) => {
    setError('');
    const result = await createTaskRequest(taskInput);
    setTasks((prev) => [result.data, ...prev]);
    setStorageMode(result.mode);
    return result.data;
  };

  const editTask = async (id, updates) => {
    setError('');
    const result = await updateTaskRequest(id, updates);
    setTasks((prev) =>
      prev.map((task) => (String(task.id) === String(id) ? result.data : task))
    );
    setStorageMode(result.mode);
    return result.data;
  };

  const toggleTaskStatus = async (id) => {
    const target = tasks.find((task) => String(task.id) === String(id));
    if (!target) return null;
    return editTask(id, { completed: !target.completed });
  };

  const toggleTaskUrgent = async (id) => {
    const target = tasks.find((task) => String(task.id) === String(id));
    if (!target) return null;
    return editTask(id, { isUrgent: !target.isUrgent });
  };

  const removeTask = async (id) => {
    setError('');
    const result = await deleteTaskRequest(id);
    setTasks((prev) => prev.filter((task) => String(task.id) !== String(id)));
    setStorageMode(result.mode);
  };

  const clearCompleted = async () => {
    setError('');
    const result = await clearCompletedTasksRequest();
    setTasks((prev) => prev.filter((task) => !task.completed));
    setStorageMode(result.mode);
    return result.deletedCount;
  };

  return {
    tasks,
    isLoading,
    error,
    setError,
    storageMode,
    reloadTasks,
    addTask,
    editTask,
    toggleTaskStatus,
    toggleTaskUrgent,
    removeTask,
    clearCompleted,
  };
}
