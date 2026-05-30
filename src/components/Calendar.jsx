import { dateKey, getCalendarDays } from '../utils';

const WEEKDAYS = ['일', '월', '화', '수', '목', '금', '토'];

export default function Calendar({ currentDate, selectedDate, events, onSelectDate }) {
  const year = currentDate.getFullYear();
  const month = currentDate.getMonth();
  const days = getCalendarDays(year, month);
  const todayKey = dateKey(new Date());
  const selectedKey = dateKey(selectedDate);

  return (
    <div className="bg-white dark:bg-[#1C1C1E] rounded-2xl p-4 md:p-5 shadow-sm dark:shadow-none transition-colors">
      <div className="grid grid-cols-7 mb-2">
        {WEEKDAYS.map((d, i) => (
          <div
            key={d}
            className={`text-center text-[13px] font-medium py-2
              ${i === 0 ? 'text-red-500/70' : i === 6 ? 'text-blue-500/70' : 'text-gray-400 dark:text-gray-500'}`}
          >
            {d}
          </div>
        ))}
      </div>
      <div className="grid grid-cols-7 gap-[2px]">
        {days.map(({ date, otherMonth }, i) => {
          const key = dateKey(date);
          const dayOfWeek = date.getDay();
          const isToday = key === todayKey;
          const isSelected = key === selectedKey;
          const dayEvents = events[key] || [];

          return (
            <button
              key={i}
              onClick={() => onSelectDate(date)}
              className={`aspect-square flex flex-col items-center justify-center rounded-xl cursor-pointer
                transition-all active:scale-[0.93] gap-[3px]
                ${otherMonth ? 'opacity-30' : ''}
                ${isSelected && !isToday ? 'bg-blue-500/10 dark:bg-blue-500/15' : 'hover:bg-gray-100 dark:hover:bg-white/5'}
                ${!otherMonth && dayOfWeek === 0 ? 'text-red-500 dark:text-red-400' : ''}
                ${!otherMonth && dayOfWeek === 6 ? 'text-blue-500 dark:text-blue-400' : ''}
                ${otherMonth && dayOfWeek === 0 ? 'text-red-500' : ''}
                ${otherMonth && dayOfWeek === 6 ? 'text-blue-500' : ''}
              `}
            >
              <span
                className={`text-[15px] leading-none
                  ${isToday
                    ? 'bg-blue-500 text-white w-8 h-8 flex items-center justify-center rounded-full font-semibold'
                    : ''
                  }`}
              >
                {date.getDate()}
              </span>
              <div className="flex gap-[3px] h-[5px]">
                {dayEvents.slice(0, 3).map((e, j) => (
                  <div key={j} className="w-[5px] h-[5px] rounded-full" style={{ background: e.color }} />
                ))}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
