import { useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { FavoritesContext } from '../context/FavoritesContext';

function EventDetails() {
  const { id } = useParams();
  const { events, toggleFavorite } = useContext(FavoritesContext);

  const event = events.find((item) => item.id === Number(id));

  if (!event) {
    return (
      <div>
        <p>Мероприятие не найдено</p>
        <Link to="/">На главную</Link>
      </div>
    );
  }

  return (
    <div className="event-details">
      <h1>
        {event.title}
        {event.isFavorite && <span className="favorite-mark"> ★</span>}
      </h1>
      <p><strong>ID:</strong> {event.id}</p>
      <p><strong>Дата:</strong> {event.date}</p>
      <p><strong>Место:</strong> {event.location}</p>
      <p><strong>Категория:</strong> {event.category}</p>
      <p><strong>Описание:</strong> {event.description || 'нет описания'}</p>

      <button onClick={() => toggleFavorite(event.id)}>
        {event.isFavorite ? 'Убрать из избранного' : 'В избранное'}
      </button>

      <p><Link to="/">← Назад к списку</Link></p>
    </div>
  );
}

export default EventDetails;
