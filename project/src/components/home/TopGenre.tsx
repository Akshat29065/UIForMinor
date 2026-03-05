export default function TopGenre() {
  const genres = [
    { name: 'Hip Hop', color: 'bg-red-500/80' },
    { name: 'Electro Pop', color: 'bg-cyan-500/80' },
    { name: 'Jazz', color: 'bg-purple-500/80' },
    { name: 'Indie', color: 'bg-orange-500/80' },
    { name: 'Dance Beat', color: 'bg-lime-500/80' },
    { name: 'Classical', color: 'bg-purple-600/80' },
    { name: 'Metal', color: 'bg-red-600/80' },
    { name: 'Rock', color: 'bg-gray-600/80' },
    { name: 'Country', color: 'bg-green-500/80' },
  ];

  return (
    <section>
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-white tracking-tight">TOP GENRE</h2>
        <a href="#" className="text-sm text-gray-400 hover:text-accent font-medium transition-colors duration-300">
          More list
        </a>
      </div>
      <div className="flex flex-wrap gap-3">
        {genres.map((genre, index) => (
          <button
            key={index}
            className={`px-8 py-4 ${genre.color} text-white font-semibold rounded-2xl hover:scale-105 active:scale-95 transition-all duration-300 ease-in-out shadow-lg shadow-black/30 hover:shadow-xl ring-1 ring-white/20`}
          >
            {genre.name}
          </button>
        ))}
      </div>
    </section>
  );
}
