"use client";

import Image from "next/image";
import { Play, Info } from "lucide-react";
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
      
      <div className="absolute inset-0 flex flex-col justify-center px-4 md:px-16 pt-20">
        <div className="max-w-2xl space-y-6 animate-in fade-in slide-in-from-bottom-10 duration-1000">
          <h1 className="text-5xl md:text-8xl font-bold font-headline leading-[1.1] text-white drop-shadow-2xl">
            Cosmic <span className="text-primary">Odyssey</span>
          </h1>
          <p className="max-w-xl text-lg md:text-2xl text-white/80 font-light leading-relaxed drop-shadow-md">
            A team of rogue astronauts embark on a journey across uncharted nebulae to save humanity. Experience the epic saga exclusively on StreamVerse.
          </p>
          
          <div className="flex items-center space-x-4 pt-4">
            <Button size="lg" className="bg-white text-black hover:bg-white/90 font-bold px-10 h-14 text-lg rounded-sm transition-transform hover:scale-105">
              <Play className="mr-3 h-6 w-6 fill-current" />
              Play
            </Button>
            <Button size="lg" variant="secondary" className="bg-muted/40 hover:bg-muted/60 text-white backdrop-blur-md px-10 h-14 text-lg rounded-sm border border-white/10">
              <Info className="mr-3 h-6 w-6" />
              More Info
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}
