import { useState, useCallback } from 'react';

function loadEvents() {
  return JSON.parse(localStorage.getItem('calendar-events') || '{}');
}

export function useEvents() {
  const [events, setEvents] = useState(loadEvents);

  const save = useCallback((next) => {
    setEvents(next);
    localStorage.setItem('calendar-events', JSON.stringify(next));
  }, []);

  const addEvent = useCallback((dateKey, event) => {
    save(prev => {
      const list = [...(prev[dateKey] || []), event];
      return { ...prev, [dateKey]: list };
    });
  }, [save]);

  const updateEvent = useCallback((dateKey, index, event) => {
    save(prev => {
      const list = [...(prev[dateKey] || [])];
      list[index] = event;
      return { ...prev, [dateKey]: list };
    });
  }, [save]);

  const deleteEvent = useCallback((dateKey, index) => {
    save(prev => {
      const list = [...(prev[dateKey] || [])];
      list.splice(index, 1);
      const next = { ...prev };
      if (list.length === 0) delete next[dateKey];
      else next[dateKey] = list;
      return next;
    });
  }, [save]);

  return { events, addEvent, updateEvent, deleteEvent };
}
