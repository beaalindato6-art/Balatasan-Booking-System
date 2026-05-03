
'use client';

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar as CalendarIcon, Users, Wind, Wifi, Coffee, MapPin, Star, Loader2, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useUser, useFirestore, useDoc, useMemoFirebase, addDocumentNonBlocking } from "@/firebase";
import { doc, collection } from "firebase/firestore";
import { useState, use } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { format, addDays } from "date-fns";

export default function RoomDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  const [isBooking, setIsBooking] = useState(false);

  const roomRef = useMemoFirebase(() => firestore ? doc(firestore, "rooms", id) : null, [firestore, id]);
  const { data: room, isLoading: isRoomLoading } = useDoc(roomRef);

  const handleBookNow = () => {
    if (!user) {
      router.push("/login");
      return;
    }

    if (!room || !firestore) return;

    setIsBooking(true);
    
    const startDate = new Date();
    const endDate = addDays(startDate, 3);

    const bookingData = {
      userId: user.uid,
      itemId: room.id,
      itemName: room.name,
      startDate: format(startDate, "yyyy-MM-dd"),
      endDate: format(endDate, "yyyy-MM-dd"),
      status: "Pending",
      totalPrice: room.price * 3,
      guestName: user.displayName || user.email?.split('@')[0] || "Guest",
      contactNumber: "Not provided",
      createdAt: new Date().toISOString()
    };

    const bookingsRef = collection(firestore, "users", user.uid, "bookings");
    
    addDocumentNonBlocking(bookingsRef, bookingData)
      .then(() => {
        toast({
          title: "Booking Requested!",
          description: "Your reservation is pending approval. Check 'My Bookings' for updates.",
        });
        router.push("/my-bookings");
      })
      .finally(() => setIsBooking(false));
  };

  if (isRoomLoading) {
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

  if (!room) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-grow flex flex-col items-center justify-center space-y-4">
          <h2 className="text-2xl font-bold">Room not found</h2>
          <Button onClick={() => router.push("/accommodations")}>Back to Rooms</Button>
        </main>
        <Footer />
      </div>
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-grow">
        <section className="container mx-auto py-10 px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            <div className="lg:col-span-2 space-y-8">
              <div className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src={room.imageUrl || PlaceHolderImages.find(img => img.id === "beachfront-villa")?.imageUrl || ""}
                  alt={room.name}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="space-y-6">
                <div className="flex flex-wrap justify-between items-start gap-4">
                  <div className="space-y-1">
                    <h1 className="text-4xl font-headline font-bold text-primary">{room.name}</h1>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>Balatasan, Bulalacao</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-accent/10 text-accent-foreground px-3 py-1.5 rounded-full font-bold">
                    <Star className="h-4 w-4 fill-current" />
                    <span>4.9 (New)</span>
                  </div>
                </div>

                <div className="flex gap-6 py-4 border-y">
                  <div className="flex flex-col items-center gap-1">
                    <Users className="h-6 w-6 text-primary" />
                    <span className="text-xs font-medium">{room.capacity} Guests</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Wind className="h-6 w-6 text-primary" />
                    <span className="text-xs font-medium">AC</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Wifi className="h-6 w-6 text-primary" />
                    <span className="text-xs font-medium">Free WiFi</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Coffee className="h-6 w-6 text-primary" />
                    <span className="text-xs font-medium">Breakfast</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-2xl font-headline font-bold">Description</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    {room.description}
                  </p>
                </div>

                {room.keyFeatures && (
                  <div className="space-y-4">
                    <h3 className="text-2xl font-headline font-bold">What this place offers</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {room.keyFeatures.map((feature: string, i: number) => (
                        <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-secondary/30">
                          <CheckCircle2 className="h-5 w-5 text-primary" />
                          <span className="font-medium">{feature}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            </div>

            <div className="lg:col-span-1">
              <Card className="sticky top-24 border-none shadow-2xl bg-white/50 backdrop-blur">
                <CardContent className="p-8 space-y-6">
                  <div className="flex justify-between items-baseline">
                    <span className="text-3xl font-bold text-primary">₱{room.price}</span>
                    <span className="text-muted-foreground font-medium">/ night</span>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <div className="grid grid-cols-2 gap-2 border rounded-xl overflow-hidden">
                      <div className="p-3 border-r bg-background/50">
                        <label className="text-[10px] uppercase font-bold text-muted-foreground">Check-in</label>
                        <p className="text-sm font-semibold">{format(new Date(), "MMM dd")}</p>
                      </div>
                      <div className="p-3 bg-background/50">
                        <label className="text-[10px] uppercase font-bold text-muted-foreground">Check-out</label>
                        <p className="text-sm font-semibold">{format(addDays(new Date(), 3), "MMM dd")}</p>
                      </div>
                    </div>
                    <div className="p-3 border rounded-xl bg-background/50">
                      <label className="text-[10px] uppercase font-bold text-muted-foreground">Guests</label>
                      <p className="text-sm font-semibold">{room.capacity} Guests</p>
                    </div>
                  </div>

                  <Button 
                    className="w-full h-14 text-lg font-bold shadow-lg shadow-primary/20"
                    disabled={isBooking}
                    onClick={handleBookNow}
                  >
                    {isBooking ? <Loader2 className="h-5 w-5 animate-spin" /> : "Book Now"}
                  </Button>

                  <div className="space-y-3 pt-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">₱{room.price} x 3 nights</span>
                      <span className="font-semibold">₱{room.price * 3}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-primary">₱{room.price * 3}</span>
                    </div>
                  </div>

                  <p className="text-[10px] text-center text-muted-foreground italic">
                    You won't be charged yet. Payment is confirmed manually by our staff.
                  </p>
                </CardContent>
              </Card>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
}
