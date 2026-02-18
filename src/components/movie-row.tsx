
"use client";

import { MovieCard } from "./movie-card";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState } from "react";

interface Movie {
  id: string;
  title: string;
  imageUrl: string;
  imageHint: string;
}

interface MovieRowProps {
  title: string;
  movies: Movie[];
}

export function MovieRow({ title, movies }: MovieRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [showLeft, setShowLeft] = useState(false);

  const handleScroll = (direction: "left" | "right") => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      rowRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
      setShowLeft(scrollTo > 0);
    }
  };

  return (
    <div className="space-y-4 px-4 md:px-16 py-8">
      <h2 className="text-xl md:text-2xl font-semibold font-headline text-white/90 tracking-wide">
        {title}
      </h2>
      
      <div className="group relative">
        <button
          onClick={() => handleScroll("left")}
          className={`absolute left-0 top-0 bottom-0 z-10 w-12 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/60 ${!showLeft && 'hidden'}`}
        >
          <ChevronLeft className="h-8 w-8" />
        </button>
        
        <div 
          ref={rowRef}
          className="flex space-x-4 overflow-x-auto scrollbar-hide pb-4 px-2"
        >
          {movies.map((movie) => (
            <MovieCard 
              key={movie.id} 
              title={movie.title} 
              imageUrl={movie.imageUrl} 
              imageHint={movie.imageHint}
            />
          ))}
        </div>

        <button
          onClick={() => handleScroll("right")}
          className="absolute right-0 top-0 bottom-0 z-10 w-12 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/60"
        >
          <ChevronRight className="h-8 w-8" />
        </button>
      </div>
    </div>
  );
}
