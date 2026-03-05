import { MoreHorizontal, SkipBack, SkipForward, Play, Pause, Shuffle, Repeat } from 'lucide-react';
import { useState } from 'react';

export default function RightSidebar() {
  const [isPlaying, setIsPlaying] = useState(true);

  const topSongs = [
    { rank: '01', title: 'Anyone', artist: 'Justin Bieber', duration: '03:11' },
    { rank: '02', title: 'What Other People Say', artist: 'Demi Lovato', duration: '03:47' },
    { rank: '03', title: 'Dynamite', artist: 'BTS', duration: '04:15' },
    { rank: '04', title: 'Selfish Love', artist: 'Selena Gomez', duration: '03:31' },
  ];

  return (
    <aside className="fixed right-0 top-20 bottom-0 w-96 bg-black/20 frosted-glass border-l border-white/10 overflow-y-auto custom-scrollbar">
      <div className="p-6">
        <div className="mb-8">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-xl font-bold text-white tracking-tight">TOP 100 WEEKLY</h2>
            <a href="#" className="text-sm text-gray-400 hover:text-accent transition-colors duration-300">
              More list
            </a>
          </div>
          <div className="space-y-4">
            {topSongs.map((song) => (
              <div key={song.rank} className="flex items-center gap-4 group cursor-pointer p-2 rounded-2xl hover:bg-white/5 transition-all duration-300 ease-in-out">
                <span className="text-gray-500 font-semibold w-8">{song.rank}</span>
                <div className="w-12 h-12 bg-white/5 rounded-xl group-hover:bg-white/10 transition-all duration-300 ring-1 ring-white/10"></div>
                <div className="flex-1 min-w-0">
                  <h3 className="font-medium text-white truncate text-sm">{song.title}</h3>
                  <p className="text-xs text-gray-400 truncate">{song.artist}</p>
                </div>
                <span className="text-xs text-gray-500 font-medium">{song.duration}</span>
                <button className="opacity-0 group-hover:opacity-100 transition-opacity hover:text-accent">
                  <MoreHorizontal className="w-5 h-5 text-gray-400" />
                </button>
              </div>
            ))}
          </div>
        </div>

        <div className="frosted-glass bg-white/5 rounded-2xl p-6 ring-1 ring-white/10 shadow-xl shadow-black/30">
          <h3 className="text-center text-xs font-semibold text-gray-500 uppercase tracking-wider mb-4">
            Now Playing
          </h3>
          <div className="w-full aspect-square bg-gradient-to-br from-accent/20 to-purple-600/20 rounded-2xl mb-6 ring-1 ring-white/10 shadow-lg shadow-accent/10"></div>
          <h2 className="text-2xl font-bold text-white text-center mb-2 tracking-tight">Dynamite</h2>
          <p className="text-gray-400 text-center mb-6 text-sm">BTS</p>

          <div className="mb-6">
            <div className="flex items-center justify-between text-xs text-gray-500 mb-2 font-medium">
              <span>2:18</span>
              <span>4:15</span>
            </div>
            <div className="relative h-1.5 bg-white/10 rounded-full overflow-hidden">
              <div className="absolute left-0 top-0 h-full w-1/2 bg-gradient-to-r from-accent to-purple-500 rounded-full shadow-lg shadow-accent/50"></div>
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-3.5 h-3.5 bg-accent rounded-full shadow-lg shadow-accent/50 ring-2 ring-white/20"></div>
            </div>
          </div>

          <div className="flex items-center justify-center gap-4 mb-6">
            <button className="p-2.5 hover:bg-white/10 rounded-xl transition-all duration-300 ease-in-out hover:scale-110 active:scale-95">
              <Shuffle className="w-5 h-5 text-gray-400 hover:text-accent transition-colors" />
            </button>
            <button className="p-2.5 hover:bg-white/10 rounded-xl transition-all duration-300 ease-in-out hover:scale-110 active:scale-95">
              <SkipBack className="w-6 h-6 text-gray-300 hover:text-white transition-colors" />
            </button>
            <button
              onClick={() => setIsPlaying(!isPlaying)}
              className="w-14 h-14 bg-gradient-to-br from-accent to-purple-600 hover:from-accent/90 hover:to-purple-600/90 rounded-full flex items-center justify-center transition-all duration-300 ease-in-out shadow-lg shadow-accent/30 hover:shadow-xl hover:shadow-accent/40 hover:scale-110 active:scale-95"
            >
              {isPlaying ? (
                <Pause className="w-7 h-7 text-white fill-white" />
              ) : (
                <Play className="w-7 h-7 text-white fill-white ml-1" />
              )}
            </button>
            <button className="p-2.5 hover:bg-white/10 rounded-xl transition-all duration-300 ease-in-out hover:scale-110 active:scale-95">
              <SkipForward className="w-6 h-6 text-gray-300 hover:text-white transition-colors" />
            </button>
            <button className="p-2.5 hover:bg-white/10 rounded-xl transition-all duration-300 ease-in-out hover:scale-110 active:scale-95">
              <Repeat className="w-5 h-5 text-gray-400 hover:text-accent transition-colors" />
            </button>
          </div>

          <button className="w-full py-3 text-gray-400 hover:text-accent font-medium transition-all duration-300 hover:bg-white/5 rounded-xl">
            Lyrics
          </button>
        </div>
      </div>
    </aside>
  );
}
