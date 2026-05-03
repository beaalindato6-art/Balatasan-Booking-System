
"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { RoomCard } from "@/components/room-card";
import { TourCard } from "@/components/tour-card";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Compass, ShieldCheck, Loader2, Waves } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, limit, query } from "firebase/firestore";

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
        <section className="relative h-screen w-full flex items-center justify-center overflow-hidden">
          {heroImage && (
            <Image
              src={heroImage.imageUrl}
              alt={heroImage.description}
              fill
              className="object-cover"
              priority
              data-ai-hint={heroImage.imageHint}
            />
          )}
          {/* Subtle gradient overlay to make text pop but keep the image clear */}
          <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-black/40" />
          
          <div className="relative z-10 container mx-auto px-4 text-center text-white space-y-4">
            <h1 className="font-headline text-7xl md:text-9xl font-bold tracking-tight drop-shadow-2xl">
              Balatasan
            </h1>
            <p className="text-xl md:text-2xl text-white/95 font-light tracking-[0.2em] uppercase drop-shadow-lg">
              Bulalacao, Oriental Mindoro
            </p>
            
            <div className="pt-12 flex flex-col sm:flex-row items-center justify-center gap-6">
              <Link href="/accommodations">
                <Button size="lg" className="px-10 py-7 text-lg rounded-full shadow-2xl bg-primary hover:bg-primary/90 transition-all transform hover:scale-105">
                  Book Your Stay
                </Button>
              </Link>
              <Link href="/tours">
                <Button size="lg" variant="outline" className="px-10 py-7 text-lg bg-white/10 backdrop-blur-md border-white/40 text-white rounded-full hover:bg-white/20 transition-all transform hover:scale-105">
                  Explore Tours
                </Button>
              </Link>
            </div>
          </div>
          
          {/* Scroll Down Indicator */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce">
            <div className="w-1 h-12 rounded-full bg-white/50 relative">
              <div className="w-full h-1/2 bg-white rounded-full absolute top-0" />
            </div>
          </div>
        </section>

        {/* Features / Why Us */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-20 space-y-4">
              <span className="text-primary font-bold tracking-widest text-sm uppercase">The Experience</span>
              <h2 className="font-headline text-4xl md:text-5xl font-bold text-slate-900">Authentic Eco-Tourism</h2>
              <div className="h-1 w-20 bg-accent mx-auto rounded-full" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-16">
              <div className="flex flex-col items-center text-center space-y-6 group">
                <div className="p-6 bg-primary/5 rounded-3xl group-hover:bg-primary/10 transition-colors">
                  <MapPin className="h-12 w-12 text-primary" />
                </div>
                <h3 className="font-headline text-2xl font-bold">Unspoiled Location</h3>
                <p className="text-muted-foreground leading-relaxed">Located in the tranquil Balatasan, we offer access to the most pristine beaches and crystal clear waters of Mindoro.</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-6 group">
                <div className="p-6 bg-primary/5 rounded-3xl group-hover:bg-primary/10 transition-colors">
                  <Compass className="h-12 w-12 text-primary" />
                </div>
                <h3 className="font-headline text-2xl font-bold">Guided Adventures</h3>
                <p className="text-muted-foreground leading-relaxed">Expert-led tours that immerse you in local culture and reveal hidden natural wonders through safe, sustainable exploration.</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-6 group">
                <div className="p-6 bg-primary/5 rounded-3xl group-hover:bg-primary/10 transition-colors">
                  <ShieldCheck className="h-12 w-12 text-primary" />
                </div>
                <h3 className="font-headline text-2xl font-bold">Sustainable Stay</h3>
                <p className="text-muted-foreground leading-relaxed">Our commitment to eco-friendly practices ensures that we preserve the beauty of our island for generations to come.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Accommodations */}
        <section className="py-24 bg-slate-50">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="space-y-3">
                <span className="text-primary font-bold tracking-widest text-sm uppercase">Sanctuary</span>
                <h2 className="font-headline text-4xl md:text-5xl font-bold text-slate-900">Our Accommodations</h2>
              </div>
              <Link href="/accommodations">
                <Button variant="outline" className="rounded-full border-primary/20 text-primary font-semibold gap-2 hover:bg-primary hover:text-white transition-all">
                  View All Rooms <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            
            {roomsLoading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
                {featuredRooms?.map(room => (
                  <RoomCard key={room.id} room={room} />
                ))}
              </div>
            )}
          </div>
        </section>

        {/* Featured Tours */}
        <section className="py-24 bg-background">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-16 gap-6">
              <div className="space-y-3">
                <span className="text-primary font-bold tracking-widest text-sm uppercase">Adventure</span>
                <h2 className="font-headline text-4xl md:text-5xl font-bold text-slate-900">Island Discoveries</h2>
              </div>
              <Link href="/tours">
                <Button variant="outline" className="rounded-full border-primary/20 text-primary font-semibold gap-2 hover:bg-primary hover:text-white transition-all">
                  See All Tours <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            
            {toursLoading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="h-10 w-10 animate-spin text-primary" />
              </div>
            ) : (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-10">
                {featuredTours?.map(tour => (
                  <TourCard key={tour.id} tour={tour} />
                ))}
                {/* Promotional block */}
                <div className="bg-primary rounded-3xl p-10 flex flex-col justify-center items-start text-primary-foreground space-y-6 shadow-2xl shadow-primary/20">
                  <div className="p-3 bg-white/20 rounded-2xl">
                    <Waves className="h-8 w-8 text-white" />
                  </div>
                  <h3 className="font-headline text-3xl font-bold leading-tight">Exclusive Combo Packages</h3>
                  <p className="text-primary-foreground/90 text-lg">Experience the best of both worlds. Save up to 15% when you book your stay and tours together.</p>
                  <Button variant="secondary" className="font-bold rounded-full px-8 py-6">Inquire Now</Button>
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

function Button({ className, variant, size, children, ...props }: any) {
  const variants: any = {
    default: "bg-primary text-primary-foreground hover:bg-primary/90",
    outline: "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
    secondary: "bg-secondary text-secondary-foreground hover:bg-secondary/80",
    link: "text-primary underline-offset-4 hover:underline",
    ghost: "hover:bg-accent hover:text-accent-foreground",
  };
  const sizes: any = {
    default: "h-10 px-4 py-2",
    sm: "h-9 rounded-md px-3",
    lg: "h-11 rounded-md px-8",
    icon: "h-10 w-10",
  };

  const variantClass = variants[variant || "default"];
  const sizeClass = sizes[size || "default"];

  return (
    <button className={cn("inline-flex items-center justify-center whitespace-nowrap rounded-md text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50", variantClass, sizeClass, className)} {...props}>
      {children}
    </button>
  );
}

function cn(...inputs: any[]) {
  return inputs.filter(Boolean).join(" ");
}
