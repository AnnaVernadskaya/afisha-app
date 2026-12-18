import { createContext, useState, useCallback } from 'react';
import { Snackbar, Alert } from '@mui/material';
import initialEvents from '../data/events';

export const FavoritesContext = createContext();

export function FavoritesProvider({ children }) {
  const [events, setEvents] = useState(initialEvents);
  const [toastOpen, setToastOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState('');

  const toggleFavorite = useCallback((id, wasFavorite) => {
    setEvents((prevEvents) =>
      prevEvents.map((event) =>
        event.id === id ? { ...event, isFavorite: !event.isFavorite } : event
      )
    );
    setToastMessage(wasFavorite ? 'Убрано из избранного' : 'Добавлено в избранное');
    setToastOpen(true);
  }, []);

  function addEvent(newEvent) {
    const event = {
      ...newEvent,
      id: Date.now(),
      description: '',
      isFavorite: false,
    };
    setEvents([...events, event]);
    setToastMessage('Мероприятие добавлено');
    setToastOpen(true);
  }

  function handleToastClose(event, reason) {
    if (reason === 'clickaway') {
      return;
    }
    setToastOpen(false);
  }

  return (
    <FavoritesContext.Provider value={{ events, toggleFavorite, addEvent }}>
      {children}

      <Snackbar
        open={toastOpen}
        autoHideDuration={3000}
        onClose={handleToastClose}
        anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
      >
        <Alert onClose={handleToastClose} severity="success" variant="filled">
          {toastMessage}
        </Alert>
      </Snackbar>
    </FavoritesContext.Provider>
  );
}
