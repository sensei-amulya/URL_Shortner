import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import UrlShortener from './components/UrlShortener';
import Analytics from './components/Analytics';
import './App.css';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-purple-50">
        <Routes>
          <Route path="/" element={<UrlShortener />} />
          <Route path="/analytics/:shortId" element={<Analytics />} />
        </Routes>
      </div>
    </Router>
  );
}

export default App;