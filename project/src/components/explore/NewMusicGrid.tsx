import { ChevronRight } from 'lucide-react';

export default function NewMusicGrid() {
  const songs = [
    { title: 'Like Water', artist: 'WENDY' },
    { title: 'Kiss Me More', artist: 'Doja Cat, SZA' },
    { title: 'Mr. Perfectly...', artist: 'Taylor Swift' },
    { title: 'Sunset', artist: 'Demi Lovato' },
    { title: 'On Th...', artist: 'ROSE' },
    { title: 'New Song', artist: 'Artist' },
  ];

  return (
    <section className="mb-16">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-white tracking-tight">New Music</h2>
        <button className="text-accent hover:text-white font-semibold flex items-center gap-1 transition-all duration-300 group">
          See All
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
      <div className="grid grid-cols-6 gap-4">
        {songs.map((song, index) => (
          <div
            key={index}
            className="group cursor-pointer"
          >
            <div className="aspect-square bg-white/5 rounded-2xl mb-4 group-hover:shadow-xl group-hover:shadow-accent/10 transition-all duration-300 ease-in-out group-hover:-translate-y-1 ring-1 ring-white/10 group-hover:bg-white/10"></div>
            <h3 className="font-semibold text-white text-sm line-clamp-2 mb-1 group-hover:text-accent transition-colors">{song.title}</h3>
            <p className="text-gray-400 text-xs">{song.artist}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
