import { useState, useCallback } from 'react';
import { useTheme } from './hooks/useTheme';
import { useEvents } from './hooks/useEvents';
import { dateKey } from './utils';
import Header from './components/Header';
import Calendar from './components/Calendar';
import EventsPanel from './components/EventsPanel';
import EventModal from './components/EventModal';

export default function App() {
  const [dark, toggleTheme] = useTheme();
  const { events, addEvent, updateEvent, deleteEvent } = useEvents();
  const [currentDate, setCurrentDate] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [modalOpen, setModalOpen] = useState(false);
  const [editingIndex, setEditingIndex] = useState(null);

  const selectedKey = dateKey(selectedDate);
  const selectedEvents = events[selectedKey] || [];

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
    setCurrentDate(new Date(date.getFullYear(), date.getMonth(), 1));
  }, []);

  const handleOpenAdd = useCallback(() => {
    setEditingIndex(null);
    setModalOpen(true);
  }, []);

  const handleOpenEdit = useCallback((index) => {
    setEditingIndex(index);
    setModalOpen(true);
  }, []);

  const handleSave = useCallback((event) => {
    if (editingIndex !== null) {
      updateEvent(selectedKey, editingIndex, event);
    } else {
      addEvent(selectedKey, event);
    }
    setModalOpen(false);
  }, [editingIndex, selectedKey, addEvent, updateEvent]);

  const handleDelete = useCallback(() => {
    if (editingIndex !== null) {
      deleteEvent(selectedKey, editingIndex);
    }
    setModalOpen(false);
  }, [editingIndex, selectedKey, deleteEvent]);

  return (
    <div className="max-w-[480px] md:max-w-[900px] lg:max-w-[1040px] mx-auto p-4 md:p-6 lg:p-8
      min-h-dvh md:grid md:grid-cols-[1fr_320px] lg:grid-cols-[1fr_360px] md:gap-4 md:items-start md:content-start">
      <Header
        currentDate={currentDate}
        onPrev={handlePrev}
        onNext={handleNext}
        onToday={handleToday}
        dark={dark}
        onToggleTheme={toggleTheme}
      />
      <Calendar
        currentDate={currentDate}
        selectedDate={selectedDate}
        events={events}
        onSelectDate={handleSelectDate}
      />
      <div className="mt-4 md:mt-0 md:sticky md:top-6">
        <EventsPanel
          selectedDate={selectedDate}
          events={selectedEvents}
          onAdd={handleOpenAdd}
          onEdit={handleOpenEdit}
        />
      </div>
      <EventModal
        open={modalOpen}
        event={editingIndex !== null ? selectedEvents[editingIndex] : null}
        onSave={handleSave}
        onDelete={handleDelete}
        onClose={() => setModalOpen(false)}
      />
    </div>
  );
}
