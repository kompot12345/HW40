import Link from 'next/link';
import { Board } from '@/types';

interface Props {
  board: Board;
  isAdmin: boolean;
  onDelete: (id: string) => void;
}

export default function BoardCard({ board, isAdmin, onDelete }: Props) {
  return (
    <div className="group relative glass-card overflow-hidden">
      {/* Top accent stripe */}
      <div className="ornament-divider" />

      <div className="p-5">
        <Link href={`/boards/${board.id}`} className="block">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-lg font-bold text-[#1A237E] group-hover:text-[#00AFCA] transition-colors column-header">
                {board.title}
              </h2>
              <p className="text-xs text-[#546E7A] mt-1">
                {board.tasks?.length || 0} тапсырма
              </p>
            </div>
            <span className="text-2xl opacity-30 group-hover:opacity-80 transition-opacity">📋</span>
          </div>
        </Link>

        {isAdmin && (
          <button
            onClick={(e) => {
              e.stopPropagation();
              onDelete(board.id);
            }}
            className="mt-3 text-xs text-red-400 hover:text-red-600 hover:bg-red-50 px-3 py-1 rounded-full border border-red-200/40 transition-all"
          >
            🗑️ Жою
          </button>
        )}
      </div>
    </div>
  );
}
