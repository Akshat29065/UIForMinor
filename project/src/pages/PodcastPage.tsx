import { Play, Clock, TrendingUp } from 'lucide-react';

export default function PodcastPage() {
  const podcastCategories = [
    { id: 1, name: 'Technology', count: 124 },
    { id: 2, name: 'Business', count: 89 },
    { id: 3, name: 'Comedy', count: 156 },
    { id: 4, name: 'True Crime', count: 78 },
    { id: 5, name: 'Health', count: 92 },
    { id: 6, name: 'Sports', count: 67 },
  ];

  const podcasts = [
    { id: 1, title: 'The Daily Tech', episodes: 342, duration: '~30 min', category: 'Technology' },
    { id: 2, title: 'Business Insider', episodes: 256, duration: '~45 min', category: 'Business' },
    { id: 3, title: 'Comedy Hour', episodes: 189, duration: '~60 min', category: 'Comedy' },
    { id: 4, title: 'Crime Stories', episodes: 124, duration: '~50 min', category: 'True Crime' },
    { id: 5, title: 'Wellness Weekly', episodes: 98, duration: '~35 min', category: 'Health' },
    { id: 6, title: 'Sports Talk', episodes: 276, duration: '~40 min', category: 'Sports' },
  ];

  const recentPodcasts = [
    { id: 1, title: 'AI Revolution', show: 'The Daily Tech', progress: 65 },
    { id: 2, title: 'Market Trends', show: 'Business Insider', progress: 30 },
    { id: 3, title: 'Stand-up Special', show: 'Comedy Hour', progress: 90 },
  ];

  return (
    <main className="ml-64 mr-96 mt-20 p-8 min-h-screen">
      <div className="max-w-6xl">
        {/* Header */}
        <div className="mb-10">
          <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Podcasts</h1>
          <p className="text-zinc-400">Explore podcasts from every genre</p>
        </div>

        {/* Categories */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <span>Categories</span>
          </h2>
          <div className="grid grid-cols-6 gap-4">
            {podcastCategories.map((category) => (
              <div
                key={category.id}
                className="p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all duration-300 cursor-pointer ring-1 ring-white/10 hover:ring-accent/50 hover:-translate-y-1 group"
              >
                <h3 className="font-semibold text-white mb-1 group-hover:text-accent transition-colors">
                  {category.name}
                </h3>
                <p className="text-xs text-zinc-500">{category.count} shows</p>
              </div>
            ))}
          </div>
        </div>

        {/* Recently Played */}
        {recentPodcasts.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
              <Clock className="w-6 h-6 text-accent" />
              <span>Recently Played</span>
            </h2>
            <div className="space-y-3">
              {recentPodcasts.map((podcast) => (
                <div
                  key={podcast.id}
                  className="flex items-center gap-4 p-4 bg-white/5 rounded-2xl hover:bg-white/10 transition-all duration-300 group ring-1 ring-white/10 hover:ring-accent/30"
                >
                  <div className="w-16 h-16 bg-gradient-to-br from-accent/40 to-purple-600/40 rounded-xl flex-shrink-0 ring-1 ring-white/10"></div>
                  
                  <div className="flex-1 min-w-0">
                    <h3 className="font-semibold text-white mb-1 group-hover:text-accent transition-colors">
                      {podcast.title}
                    </h3>
                    <p className="text-sm text-zinc-400">{podcast.show}</p>
                    
                    {/* Progress Bar */}
                    <div className="mt-2 h-1 bg-white/10 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-accent rounded-full transition-all duration-300"
                        style={{ width: `${podcast.progress}%` }}
                      ></div>
                    </div>
                  </div>

                  <button className="w-10 h-10 bg-accent rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg shadow-accent/30">
                    <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* All Podcasts */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <TrendingUp className="w-6 h-6 text-accent" />
            <span>Popular Podcasts</span>
          </h2>
          <div className="grid grid-cols-3 gap-6">
            {podcasts.map((podcast) => (
              <div
                key={podcast.id}
                className="group cursor-pointer"
              >
                {/* Podcast Cover */}
                <div className="relative w-full aspect-square bg-gradient-to-br from-accent/30 to-purple-600/30 rounded-2xl mb-4 shadow-lg shadow-black/30 ring-1 ring-white/10 overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-accent/10">
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-20 h-20 bg-white/20 rounded-2xl ring-1 ring-white/30 group-hover:scale-110 transition-transform duration-300"></div>
                  </div>
                  
                  {/* Play Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <div className="w-14 h-14 bg-accent rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                      <Play className="w-6 h-6 text-white fill-white ml-0.5" />
                    </div>
                  </div>

                  {/* Category Badge */}
                  <div className="absolute top-3 left-3 px-3 py-1 bg-black/60 backdrop-blur-sm rounded-full text-xs font-medium text-white">
                    {podcast.category}
                  </div>
                </div>

                {/* Podcast Info */}
                <div>
                  <h3 className="font-semibold text-white truncate mb-1 group-hover:text-accent transition-colors">
                    {podcast.title}
                  </h3>
                  <div className="flex items-center gap-2 text-sm text-zinc-400">
                    <span>{podcast.episodes} episodes</span>
                    <span>•</span>
                    <span>{podcast.duration}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
