import { ChevronRight } from 'lucide-react';

export default function PlaylistsYouNeed() {
  const playlists = [
    { name: 'Chill Vibes' },
    { name: 'Workout Mix' },
    { name: 'Focus Time' },
    { name: 'Summer Hits' },
    { name: 'Late Night' },
    { name: 'Party Mode' },
  ];

  return (
    <section>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-white tracking-tight">Playlist You Need</h2>
        <button className="text-accent hover:text-white font-semibold flex items-center gap-1 transition-all duration-300 group">
          See All
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
      <div className="grid grid-cols-6 gap-4">
        {playlists.map((playlist, index) => (
          <div
            key={index}
            className="group cursor-pointer"
          >
            <div className="aspect-square bg-gradient-to-br from-accent/40 to-purple-600/40 rounded-2xl mb-4 group-hover:shadow-xl group-hover:shadow-accent/20 transition-all duration-300 ease-in-out group-hover:-translate-y-1 flex items-center justify-center ring-1 ring-white/20">
              <div className="w-12 h-12 bg-white/20 rounded-xl ring-1 ring-white/30 group-hover:scale-110 transition-transform duration-300"></div>
            </div>
            <h3 className="font-semibold text-white text-sm line-clamp-2 group-hover:text-accent transition-colors">{playlist.name}</h3>
          </div>
        ))}
      </div>
    </section>
  );
}
