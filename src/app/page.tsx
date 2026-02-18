"use client";

import { useEffect, useState } from "react";
import { Navbar } from "@/components/navbar";
import { Hero } from "@/components/hero";
import { MovieRow } from "@/components/movie-row";
import { Skeleton } from "@/components/ui/skeleton";

interface StreamingContent {
  id: string;
  title: string;
  imageUrl: string;
  imageHint: string;
  rating?: string;
  category?: string;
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
        // Fetch Live Schedule
        const scheduleRes = await fetch("https://api.tvmaze.com/schedule?country=US");
        const scheduleData = await scheduleRes.json();
        
        // Fetch Popular Shows (using a broad search)
        const popularRes = await fetch("https://api.tvmaze.com/search/shows?q=star");
        const popularData = await popularRes.json();

        // Fetch Comedy Shows
        const comedyRes = await fetch("https://api.tvmaze.com/search/shows?q=comedy");
        const comedyData = await comedyRes.json();

        // Fetch Drama Shows
        const dramaRes = await fetch("https://api.tvmaze.com/search/shows?q=drama");
        const dramaData = await dramaRes.json();
        
        const formatItem = (item: any) => {
          const show = item.show || item;
          return {
            id: show.id.toString() + Math.random(),
            title: show.name,
            imageUrl: show.image?.medium || `https://picsum.photos/seed/${show.id}/400/600`,
            imageHint: "tv show",
            rating: show.rating?.average ? `${Math.round(show.rating.average * 10)}% Match` : "New",
            category: show.genres?.[0] || "Featured"
          };
        };

        setSections({
          live: scheduleData.slice(0, 10).map(formatItem),
          popular: popularData.slice(0, 10).map(formatItem),
          comedy: comedyData.slice(0, 10).map(formatItem),
          drama: dramaData.slice(0, 10).map(formatItem),
        });
      } catch (error) {
        console.error("Failed to fetch streaming content:", error);
      } finally {
        setLoading(false);
      }
    }

    fetchAllContent();
  }, []);

  const RowSkeleton = () => (
    <div className="px-4 md:px-16 space-y-4 py-8">
      <Skeleton className="h-8 w-48 bg-muted/20" />
      <div className="flex space-x-4 overflow-hidden">
        {[1, 2, 3, 4, 5].map((i) => (
          <Skeleton key={i} className="h-48 min-w-[240px] md:min-w-[300px] bg-muted/10 rounded-sm" />
        ))}
      </div>
    </div>
  );

  return (
    <main className="min-h-screen bg-background overflow-x-hidden">
      <Navbar />
      <Hero />
      
      {/* Reduced negative margin to prevent congestion with Hero text */}
      <div className="-mt-20 relative z-10 space-y-16 pb-32">
        {loading ? (
          <>
            <RowSkeleton />
            <RowSkeleton />
            <RowSkeleton />
          </>
        ) : (
          <>
            <MovieRow title="Live on StreamVerse" movies={sections.live} />
            <MovieRow title="Trending Now" movies={sections.popular} />
            <MovieRow title="Top Comedy Hits" movies={sections.comedy} />
            <MovieRow title="Captivating Dramas" movies={sections.drama} />
            <MovieRow title="New & Noteworthy" movies={[...sections.popular].reverse()} />
          </>
        )}
      </div>

      <footer className="py-20 px-4 md:px-16 border-t border-border/10 bg-black/40 text-muted-foreground text-sm">
        <div className="max-w-7xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-12">
          <div className="flex flex-col space-y-3">
            <p className="font-bold text-white mb-2 uppercase tracking-wider text-xs">Platform</p>
            <a href="#" className="hover:text-white transition-colors">Audio Description</a>
            <a href="#" className="hover:text-white transition-colors">Help Centre</a>
            <a href="#" className="hover:text-white transition-colors">Gift Cards</a>
          </div>
          <div className="flex flex-col space-y-3">
            <p className="font-bold text-white mb-2 uppercase tracking-wider text-xs">Legal</p>
            <a href="#" className="hover:text-white transition-colors">Media Centre</a>
            <a href="#" className="hover:text-white transition-colors">Privacy</a>
            <a href="#" className="hover:text-white transition-colors">Terms of Use</a>
          </div>
          <div className="flex flex-col space-y-3">
            <p className="font-bold text-white mb-2 uppercase tracking-wider text-xs">Contact</p>
            <a href="#" className="hover:text-white transition-colors">Investor Relations</a>
            <a href="#" className="hover:text-white transition-colors">Jobs</a>
            <a href="#" className="hover:text-white transition-colors">Contact Us</a>
          </div>
          <div className="flex flex-col space-y-3">
            <p className="font-bold text-white mb-2 uppercase tracking-wider text-xs">Region</p>
            <a href="#" className="hover:text-white transition-colors">Cookie Preferences</a>
            <a href="#" className="hover:text-white transition-colors">Corporate Information</a>
          </div>
        </div>
        <div className="mt-20 flex flex-col items-center space-y-4">
          <Link href="/" className="text-xl font-bold tracking-tighter text-primary/50 font-headline">
            STREAM<span className="text-accent/50">VERSE</span>
          </Link>
          <p className="text-center text-xs opacity-50">&copy; 2024 StreamVerse Entertainment. All rights reserved.</p>
        </div>
      </footer>
    </main>
  );
}

import Link from "next/link";
