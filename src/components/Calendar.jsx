import { dateKey, formatDateLabel, formatTime, getCalendarDays, EVENT_COLORS } from '../utils';

const WEEKDAYS = ['월', '화', '수', '목', '금', '토', '일'];

export default function Calendar({ currentDate, selectedDate, events, onSelectDate, onEditEvent }) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const days = getCalendarDays(year, month);
  const todayKey = dateKey(new Date());
  const weeks = [];
  for (let i = 0; i < days.length; i += 7) {
    weeks.push(days.slice(i, i + 7));
  }

  return (
    <div className="flex-1 flex flex-col min-h-0 overflow-hidden">
      {/* Weekday headers */}
      <div className="grid grid-cols-7 border-b border-gray-200 dark:border-[#38383A] shrink-0">
        {WEEKDAYS.map((d, i) => (
          <div
            key={d}
            className={`text-center text-[13px] font-medium py-1.5
              ${i >= 5 ? 'text-gray-400 dark:text-gray-500' : 'text-gray-500 dark:text-gray-400'}`}
          >
            {d}
          </div>
        ))}
      </div>

      {/* Calendar grid */}
      <div
        className="flex-1 grid min-h-0"
        style={{ gridTemplateRows: `repeat(${weeks.length}, minmax(0, 1fr))` }}
      >
        {weeks.map((week, wi) => (
          <div
            key={wi}
            className="grid grid-cols-7 border-b border-gray-100 dark:border-[#2C2C2E] last:border-b-0 min-h-0"
          >
            {week.map(({ date, otherMonth }, di) => {
              const key = dateKey(date);
              const isToday = key === todayKey;
              const dayEvents = events[key] || [];
              const sorted = [...dayEvents].sort((a, b) => {
                if (!a.time && b.time) return -1;
                if (a.time && !b.time) return 1;
                if (!a.time && !b.time) return 0;
                return a.time.localeCompare(b.time);
              });

              return (
                <div
                  key={di}
                  onClick={() => onSelectDate(date)}
                  className={`border-r border-gray-100 dark:border-[#2C2C2E] last:border-r-0
                    cursor-pointer hover:bg-gray-50/50 dark:hover:bg-white/[0.02] transition-colors
                    flex flex-col min-h-0 overflow-hidden pt-1`}
                >
                  {/* Date label */}
                  <div className={`text-right pr-1.5 pl-1 mb-0.5 shrink-0 ${otherMonth ? 'opacity-35' : ''}`}>
                    {isToday ? (
                      <span className="bg-red-500 text-white min-w-[24px] h-[24px] px-1.5 rounded-full
                        text-[12px] font-semibold inline-flex items-center justify-center">
                        {formatDateLabel(date)}
                      </span>
                    ) : (
                      <span className="text-[13px] text-gray-700 dark:text-gray-300">
                        {formatDateLabel(date)}
                      </span>
                    )}
                  </div>

                  {/* Events */}
                  <div className={`flex flex-col gap-px px-0.5 overflow-hidden min-h-0 ${otherMonth ? 'opacity-35' : ''}`}>
                    {sorted.slice(0, 3).map((event, ei) => {
                      const colors = EVENT_COLORS[event.color] || EVENT_COLORS['#FF3B30'];
                      const isAllDay = !event.time;

                      if (isAllDay) {
                        return (
                          <button
                            key={ei}
                            onClick={(e) => { e.stopPropagation(); onEditEvent(key, dayEvents.indexOf(event)); }}
                            className="flex items-center gap-1 px-1 py-[1px] rounded text-left w-full shrink-0
                              cursor-pointer hover:opacity-80 transition-opacity"
                            style={{ background: colors.bg }}
                          >
                            <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: colors.dot }} />
                            <span className="text-[11px] font-medium truncate" style={{ color: colors.text }}>
                              {event.title}
                            </span>
                          </button>
                        );
                      }

                      return (
                        <button
                          key={ei}
                          onClick={(e) => { e.stopPropagation(); onEditEvent(key, dayEvents.indexOf(event)); }}
                          className="flex items-center gap-1 px-1 py-[1px] rounded text-left w-full shrink-0
                            cursor-pointer hover:bg-gray-100 dark:hover:bg-white/5 transition-colors"
                        >
                          <span className="w-1.5 h-1.5 rounded-full shrink-0" style={{ background: colors.dot }} />
                          <span className="text-[11px] text-gray-800 dark:text-gray-200 truncate flex-1 min-w-0">
                            {event.title}
                          </span>
                          <span className="text-[10px] text-gray-400 dark:text-gray-500 shrink-0 whitespace-nowrap">
                            {formatTime(event.time)}
                          </span>
                        </button>
                      );
                    })}
                    {sorted.length > 3 && (
                      <span className="text-[10px] text-gray-400 dark:text-gray-500 px-1 shrink-0">
                        +{sorted.length - 3}개 더보기
                      </span>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        ))}
      </div>
    </div>
  );
}
