// ...existing code...
import { Route, BrowserRouter as Router, Routes } from 'react-router-dom';
import NotesPage from './pages/NotesPage';
import SignupPage from './pages/SignupPage';
import WelcomePage from './pages/WelcomePage';

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<SignupPage />} />
        <Route path="/welcome" element={<WelcomePage />} />
        <Route path="/notes" element={<NotesPage />} />
      </Routes>
    </Router>
  );
}

export default App;
