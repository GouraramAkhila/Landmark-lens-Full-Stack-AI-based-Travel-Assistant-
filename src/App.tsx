import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import HomePage from './pages/HomePage';
import UploadPage from './pages/UploadPage';
import ExplorePage from './pages/ExplorePage';
import LandmarkDetailPage from './pages/LandmarkDetailPage';
import RecognitionErrorPage from './pages/RecognitionErrorPage';
import TravelInfoPage from './pages/TravelInfoPage';
import AccommodationPage from './pages/AccommodationPage';
import RestaurantsPage from './pages/RestaurantsPage';
import NearbyPlacesPage from './pages/NearbyPlacesPage';
import NotesPage from './pages/NotesPage';
import './index.css';

export function App() {
  return (
    <Router>
      <div className="min-h-screen flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<HomePage />} />
            <Route path="/upload" element={<UploadPage />} />
            <Route path="/explore" element={<ExplorePage />} />
            <Route path="/landmark/:id" element={<LandmarkDetailPage />} />
            <Route path="/recognition-error" element={<RecognitionErrorPage />} />
            <Route path="/travel-info/:id" element={<TravelInfoPage />} />
            <Route path="/accommodation/:id" element={<AccommodationPage />} />
            <Route path="/restaurants/:id" element={<RestaurantsPage />} />
            <Route path="/nearby-places/:id" element={<NearbyPlacesPage />} />
            <Route path="/notes/:id" element={<NotesPage />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </Router>
  );
}

export default App;
