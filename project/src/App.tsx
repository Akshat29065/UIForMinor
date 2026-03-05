import { Routes, Route, Navigate, useLocation } from 'react-router-dom';
import Header from './components/layout/Header';
import Sidebar from './components/layout/Sidebar';
import RightSidebar from './components/layout/RightSidebar';
import DiscoverPage from './pages/DiscoverPage';
import ExplorePage from './pages/ExplorePage';
import MyMusicPage from './pages/MyMusicPage';
import AlbumsPage from './pages/AlbumsPage';
import ArtistsPage from './pages/ArtistsPage';
import SearchPage from './pages/SearchPage';
import CoverPage from './pages/CoverPage';
import FavoritesPage from './pages/FavoritesPage';
import SharedPage from './pages/SharedPage';
import DownloadsPage from './pages/DownloadsPage';
import MusicPage from './pages/MusicPage';
import PodcastPage from './pages/PodcastPage';
import RadioPage from './pages/RadioPage';
import LivePage from './pages/LivePage';
import ProfilePage from './pages/ProfilePage';
import SettingsPage from './pages/SettingsPage';
import LoginPage from './pages/LoginPage';

function App() {
  const location = useLocation();
  const isLoginPage = location.pathname === '/login';

  return (
    <div className="min-h-screen bg-dark-base gradient-bg">
      {!isLoginPage && (
        <>
          <Header />
          <Sidebar />
          <RightSidebar />
        </>
      )}

      <Routes>
        <Route path="/login" element={<LoginPage />} />
        <Route path="/" element={<Navigate to="/music" replace />} />
        <Route path="/music" element={<MusicPage />} />
        <Route path="/podcast" element={<PodcastPage />} />
        <Route path="/radio" element={<RadioPage />} />
        <Route path="/live" element={<LivePage />} />
        <Route path="/discover" element={<DiscoverPage />} />
        <Route path="/explore" element={<ExplorePage />} />
        <Route path="/mymusic" element={<MyMusicPage />} />
        <Route path="/albums" element={<AlbumsPage />} />
        <Route path="/artists" element={<ArtistsPage />} />
        <Route path="/search" element={<SearchPage />} />
        <Route path="/playlist/cover" element={<CoverPage />} />
        <Route path="/playlist/favorites" element={<FavoritesPage />} />
        <Route path="/playlist/shared" element={<SharedPage />} />
        <Route path="/playlist/downloads" element={<DownloadsPage />} />
        <Route path="/profile" element={<ProfilePage />} />
        <Route path="/settings" element={<SettingsPage />} />
      </Routes>
    </div>
  );
}

export default App;
