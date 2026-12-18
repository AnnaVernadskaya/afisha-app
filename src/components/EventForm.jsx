import { useState } from 'react';
import { Paper, Typography, TextField, MenuItem, Button, Stack } from '@mui/material';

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
    <Paper
      component="form"
      variant="outlined"
      onSubmit={handleSubmit}
      noValidate
      sx={{ p: 2, mb: 3 }}
    >
      <Typography variant="h5" component="h2" gutterBottom>
        Добавить мероприятие
      </Typography>

      <Stack spacing={2}>
        <TextField
          id="title"
          label="Название"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          error={Boolean(errors.title)}
          helperText={errors.title}
        />
        <TextField
          id="date"
          label="Дата"
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          error={Boolean(errors.date)}
          helperText={errors.date}
          slotProps={{ inputLabel: { shrink: true } }}
        />
        <TextField
          id="location"
          label="Место"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          error={Boolean(errors.location)}
          helperText={errors.location}
        />
        <TextField
          id="category"
          select
          label="Категория"
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <MenuItem value="Концерт">Концерт</MenuItem>
          <MenuItem value="Театр">Театр</MenuItem>
          <MenuItem value="Выставка">Выставка</MenuItem>
          <MenuItem value="Кино">Кино</MenuItem>
        </TextField>

        <Button type="submit" variant="contained">
          Добавить
        </Button>
      </Stack>
    </Paper>
  );
}

export default EventForm;
