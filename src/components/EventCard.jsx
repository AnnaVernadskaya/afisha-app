import { memo } from 'react';
import { Link } from 'react-router-dom';
import { Card, CardContent, CardActions, Typography, Box } from '@mui/material';
import FavoriteButton from './FavoriteButton';

const MONTHS = [
  'ЯНВ',
  'ФЕВ',
  'МАР',
  'АПР',
  'МАЙ',
  'ИЮН',
  'ИЮЛ',
  'АВГ',
  'СЕН',
  'ОКТ',
  'НОЯ',
  'ДЕК',
];

function formatDate(date) {
  const [, month, day] = date.split('-');
  return { day: Number(day), month: MONTHS[Number(month) - 1] };
}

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
  const { day, month } = formatDate(date);
  const color = '#2f7d5b';

  return (
    <Card
      component="article"
      variant="outlined"
      sx={{
        borderTop: `10px solid ${color}`,
        display: 'flex',
        flexDirection: 'column',
        height: '100%',
        position: 'relative',
      }}
    >
      <CardContent sx={{ display: 'flex', gap: 2, flexGrow: 1 }}>
        <Box
          component="time"
          dateTime={date}
          sx={{
            textAlign: 'center',
            minWidth: 56,
            pr: 2,
            borderRight: '2px dashed #c9bfae',
          }}
        >
          <Typography
            sx={{
              fontFamily: 'Oswald',
              fontSize: 34,
              fontWeight: 700,
              lineHeight: 1,
            }}
          >
            {day}
          </Typography>
          <Typography
            sx={{ fontFamily: 'Oswald', fontSize: 14, letterSpacing: 1 }}
          >
            {month}
          </Typography>
        </Box>

        <Box>
          <Typography
            variant="overline"
            sx={{ color, fontWeight: 700, lineHeight: 1.5 }}
          >
            {category}
          </Typography>
          <Typography
            variant="h6"
            component="h2"
            className="event-title"
            gutterBottom
          >
            <Link to={`/events/${id}`}>{title}</Link>
            {isFavorite && (
              <span
                role="img"
                aria-label="В избранном"
                style={{ color: '#c98a1b' }}
              >
                {' '}
                ★
              </span>
            )}
          </Typography>
          <Typography variant="body2">
            <strong>Место:</strong> {location}
          </Typography>
          {description && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1 }}>
              {description}
            </Typography>
          )}
        </Box>
      </CardContent>

      <CardActions className="event-card-actions" sx={{ px: 2, pb: 2 }}>
        <FavoriteButton
          id={id}
          title={title}
          isFavorite={isFavorite}
          onToggleFavorite={onToggleFavorite}
        />
      </CardActions>
    </Card>
  );
}

export default memo(EventCard);
