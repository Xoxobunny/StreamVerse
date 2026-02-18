
"use client";

import Image from "next/image";
import { Play, Info } from "lucide-react";
import { Button } from "@/components/ui/button";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export function Hero() {
  const heroImage = PlaceHolderImages.find((img) => img.id === "hero-bg");

  return (
    <div className="relative h-[85vh] w-full overflow-hidden">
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
      
      <div className="absolute inset-0 flex flex-col justify-center px-4 md:px-16 space-y-6">
        <h1 className="text-4xl md:text-7xl font-bold font-headline max-w-2xl leading-tight text-white drop-shadow-lg">
          Cosmic Odyssey: The Final Frontier
        </h1>
        <p className="max-w-xl text-lg md:text-xl text-muted-foreground drop-shadow-md">
          A team of rogue astronauts embark on a journey across uncharted nebulae to save humanity from impending gravitational collapse. Experience the epic saga exclusively on StreamVerse.
        </p>
        
        <div className="flex space-x-4">
          <Button size="lg" className="bg-white text-black hover:bg-white/90 font-semibold px-8">
            <Play className="mr-2 h-6 w-6 fill-current" />
            Play
          </Button>
          <Button size="lg" variant="secondary" className="bg-muted/40 hover:bg-muted/60 text-white backdrop-blur-md px-8">
            <Info className="mr-2 h-6 w-6" />
            More Info
          </Button>
        </div>
      </div>
    </div>
  );
}
