import { useState, useEffect } from 'react';
import { Typography, Card, CardContent, Skeleton, Stack, Alert, Button } from '@mui/material';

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
    return (
      <section>
        <Typography variant="h5" component="h2" sx={{ mt: 4, mb: 2 }}>
          Организаторы
        </Typography>
        <Stack spacing={1}>
          {[1, 2, 3, 4].map((n) => (
            <Card key={n} variant="outlined">
              <CardContent>
                <Skeleton width="40%" />
                <Skeleton width="60%" />
              </CardContent>
            </Card>
          ))}
        </Stack>
      </section>
    );
  }

  if (error) {
    return (
      <Alert
        severity="error"
        sx={{ mt: 4 }}
        action={
          <Button color="inherit" size="small" onClick={handleRetry}>
            Повторить
          </Button>
        }
      >
        Не удалось загрузить организаторов: {error}
      </Alert>
    );
  }

  return (
    <section>
      <Typography variant="h5" component="h2" sx={{ mt: 4, mb: 2 }}>
        Организаторы
      </Typography>
      <Stack spacing={1}>
        {organizers.map((person) => (
          <Card key={person.id} variant="outlined">
            <CardContent>
              <Typography>{person.name}</Typography>
              <Typography variant="body2" color="text.secondary">
                {person.email}
              </Typography>
            </CardContent>
          </Card>
        ))}
      </Stack>
    </section>
  );
}

export default Organizers;
