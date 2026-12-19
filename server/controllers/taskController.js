import {
  findAllTasks,
  findTaskById,
  insertTask,
  updateTaskById,
  removeTaskById,
  removeCompletedTasks,
} from '../repositories/taskRepository.js';
import { validateTaskPayload } from '../utils/validateTask.js';

export async function getTasks(req, res, next) {
  try {
    const { status, category, urgent, search } = req.query;
    let tasks = await findAllTasks();

    if (status === 'active') {
      tasks = tasks.filter((t) => !t.completed);
    } else if (status === 'done') {
      tasks = tasks.filter((t) => t.completed);
    }

    if (category && category !== 'all') {
      tasks = tasks.filter((t) => t.category === category.toLowerCase());
    }

    if (urgent === 'true') {
      tasks = tasks.filter((t) => t.isUrgent);
    }

    if (search && search.trim()) {
      const keyword = search.trim().toLowerCase();
      tasks = tasks.filter(
        (t) =>
          t.title.toLowerCase().includes(keyword) ||
          (t.description && t.description.toLowerCase().includes(keyword))
      );
    }

    res.status(200).json({
      success: true,
      message: 'Daftar jadwal berhasil diambil.',
      data: tasks,
    });
  } catch (error) {
    next(error);
  }
}

export async function getTaskDetail(req, res, next) {
  try {
    const task = await findTaskById(req.params.id);
    if (!task) {
      return res.status(404).json({
        success: false,
        message: 'Jadwal tidak ditemukan.',
      });
    }
    res.status(200).json({
      success: true,
      message: 'Detail jadwal berhasil diambil.',
      data: task,
    });
  } catch (error) {
    next(error);
  }
}

export async function createTask(req, res, next) {
  try {
    const { errors, sanitized } = validateTaskPayload(req.body, { isPartial: false });
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: errors[0],
        errors,
      });
    }

    const created = await insertTask(sanitized);
    res.status(201).json({
      success: true,
      message: 'Jadwal baru berhasil ditambahkan.',
      data: created,
    });
  } catch (error) {
    next(error);
  }
}

export async function updateTask(req, res, next) {
  try {
    const { errors, sanitized } = validateTaskPayload(req.body, { isPartial: true });
    if (errors.length > 0) {
      return res.status(400).json({
        success: false,
        message: errors[0],
        errors,
      });
    }

    if (Object.keys(sanitized).length === 0) {
      return res.status(400).json({
        success: false,
        message: 'Tidak ada perubahan data yang dikirimkan.',
      });
    }

    const updated = await updateTaskById(req.params.id, sanitized);
    if (!updated) {
      return res.status(404).json({
        success: false,
        message: 'Jadwal yang ingin diubah tidak ditemukan.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Jadwal berhasil diperbarui.',
      data: updated,
    });
  } catch (error) {
    next(error);
  }
}

export async function deleteTask(req, res, next) {
  try {
    const removed = await removeTaskById(req.params.id);
    if (!removed) {
      return res.status(404).json({
        success: false,
        message: 'Jadwal yang ingin dihapus tidak ditemukan.',
      });
    }

    res.status(200).json({
      success: true,
      message: 'Jadwal berhasil dihapus.',
      data: removed,
    });
  } catch (error) {
    next(error);
  }
}

export async function clearCompleted(req, res, next) {
  try {
    const result = await removeCompletedTasks();
    res.status(200).json({
      success: true,
      message: `${result.deletedCount} jadwal selesai berhasil dibersihkan.`,
      data: result,
    });
  } catch (error) {
    next(error);
  }
}
