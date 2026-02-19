
"use client";

import Image from "next/image";
import { useState } from "react";
import { Play, Plus, Info, Check, Star } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUser, useFirestore, useMemoFirebase, useDoc, setDocumentNonBlocking, deleteDocumentNonBlocking } from "@/firebase";
import { doc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

interface MovieCardProps {
  id: string;
  title: string;
  imageUrl: string;
  imageHint: string;
  rank?: number;
  description?: string;
  rating?: number;
  cast?: string;
  year?: string;
  genre?: string;
}

export function MovieCard({ id, title, imageUrl, imageHint, rank, description, rating, cast, year, genre }: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false);
  const { user } = useUser();
  const firestore = useFirestore();
  const { toast } = useToast();

  const myListRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, "users", user.uid, "myList", id);
  }, [user, firestore, id]);

  const { data: listEntry, isLoading: isCheckingList } = useDoc(myListRef);
  const isInList = !!listEntry;

  const handleToggleList = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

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
        description: `${title} has been removed from your list.`,
      });
    } else {
      setDocumentNonBlocking(myListRef, {
        id,
        title,
        imageUrl,
        imageHint,
        addedAt: new Date().toISOString(),
        description: description || "",
        rating: rating || 0,
        cast: cast || "N/A",
        year: year || "2024",
        genre: genre || "Action, Adventure, Drama"
      }, { merge: true });
      toast({
        title: "Added to List",
        description: `${title} has been added to your list.`,
      });
    }
  };

  const handlePlay = async (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    
    const KINO_API_KEY = "5nRnZOQkcU93zmmjq3oQid46s07jlRyLPNY28DTWspWtJNuMPIHfaOeXowa9MBVS";
    
    try {
      // Attempt to get direct trailer from KinoCheck using IMDb ID
      const res = await fetch(`https://api.kinocheck.de/movies?imdb_id=${id}`);
      const data = await res.json();
      
      if (data.trailer && data.trailer.youtube_video_id) {
        window.open(`https://www.youtube.com/watch?v=${data.trailer.youtube_video_id}`, "_blank");
        return;
      }
    } catch (error) {
      console.warn("KinoCheck API lookup failed for " + title);
    }

    // Fallback: Targeted YouTube search
    const query = encodeURIComponent(`${title} official trailer`);
    const youtubeUrl = `https://www.youtube.com/results?search_query=${query}`;
    window.open(youtubeUrl, "_blank");
  };

  const cleanDescription = description || "No summary available for this title.";

  return (
    <Dialog>
      <DialogTrigger asChild>
        <div 
          className="relative flex items-end group cursor-pointer flex-shrink-0"
          onMouseEnter={() => setIsHovered(true)}
          onMouseLeave={() => setIsHovered(false)}
        >
          {rank !== undefined && (
            <span className="number-outline text-[120px] md:text-[180px] absolute -left-4 md:-left-8 bottom-[-15px] md:bottom-[-25px] z-10 pointer-events-none select-none">
              {rank}
            </span>
          )}
          
          <div className={`relative w-[140px] h-[200px] md:w-[200px] md:h-[300px] rounded-lg overflow-hidden transition-all duration-300 ${rank ? 'ml-10 md:ml-14' : ''} ${isHovered ? 'scale-105 z-20 ring-4 ring-primary' : ''}`}>
            <Image
              src={imageUrl}
              alt={title}
              fill
              className="object-cover"
              data-ai-hint={imageHint}
            />
            
            {isHovered && (
              <div className="absolute inset-0 bg-black/60 flex flex-col justify-end p-3 animate-in fade-in duration-200">
                <div className="space-y-2">
                  <p className="text-white text-xs md:text-sm font-bold truncate">{title}</p>
                  <div className="flex space-x-2">
                    <Button 
                      size="icon" 
                      variant="secondary" 
                      className="h-7 w-7 rounded-full bg-white text-black hover:bg-white/90"
                      onClick={handlePlay}
                    >
                      <Play className="h-3 w-3 fill-current" />
                    </Button>
                    <Button 
                      size="icon" 
                      variant="outline" 
                      className={`h-7 w-7 rounded-full border-white/40 ${isInList ? 'bg-primary border-primary' : ''}`}
                      onClick={handleToggleList}
                      disabled={isCheckingList}
                    >
                      {isInList ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                    </Button>
                    <Button size="icon" variant="outline" className="h-7 w-7 rounded-full border-white/40 bg-black/40">
                      <Info className="h-3 w-3" />
                    </Button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </DialogTrigger>
      
      <DialogContent className="sm:max-w-[600px] bg-zinc-900 border-zinc-800 text-white p-0 overflow-hidden outline-none">
        <div className="relative aspect-video w-full">
          <Image 
            src={imageUrl} 
            alt={title} 
            fill 
            className="object-cover" 
            data-ai-hint={imageHint}
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-900 via-transparent to-transparent" />
          <div className="absolute bottom-6 left-6 right-6">
            <DialogTitle className="text-3xl font-black font-headline italic tracking-tighter mb-4">
              {title}
            </DialogTitle>
            <div className="flex space-x-3">
              <Button 
                className="bg-white text-black hover:bg-white/90 font-bold px-8"
                onClick={handlePlay}
              >
                <Play className="mr-2 h-4 w-4 fill-current" /> Play
              </Button>
              <Button 
                variant="outline" 
                className={`border-zinc-700 hover:bg-zinc-800 bg-black/20 backdrop-blur-md ${isInList ? 'border-primary text-primary' : ''}`}
                onClick={handleToggleList}
              >
                {isInList ? <Check className="mr-2 h-4 w-4" /> : <Plus className="mr-2 h-4 w-4" />}
                {isInList ? 'In List' : 'My List'}
              </Button>
            </div>
          </div>
        </div>
        
        <div className="p-8 space-y-6">
          <div className="flex items-center space-x-4">
            <div className="flex items-center text-green-500 font-bold">
              <Star className="h-4 w-4 mr-1 fill-current" />
              {rating ? `${rating} IMDb` : "8.2 IMDb"}
            </div>
            <span className="text-zinc-400 font-medium">{year || "2024"}</span>
            <span className="border border-zinc-700 px-1.5 py-0.5 text-[10px] rounded font-bold text-zinc-400">HD</span>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div className="md:col-span-2">
              <p className="text-zinc-300 text-sm md:text-base leading-relaxed">
                {cleanDescription}
              </p>
            </div>
            <div className="space-y-4">
              <div className="text-xs">
                <span className="text-zinc-500 block mb-1">Cast:</span>
                <p className="text-zinc-300 font-medium">{cast || "N/A"}</p>
              </div>
              <div className="text-xs">
                <span className="text-zinc-500 block mb-1">Genres:</span>
                <p className="text-zinc-300 font-medium">{genre || "Action, Adventure, Drama"}</p>
              </div>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
