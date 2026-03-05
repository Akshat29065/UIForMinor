import { Download, Play } from 'lucide-react';

export default function DownloadsPage() {
  const downloadedSongs = [
    { id: 1, title: 'Dynamite', artist: 'BTS', duration: '4:15', size: '8.2 MB', downloadDate: 'Today' },
    { id: 2, title: 'Gone', artist: 'ROSÉ', duration: '3:27', size: '6.8 MB', downloadDate: 'Yesterday' },
    { id: 3, title: 'To the Bone', artist: 'Pamungkas', duration: '5:44', size: '11.2 MB', downloadDate: '2 days ago' },
    { id: 4, title: 'Like Water', artist: 'WENDY', duration: '3:31', size: '7.0 MB', downloadDate: '3 days ago' },
  ];

  return (
    <main className="ml-64 mr-96 mt-20 p-8 min-h-screen">
      <div className="max-w-6xl">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <Download className="w-10 h-10 text-accent" />
            <h1 className="text-4xl font-bold text-white tracking-tight">Downloads</h1>
          </div>
          <p className="text-zinc-400">
            {downloadedSongs.length > 0
              ? `${downloadedSongs.length} downloaded songs`
              : 'Your offline music'}
          </p>
        </div>

        {/* Action Button */}
        {downloadedSongs.length > 0 && (
          <div className="mb-8">
            <button className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-accent to-purple-600 text-white font-semibold rounded-full shadow-lg shadow-accent/30 transition-all duration-300 hover:scale-105 active:scale-95">
              <Play className="w-5 h-5 fill-current" />
              <span>Play All</span>
            </button>
          </div>
        )}

        {/* Downloads List */}
        {downloadedSongs.length > 0 ? (
          <div className="space-y-2">
            {downloadedSongs.map((song) => (
              <div
                key={song.id}
                className="flex items-center gap-4 p-4 rounded-2xl hover:bg-white/5 transition-all duration-300 group ring-1 ring-transparent hover:ring-white/10"
              >
                {/* Album Art */}
                <div className="relative w-14 h-14 bg-white/5 rounded-xl flex-shrink-0 ring-1 ring-white/10 group-hover:bg-white/10 transition-all">
                  {/* Download Badge */}
                  <div className="absolute -top-1 -right-1 w-5 h-5 bg-accent rounded-full flex items-center justify-center shadow-lg shadow-accent/50">
                    <Download className="w-3 h-3 text-white" />
                  </div>
                </div>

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

                {/* File Size */}
                <div className="text-xs text-zinc-600 bg-white/5 px-3 py-1 rounded-full">
                  {song.size}
                </div>

                {/* Download Date */}
                <div className="text-xs text-zinc-500 min-w-[80px] text-right">
                  {song.downloadDate}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
              <Download className="w-12 h-12 text-zinc-600" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-2">No downloads available</h3>
            <p className="text-zinc-400 mb-6">
              Download songs to listen offline
            </p>
            <button className="px-6 py-3 bg-accent hover:bg-accent/90 text-white font-semibold rounded-full transition-all duration-300 hover:scale-105 active:scale-95">
              Browse Music
            </button>
          </div>
        )}
      </div>
    </main>
  );
}
