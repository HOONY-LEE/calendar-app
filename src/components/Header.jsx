import { formatMonth } from '../utils';

export default function Header({ currentDate, onPrev, onNext, onToday, dark, onToggleTheme }) {
  return (
    <header className="flex items-center justify-between px-1 pb-5 pt-3 md:col-span-2 md:pt-2 md:pb-3">
      <div className="flex items-center gap-2">
        <h1 className="text-[22px] md:text-[26px] font-bold tracking-tight">
          {formatMonth(currentDate)}
        </h1>
        <div className="flex gap-0.5">
          <button
            onClick={onPrev}
            className="p-1.5 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5
              hover:text-gray-900 dark:hover:text-white transition-all active:scale-[0.92] cursor-pointer"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M12.5 15L7.5 10L12.5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <button
            onClick={onNext}
            className="p-1.5 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-white/5
              hover:text-gray-900 dark:hover:text-white transition-all active:scale-[0.92] cursor-pointer"
          >
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M7.5 15L12.5 10L7.5 5" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <button
          onClick={onToday}
          className="border-[1.5px] border-gray-200 dark:border-gray-600 text-blue-500 dark:text-blue-400
            text-[13px] font-semibold px-3.5 py-1.5 rounded-full cursor-pointer transition-all
            hover:bg-blue-500/10 hover:border-blue-500 dark:hover:border-blue-400 active:scale-[0.95]"
        >
          오늘
        </button>
        <button
          onClick={onToggleTheme}
          className="p-2 rounded-[10px] text-gray-500 dark:text-gray-400
            hover:bg-gray-100 dark:hover:bg-white/5 hover:text-gray-900 dark:hover:text-white
            transition-all active:scale-[0.9] cursor-pointer"
        >
          {dark ? (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <path d="M17.39 11.39A7.5 7.5 0 118.61 2.61 5.5 5.5 0 0017.39 11.39z"
                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          ) : (
            <svg width="20" height="20" viewBox="0 0 20 20" fill="none">
              <circle cx="10" cy="10" r="4" stroke="currentColor" strokeWidth="1.5" />
              <path d="M10 2V4M10 16V18M18 10H16M4 10H2M15.66 4.34L14.24 5.76M5.76 14.24L4.34 15.66M15.66 15.66L14.24 14.24M5.76 5.76L4.34 4.34"
                stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
            </svg>
          )}
        </button>
      </div>
    </header>
  );
}
