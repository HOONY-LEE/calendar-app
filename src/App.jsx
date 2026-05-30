import { useState, useCallback } from 'react';
import { useTheme } from './hooks/useTheme';
import { useEvents } from './hooks/useEvents';
import { dateKey } from './utils';
import Header from './components/Header';
import Calendar from './components/Calendar';
import EventModal from './components/EventModal';

export default function App() {
  const [dark, toggleTheme] = useTheme();
  const { events, addEvent, updateEvent, deleteEvent } = useEvents();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [modalOpen, setModalOpen] = useState(false);
  const [editingKey, setEditingKey] = useState(null);
  const [editingIndex, setEditingIndex] = useState(null);

  const handlePrev = useCallback(() => {
    setCurrentDate(d => new Date(d.getFullYear(), d.getMonth() - 1, 1));
  }, []);

  const handleNext = useCallback(() => {
    setCurrentDate(d => new Date(d.getFullYear(), d.getMonth() + 1, 1));
  }, []);

  const handleToday = useCallback(() => {
    setCurrentDate(new Date());
    setSelectedDate(new Date());
  }, []);

  const handleSelectDate = useCallback((date) => {
    setSelectedDate(date);
  }, []);

  const handleOpenAdd = useCallback(() => {
    setEditingKey(null);
    setEditingIndex(null);
    setModalOpen(true);
  }, []);

  const handleEditEvent = useCallback((key, index) => {
    const [y, m, d] = key.split('-').map(Number);
    setSelectedDate(new Date(y, m - 1, d));
    setEditingKey(key);
    setEditingIndex(index);
    setModalOpen(true);
  }, []);

  const handleSave = useCallback((event) => {
    const key = editingKey || dateKey(selectedDate);
    if (editingIndex !== null) {
      updateEvent(key, editingIndex, event);
    } else {
      addEvent(key, event);
    }
    setModalOpen(false);
  }, [editingKey, editingIndex, selectedDate, addEvent, updateEvent]);

  const handleDelete = useCallback(() => {
    if (editingKey && editingIndex !== null) {
      deleteEvent(editingKey, editingIndex);
    }
    setModalOpen(false);
  }, [editingKey, editingIndex, deleteEvent]);

  const editingEvent = editingKey && editingIndex !== null
    ? (events[editingKey] || [])[editingIndex]
    : null;

  return (
    <div className="h-dvh flex flex-col overflow-hidden bg-white dark:bg-[#1C1C1E] text-gray-900 dark:text-gray-100 transition-colors">
      <Header
        currentDate={currentDate}
        onPrev={handlePrev}
        onNext={handleNext}
        onToday={handleToday}
        onAdd={handleOpenAdd}
        dark={dark}
        onToggleTheme={toggleTheme}
      />
      <Calendar
        currentDate={currentDate}
        selectedDate={selectedDate}
        events={events}
        onSelectDate={handleSelectDate}
        onEditEvent={handleEditEvent}
      />
      <EventModal
        open={modalOpen}
        event={editingEvent}
        selectedDate={selectedDate}
        onSave={handleSave}
        onDelete={handleDelete}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
