"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { RoomCard } from "@/components/room-card";
import { TourCard } from "@/components/tour-card";
import { Button } from "@/components/ui/button";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Compass, ShieldCheck, Loader2, Waves } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, limit, query } from "firebase/firestore";
import { cn } from "@/lib/utils";

export default function Home() {
  const firestore = useFirestore();
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-beach");

  const featuredRoomsQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, "rooms"), limit(2));
  }, [firestore]);

  const featuredToursQuery = useMemoFirebase(() => {
    if (!firestore) return null;
    return query(collection(firestore, "tours"), limit(2));
  }, [firestore]);

  const { data: featuredRooms, isLoading: roomsLoading } = useCollection(featuredRoomsQuery);
  const { data: featuredTours, isLoading: toursLoading } = useCollection(featuredToursQuery);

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
                  Book Your Stay
                </Button>
              </Link>
              <Link href="/tours">
                <Button size="lg" variant="outline" className="px-8 py-6 text-lg bg-white/10 backdrop-blur-md border-white/40 text-white rounded-full hover:bg-white/20 transition-all font-bold">
                  Explore Tours
                </Button>
              </Link>
            </div>
          </div>
          
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce opacity-70">
            <div className="w-1 h-10 rounded-full bg-white/50 relative">
              <div className="w-full h-1/2 bg-white rounded-full absolute top-0" />
            </div>
          </div>
        </section>

        {/* Features / Why Us */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 space-y-2">
              <span className="text-primary font-bold tracking-widest text-xs uppercase">The Experience</span>
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-slate-900">Authentic Eco-Tourism</h2>
              <div className="h-1 w-12 bg-primary/30 mx-auto rounded-full mt-4" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl hover:bg-primary/5 transition-colors">
                <div className="p-4 bg-primary/10 rounded-full">
                  <MapPin className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-headline text-xl font-bold">Unspoiled Location</h3>
                <p className="text-muted-foreground text-sm">Located in the tranquil Balatasan, we offer access to the most pristine beaches and crystal clear waters.</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl hover:bg-primary/5 transition-colors">
                <div className="p-4 bg-primary/10 rounded-full">
                  <Compass className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-headline text-xl font-bold">Guided Adventures</h3>
                <p className="text-muted-foreground text-sm">Expert-led tours that immerse you in local culture and reveal hidden natural wonders through sustainable exploration.</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-4 p-6 rounded-2xl hover:bg-primary/5 transition-colors">
                <div className="p-4 bg-primary/10 rounded-full">
                  <ShieldCheck className="h-8 w-8 text-primary" />
                </div>
                <h3 className="font-headline text-xl font-bold">Sustainable Stay</h3>
                <p className="text-muted-foreground text-sm">Our commitment to eco-friendly practices ensures that we preserve the beauty of our island for generations.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Accommodations */}
        <section className="py-20 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
              <div className="space-y-2">
                <span className="text-primary font-bold tracking-widest text-xs uppercase">Sanctuary</span>
                <h2 className="font-headline text-3xl md:text-4xl font-bold text-slate-900">Our Accommodations</h2>
              </div>
              <Link href="/accommodations">
                <Button variant="link" className="text-primary font-bold gap-2 p-0">
                  View All Rooms <ArrowRight className="h-4 w-4" />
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

        {/* Featured Tours */}
        <section className="py-20 bg-white">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-4">
              <div className="space-y-2">
                <span className="text-primary font-bold tracking-widest text-xs uppercase">Adventure</span>
                <h2 className="font-headline text-3xl md:text-4xl font-bold text-slate-900">Island Discoveries</h2>
              </div>
              <Link href="/tours">
                <Button variant="link" className="text-primary font-bold gap-2 p-0">
                  See All Tours <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            
            {toursLoading ? (
              <div className="flex justify-center py-10">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
                {featuredTours?.map(tour => (
                  <TourCard key={tour.id} tour={tour} />
                ))}
                <div className="bg-primary rounded-3xl p-8 flex flex-col justify-center items-start text-primary-foreground space-y-4 shadow-xl">
                  <div className="p-3 bg-white/20 rounded-xl">
                    <Waves className="h-6 w-6 text-white" />
                  </div>
                  <h3 className="font-headline text-2xl font-bold leading-tight">Exclusive Combo Packages</h3>
                  <p className="text-primary-foreground/90 text-sm">Save up to 15% when you book your stay and tours together.</p>
                  <Button variant="secondary" className="font-bold rounded-full w-full">Inquire Now</Button>
                </div>
              </div>
            )}
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
