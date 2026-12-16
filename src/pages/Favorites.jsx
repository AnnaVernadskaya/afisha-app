import { useContext } from 'react';
import { FavoritesContext } from '../context/FavoritesContext';
import EventList from '../components/EventList';

function Favorites() {
  const { events } = useContext(FavoritesContext);
  const favorites = events.filter((event) => event.isFavorite);

  return (
    <div>
      <h1>Избранное</h1>
      {favorites.length === 0 ? (
        <p>Избранных пока нет</p>
      ) : (
        <EventList events={favorites} />
      )}
    </div>
  );
}

export default Favorites;
