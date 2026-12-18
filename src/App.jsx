import { Routes, Route, Link } from 'react-router-dom';
import { AppBar, Toolbar, Typography, Button, Container } from '@mui/material';
import { FavoritesProvider } from './context/FavoritesContext';
import Home from './pages/Home';
import EventDetails from './pages/EventDetails';
import Favorites from './pages/Favorites';
import './App.css';

function App() {
  return (
    <FavoritesProvider>
      <AppBar position="static">
        <Toolbar component="nav" aria-label="Основное меню">
          <Typography variant="h6" sx={{ flexGrow: 1 }}>
            Afisha
          </Typography>
          <Button color="inherit" component={Link} to="/">
            Главная
          </Button>
          <Button color="inherit" component={Link} to="/favorites">
            Избранное
          </Button>
        </Toolbar>
      </AppBar>

      <Container component="main" maxWidth="md" sx={{ py: 3 }}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/events/:id" element={<EventDetails />} />
          <Route path="/favorites" element={<Favorites />} />
        </Routes>
      </Container>
    </FavoritesProvider>
  );
}

export default App;
