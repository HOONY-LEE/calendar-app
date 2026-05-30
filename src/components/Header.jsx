import { formatMonth } from '../utils';

export default function Header({ currentDate, onPrev, onNext, onToday, onAdd, dark, onToggleTheme }) {
  return (
    <div className="flex-shrink-0">
      {/* Top toolbar */}
      <div className="flex items-center justify-between px-4 py-2 border-b border-gray-200 dark:border-[#38383A]">
        <div className="flex items-center gap-3">
          <button className="p-1 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white cursor-pointer">
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <rect x="2" y="4" width="16" height="13" rx="2" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M2 8H18" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M6 2V5M14 2V5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
          <button
            onClick={onToggleTheme}
            className="p-1 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white cursor-pointer"
            aria-label="테마 변경"
          >
            {dark ? (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <path d="M17.39 11.39A7.5 7.5 0 118.61 2.61 5.5 5.5 0 0017.39 11.39z"
                  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            ) : (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
                <circle cx="10" cy="10" r="4" stroke="currentColor" strokeWidth="1.5"/>
                <path d="M10 2V4M10 16V18M18 10H16M4 10H2M15.66 4.34L14.24 5.76M5.76 14.24L4.34 15.66M15.66 15.66L14.24 14.24M5.76 5.76L4.34 4.34"
                  stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            )}
          </button>
          <button
            onClick={onAdd}
            className="p-1 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white cursor-pointer"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="8" stroke="currentColor" strokeWidth="1.5"/>
              <path d="M10 6V14M6 10H14" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        {/* View switcher */}
        <div className="flex bg-gray-100 dark:bg-[#2C2C2E] rounded-lg p-0.5">
          {['일', '주', '월', '년'].map((v) => (
            <button
              key={v}
              className={`px-3.5 py-1 text-[13px] font-medium rounded-md cursor-pointer transition-all
                ${v === '월'
                  ? 'bg-white dark:bg-[#48484A] text-gray-900 dark:text-white shadow-sm'
                  : 'text-gray-500 dark:text-gray-400 hover:text-gray-700 dark:hover:text-gray-300'
                }`}
            >
              {v}
            </button>
          ))}
        </div>

        <button className="p-1 text-gray-500 dark:text-gray-400 hover:text-gray-900 dark:hover:text-white cursor-pointer">
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
            <circle cx="9" cy="9" r="6" stroke="currentColor" strokeWidth="1.5"/>
            <path d="M13.5 13.5L17 17" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </button>
      </div>

      {/* Month title + navigation */}
      <div className="flex items-center justify-between px-4 py-3">
        <h1 className="text-[22px] font-bold tracking-tight">
          {formatMonth(currentDate)}
        </h1>
        <div className="flex items-center gap-2">
          <button
            onClick={onPrev}
            className="p-1.5 text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 cursor-pointer transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
              <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <button
            onClick={onToday}
            className="border border-gray-300 dark:border-gray-600 text-gray-700 dark:text-gray-300
              text-[13px] font-medium px-3 py-1 rounded-md cursor-pointer transition-all
              hover:bg-gray-50 dark:hover:bg-white/5 active:scale-95"
          >
            오늘
          </button>
          <button
            onClick={onNext}
            className="p-1.5 text-gray-400 dark:text-gray-500 hover:text-gray-700 dark:hover:text-gray-300 cursor-pointer transition-colors"
          >
            <svg width="18" height="18" viewBox="0 0 20 20" fill="none">
              <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </div>
  );
}
