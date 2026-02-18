
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { MovieRow } from "@/components/movie-row";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const trending = PlaceHolderImages.filter(img => img.id.startsWith("trending")).map(img => ({
    id: img.id,
    title: img.description.split(" poster")[0],
    imageUrl: img.imageUrl,
    imageHint: img.imageHint
  }));

  const originals = PlaceHolderImages.filter(img => img.id.startsWith("original")).map(img => ({
    id: img.id,
    title: img.description,
    imageUrl: img.imageUrl,
    imageHint: img.imageHint
  }));

  const comedy = PlaceHolderImages.filter(img => img.id.startsWith("comedy")).map(img => ({
    id: img.id,
    title: img.description,
    imageUrl: img.imageUrl,
    imageHint: img.imageHint
  }));

  return (
    <main className="min-h-screen bg-background">
      <Navbar />
      <Hero />
      
      <div className="-mt-32 relative z-10 space-y-12 pb-20">
        <MovieRow title="Trending Now" movies={trending} />
        <MovieRow title="StreamVerse Originals" movies={originals} />
        <MovieRow title="Action Packed" movies={trending.reverse()} />
        <MovieRow title="Top Comedy Hits" movies={comedy} />
      </div>

      <footer className="py-12 px-4 md:px-16 border-t border-border/40 text-muted-foreground text-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
          <div className="flex flex-col space-y-3">
            <p className="font-bold text-white mb-2">Platform</p>
            <a href="#" className="hover:underline">Audio Description</a>
            <a href="#" className="hover:underline">Help Centre</a>
            <a href="#" className="hover:underline">Gift Cards</a>
          </div>
          <div className="flex flex-col space-y-3">
            <p className="font-bold text-white mb-2">Legal</p>
            <a href="#" className="hover:underline">Media Centre</a>
            <a href="#" className="hover:underline">Privacy</a>
            <a href="#" className="hover:underline">Terms of Use</a>
          </div>
          <div className="flex flex-col space-y-3">
            <p className="font-bold text-white mb-2">Contact</p>
            <a href="#" className="hover:underline">Investor Relations</a>
            <a href="#" className="hover:underline">Jobs</a>
            <a href="#" className="hover:underline">Contact Us</a>
          </div>
          <div className="flex flex-col space-y-3">
            <p className="font-bold text-white mb-2">Region</p>
            <a href="#" className="hover:underline">Cookie Preferences</a>
            <a href="#" className="hover:underline">Corporate Information</a>
          </div>
        </div>
        <p className="mt-12 text-center">&copy; 2024 StreamVerse Entertainment. All rights reserved.</p>
      </footer>
    </main>
  );
}
