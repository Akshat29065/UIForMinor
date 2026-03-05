import { Search, Heart, Bell, X, User, Settings, LogOut } from 'lucide-react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { useState, useRef, useEffect } from 'react';

export default function Header() {
  const navigate = useNavigate();
  const location = useLocation();
  const [searchQuery, setSearchQuery] = useState('');
  const [showNotifications, setShowNotifications] = useState(false);
  const [showProfileMenu, setShowProfileMenu] = useState(false);
  const [showLogoutModal, setShowLogoutModal] = useState(false);
  const [unreadNotifications, setUnreadNotifications] = useState(3);
  const searchInputRef = useRef<HTMLInputElement>(null);
  const notificationRef = useRef<HTMLDivElement>(null);
  const profileRef = useRef<HTMLDivElement>(null);

  const notifications = [
    { id: 1, text: 'New album from your favorite artist', time: '5m ago', unread: true },
    { id: 2, text: 'Your playlist was shared 10 times', time: '1h ago', unread: true },
    { id: 3, text: 'Weekly music recommendations ready', time: '2h ago', unread: true },
    { id: 4, text: 'Concert tickets available now', time: '1d ago', unread: false },
  ];

  // Close dropdowns when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (notificationRef.current && !notificationRef.current.contains(event.target as Node)) {
        setShowNotifications(false);
      }
      if (profileRef.current && !profileRef.current.contains(event.target as Node)) {
        setShowProfileMenu(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const handleLogoClick = () => {
    navigate('/music');
  };

  const handleSearchChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchQuery(e.target.value);
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
    }
  };

  const handleClearSearch = () => {
    setSearchQuery('');
    searchInputRef.current?.focus();
  };

  const handleHeartClick = () => {
    if (location.pathname !== '/playlist/favorites') {
      navigate('/playlist/favorites');
    }
  };

  const handleNotificationClick = () => {
    setShowNotifications(!showNotifications);
    if (!showNotifications && unreadNotifications > 0) {
      setUnreadNotifications(0);
    }
  };

  const handleProfileMenuClick = () => {
    setShowProfileMenu(!showProfileMenu);
  };

  const handleLogout = () => {
    // Close profile menu and show logout confirmation
    setShowProfileMenu(false);
    setShowLogoutModal(true);
  };

  const confirmLogout = () => {
    // Clear authentication state
    localStorage.removeItem('isAuthenticated');
    sessionStorage.clear();
    
    // Close modal and redirect to login
    setShowLogoutModal(false);
    navigate('/login');
  };

  const isOnFavoritesPage = location.pathname === '/playlist/favorites';

  return (
    <>
      <header className="fixed top-0 left-0 right-0 h-20 bg-gradient-to-r from-[#0f0f14] via-[#1a1a24] to-[#1c1c2a] backdrop-blur-xl border-b border-white/10 shadow-lg z-50">
      <div className="flex items-center justify-between h-full px-8">
        <div className="flex items-center gap-12">
          <div
            onClick={handleLogoClick}
            className="flex items-center gap-3 cursor-pointer hover:opacity-90 transition-opacity duration-300"
          >
            <div className="w-12 h-12 bg-gradient-to-br from-accent via-purple-500 to-purple-700 rounded-full flex items-center justify-center shadow-xl shadow-accent/40 ring-2 ring-accent/20">
              <span className="text-white text-2xl font-bold">M</span>
            </div>
            <span className="text-3xl font-bold text-white tracking-tight">Mytones</span>
          </div>

          <nav className="flex items-center gap-6">
            <NavLink
              to="/music"
              className={({ isActive }) =>
                `px-3 py-2 font-semibold transition-all duration-300 relative ${
                  isActive
                    ? 'text-accent after:absolute after:bottom-[-12px] after:left-0 after:right-0 after:h-0.5 after:bg-accent after:shadow-lg after:shadow-accent/50'
                    : 'text-zinc-300 hover:text-white hover:scale-105'
                }`
              }
            >
              Music
            </NavLink>
            <NavLink
              to="/podcast"
              className={({ isActive }) =>
                `px-3 py-2 font-semibold transition-all duration-300 relative ${
                  isActive
                    ? 'text-accent after:absolute after:bottom-[-12px] after:left-0 after:right-0 after:h-0.5 after:bg-accent after:shadow-lg after:shadow-accent/50'
                    : 'text-zinc-300 hover:text-white hover:scale-105'
                }`
              }
            >
              Podcast
            </NavLink>
            <NavLink
              to="/radio"
              className={({ isActive }) =>
                `px-3 py-2 font-semibold transition-all duration-300 relative ${
                  isActive
                    ? 'text-accent after:absolute after:bottom-[-12px] after:left-0 after:right-0 after:h-0.5 after:bg-accent after:shadow-lg after:shadow-accent/50'
                    : 'text-zinc-300 hover:text-white hover:scale-105'
                }`
              }
            >
              Radio
            </NavLink>
            <NavLink
              to="/live"
              className={({ isActive }) =>
                `px-3 py-2 font-semibold transition-all duration-300 relative ${
                  isActive
                    ? 'text-accent after:absolute after:bottom-[-12px] after:left-0 after:right-0 after:h-0.5 after:bg-accent after:shadow-lg after:shadow-accent/50'
                    : 'text-zinc-300 hover:text-white hover:scale-105'
                }`
              }
            >
              Live
            </NavLink>
          </nav>
        </div>

        <div className="flex items-center gap-6">
          <form onSubmit={handleSearchSubmit} className="relative">
            <input
              ref={searchInputRef}
              type="text"
              value={searchQuery}
              onChange={handleSearchChange}
              placeholder="Search songs, artists, albums..."
              className="w-80 pl-5 pr-12 py-3 bg-zinc-800/50 backdrop-blur-sm border border-zinc-700/50 rounded-full focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/30 focus:shadow-lg focus:shadow-accent/10 text-white placeholder-zinc-500 transition-all duration-300"
            />
            {searchQuery ? (
              <button
                type="button"
                onClick={handleClearSearch}
                className="absolute right-4 top-3.5 w-5 h-5 text-zinc-400 hover:text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            ) : (
              <Search className="absolute right-4 top-3.5 w-5 h-5 text-zinc-500" />
            )}
          </form>

          <button
            onClick={handleHeartClick}
            className={`p-2.5 hover:bg-white/10 rounded-xl transition-all duration-200 ease-in-out hover:scale-110 active:scale-95 ${
              isOnFavoritesPage ? 'bg-accent/20' : ''
            }`}
          >
            <Heart
              className={`w-5 h-5 transition-colors ${
                isOnFavoritesPage ? 'text-accent fill-accent' : 'text-zinc-400 hover:text-white'
              }`}
            />
          </button>

          <div ref={notificationRef} className="relative">
            <button
              onClick={handleNotificationClick}
              className="p-2.5 hover:bg-white/10 rounded-xl relative transition-all duration-200 ease-in-out hover:scale-110 active:scale-95"
            >
              <Bell className="w-5 h-5 text-zinc-400 hover:text-white transition-colors" />
              {unreadNotifications > 0 && (
                <span className="absolute top-1.5 right-1.5 w-2.5 h-2.5 bg-accent rounded-full shadow-lg shadow-accent/70 animate-pulse"></span>
              )}
            </button>

            {/* Notification Dropdown */}
            {showNotifications && (
              <div className="absolute right-0 top-14 w-80 bg-[#1c1c2a] rounded-2xl shadow-2xl ring-1 ring-white/10 overflow-hidden animate-fadeIn">
                <div className="p-4 border-b border-white/10">
                  <h3 className="text-lg font-bold text-white">Notifications</h3>
                </div>
                <div className="max-h-96 overflow-y-auto custom-scrollbar">
                  {notifications.map((notification) => (
                    <div
                      key={notification.id}
                      className={`p-4 hover:bg-white/5 transition-colors cursor-pointer border-b border-white/5 last:border-0 ${
                        notification.unread ? 'bg-accent/5' : ''
                      }`}
                    >
                      <div className="flex items-start gap-3">
                        {notification.unread && (
                          <div className="w-2 h-2 bg-accent rounded-full mt-2 flex-shrink-0"></div>
                        )}
                        <div className="flex-1 min-w-0">
                          <p className="text-sm text-white mb-1">{notification.text}</p>
                          <p className="text-xs text-zinc-500">{notification.time}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="p-3 border-t border-white/10 text-center">
                  <button className="text-sm text-accent hover:text-accent/80 font-semibold transition-colors">
                    View all notifications
                  </button>
                </div>
              </div>
            )}
          </div>

          <div ref={profileRef} className="relative">
            <div
              onClick={handleProfileMenuClick}
              className="flex items-center gap-3 ml-2 cursor-pointer group"
            >
              <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-accent rounded-full ring-2 ring-zinc-700/50 group-hover:ring-accent/60 group-hover:shadow-lg group-hover:shadow-accent/30 transition-all duration-300"></div>
              <span className="font-semibold text-white group-hover:text-accent transition-colors duration-200">
                Ryan Azhari
              </span>
            </div>

            {/* Profile Dropdown */}
            {showProfileMenu && (
              <div className="absolute right-0 top-14 w-56 bg-[#1c1c2a] rounded-2xl shadow-2xl ring-1 ring-white/10 overflow-hidden animate-fadeIn">
                <div className="p-2">
                  <button
                    onClick={() => {
                      navigate('/profile');
                      setShowProfileMenu(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 text-zinc-300 hover:bg-white/10 hover:text-white rounded-xl transition-all duration-300"
                  >
                    <User className="w-5 h-5" />
                    <span className="font-medium">View Profile</span>
                  </button>
                  <button
                    onClick={() => {
                      navigate('/settings');
                      setShowProfileMenu(false);
                    }}
                    className="w-full flex items-center gap-3 px-4 py-3 text-zinc-300 hover:bg-white/10 hover:text-white rounded-xl transition-all duration-300"
                  >
                    <Settings className="w-5 h-5" />
                    <span className="font-medium">Settings</span>
                  </button>
                  <div className="my-1 border-t border-white/10"></div>
                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-3 px-4 py-3 text-red-400 hover:bg-red-500/10 hover:text-red-300 rounded-xl transition-all duration-300"
                  >
                    <LogOut className="w-5 h-5" />
                    <span className="font-medium">Logout</span>
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      </header>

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
                onClick={confirmLogout}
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
