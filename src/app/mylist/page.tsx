
"use client";

import { Navbar } from "@/components/navbar";
import { MovieCard } from "@/components/movie-card";
import { useUser, useFirestore, useMemoFirebase, useCollection } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { Skeleton } from "@/components/ui/skeleton";

export default function MyListPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();

  const myListQuery = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return query(
      collection(firestore, "users", user.uid, "myList"),
      orderBy("addedAt", "desc")
    );
  }, [user, firestore]);

  const { data: myList, isLoading } = useCollection(myListQuery);

  if (isUserLoading) {
    return (
      <div className="min-h-screen bg-black">
        <Navbar />
        <div className="pt-32 px-4 md:px-16">
          <Skeleton className="h-10 w-48 mb-10 bg-muted/20" />
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-[300px] w-full bg-muted/10 rounded-lg" />
            ))}
          </div>
        </div>
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-black flex flex-col">
        <Navbar />
        <div className="flex-1 flex items-center justify-center">
          <p className="text-xl text-muted-foreground">Please sign in to view your list.</p>
        </div>
      </div>
    );
  }

  return (
    <main className="min-h-screen bg-black pb-20">
      <Navbar />
      
      <div className="pt-32 px-4 md:px-16 space-y-10">
        <h1 className="text-3xl md:text-4xl font-bold text-white font-headline">My List</h1>
        
        {isLoading ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {[1, 2, 3, 4, 5, 6].map((i) => (
              <Skeleton key={i} className="h-[300px] w-full bg-muted/10 rounded-lg" />
            ))}
          </div>
        ) : myList && myList.length > 0 ? (
          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 xl:grid-cols-6 gap-6">
            {myList.map((item) => (
              <MovieCard 
                key={item.id}
                id={item.id}
                title={item.title}
                imageUrl={item.imageUrl}
                imageHint={item.imageHint || "movie poster"}
                description={item.description}
                rating={item.rating}
                cast={item.cast}
                year={item.year}
                genre={item.genre}
              />
            ))}
          </div>
        ) : (
          <div className="py-20 text-center">
            <p className="text-lg text-muted-foreground">You haven't added anything to your list yet.</p>
          </div>
        )}
      </div>
    </main>
  );
}
