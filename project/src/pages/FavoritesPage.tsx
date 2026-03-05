import { Play, Heart } from 'lucide-react';

export default function FavoritesPage() {
  const favoriteSongs = [
    { id: 1, title: 'Gone', artist: 'ROSÉ', duration: '3:27' },
    { id: 2, title: 'To the Bone', artist: 'Pamungkas', duration: '5:44' },
    { id: 3, title: 'Afterglow', artist: 'Ed Sheeran', duration: '3:05' },
    { id: 4, title: 'Dynamite', artist: 'BTS', duration: '4:15' },
    { id: 5, title: 'Like Water', artist: 'WENDY', duration: '3:31' },
  ];

  return (
    <main className="ml-64 mr-96 mt-20 p-8 min-h-screen">
      <div className="max-w-6xl">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <Heart className="w-10 h-10 text-accent fill-accent" />
            <h1 className="text-4xl font-bold text-white tracking-tight">Favorites</h1>
          </div>
          <p className="text-zinc-400">{favoriteSongs.length} liked songs</p>
        </div>

        {/* Action Button */}
        {favoriteSongs.length > 0 && (
          <div className="mb-8">
            <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-accent to-purple-600 text-white font-semibold rounded-full shadow-lg shadow-accent/30 transition-all duration-300 hover:scale-105 active:scale-95">
              <Play className="w-5 h-5 fill-current" />
              <span>Play All</span>
            </button>
          </div>
        )}

        {/* Songs List */}
        {favoriteSongs.length > 0 ? (
          <div className="space-y-2">
            {favoriteSongs.map((song) => (
              <div
                key={song.id}
                className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all duration-300 group ring-1 ring-transparent hover:ring-white/10"
              >
                {/* Album Art */}
                <div className="w-14 h-14 bg-white/5 rounded-xl flex-shrink-0 ring-1 ring-white/10 group-hover:bg-white/10 transition-all"></div>

                {/* Song Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-base font-semibold text-white truncate mb-1 group-hover:text-accent transition-colors">
                    {song.title}
                  </h3>
                  <p className="text-sm text-zinc-400 truncate">{song.artist}</p>
                </div>

                {/* Duration */}
                <div className="text-sm text-zinc-500 font-medium">
                  {song.duration}
                </div>

                {/* Favorite Icon */}
                <button className="p-2 text-accent hover:bg-accent/10 rounded-xl transition-all duration-300 hover:scale-110 active:scale-95">
                  <Heart className="w-5 h-5 fill-current" />
                </button>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
              <Heart className="w-12 h-12 text-zinc-600" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-2">No favorites yet</h3>
            <p className="text-zinc-400">
              You haven't added any favorites yet. Start liking songs!
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
