import { useState, useEffect, useRef } from 'react';
import { COLORS } from '../utils';

export default function EventModal({ open, event, onSave, onDelete, onClose }) {
  const [title, setTitle] = useState('');
  const [time, setTime] = useState('');
  const [color, setColor] = useState(COLORS[0]);
  const inputRef = useRef(null);

  useEffect(() => {
    if (open) {
      setTitle(event?.title || '');
      setTime(event?.time || '');
      setColor(event?.color || COLORS[0]);
      setTimeout(() => inputRef.current?.focus(), 300);
    }
  }, [open, event]);

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;
    onSave({ title: title.trim(), time, color });
  };

  return (
    <div
      className={`fixed inset-0 z-50 flex items-end md:items-center justify-center transition-opacity duration-250
        ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="absolute inset-0 bg-black/40" />
      <div
        className={`relative bg-white dark:bg-[#1C1C1E] rounded-t-[20px] md:rounded-[20px] p-6 w-full max-w-[480px] md:max-w-[420px]
          transition-transform duration-300 ease-[cubic-bezier(0.32,0.72,0,1)]
          ${open ? 'translate-y-0 md:scale-100' : 'translate-y-full md:translate-y-5 md:scale-[0.97]'}`}
      >
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-bold">{event ? '일정 수정' : '새 일정'}</h3>
          <button
            onClick={onClose}
            className="p-2 rounded-full bg-gray-100 dark:bg-white/10 text-gray-500 dark:text-gray-400
              hover:bg-gray-200 dark:hover:bg-white/15 transition-colors cursor-pointer"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <input
              ref={inputRef}
              type="text"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="일정 제목"
              required
              className="w-full px-4 py-3.5 bg-gray-50 dark:bg-black/30 border-[1.5px] border-gray-200 dark:border-white/10
                rounded-[10px] text-base text-gray-900 dark:text-gray-100 outline-none
                focus:border-blue-500 dark:focus:border-blue-400 transition-colors
                placeholder:text-gray-400 dark:placeholder:text-gray-500"
            />
          </div>
          <div className="mb-4">
            <input
              type="time"
              value={time}
              onChange={(e) => setTime(e.target.value)}
              className="w-full px-4 py-3.5 bg-gray-50 dark:bg-black/30 border-[1.5px] border-gray-200 dark:border-white/10
                rounded-[10px] text-base text-gray-900 dark:text-gray-100 outline-none
                focus:border-blue-500 dark:focus:border-blue-400 transition-colors"
            />
          </div>
          <div className="flex gap-2.5 mb-6">
            {COLORS.map((c) => (
              <button
                key={c}
                type="button"
                onClick={() => setColor(c)}
                className={`w-7 h-7 rounded-full border-[2.5px] cursor-pointer transition-all
                  ${color === c ? 'border-gray-800 dark:border-white scale-115' : 'border-transparent'}`}
                style={{ background: c }}
              />
            ))}
          </div>
          <div className="flex gap-2.5">
            {event && (
              <button
                type="button"
                onClick={onDelete}
                className="flex-1 py-3.5 border-[1.5px] border-gray-200 dark:border-white/10 rounded-[10px]
                  text-[15px] font-semibold text-red-500 cursor-pointer transition-all
                  hover:bg-red-500/8 hover:border-red-500 active:scale-[0.98]"
              >
                삭제
              </button>
            )}
            <button
              type="submit"
              className={`py-3.5 bg-blue-500 rounded-[10px] text-[15px] font-semibold text-white
                cursor-pointer transition-all hover:opacity-90 active:scale-[0.98]
                ${event ? 'flex-2' : 'w-full'}`}
            >
              저장
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
