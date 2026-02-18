"use client";

import Image from "next/image";
import { useState } from "react";
import { Play, Plus, Info } from "lucide-react";
import { Button } from "@/components/ui/button";

interface MovieCardProps {
  title: string;
  imageUrl: string;
  imageHint: string;
  rank?: number;
}

export function MovieCard({ title, imageUrl, imageHint, rank }: MovieCardProps) {
  const [isHovered, setIsHovered] = useState(false);

  return (
    <div 
      className="relative flex items-end group"
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
    >
      {rank !== undefined && (
        <span className="number-outline text-[120px] md:text-[180px] absolute -left-8 md:-left-12 bottom-[-20px] md:bottom-[-35px] z-10 pointer-events-none select-none">
          {rank}
        </span>
      )}
      
      <div className={`relative w-[140px] h-[200px] md:w-[200px] md:h-[300px] rounded-lg overflow-hidden transition-all duration-300 ${rank ? 'ml-6 md:ml-10' : ''} ${isHovered ? 'scale-105 z-20 ring-4 ring-primary' : ''}`}>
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
                <Button size="icon" variant="secondary" className="h-7 w-7 rounded-full bg-white text-black hover:bg-white/90">
                  <Play className="h-3 w-3 fill-current" />
                </Button>
                <Button size="icon" variant="outline" className="h-7 w-7 rounded-full border-white/40">
                  <Plus className="h-3 w-3" />
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}