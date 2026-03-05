import { Home, Compass, Search, Music, Disc, Users, Headphones, Heart, Share2, Download, Settings, LogOut } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';
import { useState } from 'react';

export default function Sidebar() {
  const navigate = useNavigate();
  const [showLogoutModal, setShowLogoutModal] = useState(false);

  const navLinkClasses = ({ isActive }: { isActive: boolean }) =>
    `w-full flex items-center gap-3 px-4 py-3 rounded-2xl transition-all duration-300 ease-in-out ${
      isActive
        ? 'text-accent bg-accent/10 shadow-lg shadow-accent/20 ring-1 ring-accent/30'
        : 'text-gray-400 hover:bg-white/5 hover:text-white'
    }`;

  const handleLogout = () => {
    // Clear authentication state
    localStorage.removeItem('isAuthenticated');
    sessionStorage.clear();
    
    // Close modal and redirect
    setShowLogoutModal(false);
    navigate('/login');
  };

  return (
    <>
      <aside className="fixed left-0 top-20 bottom-0 w-64 bg-black/20 frosted-glass border-r border-white/10 overflow-y-auto custom-scrollbar">
      <div className="p-6">
        <div className="mb-8">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 px-4">
            Menu
          </h3>
          <nav className="space-y-1">
            <NavLink to="/discover" className={navLinkClasses}>
              {({ isActive }) => (
                <>
                  <Home className="w-5 h-5" />
                  <span className="font-medium">Discover</span>
                  {isActive && (
                    <div className="ml-auto w-1.5 h-8 bg-accent rounded-full shadow-lg shadow-accent/50"></div>
                  )}
                </>
              )}
            </NavLink>
            <NavLink to="/explore" className={navLinkClasses}>
              {({ isActive }) => (
                <>
                  <Compass className="w-5 h-5" />
                  <span className="font-medium">Explorer</span>
                  {isActive && (
                    <div className="ml-auto w-1.5 h-8 bg-accent rounded-full shadow-lg shadow-accent/50"></div>
                  )}
                </>
              )}
            </NavLink>
            <NavLink to="/search" className={navLinkClasses}>
              {({ isActive }) => (
                <>
                  <Search className="w-5 h-5" />
                  <span className="font-medium">Search</span>
                  {isActive && (
                    <div className="ml-auto w-1.5 h-8 bg-accent rounded-full shadow-lg shadow-accent/50"></div>
                  )}
                </>
              )}
            </NavLink>
          </nav>
        </div>

        <div className="mb-8">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 px-4">
            Library
          </h3>
          <nav className="space-y-1">
            <NavLink to="/mymusic" className={navLinkClasses}>
              {({ isActive }) => (
                <>
                  <Music className="w-5 h-5" />
                  <span className="font-medium">My Music</span>
                  {isActive && (
                    <div className="ml-auto w-1.5 h-8 bg-accent rounded-full shadow-lg shadow-accent/50"></div>
                  )}
                </>
              )}
            </NavLink>
            <NavLink to="/albums" className={navLinkClasses}>
              {({ isActive }) => (
                <>
                  <Disc className="w-5 h-5" />
                  <span className="font-medium">Albums</span>
                  {isActive && (
                    <div className="ml-auto w-1.5 h-8 bg-accent rounded-full shadow-lg shadow-accent/50"></div>
                  )}
                </>
              )}
            </NavLink>
            <NavLink to="/artists" className={navLinkClasses}>
              {({ isActive }) => (
                <>
                  <Users className="w-5 h-5" />
                  <span className="font-medium">Artists</span>
                  {isActive && (
                    <div className="ml-auto w-1.5 h-8 bg-accent rounded-full shadow-lg shadow-accent/50"></div>
                  )}
                </>
              )}
            </NavLink>
          </nav>
        </div>

        <div className="mb-8">
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 px-4">
            Playlist
          </h3>
          <nav className="space-y-1">
            <NavLink to="/playlist/cover" className={navLinkClasses}>
              {({ isActive }) => (
                <>
                  <Headphones className="w-5 h-5" />
                  <span className="font-medium">Cover</span>
                  {isActive && (
                    <div className="ml-auto w-1.5 h-8 bg-accent rounded-full shadow-lg shadow-accent/50"></div>
                  )}
                </>
              )}
            </NavLink>
            <NavLink to="/playlist/favorites" className={navLinkClasses}>
              {({ isActive }) => (
                <>
                  <Heart className="w-5 h-5" />
                  <span className="font-medium">Favorites</span>
                  {isActive && (
                    <div className="ml-auto w-1.5 h-8 bg-accent rounded-full shadow-lg shadow-accent/50"></div>
                  )}
                </>
              )}
            </NavLink>
            <NavLink to="/playlist/shared" className={navLinkClasses}>
              {({ isActive }) => (
                <>
                  <Share2 className="w-5 h-5" />
                  <span className="font-medium">Shared</span>
                  {isActive && (
                    <div className="ml-auto w-1.5 h-8 bg-accent rounded-full shadow-lg shadow-accent/50"></div>
                  )}
                </>
              )}
            </NavLink>
            <NavLink to="/playlist/downloads" className={navLinkClasses}>
              {({ isActive }) => (
                <>
                  <Download className="w-5 h-5" />
                  <span className="font-medium">Downloads</span>
                  {isActive && (
                    <div className="ml-auto w-1.5 h-8 bg-accent rounded-full shadow-lg shadow-accent/50"></div>
                  )}
                </>
              )}
            </NavLink>
          </nav>
        </div>

        <div>
          <h3 className="text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4 px-4">
            Others
          </h3>
          <nav className="space-y-1">
            <NavLink to="/settings" className={navLinkClasses}>
              {({ isActive }) => (
                <>
                  <Settings className="w-5 h-5" />
                  <span className="font-medium">Settings</span>
                  {isActive && (
                    <div className="ml-auto w-1.5 h-8 bg-accent rounded-full shadow-lg shadow-accent/50"></div>
                  )}
                </>
              )}
            </NavLink>
            <button
              onClick={() => setShowLogoutModal(true)}
              className="w-full flex items-center gap-3 px-4 py-3 text-gray-400 hover:bg-white/5 hover:text-white rounded-2xl transition-all duration-300 ease-in-out"
            >
              <LogOut className="w-5 h-5" />
              <span className="font-medium">Logout</span>
            </button>
          </nav>
        </div>
      </div>
    </aside>

    {/* Logout Confirmation Modal */}
    {showLogoutModal && (
      <div className="fixed inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-[100] animate-fadeIn">
        <div className="bg-[#1c1c2a] rounded-2xl p-6 max-w-md w-full mx-4 ring-1 ring-white/10 shadow-2xl">
          <h3 className="text-xl font-bold text-white mb-2">Confirm Logout</h3>
          <p className="text-zinc-400 mb-6">
            Are you sure you want to logout? You'll need to sign in again to access your music.
          </p>
          <div className="flex gap-3">
            <button
              onClick={() => setShowLogoutModal(false)}
              className="flex-1 px-4 py-2.5 bg-white/5 hover:bg-white/10 text-white font-semibold rounded-xl transition-all duration-300"
            >
              Cancel
            </button>
            <button
              onClick={handleLogout}
              className="flex-1 px-4 py-2.5 bg-red-500 hover:bg-red-600 text-white font-semibold rounded-xl transition-all duration-300"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    )}
  </>
  );
}

