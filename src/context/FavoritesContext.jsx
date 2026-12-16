import { createContext, useState } from 'react';
import initialEvents from '../data/events';

export const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [events, setEvents] = useState(initialEvents);

  function toggleFavorite(id) {
    setEvents(
      events.map((event) =>
        event.id === id ? { ...event, isFavorite: !event.isFavorite } : event
      )
    );
  }

  function addEvent(newEvent) {
    const event = {
      ...newEvent,
      id: Date.now(),
      description: '',
      isFavorite: false,
    };
    setEvents([...events, event]);
  }

  return (
    <FavoritesContext.Provider value={{ events, toggleFavorite, addEvent }}>
      {children}
    </FavoritesContext.Provider>
  );
}
