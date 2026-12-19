const MONTHS_ID = [
  'Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun',
  'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des',
];

const DAYS_ID = [
  'Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu',
];

/**
 * Mengembalikan sapaan berdasarkan jam lokal saat ini.
 */
export function getTimeGreeting(date = new Date()) {
  const hour = date.getHours();
  if (hour >= 4 && hour < 11) return 'Selamat Pagi';
  if (hour >= 11 && hour < 15) return 'Selamat Siang';
  if (hour >= 15 && hour < 18) return 'Selamat Sore';
  return 'Selamat Malam';
}

/**
 * Memformat tanggal lengkap hari ini untuk ditampilkan di Header.
 */
export function formatFullDateId(date = new Date()) {
  const dayName = DAYS_ID[date.getDay()];
  const dayNum = date.getDate();
  const monthName = MONTHS_ID[date.getMonth()];
  const year = date.getFullYear();
  return `${dayName}, ${dayNum} ${monthName} ${year}`;
}

/**
 * Mengecek apakah jadwal sudah lewat dari waktu sekarang.
 */
export function isTaskOverdue(dueDate, dueTime, completed) {
  if (!dueDate || completed) return false;
  const targetIso = dueTime ? `${dueDate}T${dueTime}:00` : `${dueDate}T23:59:59`;
  const targetTime = new Date(targetIso).getTime();
  if (Number.isNaN(targetTime)) return false;
  return targetTime < Date.now();
}

/**
 * Memformat tanggal & jam tenggat menjadi label ringkas berbahasa Indonesia.
 */
export function formatScheduleLabel(dueDate, dueTime) {
  if (!dueDate) return dueTime ? `Pukul ${dueTime}` : '';

  const [yearStr, monthStr, dayStr] = dueDate.split('-');
  const year = Number(yearStr);
  const month = Number(monthStr) - 1;
  const day = Number(dayStr);

  if (Number.isNaN(year) || Number.isNaN(month) || Number.isNaN(day)) {
    return dueDate;
  }

  const now = new Date();
  const todayStart = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const targetStart = new Date(year, month, day).getTime();
  const diffDays = Math.round((targetStart - todayStart) / (1000 * 60 * 60 * 24));

  let datePart = `${day} ${MONTHS_ID[month]} ${year}`;
  if (diffDays === 0) datePart = 'Hari ini';
  else if (diffDays === 1) datePart = 'Besok';
  else if (diffDays === -1) datePart = 'Kemarin';

  return dueTime ? `${datePart} • ${dueTime}` : datePart;
}

/**
 * Mengonversi dueDate & dueTime menjadi nilai numerik untuk pengurutan jadwal.
 */
export function getScheduleTimestamp(task) {
  if (!task.dueDate) return Number.MAX_SAFE_INTEGER;
  const iso = task.dueTime ? `${task.dueDate}T${task.dueTime}:00` : `${task.dueDate}T23:59:59`;
  const time = new Date(iso).getTime();
  return Number.isNaN(time) ? Number.MAX_SAFE_INTEGER : time;
}
