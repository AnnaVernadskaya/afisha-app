import { useState, useEffect } from 'react';

const API_URL = 'https://jsonplaceholder.typicode.com/users';

function Organizers() {
  const [organizers, setOrganizers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [attempt, setAttempt] = useState(0);

useEffect(() => {
    fetch(API_URL)
      .then((response) => {
        if (!response.ok) {
          throw new Error('Ошибка сервера: ' + response.status);
        }
        return response.json();
      })
      .then((data) => {
        setOrganizers(data);
        setLoading(false);
      })
      .catch((err) => {
        setError(err.message);
        setLoading(false);
      });
}, [attempt]);

  function handleRetry() {
    setError(null);
    setLoading(true);
    setAttempt(attempt + 1);
  }

  if (loading) {
    return <p>Загрузка...</p>;
  }

  if (error) {
    return (
      <div className="organizers-error">
        <p>Не удалось загрузить организаторов: {error}</p>
        <button onClick={handleRetry}>Повторить</button>
      </div>
    );
  }

  return (
    <section className="organizers">
      <h2>Организаторы</h2>
      <ul>
        {organizers.map((person) => (
          <li key={person.id}>
            {person.name} — {person.email}
          </li>
        ))}
      </ul>
    </section>
  );
}

export default Organizers;
