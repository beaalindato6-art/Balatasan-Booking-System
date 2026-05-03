"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { TourCard } from "@/components/tour-card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Map, Calendar, Compass, Loader2 } from "lucide-react";
import { useUser } from "@/firebase";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const tours = [
  {
    id: "tour-1",
    title: "Bulalacao Island Hopping",
    pricePerPerson: 1500,
    duration: "6 Hours",
    imageUrl: PlaceHolderImages.find(img => img.id === "island-hopping")?.imageUrl || "",
    description: "Visit the stunning hidden gems of Bulalacao islands including Target and Tambaron Islands."
  },
  {
    id: "tour-2",
    title: "Mountain & Waterfall Trek",
    pricePerPerson: 800,
    duration: "4 Hours",
    imageUrl: PlaceHolderImages.find(img => img.id === "waterfall-trek")?.imageUrl || "",
    description: "Hike through lush jungle trails to reach the refreshing natural pools of the Balatasan waterfalls."
  },
  {
    id: "tour-3",
    title: "Mangrove Kayak Adventure",
    pricePerPerson: 600,
    duration: "3 Hours",
    imageUrl: PlaceHolderImages.find(img => img.id === "hero-beach")?.imageUrl || "",
    description: "Paddle through tranquil mangrove forests and learn about the local ecosystem and conservation efforts."
  }
];

export default function ToursPage() {
  const { user, isUserLoading } = useUser();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login");
    }
  }, [user, isUserLoading, router]);

  if (isUserLoading || !user) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-grow flex items-center justify-center">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-grow">
        <section className="bg-primary/5 py-16">
          <div className="container mx-auto px-4 text-center space-y-4">
            <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">Island Adventures</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Explore the untouched beauty of Mindoro with our expert-led tours. From crystal lagoons to jungle peaks.
            </p>
          </div>
        </section>

        <section className="border-y bg-background py-4 sticky top-16 z-40">
          <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search experiences..." className="pl-10" />
            </div>
            <div className="flex gap-4 items-center">
              <div className="flex items-center gap-1.5 text-sm font-medium text-muted-foreground">
                <Map className="h-4 w-4" />
                <span>{tours.length} Tours Available</span>
              </div>
              <Button size="sm" variant="outline" className="gap-2">
                <Calendar className="h-4 w-4" />
                Availability
              </Button>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {tours.map(tour => (
                <TourCard key={tour.id} tour={tour} />
              ))}
            </div>
          </div>
        </section>

        <section className="py-20 bg-primary/5">
          <div className="container mx-auto px-4 text-center space-y-6 max-w-2xl border border-primary/20 rounded-3xl p-12 bg-white/50 backdrop-blur">
            <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit">
              <Compass className="h-8 w-8 text-primary" />
            </div>
            <h2 className="text-3xl font-headline text-bold">Can't decide?</h2>
            <p className="text-muted-foreground">
              Talk to our local guides to customize your own Mindoro adventure. We can combine multiple tours or create a unique itinerary just for you.
            </p>
            <Button size="lg" className="rounded-full px-8">Contact Our Guides</Button>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
