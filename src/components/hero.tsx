
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { Play, Plus, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUser, useFirestore, useMemoFirebase, useDoc, setDocumentNonBlocking, deleteDocumentNonBlocking } from "@/firebase";
import { doc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";

export function Hero() {
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();
  const [heroData, setHeroData] = useState<any>(null);

  useEffect(() => {
    async function fetchHero() {
      const API_KEY = "d49d682d";
      // Fetching "Interstellar" as our featured hero content
      const res = await fetch(`https://www.omdbapi.com/?i=tt1156466&apikey=${API_KEY}`);
      const data = await res.json();
      setHeroData(data);
    }
    fetchHero();
  }, []);

  const HERO_ID = heroData?.imdbID || "tt1156466";
  const HERO_TITLE = heroData?.Title || "INTERSTELLAR";

  const myListRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, "users", user.uid, "myList", HERO_ID);
  }, [user, firestore, HERO_ID]);

  const { data: listEntry, isLoading: isCheckingList } = useDoc(myListRef);
  const isInList = !!listEntry;

  const handleToggleList = () => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please log in to add items to your list.",
        variant: "destructive",
      });
      return;
    }

    if (!myListRef) return;

    if (isInList) {
      deleteDocumentNonBlocking(myListRef);
      toast({
        title: "Removed from List",
        description: `${HERO_TITLE} has been removed from your list.`,
      });
    } else {
      setDocumentNonBlocking(myListRef, {
        id: HERO_ID,
        title: HERO_TITLE,
        imageUrl: heroData?.Poster || "",
        imageHint: "cinematic movie",
        addedAt: new Date().toISOString(),
        description: heroData?.Plot || "",
        rating: heroData?.imdbRating !== "N/A" ? parseFloat(heroData?.imdbRating) : 0,
        cast: heroData?.Actors || "N/A",
        year: heroData?.Year || "2024",
        genre: heroData?.Genre || "Action, Adventure, Drama"
      }, { merge: true });
      toast({
        title: "Added to List",
        description: `${HERO_TITLE} has been added to your list.`,
      });
    }
  };

  const handlePlay = async () => {
    const KINO_API_KEY = "5nRnZOQkcU93zmmjq3oQid46s07jlRyLPNY28DTWspWtJNuMPIHfaOeXowa9MBVS";
    
    try {
      // Attempt to get direct trailer from KinoCheck
      const res = await fetch(`https://api.kinocheck.de/movies?imdb_id=${HERO_ID}`);
      const data = await res.json();
      
      if (data.trailer && data.trailer.youtube_video_id) {
        window.open(`https://www.youtube.com/watch?v=${data.trailer.youtube_video_id}`, "_blank");
        return;
      }
    } catch (error) {
      console.warn("KinoCheck API lookup failed, falling back to search.");
    }

    // Fallback: Targeted YouTube search
    const query = encodeURIComponent(`${HERO_TITLE} official trailer`);
    window.open(`https://www.youtube.com/results?search_query=${query}`, "_blank");
  };

  if (!heroData) return <div className="h-[90vh] w-full bg-black animate-pulse" />;

  return (
    <div className="relative h-[90vh] w-full overflow-hidden">
      <Image
        src={heroData.Poster !== "N/A" ? heroData.Poster : "https://picsum.photos/seed/interstellar/1920/1080"}
        alt="Hero background"
        fill
        className="object-cover opacity-60"
        priority
        data-ai-hint="cinematic movie"
      />
      <div className="absolute inset-0 netflix-gradient" />
      
      <div className="absolute inset-0 flex flex-col justify-end px-4 md:px-16 pb-16 md:pb-24 pt-32">
        <div className="max-w-2xl space-y-6 animate-in fade-in slide-in-from-bottom-10 duration-1000">
          <div className="flex items-center space-x-2">
            <div className="bg-primary px-2 py-0.5 rounded text-[10px] font-bold text-white uppercase tracking-tighter shadow-lg">Movie</div>
            <span className="text-white/70 text-xs md:text-sm font-semibold tracking-widest uppercase">StreamVerse Featured</span>
          </div>
          
          <h1 className="text-4xl md:text-6xl font-black font-headline leading-[0.95] text-white drop-shadow-2xl italic tracking-tighter uppercase">
            {heroData.Title}
          </h1>
          
          <p className="max-w-xl text-base md:text-lg text-white font-medium leading-relaxed drop-shadow-md">
            {heroData.Plot}
          </p>
          
          <div className="flex items-center space-x-4 pt-4">
            <Button 
              size="lg" 
              className="bg-white text-black hover:bg-white/80 font-bold px-8 h-12 rounded transition-transform hover:scale-105"
              onClick={handlePlay}
            >
              <Play className="mr-2 h-5 w-5 fill-current" />
              Play
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className={`bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm border-white/20 px-8 h-12 rounded ${isInList ? 'bg-primary/40 border-primary' : ''}`}
              onClick={handleToggleList}
              disabled={isCheckingList}
            >
              {isInList ? <Check className="mr-2 h-5 w-5" /> : <Plus className="mr-2 h-5 w-5" />}
              My List
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
