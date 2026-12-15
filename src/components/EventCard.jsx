function EventCard({ title, date, location, category, description }) {
  return (
    <div className="event-card">
      <h2>{title}</h2>
      <p><strong>Дата:</strong> {date}</p>
      <p><strong>Место:</strong> {location}</p>
      <p><strong>Категория:</strong> {category}</p>
      <p>{description}</p>
    </div>
  );
}

export default EventCard;
