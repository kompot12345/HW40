import { Task } from '@/types';

interface Props {
  task: Task;
  onUpdate: (id: string, updates: Partial<Task>) => void;
  onDelete: (id: string) => void;
}

const statusConfig = {
  todo: { label: 'Жоспар', borderColor: '#FFD700', bg: 'bg-[#FFD700]/5', badge: 'bg-[#FFD700]/15 text-[#B8860B]' },
  in_progress: { label: 'Орындалуда', borderColor: '#00AFCA', bg: 'bg-[#00AFCA]/5', badge: 'bg-[#00AFCA]/15 text-[#00AFCA]' },
  done: { label: 'Дайын', borderColor: '#22c55e', bg: 'bg-green-50', badge: 'bg-green-100 text-green-700' },
};

export default function TaskCard({ task, onUpdate, onDelete }: Props) {
  const config = statusConfig[task.status] || statusConfig.todo;

  return (
    <div
      className="task-card p-3 mb-3"
      style={{ borderLeftColor: config.borderColor }}
    >
      <div className="flex items-start justify-between gap-2">
        <h3 className="font-semibold text-[#1A237E] text-sm">{task.title}</h3>
        <button
          onClick={() => onDelete(task.id)}
          className="text-red-300 hover:text-red-500 transition-colors text-xs shrink-0"
          title="Жою"
        >
          ✕
        </button>
      </div>
      {task.description && (
        <p className="text-xs text-[#546E7A] mt-1 leading-relaxed">{task.description}</p>
      )}
      <div className="mt-2">
        <select
          value={task.status}
          onChange={(e) => onUpdate(task.id, { status: e.target.value as Task['status'] })}
          className="text-xs px-2 py-1 rounded-lg border border-[#00AFCA]/15 bg-white/70 text-[#1A237E] outline-none focus:border-[#00AFCA] cursor-pointer"
        >
          <option value="todo">📝 Жоспар</option>
          <option value="in_progress">⚡ Орындалуда</option>
          <option value="done">✅ Дайын</option>
        </select>
      </div>
    </div>
  );
}
