import { useState, useEffect, useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import { X } from 'lucide-react';

export default function SearchPage() {
  const [searchParams] = useSearchParams();
  const [searchQuery, setSearchQuery] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  // Get query from URL and set it
  useEffect(() => {
    const queryFromUrl = searchParams.get('q');
    if (queryFromUrl) {
      setSearchQuery(queryFromUrl);
    }
    inputRef.current?.focus();
  }, [searchParams]);

  // Auto-focus input on mount
  useEffect(() => {
    inputRef.current?.focus();
  }, []);

  // Sample data for searching
  const allData = {
    artists: [
      { id: 1, name: 'BTS', type: 'artist' },
      { id: 2, name: 'Bruno Mars, Silk Sonic', type: 'artist' },
      { id: 3, name: 'Ed Sheeran', type: 'artist' },
      { id: 4, name: 'ROSÉ', type: 'artist' },
      { id: 5, name: 'Justin Bieber', type: 'artist' },
      { id: 6, name: 'TWICE', type: 'artist' },
      { id: 7, name: 'WENDY', type: 'artist' },
      { id: 8, name: 'Eminem', type: 'artist' },
      { id: 9, name: 'Linkin Park', type: 'artist' },
      { id: 10, name: 'Blackpink', type: 'artist' },
    ],
    albums: [
      { id: 1, title: 'Afterglow', artist: 'Ed Sheeran', type: 'album' },
      { id: 2, title: 'Anyone', artist: 'Justin Bieber', type: 'album' },
      { id: 3, title: 'Cry for Me', artist: 'TWICE', type: 'album' },
      { id: 4, title: 'Dynamite', artist: 'BTS', type: 'album' },
      { id: 5, title: 'Flying Solo', artist: 'Pamungkas', type: 'album' },
      { id: 6, title: 'Leave The Door Open', artist: 'Bruno Mars, Silk Sonic', type: 'album' },
      { id: 7, title: 'Like Water', artist: 'WENDY', type: 'album' },
      { id: 8, title: '-R-', artist: 'ROSÉ', type: 'album' },
      { id: 9, title: 'Purpose', artist: 'Justin Bieber', type: 'album' },
      { id: 10, title: 'Divide', artist: 'Ed Sheeran', type: 'album' },
    ],
    songs: [
      { id: 1, title: 'Anyone', artist: 'Justin Bieber', duration: '3:22', type: 'song' },
      { id: 2, title: 'Gone', artist: 'ROSÉ', duration: '3:27', type: 'song' },
      { id: 3, title: 'Leave The Door Open', artist: 'Bruno Mars, Silk Sonic', duration: '4:02', type: 'song' },
      { id: 4, title: 'To the Bone', artist: 'Pamungkas', duration: '5:44', type: 'song' },
      { id: 5, title: 'On The Ground', artist: 'ROSÉ', duration: '2:48', type: 'song' },
      { id: 6, title: 'Afterglow', artist: 'Ed Sheeran', duration: '3:05', type: 'song' },
      { id: 7, title: 'Dynamite', artist: 'BTS', duration: '4:15', type: 'song' },
      { id: 8, title: 'Like Water', artist: 'WENDY', duration: '3:31', type: 'song' },
    ],
  };

  // Filter results based on search query
  const filteredResults = {
    artists: searchQuery
      ? allData.artists.filter((artist) =>
          artist.name.toLowerCase().includes(searchQuery.toLowerCase())
        )
      : [],
    albums: searchQuery
      ? allData.albums.filter(
          (album) =>
            album.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            album.artist.toLowerCase().includes(searchQuery.toLowerCase())
        )
      : [],
    songs: searchQuery
      ? allData.songs.filter(
          (song) =>
            song.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            song.artist.toLowerCase().includes(searchQuery.toLowerCase())
        )
      : [],
  };

  const hasResults =
    filteredResults.artists.length > 0 ||
    filteredResults.albums.length > 0 ||
    filteredResults.songs.length > 0;

  const clearSearch = () => {
    setSearchQuery('');
    inputRef.current?.focus();
  };

  return (
    <main className="ml-64 mr-96 mt-20 p-8 min-h-screen">
      <div className="max-w-6xl">
        {/* Search Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white tracking-tight mb-8">Search</h1>
          
          {/* Search Input */}
          <div className="relative">
            <input
              ref={inputRef}
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search artists, songs, albums..."
              className="w-full px-6 py-4 bg-white/5 border border-white/10 rounded-2xl focus:outline-none focus:border-accent focus:ring-2 focus:ring-accent/20 text-white placeholder-zinc-500 text-lg transition-all duration-300"
            />
            {searchQuery && (
              <button
                onClick={clearSearch}
                className="absolute right-4 top-1/2 -translate-y-1/2 p-2 hover:bg-white/10 rounded-full transition-all duration-200"
              >
                <X className="w-5 h-5 text-zinc-400 hover:text-white" />
              </button>
            )}
          </div>
        </div>

        {/* Results */}
        {searchQuery ? (
          <div className="space-y-8 animate-fadeIn">
            {hasResults ? (
              <>
                {/* Artists Results */}
                {filteredResults.artists.length > 0 && (
                  <div>
                    <h2 className="text-xl font-semibold text-white mb-4">Artists</h2>
                    <div className="grid grid-cols-6 gap-4">
                      {filteredResults.artists.map((artist) => (
                        <div
                          key={artist.id}
                          className="group cursor-pointer"
                        >
                          <div className="aspect-square bg-white/5 rounded-2xl mb-3 ring-1 ring-white/10 group-hover:bg-white/10 group-hover:ring-white/20 transition-all duration-300 group-hover:-translate-y-1"></div>
                          <h3 className="font-semibold text-white text-sm truncate group-hover:text-accent transition-colors">
                            {artist.name}
                          </h3>
                          <p className="text-xs text-zinc-400">Artist</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Albums Results */}
                {filteredResults.albums.length > 0 && (
                  <div>
                    <h2 className="text-xl font-semibold text-white mb-4">Albums</h2>
                    <div className="grid grid-cols-5 gap-4">
                      {filteredResults.albums.map((album) => (
                        <div
                          key={album.id}
                          className="group cursor-pointer"
                        >
                          <div className="aspect-square bg-white/5 rounded-2xl mb-3 ring-1 ring-white/10 group-hover:bg-white/10 group-hover:ring-white/20 transition-all duration-300 group-hover:-translate-y-1"></div>
                          <h3 className="font-semibold text-white text-sm truncate group-hover:text-accent transition-colors">
                            {album.title}
                          </h3>
                          <p className="text-xs text-zinc-400 truncate">{album.artist}</p>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {/* Songs Results */}
                {filteredResults.songs.length > 0 && (
                  <div>
                    <h2 className="text-xl font-semibold text-white mb-4">Songs</h2>
                    <div className="space-y-2">
                      {filteredResults.songs.map((song) => (
                        <div
                          key={song.id}
                          className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all duration-300 group"
                        >
                          <div className="w-14 h-14 bg-white/5 rounded-xl flex-shrink-0 ring-1 ring-white/10"></div>
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-white truncate mb-1 group-hover:text-accent transition-colors">
                              {song.title}
                            </h3>
                            <p className="text-sm text-zinc-400 truncate">{song.artist}</p>
                          </div>
                          <span className="text-sm text-zinc-500 font-medium">{song.duration}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </>
            ) : (
              <div className="text-center py-20">
                <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
                  <X className="w-12 h-12 text-zinc-600" />
                </div>
                <h3 className="text-2xl font-semibold text-white mb-2">No results found</h3>
                <p className="text-zinc-400">
                  Try searching for something else
                </p>
              </div>
            )}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
              <svg
                className="w-12 h-12 text-zinc-600"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </div>
            <h3 className="text-2xl font-semibold text-white mb-2">Start searching</h3>
            <p className="text-zinc-400">
              Find your favorite artists, albums, and songs
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
