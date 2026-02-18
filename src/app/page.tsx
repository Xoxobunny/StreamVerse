"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { MovieRow } from "@/components/movie-row";
import { Skeleton } from "@/components/ui/skeleton";
import { Tv, Download, Monitor, Smile } from "lucide-react";

interface StreamingContent {
  id: string;
  title: string;
  imageUrl: string;
  imageHint: string;
  description?: string;
  rating?: number;
}

export default function Home() {
  const [sections, setSections] = useState<{
    live: StreamingContent[];
    popular: StreamingContent[];
    comedy: StreamingContent[];
    drama: StreamingContent[];
  }>({
    live: [],
    popular: [],
    comedy: [],
    drama: [],
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchAllContent() {
      try {
        const fetchItems = async (query: string) => {
          const res = await fetch(`https://api.tvmaze.com/search/shows?q=${query}`);
          const data = await res.json();
          return data.slice(0, 10).map((item: any) => ({
            id: item.show.id.toString(),
            title: item.show.name,
            imageUrl: item.show.image?.original || item.show.image?.medium || `https://picsum.photos/seed/${item.show.id}/400/600`,
            imageHint: "tv show poster",
            description: item.show.summary,
            rating: item.show.rating?.average,
          }));
        };

        const [popular, comedy, drama, live] = await Promise.all([
          fetchItems("top"),
          fetchItems("comedy"),
          fetchItems("action"),
          fetchItems("drama"),
        ]);

        setSections({ popular, comedy, drama, live });
      } catch (error) {
        console.error("Failed to fetch content:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchAllContent();
  }, []);

  const ReasonCard = ({ icon: Icon, title, description }: { icon: any, title: string, description: string }) => (
    <div className="reason-card-gradient p-8 rounded-2xl space-y-4 border border-white/5 hover:border-white/20 transition-all cursor-default">
      <div className="flex items-center justify-between">
        <h3 className="text-xl font-bold text-white">{title}</h3>
        <Icon className="h-8 w-8 text-primary" />
      </div>
      <p className="text-muted-foreground text-sm leading-relaxed">{description}</p>
    </div>
  );

  return (
    <main className="min-h-screen bg-black overflow-x-hidden">
      <Navbar />
      <Hero />
      
      <div className="relative z-10 bg-black">
        <div className="curve-separator" />
        
        <div className="space-y-16 pb-32 mt-12">
          {loading ? (
            <div className="px-4 md:px-16 space-y-12">
              {[1, 2, 3].map((i) => (
                <div key={i} className="space-y-4">
                  <Skeleton className="h-8 w-48 bg-muted/20" />
                  <div className="flex space-x-6">
                    {[1, 2, 3, 4, 5].map((j) => (
                      <Skeleton key={j} className="h-[300px] w-[200px] bg-muted/10 rounded-lg" />
                    ))}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <>
              <MovieRow title="Trending Now" movies={sections.popular} isNumbered />
              <MovieRow title="New & Popular" movies={sections.live} />
              
              <section className="px-4 md:px-16 space-y-10 py-16">
                <h2 className="text-2xl md:text-3xl font-bold text-white">More reasons to join</h2>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                  <ReasonCard 
                    icon={Tv} 
                    title="Enjoy on your TV" 
                    description="Watch on smart TVs, PlayStation, Xbox, Chromecast, Apple TV, Blu-ray players and more." 
                  />
                  <ReasonCard 
                    icon={Download} 
                    title="Download shows" 
                    description="Save your favourites easily and always have something to watch offline anywhere." 
                  />
                  <ReasonCard 
                    icon={Monitor} 
                    title="Watch everywhere" 
                    description="Stream unlimited movies and TV shows on your phone, tablet, laptop, and TV." 
                  />
                  <ReasonCard 
                    icon={Smile} 
                    title="Profiles for kids" 
                    description="Send kids on adventures with their favourite characters in a space made just for them." 
                  />
                </div>
              </section>

              <MovieRow title="Action Hits" movies={sections.drama} />
              <MovieRow title="Comedy Favorites" movies={sections.comedy} />
            </>
          )}
        </div>
      </div>

      <footer className="py-20 px-4 md:px-16 border-t border-white/5 bg-black text-muted-foreground text-sm">
        <div className="max-w-7xl mx-auto space-y-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            <div className="space-y-3">
              <a href="#" className="hover:underline">Audio Description</a>
              <a href="#" className="block hover:underline">Help Centre</a>
              <a href="#" className="block hover:underline">Gift Cards</a>
            </div>
            <div className="space-y-3">
              <a href="#" className="hover:underline">Media Centre</a>
              <a href="#" className="block hover:underline">Privacy</a>
              <a href="#" className="block hover:underline">Legal Notices</a>
            </div>
            <div className="space-y-3">
              <a href="#" className="hover:underline">Investor Relations</a>
              <a href="#" className="block hover:underline">Jobs</a>
              <a href="#" className="block hover:underline">Cookie Preferences</a>
            </div>
            <div className="space-y-3">
              <a href="#" className="hover:underline">Corporate Information</a>
              <a href="#" className="block hover:underline">Contact Us</a>
            </div>
          </div>
          <div className="pt-8 flex flex-col items-start space-y-4">
            <p className="text-xs opacity-50">&copy; 1997-2024 StreamVerse, Inc.</p>
          </div>
        </div>
      </footer>
    </main>
  );
}