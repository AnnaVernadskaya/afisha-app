import { useContext } from 'react';
import { useParams, Link } from 'react-router-dom';
import { Card, CardContent, CardActions, Typography, Button } from '@mui/material';
import { FavoritesContext } from '../context/FavoritesContext';
import FavoriteButton from '../components/FavoriteButton';

function EventDetails() {
  const { id } = useParams();
  const { events, toggleFavorite } = useContext(FavoritesContext);
  const event = events.find((item) => item.id === Number(id));

  if (!event) {
    return (
      <div>
        <Typography gutterBottom>Мероприятие не найдено</Typography>
        <Button component={Link} to="/">На главную</Button>
      </div>
    );
  }

  return (
    <Card variant="outlined">
      <CardContent>
        <Typography variant="h4" component="h1" gutterBottom>
          {event.title}
          {event.isFavorite && (
            <span role="img" aria-label="В избранном" style={{ color: '#c98a1b' }}>
              {' '}★
            </span>
          )}
        </Typography>
        <Typography><strong>ID:</strong> {event.id}</Typography>
        <Typography><strong>Дата:</strong> {event.date}</Typography>
        <Typography><strong>Место:</strong> {event.location}</Typography>
        <Typography><strong>Категория:</strong> {event.category}</Typography>
        <Typography>
          <strong>Описание:</strong> {event.description || 'нет описания'}
        </Typography>
      </CardContent>

      <CardActions>
        <FavoriteButton
          id={event.id}
          title={event.title}
          isFavorite={event.isFavorite}
          onToggleFavorite={toggleFavorite}
        />
        <Button component={Link} to="/">← Назад к списку</Button>
      </CardActions>
    </Card>
  );
}

export default EventDetails;
