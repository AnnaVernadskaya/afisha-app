import { memo } from 'react';
import { Link } from 'react-router-dom';

function EventCard({
  id,
  title,
  date,
  location,
  category,
  description,
  isFavorite,
  onToggleFavorite,
}) {
  return (
    <article className="event-card">
      <h2>
        <Link to={`/events/${id}`}>{title}</Link>
        {isFavorite && (
          <span className="favorite-mark" role="img" aria-label="В избранном">
            {' '}★
          </span>
        )}
      </h2>
      <p><strong>Дата:</strong> {date}</p>
      <p><strong>Место:</strong> {location}</p>
      <p><strong>Категория:</strong> {category}</p>
      <p>{description}</p>

      <button
        onClick={() => onToggleFavorite(id)}
        aria-label={`${isFavorite ? 'Убрать из избранного' : 'В избранное'}: ${title}`}
      >
        {isFavorite ? 'Убрать из избранного' : 'В избранное'}
      </button>
    </article>
  );
}

export default memo(EventCard);
