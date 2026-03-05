import { Play, Shuffle, Heart, MoreVertical } from 'lucide-react';

export default function MyMusicPage() {
  const songs = [
    { id: 1, title: 'Anyone', artist: 'Justin Bieber', duration: '3:22', liked: false },
    { id: 2, title: 'Gone', artist: 'ROSÉ', duration: '3:27', liked: true },
    { id: 3, title: 'Leave The Door Open', artist: 'Bruno Mars, Silk Sonic', duration: '4:02', liked: false },
    { id: 4, title: 'To the Bone', artist: 'Pamungkas', duration: '5:44', liked: true },
    { id: 5, title: 'On The Ground', artist: 'ROSÉ', duration: '2:48', liked: false },
    { id: 6, title: 'Afterglow', artist: 'Ed Sheeran', duration: '3:05', liked: true },
  ];

  return (
    <main className="ml-64 mr-96 mt-20 p-8">
      <div className="max-w-6xl">
        {/* Header */}
        <div className="flex items-center justify-between mb-10">
          <h1 className="text-4xl font-bold text-white tracking-tight">My Music</h1>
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

        {/* Song List */}
        <div className="space-y-2">
          {songs.map((song) => (
            <div
              key={song.id}
              className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all duration-300 ease-in-out group ring-1 ring-transparent hover:ring-white/10"
            >
              {/* Album Art */}
              <div className="w-16 h-16 bg-white/5 rounded-xl flex-shrink-0 ring-1 ring-white/10 group-hover:bg-white/10 transition-all"></div>

              {/* Song Info */}
              <div className="flex-1 min-w-0">
                <h3 className="text-lg font-semibold text-white truncate mb-1 group-hover:text-accent transition-colors">
                  {song.title}
                </h3>
                <p className="text-sm text-gray-400 truncate">{song.artist}</p>
              </div>

              {/* Duration */}
              <div className="text-gray-500 text-sm font-medium">
                {song.duration}
              </div>

              {/* Actions */}
              <div className="flex items-center gap-2">
                <button
                  className={`p-2 rounded-xl transition-all duration-300 hover:scale-110 active:scale-95 ${
                    song.liked
                      ? 'text-accent hover:bg-accent/10'
                      : 'text-gray-500 hover:bg-white/5 hover:text-accent'
                  }`}
                >
                  <Heart className={`w-5 h-5 ${song.liked ? 'fill-current' : ''}`} />
                </button>
                <button className="p-2 text-gray-500 hover:bg-white/5 hover:text-white rounded-xl transition-all duration-300 hover:scale-110 active:scale-95">
                  <MoreVertical className="w-5 h-5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}
