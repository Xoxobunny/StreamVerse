"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { MovieRow } from "@/components/movie-row";
import { Skeleton } from "@/components/ui/skeleton";
import { Tv, Download, Monitor, Smile, Heart } from "lucide-react";

interface StreamingContent {
  id: string;
  title: string;
  imageUrl: string;
  imageHint: string;
  description?: string;
  rating?: number;
  cast?: string;
  year?: string;
  genre?: string;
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
      const API_KEY = "d49d682d";
      const BASE_URL = "https://www.omdbapi.com/";

      try {
        const fetchItems = async (query: string) => {
          const searchRes = await fetch(`${BASE_URL}?s=${query}&apikey=${API_KEY}&type=movie`);
          const searchData = await searchRes.json();
          
          if (!searchData.Search) return [];

          // Fetch details for the first 8 items to get ratings and plot
          const detailPromises = searchData.Search.slice(0, 8).map(async (item: any) => {
            const detailRes = await fetch(`${BASE_URL}?i=${item.imdbID}&apikey=${API_KEY}`);
            return detailRes.json();
          });

          const details = await Promise.all(detailPromises);
          
          return details.map((item: any) => ({
            id: item.imdbID,
            title: item.Title,
            imageUrl: item.Poster !== "N/A" ? item.Poster : `https://picsum.photos/seed/${item.imdbID}/400/600`,
            imageHint: "movie poster",
            description: item.Plot,
            rating: item.imdbRating !== "N/A" ? parseFloat(item.imdbRating) : 0,
            cast: item.Actors,
            year: item.Year,
            genre: item.Genre
          }));
        };

        const [popular, comedy, drama, live] = await Promise.all([
          fetchItems("star wars"),
          fetchItems("comedy"),
          fetchItems("action"),
          fetchItems("avengers"),
        ]);

        setSections({ popular, comedy, drama, live });
      } catch (error) {
        console.error("Failed to fetch content from OMDb:", error);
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
      
      <div className="relative z-10 bg-black -mt-4">
        <div className="curve-separator" />
        
        <div className="space-y-2 pb-10 mt-2">
          {loading ? (
            <div className="px-4 md:px-16 space-y-8">
              {[1, 2].map((i) => (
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
              
              <section className="px-4 md:px-16 space-y-8 py-12">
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

              <section className="py-24 px-4 md:px-16 text-center space-y-8 bg-gradient-to-b from-transparent to-primary/5">
                <div className="max-w-4xl mx-auto space-y-6 animate-in fade-in slide-in-from-bottom-8 duration-1000">
                  <div className="flex justify-center">
                    <div className="bg-primary/20 p-4 rounded-full">
                      <Heart className="h-10 w-10 text-primary fill-current" />
                    </div>
                  </div>
                  <h2 className="text-4xl md:text-6xl font-black font-headline italic tracking-tighter text-white leading-none">
                    THANKS FOR <br />WATCHING WITH <span className="text-primary">US</span>
                  </h2>
                  <p className="text-muted-foreground text-lg md:text-xl font-medium max-w-2xl mx-auto leading-relaxed">
                    Your support means the world to our universe. We're constantly adding new stories, epic adventures, and cinematic masterpieces just for you.
                  </p>
                  <div className="pt-10 flex flex-col items-center space-y-4">
                    <p className="text-xs uppercase tracking-[0.4em] text-primary font-bold">Stay Cinematic</p>
                    <div className="h-1.5 w-24 bg-primary rounded-full shadow-[0_0_15px_rgba(103,58,183,0.5)]" />
                  </div>
                </div>
              </section>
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
              <a href="#" className="block hover:underline">Media Centre</a>
              <a href="#" className="block hover:underline">Privacy</a>
              <a href="#" className="block hover:underline">Legal Notices</a>
            </div>
            <div className="space-y-3">
              <a href="#" className="block hover:underline">Investor Relations</a>
              <a href="#" className="block hover:underline">Jobs</a>
              <a href="#" className="block hover:underline">Cookie Preferences</a>
            </div>
            <div className="space-y-3">
              <a href="#" className="block hover:underline">Corporate Information</a>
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
