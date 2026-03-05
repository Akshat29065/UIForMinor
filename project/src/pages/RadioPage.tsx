import { Radio, TrendingUp, Play } from 'lucide-react';

export default function RadioPage() {
  const radioStations = [
    { id: 1, name: 'Hot Hits Radio', genre: 'Pop', listeners: '125K', isLive: true },
    { id: 2, name: 'Chill Lounge', genre: 'Ambient', listeners: '89K', isLive: true },
    { id: 3, name: 'Rock Classics', genre: 'Rock', listeners: '156K', isLive: true },
    { id: 4, name: 'Jazz Cafe', genre: 'Jazz', listeners: '67K', isLive: true },
    { id: 5, name: 'Electronic Beats', genre: 'Electronic', listeners: '134K', isLive: true },
    { id: 6, name: 'Hip Hop Nation', genre: 'Hip Hop', listeners: '198K', isLive: true },
  ];

  const trendingStations = [
    { id: 1, name: 'Morning Drive', genre: 'Top 40', listeners: '245K', isLive: true },
    { id: 2, name: 'Indie Underground', genre: 'Indie', listeners: '112K', isLive: true },
    { id: 3, name: 'Country Roads', genre: 'Country', listeners: '134K', isLive: true },
  ];

  const genres = ['Pop', 'Rock', 'Jazz', 'Electronic', 'Hip Hop', 'Classical', 'R&B', 'Country'];

  return (
    <main className="ml-64 mr-96 mt-20 p-8 min-h-screen">
      <div className="max-w-6xl">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Radio</h1>
          <p className="text-zinc-400">Live radio stations from around the world</p>
        </div>

        {/* Genre Filter */}
        <div className="mb-10">
          <div className="flex items-center gap-3 flex-wrap">
            <button className="px-5 py-2.5 bg-accent text-white font-semibold rounded-full transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg shadow-accent/30">
              All Genres
            </button>
            {genres.map((genre, index) => (
              <button
                key={index}
                className="px-5 py-2.5 bg-white/5 text-zinc-400 font-medium rounded-full hover:bg-white/10 hover:text-white transition-all duration-300 ring-1 ring-white/10"
              >
                {genre}
              </button>
            ))}
          </div>
        </div>

        {/* Trending Stations */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-accent" />
            <span>Trending Stations</span>
          </h2>
          <div className="space-y-3">
            {trendingStations.map((station) => (
              <div
                key={station.id}
                className="flex items-center gap-4 p-5 bg-white/5 rounded-2xl hover:bg-white/10 transition-all duration-300 group ring-1 ring-white/10 hover:ring-accent/30 cursor-pointer"
              >
                {/* Station Icon */}
                <div className="relative w-16 h-16 bg-gradient-to-br from-accent/40 to-purple-600/40 rounded-xl flex-shrink-0 ring-1 ring-white/10 flex items-center justify-center">
                  <Radio className="w-8 h-8 text-white" />
                  
                  {/* Live Badge */}
                  {station.isLive && (
                    <div className="absolute -top-1 -right-1 flex items-center gap-1 px-2 py-0.5 bg-red-500 rounded-full">
                      <div className="w-1.5 h-1.5 bg-white rounded-full animate-pulse"></div>
                      <span className="text-[10px] font-bold text-white uppercase">Live</span>
                    </div>
                  )}
                </div>

                {/* Station Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-accent transition-colors">
                    {station.name}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-zinc-400">
                    <span>{station.genre}</span>
                    <span>•</span>
                    <span>{station.listeners} listeners</span>
                  </div>
                </div>

                {/* Play Button */}
                <button className="w-12 h-12 bg-accent rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg shadow-accent/30">
                  <Play className="w-6 h-6 text-white fill-white ml-0.5" />
                </button>
              </div>
            ))}
          </div>
        </div>

        {/* All Stations */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <Radio className="w-6 h-6 text-accent" />
            <span>Live Radio Stations</span>
          </h2>
          <div className="grid grid-cols-3 gap-6">
            {radioStations.map((station) => (
              <div
                key={station.id}
                className="group cursor-pointer"
              >
                {/* Station Card */}
                <div className="relative w-full aspect-square bg-gradient-to-br from-accent/25 to-purple-600/25 rounded-2xl mb-4 shadow-lg shadow-black/30 ring-1 ring-white/10 overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-accent/10">
                  {/* Radio Icon */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Radio className="w-20 h-20 text-white/30 group-hover:text-white/50 transition-colors duration-300" />
                  </div>

                  {/* Live Badge */}
                  {station.isLive && (
                    <div className="absolute top-4 right-4 flex items-center gap-1.5 px-3 py-1.5 bg-red-500 rounded-full shadow-lg">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      <span className="text-xs font-bold text-white uppercase">Live</span>
                    </div>
                  )}

                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-14 h-14 bg-accent rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                      <Play className="w-7 h-7 text-white fill-white ml-0.5" />
                    </div>
                  </div>

                  {/* Listeners Count */}
                  <div className="absolute bottom-4 left-4 px-3 py-1 bg-black/60 backdrop-blur-sm rounded-full text-xs font-medium text-white">
                    {station.listeners} listeners
                  </div>
                </div>

                {/* Station Info */}
                <div>
                  <h3 className="font-semibold text-white truncate mb-1 group-hover:text-accent transition-colors">
                    {station.name}
                  </h3>
                  <p className="text-sm text-zinc-400">{station.genre}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
