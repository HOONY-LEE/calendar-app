export function dateKey(date) {
  const y = date.getFullYear();
  const m = String(date.getMonth() + 1).padStart(2, '0');
  const d = String(date.getDate()).padStart(2, '0');
  return `${y}-${m}-${d}`;
}

export function formatMonth(date) {
  return `${date.getFullYear()}년 ${date.getMonth() + 1}월`;
}

export function formatDateLabel(date) {
  const d = date.getDate();
  if (d === 1) {
    return `${date.getMonth() + 1}월 ${d}일`;
  }
  return `${d}일`;
}

export function formatSelectedDate(date) {
  const days = ['일', '월', '화', '수', '목', '금', '토'];
  return `${date.getMonth() + 1}월 ${date.getDate()}일 ${days[date.getDay()]}요일`;
}

export function formatTime(time) {
  if (!time) return '';
  const [h, m] = time.split(':').map(Number);
  const period = h < 12 ? '오전' : '오후';
  const hour = h === 0 ? 12 : h > 12 ? h - 12 : h;
  if (m === 0) return `${period} ${hour}시`;
  return `${period} ${hour}:${String(m).padStart(2, '0')}`;
}

export function getCalendarDays(year, month) {
  const firstDay = new Date(year, month, 1).getDay();
  const mondayOffset = firstDay === 0 ? 6 : firstDay - 1;
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = [];

  const prevMonthDays = new Date(year, month, 0).getDate();
  for (let i = mondayOffset - 1; i >= 0; i--) {
    days.push({ date: new Date(year, month - 1, prevMonthDays - i), otherMonth: true });
  }
  for (let d = 1; d <= daysInMonth; d++) {
    days.push({ date: new Date(year, month, d), otherMonth: false });
  }
  const minCells = 42;
  const remaining = Math.max(minCells - days.length, days.length % 7 === 0 ? 0 : 7 - (days.length % 7));
  for (let d = 1; d <= remaining; d++) {
    days.push({ date: new Date(year, month + 1, d), otherMonth: true });
  }
  return days;
}

export const COLORS = ['#FF3B30', '#007AFF', '#34C759', '#FF9500', '#AF52DE', '#FF2D55'];

export const EVENT_COLORS = {
  '#FF3B30': { dot: '#FF3B30', bg: 'rgba(255, 59, 48, 0.15)', text: '#D42020' },
  '#007AFF': { dot: '#007AFF', bg: 'rgba(0, 122, 255, 0.15)', text: '#0062CC' },
  '#34C759': { dot: '#34C759', bg: 'rgba(52, 199, 89, 0.15)', text: '#248A3D' },
  '#FF9500': { dot: '#FF9500', bg: 'rgba(255, 149, 0, 0.15)', text: '#C77800' },
  '#AF52DE': { dot: '#AF52DE', bg: 'rgba(175, 82, 222, 0.15)', text: '#8944AB' },
  '#FF2D55': { dot: '#FF2D55', bg: 'rgba(255, 45, 85, 0.15)', text: '#D41F4B' },
};
