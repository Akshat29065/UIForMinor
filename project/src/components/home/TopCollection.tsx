export default function TopCollection() {
  return (
    <section className="mb-16">
      <div className="flex items-center justify-between mb-8">
        <h2 className="text-2xl font-bold text-white tracking-tight">TOP COLLECTION</h2>
        <a href="#" className="text-sm text-gray-400 hover:text-accent font-medium transition-colors duration-300">
          More list
        </a>
      </div>
      <div className="grid grid-cols-3 gap-6">
        {[1, 2, 3, 4, 5, 6].map((item) => (
          <div key={item} className="aspect-square bg-gradient-to-br from-white/5 to-white/10 rounded-2xl hover:from-white/10 hover:to-white/15 transition-all duration-300 ease-in-out cursor-pointer ring-1 ring-white/10 hover:-translate-y-1 hover:shadow-xl hover:shadow-accent/10 group">
            <div className="w-full h-full flex items-center justify-center">
              <div className="w-20 h-20 rounded-xl bg-white/10 group-hover:bg-accent/20 transition-all duration-300 ring-1 ring-white/20"></div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
