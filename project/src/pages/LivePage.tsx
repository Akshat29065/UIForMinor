import { Play, Users, Video } from 'lucide-react';

export default function LivePage() {
  const liveEvents = [
    {
      id: 1,
      title: 'Summer Music Festival 2026',
      host: 'DJ Marshmello',
      viewers: '24.5K',
      isLive: true,
      category: 'Concert',
    },
    {
      id: 2,
      title: 'Acoustic Sessions Vol. 12',
      host: 'Ed Sheeran',
      viewers: '18.2K',
      isLive: true,
      category: 'Live Session',
    },
    {
      id: 3,
      title: 'Hip Hop Cypher Live',
      host: 'Kendrick Lamar',
      viewers: '31.8K',
      isLive: true,
      category: 'Performance',
    },
    {
      id: 4,
      title: 'Jazz Night at Blue Note',
      host: 'Herbie Hancock',
      viewers: '9.4K',
      isLive: true,
      category: 'Concert',
    },
    {
      id: 5,
      title: 'Electronic Rave Party',
      host: 'Calvin Harris',
      viewers: '42.1K',
      isLive: true,
      category: 'DJ Set',
    },
    {
      id: 6,
      title: 'Indie Unplugged',
      host: 'Bon Iver',
      viewers: '12.3K',
      isLive: true,
      category: 'Live Session',
    },
  ];

  const upcomingEvents = [
    { id: 1, title: 'Rock Legends Reunion', host: 'Foo Fighters', startsIn: '2 hours' },
    { id: 2, title: 'Classical Orchestra Night', host: 'Vienna Philharmonic', startsIn: '5 hours' },
    { id: 3, title: 'K-Pop Special Show', host: 'BTS', startsIn: '1 day' },
  ];

  return (
    <main className="ml-64 mr-96 mt-20 p-8 min-h-screen">
      <div className="max-w-6xl">
        {/* Header */}
        <div className="mb-10">
          <div className="flex items-center gap-3 mb-2">
            <Video className="w-10 h-10 text-accent" />
            <h1 className="text-4xl font-bold text-white tracking-tight">Live Events</h1>
          </div>
          <p className="text-zinc-400">Watch live performances and concerts from around the world</p>
        </div>

        {/* Live Now Section */}
        <div className="mb-12">
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 bg-red-500 rounded-full animate-pulse"></div>
              <span>Live Now</span>
            </div>
          </h2>

          <div className="grid grid-cols-2 gap-6">
            {liveEvents.map((event) => (
              <div
                key={event.id}
                className="group cursor-pointer"
              >
                {/* Event Card */}
                <div className="relative w-full aspect-video bg-gradient-to-br from-accent/30 to-purple-600/30 rounded-2xl mb-4 shadow-lg shadow-black/30 ring-1 ring-white/10 overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-accent/10">
                  {/* Background Pattern */}
                  <div className="absolute inset-0 flex items-center justify-center">
                    <Video className="w-24 h-24 text-white/20 group-hover:text-white/30 transition-colors duration-300" />
                  </div>

                  {/* Live Badge */}
                  {event.isLive && (
                    <div className="absolute top-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-red-500 rounded-full shadow-lg z-10">
                      <div className="w-2 h-2 bg-white rounded-full animate-pulse"></div>
                      <span className="text-xs font-bold text-white uppercase">Live</span>
                    </div>
                  )}

                  {/* Category Badge */}
                  <div className="absolute top-4 right-4 px-3 py-1 bg-black/60 backdrop-blur-sm rounded-full text-xs font-medium text-white z-10">
                    {event.category}
                  </div>

                  {/* Viewers Count */}
                  <div className="absolute bottom-4 left-4 flex items-center gap-2 px-3 py-1.5 bg-black/60 backdrop-blur-sm rounded-full z-10">
                    <Users className="w-4 h-4 text-white" />
                    <span className="text-xs font-medium text-white">{event.viewers} watching</span>
                  </div>

                  {/* Join Button Overlay */}
                  <div className="absolute inset-0 flex items-center justify-center bg-black/40 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <button className="px-8 py-3 bg-accent hover:bg-accent/90 text-white font-bold rounded-full transition-all duration-300 hover:scale-110 active:scale-95 shadow-lg shadow-accent/50 flex items-center gap-2">
                      <Play className="w-5 h-5 fill-white" />
                      <span>Join Stream</span>
                    </button>
                  </div>
                </div>

                {/* Event Info */}
                <div>
                  <h3 className="font-semibold text-white text-lg mb-1 group-hover:text-accent transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-sm text-zinc-400">Hosted by {event.host}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Upcoming Events */}
        <div>
          <h2 className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
            <span>Coming Soon</span>
          </h2>
          <div className="space-y-3">
            {upcomingEvents.map((event) => (
              <div
                key={event.id}
                className="flex items-center gap-4 p-5 bg-white/5 rounded-2xl hover:bg-white/10 transition-all duration-300 group ring-1 ring-white/10 hover:ring-accent/30"
              >
                {/* Event Icon */}
                <div className="w-16 h-16 bg-gradient-to-br from-accent/30 to-purple-600/30 rounded-xl flex-shrink-0 ring-1 ring-white/10 flex items-center justify-center">
                  <Video className="w-8 h-8 text-white" />
                </div>

                {/* Event Info */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-semibold text-white mb-1 group-hover:text-accent transition-colors">
                    {event.title}
                  </h3>
                  <p className="text-sm text-zinc-400">Hosted by {event.host}</p>
                </div>

                {/* Countdown */}
                <div className="text-right">
                  <p className="text-xs text-zinc-500 uppercase mb-1">Starts in</p>
                  <p className="text-sm font-semibold text-accent">{event.startsIn}</p>
                </div>

                {/* Notify Button */}
                <button className="px-5 py-2.5 bg-accent/10 hover:bg-accent text-accent hover:text-white font-semibold rounded-full transition-all duration-300 ring-1 ring-accent/50 hover:scale-105 active:scale-95">
                  Notify Me
                </button>
              </div>
            ))}
          </div>
        </div>
      </div>
    </main>
  );
}
