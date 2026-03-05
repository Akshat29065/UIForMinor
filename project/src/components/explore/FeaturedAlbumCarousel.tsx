import { ChevronRight } from 'lucide-react';

export default function FeaturedAlbumCarousel() {
  const albums = [
    { title: 'Like Water - The 1st Mini Album', artist: 'Wendy' },
    { title: '-R-', artist: 'Rose' },
    { title: 'Album Preview', artist: 'Artist Name' },
  ];

  return (
    <section className="mb-16">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-white tracking-tight">Featured Album</h2>
        <button className="text-accent hover:text-white font-semibold flex items-center gap-1 transition-all duration-300 group">
          See All
          <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
      <div className="flex gap-6 overflow-x-auto pb-4 custom-scrollbar">
        {albums.map((album, index) => (
          <div
            key={index}
            className="flex-shrink-0 w-96 aspect-[4/3] bg-gradient-to-br from-accent/20 to-purple-600/20 rounded-2xl flex items-end p-8 cursor-pointer hover:shadow-2xl hover:shadow-accent/20 transition-all duration-300 ease-in-out group relative overflow-hidden ring-1 ring-white/10 hover:-translate-y-1"
          >
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent group-hover:from-black/70 transition-all"></div>
            <div className="relative z-10">
              <h3 className="text-white text-xl font-bold mb-1 tracking-tight">{album.title}</h3>
              <p className="text-gray-300 text-sm">{album.artist}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
