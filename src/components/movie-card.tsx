
"use client";

import Image from "next/image";
import { useState } from "react";
import { Play, Plus, Info, Check } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useUser, useFirestore, useMemoFirebase, useDoc, setDocumentNonBlocking, deleteDocumentNonBlocking } from "@/firebase";
import { doc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";

interface MovieCardProps {
  id: string;
  title: string;
  imageUrl: string;
  imageHint: string;
  rank?: number;
}

export function MovieCard({ id, title, imageUrl, imageHint, rank }: MovieCardProps) {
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
      }, { merge: true });
      toast({
        title: "Added to List",
        description: `${title} has been added to your list.`,
      });
    }
  };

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
                <Button 
                  size="icon" 
                  variant="outline" 
                  className={`h-7 w-7 rounded-full border-white/40 ${isInList ? 'bg-primary border-primary' : ''}`}
                  onClick={handleToggleList}
                  disabled={isCheckingList}
                >
                  {isInList ? <Check className="h-3 w-3" /> : <Plus className="h-3 w-3" />}
                </Button>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
