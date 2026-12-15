import events from './data/events';
import EventList from './components/EventList';
import './App.css';

function App() {
  return (
    <div className="app">
      <h1>Afisha — ближайшие мероприятия</h1>
      <p>Всего мероприятий: {events.length}</p>
      <EventList events={events} />
    </div>
  );
}

export default App;
