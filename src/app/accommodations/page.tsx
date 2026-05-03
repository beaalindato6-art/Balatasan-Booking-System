"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { RoomCard } from "@/components/room-card";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, SlidersHorizontal, Loader2 } from "lucide-react";
import { useUser } from "@/firebase";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

const rooms = [
  {
    id: "room-1",
    name: "Standard Shore Cottage",
    price: 2500,
    capacity: 2,
    imageUrl: PlaceHolderImages.find(img => img.id === "beachfront-villa")?.imageUrl || "",
    description: "A cozy beachfront cottage perfect for couples, featuring native design and modern comfort."
  },
  {
    id: "room-2",
    name: "Luxury Glamping Tent",
    price: 3500,
    capacity: 3,
    imageUrl: PlaceHolderImages.find(img => img.id === "cottage-glamping")?.imageUrl || "",
    description: "Experience nature without sacrificing luxury in our spacious glamping tents right by the ocean."
  },
  {
    id: "room-3",
    name: "Family Eco-Villa",
    price: 5500,
    capacity: 6,
    imageUrl: PlaceHolderImages.find(img => img.id === "beachfront-villa")?.imageUrl || "",
    description: "Our largest accommodation, designed for families or groups of friends wanting a shared coastal experience."
  }
];

export default function AccommodationsPage() {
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
            <h1 className="font-headline text-4xl md:text-5xl font-bold text-primary">Our Accommodations</h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Choose from our selection of native-inspired cottages and eco-friendly glamping tents. Each designed to connect you with nature.
            </p>
          </div>
        </section>

        <section className="border-y bg-background py-4 sticky top-16 z-40">
          <div className="container mx-auto px-4 flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="relative w-full md:w-96">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search cottages..." className="pl-10" />
            </div>
            <div className="flex gap-2 w-full md:w-auto">
              <Button variant="outline" className="flex-1 md:flex-none gap-2">
                <SlidersHorizontal className="h-4 w-4" />
                Filters
              </Button>
              <Button className="flex-1 md:flex-none">Search Availability</Button>
            </div>
          </div>
        </section>

        <section className="py-12">
          <div className="container mx-auto px-4">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {rooms.map(room => (
                <RoomCard key={room.id} room={room} />
              ))}
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
