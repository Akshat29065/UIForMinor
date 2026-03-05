export default function FeaturesSection() {
  return (
    <section className="mb-16">
      <h2 className="text-xs font-semibold text-accent uppercase tracking-wider mb-6 px-1">
        Our Features
      </h2>
      <div className="bg-gradient-to-r from-accent/10 to-purple-600/10 rounded-2xl p-12 relative overflow-hidden ring-1 ring-white/10 shadow-xl shadow-black/30 hover:shadow-accent/10 transition-all duration-500 group">
        <div className="absolute right-8 top-1/2 -translate-y-1/2 flex flex-col gap-2">
          <div className="w-1.5 h-20 bg-accent rounded-full shadow-lg shadow-accent/50"></div>
          <div className="w-1.5 h-4 bg-accent/60 rounded-full"></div>
          <div className="w-1.5 h-4 bg-accent/40 rounded-full"></div>
          <div className="w-1.5 h-4 bg-accent/20 rounded-full"></div>
        </div>

        <div className="max-w-2xl">
          <h3 className="text-4xl font-bold text-white mb-8 leading-tight tracking-tight">
            Get Premium Access &<br />
            Unlock All Popular Songs
          </h3>
          <div className="flex items-center gap-4">
            <button className="px-8 py-3.5 bg-gradient-to-r from-accent to-purple-600 text-white font-semibold rounded-2xl hover:shadow-xl hover:shadow-accent/30 transition-all duration-300 ease-in-out hover:scale-105 active:scale-95">
              Getting Now
            </button>
            <a href="#" className="text-accent font-semibold hover:text-white transition-colors duration-300">
              1 Month Free Trial
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
