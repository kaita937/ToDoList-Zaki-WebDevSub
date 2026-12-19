import { CATEGORY_MAP } from '../constants/taskConstants';
import { formatScheduleLabel, isTaskOverdue } from '../utils/dateUtils';

export default function TaskItem({
  task,
  onToggleStatus,
  onToggleUrgent,
  onEdit,
  onDelete,
}) {
  const categoryInfo = CATEGORY_MAP[task.category] || CATEGORY_MAP.pribadi;
  const scheduleLabel = formatScheduleLabel(task.dueDate, task.dueTime);
  const overdue = isTaskOverdue(task.dueDate, task.dueTime, task.completed);

  return (
    <li>
      <article
        className={`group flex flex-col sm:flex-row sm:items-start justify-between gap-3 p-4 rounded-xl brutalist-border transition-all ${
          task.completed
            ? 'bg-surface-container-low opacity-75'
            : task.isUrgent
              ? 'bg-error-container/60 brutalist-shadow'
              : 'bg-surface brutalist-shadow hover:-translate-y-0.5'
        }`}
      >
        <div className="flex items-start gap-3 flex-1 min-w-0">
          <button
            type="button"
            onClick={() => onToggleStatus(task.id)}
            aria-label={
              task.completed
                ? `Tandai "${task.title}" belum selesai`
                : `Tandai "${task.title}" selesai`
            }
            className={`mt-0.5 w-6 h-6 shrink-0 rounded-md border-2 border-on-surface flex items-center justify-center transition-colors cursor-pointer ${
              task.completed
                ? 'bg-secondary text-on-secondary'
                : 'bg-surface-container-lowest hover:bg-secondary-container'
            }`}
          >
            {task.completed && (
              <span
                className="material-symbols-outlined"
                style={{ fontSize: '16px', fontWeight: 700 }}
              >
                check
              </span>
            )}
          </button>

          <div className="flex-1 min-w-0">
            <div className="flex flex-wrap items-center gap-1.5 mb-1">
              <span
                className={`inline-flex items-center gap-1 text-[11px] font-bold uppercase px-2 py-0.5 rounded-full border border-on-surface ${categoryInfo.badgeClass}`}
              >
                <span
                  className="material-symbols-outlined"
                  style={{ fontSize: '13px' }}
                >
                  {categoryInfo.icon}
                </span>
                {categoryInfo.label}
              </span>

              {task.isUrgent && !task.completed && (
                <span className="inline-flex items-center gap-0.5 bg-primary text-on-primary text-[11px] px-2 py-0.5 rounded-full border border-on-surface uppercase font-bold tracking-wide">
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: '13px' }}
                  >
                    priority_high
                  </span>
                  Urgent
                </span>
              )}

              {scheduleLabel && (
                <span
                  className={`inline-flex items-center gap-1 text-[11px] font-semibold px-2 py-0.5 rounded-full border border-on-surface ${
                    overdue
                      ? 'bg-primary text-on-primary font-bold'
                      : 'bg-surface-container-lowest text-on-surface'
                  }`}
                >
                  <span
                    className="material-symbols-outlined"
                    style={{ fontSize: '13px' }}
                  >
                    {overdue ? 'warning' : 'schedule'}
                  </span>
                  {overdue ? `Terlambat • ${scheduleLabel}` : scheduleLabel}
                </span>
              )}
            </div>

            <h3
              className={`font-body-md text-base break-words ${
                task.completed
                  ? 'line-through text-on-surface-variant'
                  : 'text-on-surface font-bold'
              }`}
            >
              {task.title}
            </h3>

            {task.description && (
              <p
                className={`text-sm mt-1 break-words ${
                  task.completed
                    ? 'line-through text-on-surface-variant/80'
                    : 'text-on-surface-variant'
                }`}
              >
                {task.description}
              </p>
            )}
          </div>
        </div>

        {/* Tombol aksi selalu tampil di mobile dan makin tegas saat hover di desktop */}
        <div className="flex items-center justify-end gap-1.5 sm:shrink-0 pt-2 sm:pt-0 border-t sm:border-t-0 border-on-surface/15">
          <button
            type="button"
            onClick={() => onToggleUrgent(task.id)}
            title={task.isUrgent ? 'Matikan status Urgent' : 'Tandai sebagai Urgent'}
            aria-label={task.isUrgent ? 'Matikan status Urgent' : 'Tandai sebagai Urgent'}
            className={`w-9 h-9 rounded-lg border-2 border-on-surface flex items-center justify-center transition-colors cursor-pointer ${
              task.isUrgent
                ? 'bg-primary text-on-primary'
                : 'bg-surface-container-lowest text-on-surface hover:bg-primary-fixed'
            }`}
          >
            <span
              className="material-symbols-outlined"
              style={{
                fontSize: '18px',
                fontVariationSettings: task.isUrgent ? '"FILL" 1' : '"FILL" 0',
              }}
            >
              flag
            </span>
          </button>

          <button
            type="button"
            onClick={() => onEdit(task)}
            title="Edit jadwal"
            aria-label={`Edit jadwal "${task.title}"`}
            className="w-9 h-9 rounded-lg border-2 border-on-surface bg-surface-container-lowest text-on-surface hover:bg-secondary-container flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
              edit
            </span>
          </button>

          <button
            type="button"
            onClick={() => onDelete(task.id)}
            title="Hapus jadwal"
            aria-label={`Hapus jadwal "${task.title}"`}
            className="w-9 h-9 rounded-lg border-2 border-on-surface bg-surface-container-lowest text-on-surface hover:bg-error hover:text-on-error flex items-center justify-center transition-colors cursor-pointer"
          >
            <span className="material-symbols-outlined" style={{ fontSize: '18px' }}>
              delete
            </span>
          </button>
        </div>
      </article>
    </li>
  );
}
