import { Share2, Play } from 'lucide-react';

export default function SharedPage() {
  const sharedContent = [
    {
      id: 1,
      type: 'playlist',
      name: 'Road Trip Mix',
      sharedBy: 'Sarah Johnson',
      items: 28,
      date: '2 days ago',
    },
    {
      id: 2,
      type: 'song',
      name: 'Midnight Dreams',
      artist: 'Indie Artist',
      sharedBy: 'Mike Chen',
      duration: '4:22',
      date: '5 days ago',
    },
    {
      id: 3,
      type: 'playlist',
      name: 'Best of 2024',
      sharedBy: 'Emma Wilson',
      items: 45,
      date: '1 week ago',
    },
  ];

  return (
    <main className="ml-64 mr-96 mt-20 p-8 min-h-screen">
      <div className="max-w-6xl">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <Share2 className="w-10 h-10 text-accent" />
            <h1 className="text-4xl font-bold text-white tracking-tight">Shared</h1>
          </div>
          <p className="text-zinc-400">Content shared with you</p>
        </div>

        {/* Shared Content List */}
        {sharedContent.length > 0 ? (
          <div className="space-y-4">
            {sharedContent.map((item) => (
              <div
                key={item.id}
                className="p-5 bg-white/5 rounded-2xl hover:bg-white/10 transition-all duration-300 group ring-1 ring-white/10 hover:ring-white/20"
              >
                <div className="flex items-center gap-4">
                  {/* Icon/Thumbnail */}
                  <div className="w-16 h-16 bg-gradient-to-br from-accent/30 to-purple-600/30 rounded-xl flex-shrink-0 ring-1 ring-white/10 flex items-center justify-center">
                    {item.type === 'playlist' ? (
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 10h16M4 14h16M4 18h16" />
                      </svg>
                    ) : (
                      <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19V6l12-3v13M9 19c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zm12-3c0 1.105-1.343 2-3 2s-3-.895-3-2 1.343-2 3-2 3 .895 3 2zM9 10l12-3" />
                      </svg>
                    )}
                  </div>

                  {/* Content Info */}
                  <div className="flex-1 min-w-0">
                    <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-accent transition-colors">
                      {item.name}
                    </h3>
                    {item.type === 'song' && item.artist && (
                      <p className="text-sm text-zinc-400 mb-1">{item.artist}</p>
                    )}
                    <div className="flex items-center gap-2 text-xs text-zinc-500">
                      <span>Shared by {item.sharedBy}</span>
                      <span>•</span>
                      <span>{item.date}</span>
                    </div>
                  </div>

                  {/* Meta Info */}
                  <div className="text-sm text-zinc-400">
                    {item.type === 'playlist' ? `${item.items} songs` : item.duration}
                  </div>

                  {/* Play Button */}
                  <button className="w-10 h-10 bg-accent rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg shadow-accent/30">
                    <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-20">
            <div className="w-24 h-24 bg-white/5 rounded-full flex items-center justify-center mx-auto mb-6">
              <Share2 className="w-12 h-12 text-zinc-600" />
            </div>
            <h3 className="text-2xl font-semibold text-white mb-2">No shared content yet</h3>
            <p className="text-zinc-400">
              Content shared with you will appear here
            </p>
          </div>
        )}
      </div>
    </main>
  );
}
