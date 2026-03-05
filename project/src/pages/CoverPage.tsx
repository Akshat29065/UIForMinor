export default function CoverPage() {
  const playlists = [
    { id: 1, name: 'Chill Vibes', songs: 24, image: '' },
    { id: 2, name: 'Workout Mix', songs: 18, image: '' },
    { id: 3, name: 'Focus Time', songs: 32, image: '' },
    { id: 4, name: 'Summer Hits', songs: 40, image: '' },
    { id: 5, name: 'Late Night', songs: 15, image: '' },
    { id: 6, name: 'Party Mode', songs: 28, image: '' },
  ];

  return (
    <main className="ml-64 mr-96 mt-20 p-8 min-h-screen">
      <div className="max-w-6xl">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Cover Playlists</h1>
          <p className="text-zinc-400">Your curated collections</p>
        </div>

        {/* Playlists Grid */}
        <div className="grid grid-cols-4 gap-6">
          {playlists.map((playlist) => (
            <div
              key={playlist.id}
              className="group cursor-pointer"
            >
              {/* Playlist Cover */}
              <div className="relative w-full aspect-square bg-gradient-to-br from-accent/40 to-purple-600/40 rounded-2xl mb-4 shadow-lg shadow-black/30 ring-1 ring-white/10 overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-accent/10">
                {/* Icon */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 bg-white/20 rounded-xl ring-1 ring-white/30 group-hover:scale-110 transition-transform duration-300"></div>
                </div>
                
                {/* Play Button Overlay */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                    <svg className="w-5 h-5 text-white fill-white ml-0.5" viewBox="0 0 24 24">
                      <path d="M8 5v14l11-7z" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Playlist Info */}
              <div>
                <h3 className="font-semibold text-white truncate mb-1 group-hover:text-accent transition-colors">
                  {playlist.name}
                </h3>
                <p className="text-sm text-zinc-400">{playlist.songs} songs</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
