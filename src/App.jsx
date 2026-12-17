import { Routes, Route, Link } from 'react-router-dom';
import { FavoritesProvider } from './context/FavoritesContext';
import Home from './pages/Home';
import EventDetails from './pages/EventDetails';
import Favorites from './pages/Favorites';
import './App.css';

function App() {
  return (
    <FavoritesProvider>
      <div className="app">
        <header>
          <nav className="nav" aria-label="Основное меню">
            <Link to="/">Главная</Link>
            <Link to="/favorites">Избранное</Link>
          </nav>
        </header>

        <main>
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/events/:id" element={<EventDetails />} />
            <Route path="/favorites" element={<Favorites />} />
          </Routes>
        </main>
      </div>
    </FavoritesProvider>
  );
}

export default App;
