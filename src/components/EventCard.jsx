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
    <div className="event-card">
      <h2>
        {title}
        {}
        {isFavorite && <span className="favorite-mark"> ★</span>}
      </h2>
      <p><strong>Дата:</strong> {date}</p>
      <p><strong>Место:</strong> {location}</p>
      <p><strong>Категория:</strong> {category}</p>
      <p>{description}</p>

      {}
      <button onClick={() => onToggleFavorite(id)}>
        {isFavorite ? 'Убрать из избранного' : 'В избранное'}
      </button>
    </div>
  );
}

export default EventCard;
