import { useState, useContext, useMemo } from 'react';
import { FavoritesContext } from '../context/FavoritesContext';
import EventForm from '../components/EventForm';
import EventList from '../components/EventList';
import Organizers from '../components/Organizers';

function Home() {
  const { events, addEvent } = useContext(FavoritesContext);
  const [filter, setFilter] = useState('Все');

  const categories = [...new Set(events.map((event) => event.category))];
  const filters = ['Все', 'Избранное', ...categories];

  const filteredEvents = useMemo(() => {
    if (filter === 'Избранное') {
      return events.filter((event) => event.isFavorite);
    }
    if (filter !== 'Все') {
      return events.filter((event) => event.category === filter);
    }
    return events;
  }, [events, filter]);

  return (
    <div>
      <h1>Afisha — ближайшие мероприятия</h1>

      <EventForm onAddEvent={addEvent} />

      <div className="filters">
        {filters.map((name) => (
          <button
            key={name}
            className={filter === name ? 'active' : ''}
            onClick={() => setFilter(name)}
            aria-pressed={filter === name}
          >
            {name}
          </button>
        ))}
      </div>

      <p>Показано: {filteredEvents.length} из {events.length}</p>

      {events.length > 0 && filteredEvents.length === 0 ? (
        <p>Нет мероприятий по этому фильтру</p>
      ) : (
        <EventList events={filteredEvents} />
      )}

      <Organizers />
    </div>
  );
}

export default Home;
