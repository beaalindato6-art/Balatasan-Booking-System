"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { RoomCard } from "@/components/room-card";
import { TourCard } from "@/components/tour-card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Compass, ShieldCheck, Loader2, Waves, Anchor } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, limit, query, where } from "firebase/firestore";

export default function Home() {
  const firestore = useFirestore();
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-beach");

  const featuredRoomsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, "rooms"), limit(2));
  }, [firestore]);

  const islandHoppingQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, "tours"), where("category", "==", "island-hopping"), limit(3));
  }, [firestore]);

  const waterActivitiesQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, "tours"), where("category", "==", "water-activities"), limit(3));
  }, [firestore]);

  const { data: featuredRooms, isLoading: roomsLoading } = useCollection(featuredRoomsQuery);
  const { data: islandHopping, isLoading: islandLoading } = useCollection(islandHoppingQuery);
  const { data: waterActivities, isLoading: waterLoading } = useCollection(waterActivitiesQuery);

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[90vh] w-full flex items-center justify-center overflow-hidden">
          {heroImage && (
            <div className="absolute inset-0 z-0">
              <Image
                src={heroImage.imageUrl}
                alt={heroImage.description}
                fill
                className="object-cover brightness-75"
                priority
                data-ai-hint={heroImage.imageHint}
              />
              <div className="absolute inset-0 bg-black/30" />
            </div>
          )}
          
          <div className="relative z-10 container mx-auto px-4 text-center text-white space-y-6">
            <h1 className="font-headline text-6xl md:text-8xl lg:text-9xl font-bold tracking-tight drop-shadow-2xl">
              Balatasan
            </h1>
            <p className="text-lg md:text-2xl text-white/95 font-medium tracking-[0.3em] uppercase drop-shadow-lg">
              Bulalacao • Oriental Mindoro
            </p>
            
            <div className="pt-8 flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/accommodations">
                <Button size="lg" className="px-8 py-6 text-lg rounded-full shadow-lg bg-primary hover:bg-primary/90 transition-all font-bold">
                  Book a Cottage
                </Button>
              </Link>
              <Link href="/tours">
                <Button size="lg" variant="outline" className="px-8 py-6 text-lg bg-white/10 backdrop-blur-md border-white/40 text-white rounded-full hover:bg-white/20 transition-all font-bold">
                  Start Adventure
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 space-y-2">
              <span className="text-primary font-bold tracking-widest text-xs uppercase">The Experience</span>
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-slate-900">Your Tropical Escape</h2>
              <div className="h-1 w-12 bg-primary/30 mx-auto rounded-full mt-4" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl hover:bg-primary/5 transition-colors">
                <div className="p-4 bg-primary/10 rounded-full">
                  <Anchor className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-headline text-xl font-bold">Floating cottage</h3>
                <p className="text-muted-foreground text-sm">Sleep on the water and wake up to the sound of gentle waves in our signature floating accommodations.</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl hover:bg-primary/5 transition-colors">
                <div className="p-4 bg-primary/10 rounded-full">
                  <Compass className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-headline text-xl font-bold">Island hopping</h3>
                <p className="text-muted-foreground text-sm">Discover hidden gems and untouched sandbars across the beautiful Bulalacao archipelago.</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl hover:bg-primary/5 transition-colors">
                <div className="p-4 bg-primary/10 rounded-full">
                  <Waves className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-headline text-xl font-bold">Water activity</h3>
                <p className="text-muted-foreground text-sm">Dive into crystal clear waters with snorkeling, kayaking, and paddleboarding adventures.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Accommodations */}
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
              <div className="space-y-2">
                <span className="text-primary font-bold tracking-widest text-xs uppercase">Accommodation</span>
                <h2 className="font-headline text-3xl md:text-4xl font-bold text-slate-900">Floating cottage</h2>
              </div>
              <Link href="/accommodations">
                <Button variant="link" className="text-primary font-bold gap-2 p-0">
                  View All Options <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            
            {roomsLoading ? (
              <div className="flex justify-center py-10">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {featuredRooms?.map(room => (
                  <RoomCard key={room.id} room={room} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Island Hopping Section */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
              <div className="space-y-2">
                <span className="text-primary font-bold tracking-widest text-xs uppercase">Adventure</span>
                <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Island Hopping</h2>
              </div>
              <Link href="/tours?category=island-hopping">
                <Button variant="link" className="text-primary font-bold gap-2 p-0">
                  Explore More <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            
            {islandLoading ? (
              <div className="flex justify-center py-10">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {islandHopping?.map(tour => (
                  <TourCard key={tour.id} tour={tour} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Water Activities Section */}
        <section className="py-20 bg-primary/5">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
              <div className="space-y-2">
                <span className="text-primary font-bold tracking-widest text-xs uppercase">Experience</span>
                <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Water Activities</h2>
              </div>
              <Link href="/tours?category=water-activities">
                <Button variant="link" className="text-primary font-bold gap-2 p-0">
                  View All <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            
            {waterLoading ? (
              <div className="flex justify-center py-10">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {waterActivities?.map(tour => (
                  <TourCard key={tour.id} tour={tour} />
                ))}
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}