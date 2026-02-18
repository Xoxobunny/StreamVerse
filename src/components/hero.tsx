"use client";

import Image from "next/image";
import { Play, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-bg");

  return (
    <div className="relative h-[90vh] w-full overflow-hidden">
      {heroImage && (
        <Image
          src={heroImage.imageUrl}
          alt="Hero background"
          fill
          className="object-cover"
          priority
          data-ai-hint={heroImage.imageHint}
        />
      )}
      <div className="absolute inset-0 netflix-gradient" />
      
      <div className="absolute inset-0 flex flex-col justify-end px-4 md:px-16 pb-16 md:pb-24 pt-32">
        <div className="max-w-2xl space-y-6 animate-in fade-in slide-in-from-bottom-10 duration-1000">
          <div className="flex items-center space-x-2">
            <div className="bg-red-600 px-2 py-0.5 rounded text-[10px] font-bold text-white uppercase tracking-tighter shadow-lg">Series</div>
            <span className="text-white/70 text-xs md:text-sm font-semibold tracking-widest uppercase">StreamVerse Original</span>
          </div>
          
          <h1 className="text-4xl md:text-7xl font-black font-headline leading-[0.95] text-white drop-shadow-2xl italic tracking-tighter">
            COSMIC<br /><span className="text-primary">ODYSSEY</span>
          </h1>
          
          <p className="max-w-xl text-base md:text-lg text-white font-medium leading-relaxed drop-shadow-md">
            Journey to the edge of the galaxy where a rogue crew discovers a secret that could rewrite human history.
          </p>
          
          <div className="flex items-center space-x-4 pt-4">
            <Button size="lg" className="bg-white text-black hover:bg-white/80 font-bold px-8 h-12 rounded transition-transform hover:scale-105">
              <Play className="mr-2 h-5 w-5 fill-current" />
              Play
            </Button>
            <Button size="lg" variant="outline" className="bg-white/10 hover:bg-white/20 text-white backdrop-blur-sm border-white/20 px-8 h-12 rounded">
              <Plus className="mr-2 h-5 w-5" />
              My List
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
