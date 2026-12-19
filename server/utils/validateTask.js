const ALLOWED_CATEGORIES = ['kuliah', 'organisasi', 'kerja', 'pribadi'];
const DATE_REGEX = /^\d{4}-\d{2}-\d{2}$/;
const TIME_REGEX = /^\d{2}:\d{2}$/;

/**
 * Validasi payload untuk pembuatan maupun pembaruan Task/Jadwal.
 * @param {object} payload - Data dari request body
 * @param {object} options - { isPartial: boolean }
 * @returns {{ errors: string[], sanitized: object }}
 */
export function validateTaskPayload(payload = {}, { isPartial = false } = {}) {
  const errors = [];
  const sanitized = {};

  if (!payload || typeof payload !== 'object' || Array.isArray(payload)) {
    return { errors: ['Format request body harus berupa JSON object.'], sanitized };
  }

  // Title (mendukung alias `text` untuk kompatibilitas)
  const rawTitle = payload.title !== undefined ? payload.title : payload.text;
  if (!isPartial || rawTitle !== undefined) {
    if (typeof rawTitle !== 'string' || !rawTitle.trim()) {
      errors.push('Judul jadwal (title) wajib diisi dan tidak boleh kosong.');
    } else if (rawTitle.trim().length > 150) {
      errors.push('Judul jadwal maksimal 150 karakter.');
    } else {
      sanitized.title = rawTitle.trim();
    }
  }

  // Description / Catatan
  if (payload.description !== undefined) {
    if (typeof payload.description !== 'string') {
      errors.push('Catatan (description) harus berupa teks.');
    } else if (payload.description.trim().length > 500) {
      errors.push('Catatan maksimal 500 karakter.');
    } else {
      sanitized.description = payload.description.trim();
    }
  } else if (!isPartial) {
    sanitized.description = '';
  }

  // Category
  if (payload.category !== undefined) {
    const cat = String(payload.category).toLowerCase().trim();
    if (!ALLOWED_CATEGORIES.includes(cat)) {
      errors.push(`Kategori harus salah satu dari: ${ALLOWED_CATEGORIES.join(', ')}.`);
    } else {
      sanitized.category = cat;
    }
  } else if (!isPartial) {
    sanitized.category = 'kuliah';
  }

  // Priority / isUrgent
  if (payload.isUrgent !== undefined) {
    if (typeof payload.isUrgent !== 'boolean') {
      errors.push('Status prioritas (isUrgent) harus berupa boolean.');
    } else {
      sanitized.isUrgent = payload.isUrgent;
    }
  } else if (!isPartial) {
    sanitized.isUrgent = false;
  }

  // Completed status
  if (payload.completed !== undefined) {
    if (typeof payload.completed !== 'boolean') {
      errors.push('Status selesai (completed) harus berupa boolean.');
    } else {
      sanitized.completed = payload.completed;
    }
  } else if (!isPartial) {
    sanitized.completed = false;
  }

  // Due Date (YYYY-MM-DD atau string kosong)
  if (payload.dueDate !== undefined) {
    const dateVal = payload.dueDate === null ? '' : String(payload.dueDate).trim();
    if (dateVal !== '' && !DATE_REGEX.test(dateVal)) {
      errors.push('Format tanggal (dueDate) harus YYYY-MM-DD.');
    } else {
      sanitized.dueDate = dateVal;
    }
  } else if (!isPartial) {
    sanitized.dueDate = '';
  }

  // Due Time (HH:MM atau string kosong)
  if (payload.dueTime !== undefined) {
    const timeVal = payload.dueTime === null ? '' : String(payload.dueTime).trim();
    if (timeVal !== '' && !TIME_REGEX.test(timeVal)) {
      errors.push('Format waktu (dueTime) harus HH:MM.');
    } else {
      sanitized.dueTime = timeVal;
    }
  } else if (!isPartial) {
    sanitized.dueTime = '';
  }

  return { errors, sanitized };
}

export { ALLOWED_CATEGORIES };
