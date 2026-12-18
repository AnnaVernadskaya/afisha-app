import { useContext } from 'react';
import { FavoritesContext } from '../context/FavoritesContext';
import EventList from '../components/EventList';
import { Typography } from '@mui/material';

function Favorites() {
  const { events } = useContext(FavoritesContext);
  const favorites = events.filter((event) => event.isFavorite);

  return (
    <div>
      <Typography variant="h4" component="h1" gutterBottom>
        Избранное
      </Typography>
      {favorites.length === 0 ? (
        <Typography>Избранных пока нет</Typography>
      ) : (
        <EventList events={favorites} />
      )}
    </div>
  );
}

export default Favorites;
