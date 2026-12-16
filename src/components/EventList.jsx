import EventCard from './EventCard';

function EventList({ events, onToggleFavorite }) {
  if (events.length === 0) {
    return <p>Нет мероприятий</p>;
  }

  return (
    <div className="event-list">
      {events.map((event) => (
        <EventCard
          key={event.id}
          id={event.id}
          title={event.title}
          date={event.date}
          location={event.location}
          category={event.category}
          description={event.description}
          isFavorite={event.isFavorite}
          onToggleFavorite={onToggleFavorite}
        />
      ))}
    </div>
  );
}

export default EventList;
