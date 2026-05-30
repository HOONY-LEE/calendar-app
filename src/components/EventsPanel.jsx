import { formatSelectedDate, formatTime } from '../utils';

export default function EventsPanel({ selectedDate, events, onAdd, onEdit }) {
  const sorted = [...events].sort((a, b) => {
    if (!a.time) return -1;
    if (!b.time) return 1;
    return a.time.localeCompare(b.time);
  });

  return (
    <div className="bg-white dark:bg-[#1C1C1E] rounded-2xl p-5 shadow-sm dark:shadow-none transition-colors">
      <h2 className="text-[17px] font-semibold tracking-tight mb-4">
        {formatSelectedDate(selectedDate)}
      </h2>

      <div className="flex flex-col gap-2">
        {events.length === 0 ? (
          <p className="text-center text-gray-400 dark:text-gray-500 text-sm py-6">
            일정이 없습니다
          </p>
        ) : (
          sorted.map((event, i) => {
            const originalIndex = events.indexOf(event);
            return (
              <button
                key={i}
                onClick={() => onEdit(originalIndex)}
                className="flex items-center gap-3 p-3 bg-gray-50 dark:bg-black/30 rounded-[10px]
                  cursor-pointer transition-all hover:translate-x-[2px] hover:opacity-85
                  active:scale-[0.98] text-left w-full"
              >
                <div className="w-1 h-8 rounded-sm shrink-0" style={{ background: event.color }} />
                <div className="flex-1 min-w-0">
                  <div className="text-[15px] font-medium truncate">{event.title}</div>
                  <div className="text-[13px] text-gray-500 dark:text-gray-400 mt-0.5">
                    {formatTime(event.time)}
                  </div>
                </div>
              </button>
            );
          })
        )}
      </div>

      <button
        onClick={onAdd}
        className="flex items-center justify-center gap-1.5 w-full mt-4 py-3 bg-blue-500 dark:bg-blue-600
          text-white rounded-[10px] text-[15px] font-semibold cursor-pointer
          transition-all hover:opacity-90 active:scale-[0.98]"
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
          <path d="M10 4V16M4 10H16" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
        </svg>
        일정 추가
      </button>
    </div>
  );
}
