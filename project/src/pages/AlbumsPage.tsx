import { Play, Shuffle } from 'lucide-react';

export default function AlbumsPage() {
  const albums = [
    { id: 1, title: 'Afterglow', artist: 'Ed Sheeran' },
    { id: 2, title: 'Anyone', artist: 'Justin Bieber' },
    { id: 3, title: 'Cry for Me', artist: 'TWICE' },
    { id: 4, title: 'Dynamite', artist: 'BTS' },
    { id: 5, title: 'Flying Solo', artist: 'Pamungkas' },
    { id: 6, title: 'Leave The Door Open', artist: 'Bruno Mars, Silk Sonic' },
    { id: 7, title: 'Like Water', artist: 'WENDY' },
    { id: 8, title: '-R-', artist: 'ROSÉ' },
    { id: 9, title: 'Purpose', artist: 'Justin Bieber' },
    { id: 10, title: 'Divide', artist: 'Ed Sheeran' },
    { id: 11, title: 'Map of the Soul: 7', artist: 'BTS' },
  ];

  return (
    <main className="ml-64 mr-96 mt-20 p-8">
      <div className="max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-4xl font-bold text-white tracking-tight">Albums</h1>
          <div className="flex items-center gap-4">
            <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-accent to-purple-600 text-white rounded-2xl hover:shadow-xl hover:shadow-accent/30 transition-all duration-300 ease-in-out hover:scale-105 active:scale-95">
              <Play className="w-5 h-5 fill-current" />
              <span className="font-semibold">Play</span>
            </button>
            <button className="flex items-center gap-2 px-6 py-3 text-accent border-2 border-accent rounded-2xl hover:bg-accent/10 transition-all duration-300 ease-in-out hover:scale-105 active:scale-95">
              <Shuffle className="w-5 h-5" />
              <span className="font-semibold">Shuffle</span>
            </button>
          </div>
        </div>

        {/* Album Count */}
        <p className="text-gray-400 font-medium mb-8 text-sm">{albums.length} Albums</p>

        {/* Albums Grid */}
        <div className="grid grid-cols-4 gap-6">
          {albums.map((album) => (
            <div
              key={album.id}
              className="group cursor-pointer"
            >
              {/* Album Cover */}
              <div className="w-full aspect-square bg-white/5 rounded-2xl mb-4 group-hover:bg-white/10 transition-all duration-300 ease-in-out group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-accent/10 ring-1 ring-white/10"></div>
              
              {/* Album Info */}
              <div>
                <h3 className="font-semibold text-white truncate mb-1 group-hover:text-accent transition-colors">
                  {album.title}
                </h3>
                <p className="text-sm text-gray-400 truncate">{album.artist}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
