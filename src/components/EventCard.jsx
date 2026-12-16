import { useContext } from 'react';
import { Link } from 'react-router-dom';
import { FavoritesContext } from '../context/FavoritesContext';

function EventCard({ id, title, date, location, category, description, isFavorite }) {
  const { toggleFavorite } = useContext(FavoritesContext);

  return (
    <div className="event-card">
      <h2>
        <Link to={`/events/${id}`}>{title}</Link>
        {isFavorite && <span className="favorite-mark"> ★</span>}
      </h2>
      <p><strong>Дата:</strong> {date}</p>
      <p><strong>Место:</strong> {location}</p>
      <p><strong>Категория:</strong> {category}</p>
      <p>{description}</p>

      <button onClick={() => toggleFavorite(id)}>
        {isFavorite ? 'Убрать из избранного' : 'В избранное'}
      </button>
    </div>
  );
}

export default EventCard;
