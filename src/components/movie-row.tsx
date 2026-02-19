
"use client";

import { MovieCard } from "./movie-card";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useRef, useState, useEffect } from "react";

interface Movie {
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

interface MovieRowProps {
  title: string;
  movies: Movie[];
  isNumbered?: boolean;
}

export function MovieRow({ title, movies, isNumbered }: MovieRowProps) {
  const rowRef = useRef<HTMLDivElement>(null);
  const [showLeft, setShowLeft] = useState(false);

  const handleScroll = (direction: "left" | "right") => {
    if (rowRef.current) {
      const { scrollLeft, clientWidth } = rowRef.current;
      const scrollTo = direction === "left" ? scrollLeft - clientWidth : scrollLeft + clientWidth;
      rowRef.current.scrollTo({ left: scrollTo, behavior: "smooth" });
    }
  };

  const updateScrollButtons = () => {
    if (rowRef.current) {
      setShowLeft(rowRef.current.scrollLeft > 0);
    }
  };

  useEffect(() => {
    const currentRef = rowRef.current;
    if (currentRef) {
      currentRef.addEventListener("scroll", updateScrollButtons);
      updateScrollButtons();
      return () => currentRef.removeEventListener("scroll", updateScrollButtons);
    }
  }, []);

  return (
    <div className="space-y-2 px-4 md:px-16 py-4">
      <h2 className="text-xl md:text-2xl font-bold font-headline text-white tracking-tight">
        {title}
      </h2>
      
      <div className="group relative">
        <button
          onClick={() => handleScroll("left")}
          className={`absolute left-0 top-0 bottom-0 z-30 w-12 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/60 ${!showLeft && 'pointer-events-none'}`}
          aria-label="Scroll Left"
        >
          {showLeft && <ChevronLeft className="h-10 w-10 text-white" />}
        </button>
        
        <div 
          ref={rowRef}
          className="flex space-x-6 overflow-x-auto overflow-y-hidden scrollbar-hide py-8 px-4 -mx-4 select-none touch-pan-x"
        >
          {movies.map((movie, index) => (
            <MovieCard 
              key={movie.id} 
              id={movie.id}
              title={movie.title} 
              imageUrl={movie.imageUrl} 
              imageHint={movie.imageHint}
              description={movie.description}
              rating={movie.rating}
              cast={movie.cast}
              year={movie.year}
              genre={movie.genre}
              rank={isNumbered ? index + 1 : undefined}
            />
          ))}
        </div>

        <button
          onClick={() => handleScroll("right")}
          className="absolute right-0 top-0 bottom-0 z-30 w-12 bg-black/40 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/60"
          aria-label="Scroll Right"
        >
          <ChevronRight className="h-10 w-10 text-white" />
        </button>
      </div>
    </div>
  );
}
