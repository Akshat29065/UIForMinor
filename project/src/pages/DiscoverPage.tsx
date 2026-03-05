import FeaturesSection from '../components/home/FeaturesSection';
import TopArtists from '../components/home/TopArtists';
import TopCollection from '../components/home/TopCollection';
import TopGenre from '../components/home/TopGenre';

export default function DiscoverPage() {
  return (
    <main className="ml-64 mr-96 mt-20 p-8">
      <FeaturesSection />
      <TopArtists />
      <TopCollection />
      <TopGenre />
    </main>
  );
}
