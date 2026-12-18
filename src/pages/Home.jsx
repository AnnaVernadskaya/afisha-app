import { useState, useContext, useMemo } from 'react';
import { Typography, Button, Stack } from '@mui/material';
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
      <Typography variant="h4" component="h1" gutterBottom>
        Afisha — ближайшие мероприятия
      </Typography>

      <EventForm onAddEvent={addEvent} />

      <Stack direction="row" spacing={1} useFlexGap sx={{ flexWrap: 'wrap', mb: 2 }}>
        {filters.map((name) => (
          <Button
            key={name}
            size="small"
            variant={filter === name ? 'contained' : 'outlined'}
            aria-pressed={filter === name}
            onClick={() => setFilter(name)}
          >
            {name}
          </Button>
        ))}
      </Stack>

      <Typography sx={{ mb: 2 }}>
        Показано: {filteredEvents.length} из {events.length}
      </Typography>

      {events.length > 0 && filteredEvents.length === 0 ? (
        <Typography>Нет мероприятий по этому фильтру</Typography>
      ) : (
        <EventList events={filteredEvents} />
      )}

      <Organizers />
    </div>
  );
}

export default Home;
