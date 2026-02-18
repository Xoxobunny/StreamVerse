
"use client";

import Image from "next/image";
import { Play, Plus, ChevronDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useState } from "react";

interface MovieCardProps {
  title: string;
  imageUrl: string;
  imageHint: string;
  rating?: string;
}

export function MovieCard({ title, imageUrl, imageHint, rating }: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="group relative h-40 w-full min-w-[240px] md:h-48 md:min-w-[300px] cursor-pointer rounded-sm overflow-hidden transition-all duration-300 hover:scale-110 hover:z-20 shadow-xl"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      <Image
        src={imageUrl}
        alt={title}
        fill
        className="object-cover transition-opacity"
        data-ai-hint={imageHint}
      />
      
      <div className={`absolute inset-0 bg-black/60 flex flex-col justify-end p-4 transition-opacity duration-300 ${isHovered ? 'opacity-100' : 'opacity-0'}`}>
        <div className="flex items-center space-x-2 mb-2">
          <Button size="icon" className="h-8 w-8 rounded-full bg-white text-black hover:bg-white/90">
            <Play className="h-4 w-4 fill-current" />
          </Button>
          <Button size="icon" variant="outline" className="h-8 w-8 rounded-full border-white/40 hover:border-white">
            <Plus className="h-4 w-4" />
          </Button>
          <Button size="icon" variant="outline" className="h-8 w-8 rounded-full ml-auto border-white/40 hover:border-white">
            <ChevronDown className="h-4 w-4" />
          </Button>
        </div>
        <p className="font-semibold text-sm truncate text-white">{title}</p>
        <div className="flex items-center space-x-2 text-[10px] text-accent mt-1">
          <span className="text-green-500 font-bold">{rating || "98% Match"}</span>
          <span className="border border-muted-foreground px-1 rounded-sm text-muted-foreground">HD</span>
          <span className="text-muted-foreground">Streaming</span>
        </div>
      </div>
    </div>
  );
}
