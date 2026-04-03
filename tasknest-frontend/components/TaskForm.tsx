'use client';

import { useState } from 'react';

interface Props {
  boardId: string;
  onCreate: (title: string, description?: string) => Promise<void>;
}

export default function TaskForm({ boardId, onCreate }: Props) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [isOpen, setIsOpen] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title.trim()) return;
    await onCreate(title, description);
    setTitle('');
    setDescription('');
    setIsOpen(false);
  };

  if (!isOpen) {
    return (
      <button
        onClick={() => setIsOpen(true)}
        className="mt-4 px-5 py-2.5 rounded-2xl font-medium text-[#1A237E] border-2 border-dashed border-[#FFD700]/30 hover:border-[#00AFCA] hover:bg-[#00AFCA]/5 transition-all w-full text-sm"
      >
        ➕ Жаңа тапсырма қосу
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="mt-4 glass-card p-5">
      <h3 className="font-semibold text-[#1A237E] mb-3 text-sm column-header">Жаңа тапсырма</h3>
      <input
        type="text"
        placeholder="Тапсырма атауы"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        className="input-steppe text-sm mb-2"
        required
        autoFocus
      />
      <textarea
        placeholder="Сипаттама (міндетті емес)"
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        className="input-steppe text-sm mb-3 resize-none"
        rows={2}
      />
      <div className="flex gap-2">
        <button
          type="submit"
          className="btn-blue text-sm"
        >
          Қосу
        </button>
        <button
          type="button"
          onClick={() => setIsOpen(false)}
          className="px-5 py-2 rounded-full font-medium text-[#546E7A] text-sm hover:bg-[#1A237E]/5 transition-all"
        >
          Бас тарту
        </button>
      </div>
    </form>
  );
}
