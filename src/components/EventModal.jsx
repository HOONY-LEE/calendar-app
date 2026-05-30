import { useState, useEffect, useRef } from 'react';
import { COLORS, EVENT_COLORS, formatSelectedDate } from '../utils';

export default function EventModal({ open, event, selectedDate, onSave, onDelete, onClose }) {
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
      className={`fixed inset-0 z-50 flex items-center justify-center transition-opacity duration-200
        ${open ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
      onClick={(e) => e.target === e.currentTarget && onClose()}
    >
      <div className="absolute inset-0 bg-black/30 dark:bg-black/50" />
      <div
        className={`relative bg-white dark:bg-[#1C1C1E] rounded-xl p-5 w-full max-w-[380px] mx-4
          shadow-2xl transition-all duration-250
          ${open ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}
      >
        <div className="flex items-center justify-between mb-1">
          <h3 className="text-[15px] font-semibold">{event ? '일정 수정' : '새 일정'}</h3>
          <button
            onClick={onClose}
            className="p-1 -mr-1 text-gray-400 dark:text-gray-500
              hover:text-gray-600 dark:hover:text-gray-300 cursor-pointer"
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
              <path d="M5 5L15 15M15 5L5 15" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {selectedDate && (
          <p className="text-[12px] text-gray-400 dark:text-gray-500 mb-4">
            {formatSelectedDate(selectedDate)}
          </p>
        )}

        <form onSubmit={handleSubmit}>
          <input
            ref={inputRef}
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="일정 제목"
            required
            className="w-full px-3 py-2.5 bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10
              rounded-lg text-[14px] text-gray-900 dark:text-gray-100 outline-none mb-3
              focus:border-blue-500 dark:focus:border-blue-400 transition-colors
              placeholder:text-gray-400 dark:placeholder:text-gray-500"
          />
          <input
            type="time"
            value={time}
            onChange={(e) => setTime(e.target.value)}
            className="w-full px-3 py-2.5 bg-gray-50 dark:bg-black/20 border border-gray-200 dark:border-white/10
              rounded-lg text-[14px] text-gray-900 dark:text-gray-100 outline-none mb-4
              focus:border-blue-500 dark:focus:border-blue-400 transition-colors"
          />
          <div className="flex gap-2 mb-5">
            {COLORS.map((c) => {
              const ec = EVENT_COLORS[c];
              return (
                <button
                  key={c}
                  type="button"
                  onClick={() => setColor(c)}
                  className={`w-6 h-6 rounded-full cursor-pointer transition-all
                    ${color === c ? 'ring-2 ring-offset-2 ring-offset-white dark:ring-offset-[#1C1C1E] scale-110' : ''}`}
                  style={{ background: c, ringColor: c }}
                />
              );
            })}
          </div>
          <div className="flex gap-2">
            {event && (
              <button
                type="button"
                onClick={onDelete}
                className="flex-1 py-2.5 border border-gray-200 dark:border-white/10 rounded-lg
                  text-[13px] font-medium text-red-500 cursor-pointer transition-all
                  hover:bg-red-500/5 active:scale-[0.98]"
              >
                삭제
              </button>
            )}
            <button
              type="submit"
              className={`py-2.5 bg-blue-500 rounded-lg text-[13px] font-semibold text-white
                cursor-pointer transition-all hover:bg-blue-600 active:scale-[0.98]
                ${event ? 'flex-[2]' : 'w-full'}`}
            >
              저장
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
