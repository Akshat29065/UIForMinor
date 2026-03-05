import { Play, Shuffle } from 'lucide-react';
import { useState } from 'react';

export default function ArtistsPage() {
  const [selectedArtist, setSelectedArtist] = useState('Ed Sheeran');

  const artists = [
    { id: 1, name: 'BTS' },
    { id: 2, name: 'Bruno Mars, Silk Sonic' },
    { id: 3, name: 'Ed Sheeran' },
    { id: 4, name: 'ROSÉ' },
    { id: 5, name: 'Justin Bieber' },
    { id: 6, name: 'TWICE' },
    { id: 7, name: 'WENDY' },
    { id: 8, name: 'Eminem' },
    { id: 9, name: 'Linkin Park' },
  ];

  const artistDetails: Record<string, any> = {
    'Ed Sheeran': {
      albums: '12 albums',
      songs: '192 songs',
      albumList: [
        { id: 1, title: 'Afterglow', year: '2020' },
        { id: 2, title: 'No.6 Collaborations Project', year: '2019' },
      ],
    },
    'BTS': {
      albums: '18 albums',
      songs: '245 songs',
      albumList: [
        { id: 1, title: 'Map of the Soul: 7', year: '2020' },
        { id: 2, title: 'BE', year: '2020' },
      ],
    },
    'ROSÉ': {
      albums: '2 albums',
      songs: '8 songs',
      albumList: [
        { id: 1, title: '-R-', year: '2021' },
        { id: 2, title: 'Singles', year: '2021' },
      ],
    },
  };

  const currentDetails = artistDetails[selectedArtist] || artistDetails['Ed Sheeran'];

  return (
    <main className="ml-64 mr-96 mt-20 p-8 bg-gradient-to-b from-[#0f0f14] to-[#1a1a24] min-h-screen">
      <div className="mb-8">
        <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Artists</h1>
        <div className="h-px bg-white/10 mt-6"></div>
      </div>

      <div className="grid grid-cols-12 gap-8">
        {/* Left Artist List */}
        <div className="col-span-3 space-y-2">
          {artists.map((artist) => (
            <button
              key={artist.id}
              onClick={() => setSelectedArtist(artist.name)}
              className={`w-full flex items-center gap-4 py-3 px-4 rounded-xl transition-all duration-200 group ${
                selectedArtist === artist.name
                  ? 'bg-accent/10 text-accent font-medium relative'
                  : 'hover:bg-white/5 text-zinc-300 hover:text-white'
              }`}
            >
              {selectedArtist === artist.name && (
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-10 bg-accent rounded-full shadow-lg shadow-accent/50"></div>
              )}
              <div className={`w-12 h-12 rounded-full flex-shrink-0 ring-2 transition-all duration-200 ${
                selectedArtist === artist.name
                  ? 'bg-gradient-to-br from-accent/40 to-purple-600/40 ring-accent/30'
                  : 'bg-white/5 ring-white/10 group-hover:ring-white/20'
              }`}></div>
              <span className="truncate text-sm">{artist.name}</span>
            </button>
          ))}
        </div>

        {/* Center Artist Detail Section */}
        <div className="col-span-9">
          <div className="mb-8">
            {/* Artist Header */}
            <div className="mb-6">
              <h2 className="text-3xl font-bold text-white tracking-wide mb-3">{selectedArtist}</h2>
              <div className="flex items-center gap-4 text-sm text-zinc-400 mb-6">
                <span>{currentDetails.albums}</span>
                <span>•</span>
                <span>{currentDetails.songs}</span>
              </div>

              {/* Action Buttons */}
              <div className="flex items-center gap-4">
                <button className="flex items-center gap-2 px-6 py-2 bg-accent hover:bg-accent/90 text-white font-semibold rounded-full shadow-lg shadow-accent/30 transition-all duration-300 hover:scale-105 active:scale-95">
                  <Play className="w-4 h-4 fill-current" />
                  <span>Play</span>
                </button>
                <button className="flex items-center gap-2 px-6 py-2 bg-white/5 hover:bg-white/10 text-white font-medium rounded-full transition-all duration-300 hover:scale-105 active:scale-95">
                  <Shuffle className="w-4 h-4" />
                  <span>Shuffle</span>
                </button>
              </div>
            </div>

            {/* Divider */}
            <div className="h-px bg-white/10 mb-8"></div>

            {/* Albums Section */}
            <div>
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-semibold text-white">Albums</h3>
                <a href="#" className="text-sm text-accent hover:text-white transition-colors duration-200">
                  See More by {selectedArtist} →
                </a>
              </div>

              <div className="grid grid-cols-4 gap-6">
                {currentDetails.albumList.map((album: any) => (
                  <div
                    key={album.id}
                    className="group cursor-pointer"
                  >
                    {/* Album Cover */}
                    <div className="relative w-full aspect-square bg-gradient-to-br from-white/5 to-white/10 rounded-2xl mb-4 shadow-lg shadow-black/30 ring-1 ring-white/10 overflow-hidden transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-accent/10">
                      {/* Gradient Overlay on Hover */}
                      <div className="absolute inset-0 bg-gradient-to-t from-accent/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                      
                      {/* Play Button Overlay */}
                      <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                        <div className="w-12 h-12 bg-accent rounded-full flex items-center justify-center shadow-lg hover:scale-110 transition-transform">
                          <Play className="w-5 h-5 text-white fill-white ml-0.5" />
                        </div>
                      </div>
                    </div>

                    {/* Album Info */}
                    <div>
                      <h4 className="font-medium text-white truncate mb-1 group-hover:text-accent transition-colors">
                        {album.title}
                      </h4>
                      <p className="text-sm text-zinc-500">{album.year}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </main>
  );
}
