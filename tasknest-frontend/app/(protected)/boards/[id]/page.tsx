'use client';

import { useParams, useRouter } from 'next/navigation';
import { useEffect, useState } from 'react';
import { useAuth } from '@/hooks/useAuth';
import api from '@/lib/api';
import { Board, Task } from '@/types';
import TaskCard from '@/components/TaskCard';
import TaskForm from '@/components/TaskForm';
import Navbar from '@/components/Navbar';

export default function BoardPage() {
  const { id } = useParams();
  const router = useRouter();
  const { user } = useAuth();
  const [board, setBoard] = useState<Board | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);
  const [loading, setLoading] = useState(true);

  const fetchBoard = async () => {
    try {
      const { data } = await api.get(`/boards/${id}`);
      setBoard(data);
      setTasks(data.tasks || []);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchBoard();
  }, [id]);

  const createTask = async (title: string, description?: string) => {
    await api.post('/tasks', { title, description, boardId: id, status: 'todo' });
    fetchBoard();
  };

  const updateTask = async (taskId: string, updates: Partial<Task>) => {
    await api.patch(`/tasks/${taskId}`, updates);
    fetchBoard();
  };

  const deleteTask = async (taskId: string) => {
    await api.delete(`/tasks/${taskId}`);
    fetchBoard();
  };

  const groupedTasks = {
    todo: tasks.filter(t => t.status === 'todo'),
    in_progress: tasks.filter(t => t.status === 'in_progress'),
    done: tasks.filter(t => t.status === 'done'),
  };

  const columnConfig = {
    todo: { title: '📝 Жоспар', color: '#FFD700', gradient: 'from-[#FFD700]/10 to-[#FFD700]/5' },
    in_progress: { title: '⚡ Орындалуда', color: '#00AFCA', gradient: 'from-[#00AFCA]/10 to-[#00AFCA]/5' },
    done: { title: '✅ Дайын', color: '#22c55e', gradient: 'from-green-100/50 to-green-50/30' },
  };

  if (loading) {
    return (
      <div className="min-h-screen steppe-bg flex items-center justify-center">
        <div className="text-center">
          <svg width="64" height="64" viewBox="0 0 64 64" className="mx-auto spin-slow mb-4">
            <circle cx="32" cy="32" r="28" fill="none" stroke="#FFD700" strokeWidth="2" opacity="0.3"/>
            <circle cx="32" cy="32" r="18" fill="none" stroke="#00AFCA" strokeWidth="2"/>
            <circle cx="32" cy="32" r="8" fill="#FFD700" opacity="0.3"/>
          </svg>
          <p className="text-[#546E7A] font-medium">Жүктелуде...</p>
        </div>
      </div>
    );
  }

  if (!board) {
    return (
      <div className="min-h-screen steppe-bg flex items-center justify-center">
        <div className="text-center fade-in-up">
          <div className="text-5xl mb-4 float">🏜️</div>
          <p className="text-[#1A237E]/60 font-medium">Тақта табылмады</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen steppe-bg">
      <Navbar />
      <div className="container mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-6 fade-in-up">
          <button
            onClick={() => router.back()}
            className="mb-4 text-sm text-[#00AFCA] hover:text-[#1A237E] transition-colors font-medium flex items-center gap-1"
          >
            ← Артқа
          </button>
          <div className="flex items-center gap-3 mb-2">
            <span className="text-3xl">📋</span>
            <h1
              className="text-3xl font-bold text-[#1A237E]"
              style={{ fontFamily: 'Playfair Display, serif' }}
            >
              {board.title}
            </h1>
          </div>
          <p className="text-sm text-[#546E7A]">
            Барлығы {tasks.length} тапсырма • {groupedTasks.done.length} дайын
          </p>

          {/* Progress braid */}
          {tasks.length > 0 && (
            <div className="mt-3 bg-[#1A237E]/5 rounded-full overflow-hidden h-2">
              <div
                className="progress-braid h-full"
                style={{ width: `${(groupedTasks.done.length / tasks.length) * 100}%` }}
              />
            </div>
          )}

          <div className="ornament-divider mt-4 rounded-full" />
        </div>

        {/* Task creation */}
        <TaskForm boardId={board.id} onCreate={createTask} />

        {/* Kanban columns */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5 mt-8">
          {(Object.entries(groupedTasks) as [keyof typeof columnConfig, Task[]][]).map(([status, taskList]) => {
            const config = columnConfig[status];
            return (
              <div
                key={status}
                className={`bg-gradient-to-b ${config.gradient} p-4 rounded-2xl border border-white/40 backdrop-blur-sm min-h-[200px]`}
              >
                <div className="flex items-center justify-between mb-4">
                  <h2 className="font-bold text-[#1A237E] column-header">
                    {config.title}
                  </h2>
                  <span
                    className="text-xs font-bold px-2.5 py-1 rounded-full text-white"
                    style={{ backgroundColor: config.color }}
                  >
                    {taskList.length}
                  </span>
                </div>
                {taskList.length === 0 ? (
                  <div className="text-center py-8 text-[#546E7A]/40 text-sm">
                    Тапсырма жоқ
                  </div>
                ) : (
                  taskList.map(task => (
                    <TaskCard
                      key={task.id}
                      task={task}
                      onUpdate={updateTask}
                      onDelete={deleteTask}
                    />
                  ))
                )}
              </div>
            );
          })}
        </div>

        {/* Footer */}
        <div className="mt-12">
          <div className="ornament-divider rounded-full" />
          <p className="text-center text-xs text-[#546E7A]/40 mt-4 font-light">
            TaskNest • Қазақстанда жасалған 🇰🇿
          </p>
        </div>
      </div>
    </div>
  );
}
