export default function TopArtists() {
  const artists = [
    { name: 'Justin bieber', plays: '32M Plays' },
    { name: 'BTS', plays: '30M Plays' },
    { name: 'Billie eilish', plays: '28M Plays' },
    { name: 'Charlie Puth', plays: '27M Plays' },
    { name: 'Ed Sheeran', plays: '25M Plays' },
    { name: 'Blackpink', plays: '23M Plays' },
  ];

  return (
    <section className="mb-16">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-white tracking-tight">TOP ARTISTS</h2>
        <a href="#" className="text-sm text-gray-400 hover:text-accent font-medium transition-colors duration-300">
          More list
        </a>
      </div>
      <div className="grid grid-cols-6 gap-6">
        {artists.map((artist, index) => (
          <div key={index} className="text-center group cursor-pointer">
            <div className="w-full aspect-square bg-white/5 rounded-2xl mb-4 group-hover:bg-white/10 transition-all duration-300 ease-in-out group-hover:-translate-y-1 group-hover:shadow-xl group-hover:shadow-accent/10 ring-1 ring-white/10"></div>
            <h3 className="font-semibold text-white mb-1 text-sm group-hover:text-accent transition-colors duration-300">{artist.name}</h3>
            <p className="text-xs text-gray-400">{artist.plays}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
