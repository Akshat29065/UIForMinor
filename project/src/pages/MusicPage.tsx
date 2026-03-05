import FeaturesSection from '../components/home/FeaturesSection';
import TopArtists from '../components/home/TopArtists';
import TopCollection from '../components/home/TopCollection';
import TopGenre from '../components/home/TopGenre';

export default function MusicPage() {
  return (
    <main className="ml-64 mr-96 mt-20 p-8 min-h-screen">
      <div className="mb-10">
        <h1 className="text-4xl font-bold text-white tracking-tight mb-2">Music</h1>
        <p className="text-zinc-400">Discover the best music from around the world</p>
      </div>
      
      <FeaturesSection />
      <TopArtists />
      <TopCollection />
      <TopGenre />
    </main>
  );
}
