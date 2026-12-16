import { useState } from 'react';

function EventForm({ onAddEvent }) {
  const [title, setTitle] = useState('');
  const [date, setDate] = useState('');
  const [location, setLocation] = useState('');
  const [category, setCategory] = useState('Концерт');
  const [errors, setErrors] = useState({});

  function handleSubmit(e) {
    e.preventDefault();

    const newErrors = {};
    if (title.trim().length <= 3) {
      newErrors.title = 'Название должно быть длиннее 3 символов';
    }
    if (!date) {
      newErrors.date = 'Укажите дату';
    }
    if (location.trim() === '') {
      newErrors.location = 'Укажите место';
    }

    setErrors(newErrors);

    if (Object.keys(newErrors).length > 0) {
      return;
    }

    onAddEvent({
      title: title.trim(),
      date,
      location: location.trim(),
      category,
    });

    setTitle('');
    setDate('');
    setLocation('');
    setCategory('Концерт');
  }

  return (
    <form className="event-form" onSubmit={handleSubmit}>
      <h2>Добавить мероприятие</h2>

      <div className="form-field">
        <label htmlFor="title">Название</label>
        <input
          id="title"
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
        />
        {errors.title && <span className="error">{errors.title}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="date">Дата</label>
        <input
          id="date"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />
        {errors.date && <span className="error">{errors.date}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="location">Место</label>
        <input
          id="location"
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
        />
        {errors.location && <span className="error">{errors.location}</span>}
      </div>

      <div className="form-field">
        <label htmlFor="category">Категория</label>
        <select
          id="category"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value="Концерт">Концерт</option>
          <option value="Театр">Театр</option>
          <option value="Выставка">Выставка</option>
          <option value="Кино">Кино</option>
        </select>
      </div>

      <button type="submit">Добавить</button>
    </form>
  );
}

export default EventForm;
