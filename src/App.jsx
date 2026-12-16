import { useState } from 'react';
import initialEvents from './data/events';
import EventList from './components/EventList';
import './App.css';
import EventForm from './components/EventForm';
import Organizers from './components/Organizers';

function App() {
  const [events, setEvents] = useState(initialEvents);
  const [filter, setFilter] = useState('Все');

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

  const categories = [...new Set(events.map((event) => event.category))];
  const filters = ['Все', 'Избранное', ...categories];

  let filteredEvents = events;
  if (filter === 'Избранное') {
    filteredEvents = events.filter((event) => event.isFavorite);
  } else if (filter !== 'Все') {
    filteredEvents = events.filter((event) => event.category === filter);
  }

  return (
    <div className="app">
      <h1>Afisha — ближайшие мероприятия</h1>

      <EventForm onAddEvent={addEvent} />

      <div className="filters">
        {filters.map((name) => (
          <button
            key={name}
            className={filter === name ? 'active' : ''}
            onClick={() => setFilter(name)}
          >
            {name}
          </button>
        ))}
      </div>

      <p>Показано: {filteredEvents.length} из {events.length}</p>

      {events.length > 0 && filteredEvents.length === 0 ? (
        <p>Нет мероприятий по этому фильтру</p>
      ) : (
        <EventList events={filteredEvents} onToggleFavorite={toggleFavorite} />
      )}

      <Organizers />
    </div>
  );
}

export default App;
