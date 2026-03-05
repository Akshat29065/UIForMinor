import FeaturedAlbumCarousel from '../components/explore/FeaturedAlbumCarousel';
import NewMusicGrid from '../components/explore/NewMusicGrid';
import PlaylistsYouNeed from '../components/explore/PlaylistsYouNeed';

export default function ExplorePage() {
  return (
    <main className="ml-64 mr-96 mt-20 p-8">
      <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-accent to-purple-500 mb-12 tracking-tight">Explore</h1>
      <FeaturedAlbumCarousel />
      <NewMusicGrid />
      <PlaylistsYouNeed />
    </main>
  );
}
