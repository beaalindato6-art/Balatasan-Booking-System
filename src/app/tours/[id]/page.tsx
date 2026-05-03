
'use client';

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Clock, Users, Shield, MapPin, Star, Calendar as CalendarIcon, Loader2, CheckCircle2 } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";
import { useUser, useFirestore, useDoc, useMemoFirebase, addDocumentNonBlocking } from "@/firebase";
import { doc, collection } from "firebase/firestore";
import { useState, use } from "react";
import { useRouter } from "next/navigation";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

export default function TourDetailsPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = use(params);
  const { user } = useUser();
  const firestore = useFirestore();
  const router = useRouter();
  const { toast } = useToast();
  const [isBooking, setIsBooking] = useState(false);

  const tourRef = useMemoFirebase(() => firestore ? doc(firestore, "tours", id) : null, [firestore, id]);
  const { data: tour, isLoading: isTourLoading } = useDoc(tourRef);

  const handleBookTour = () => {
    if (!user) {
      router.push("/login");
      return;
    }

    if (!tour || !firestore) return;

    setIsBooking(true);
    
    const bookingDate = new Date();

    const bookingData = {
      userId: user.uid,
      itemId: tour.id,
      itemName: tour.name || tour.title,
      startDate: format(bookingDate, "yyyy-MM-dd"),
      endDate: format(bookingDate, "yyyy-MM-dd"),
      status: "Pending",
      totalPrice: tour.price || tour.pricePerPerson,
      guestName: user.displayName || user.email?.split('@')[0] || "Guest",
      contactNumber: "Not provided",
      createdAt: new Date().toISOString()
    };

    const bookingsRef = collection(firestore, "users", user.uid, "bookings");
    
    addDocumentNonBlocking(bookingsRef, bookingData)
      .then(() => {
        toast({
          title: "Adventure Booked!",
          description: "Our guides will contact you shortly to confirm the details.",
        });
        router.push("/my-bookings");
      })
      .finally(() => setIsBooking(false));
  };

  if (isTourLoading) {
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

  if (!tour) {
    return (
      <div className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-grow flex flex-col items-center justify-center space-y-4">
          <h2 className="text-2xl font-bold">Experience not found</h2>
          <Button onClick={() => router.push("/tours")}>Back to Tours</Button>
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
                  src={tour.imageUrl || PlaceHolderImages.find(img => img.id === "island-hopping")?.imageUrl || ""}
                  alt={tour.name || tour.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="space-y-6">
                <div className="flex flex-wrap justify-between items-start gap-4">
                  <div className="space-y-1">
                    <h1 className="text-4xl font-headline font-bold text-primary">{tour.name || tour.title}</h1>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>Bulalacao, Oriental Mindoro</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-accent/10 text-accent-foreground px-3 py-1.5 rounded-full font-bold">
                    <Star className="h-4 w-4 fill-current" />
                    <span>5.0 (New)</span>
                  </div>
                </div>

                <div className="flex gap-8 py-4 border-y">
                  <div className="flex flex-col items-center gap-1">
                    <Clock className="h-6 w-6 text-primary" />
                    <span className="text-xs font-medium">{tour.duration || "Custom"}</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Users className="h-6 w-6 text-primary" />
                    <span className="text-xs font-medium">Group or Private</span>
                  </div>
                  <div className="flex flex-col items-center gap-1">
                    <Shield className="h-6 w-6 text-primary" />
                    <span className="text-xs font-medium">Insured</span>
                  </div>
                </div>

                <div className="space-y-4">
                  <h3 className="text-2xl font-headline font-bold">About this Experience</h3>
                  <p className="text-muted-foreground leading-relaxed text-lg">
                    {tour.description}
                  </p>
                </div>

                {tour.keyFeatures && (
                  <div className="space-y-4">
                    <h3 className="text-2xl font-headline font-bold">What's included</h3>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {tour.keyFeatures.map((feature: string, i: number) => (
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
                    <span className="text-3xl font-bold text-primary">₱{tour.price || tour.pricePerPerson}</span>
                    <span className="text-muted-foreground font-medium">/ person</span>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <div className="p-3 border rounded-xl bg-background/50">
                      <label className="text-[10px] uppercase font-bold text-muted-foreground flex items-center gap-1">
                        <CalendarIcon className="h-3 w-3" /> Select Date
                      </label>
                      <p className="text-sm font-semibold">{format(new Date(), "MMM dd, yyyy")}</p>
                    </div>
                    <div className="p-3 border rounded-xl bg-background/50">
                      <label className="text-[10px] uppercase font-bold text-muted-foreground flex items-center gap-1">
                        <Users className="h-3 w-3" /> Guests
                      </label>
                      <p className="text-sm font-semibold">1 Adult</p>
                    </div>
                  </div>

                  <Button 
                    className="w-full h-14 text-lg font-bold shadow-lg shadow-primary/20"
                    disabled={isBooking}
                    onClick={handleBookTour}
                  >
                    {isBooking ? <Loader2 className="h-5 w-5 animate-spin" /> : "Book Experience"}
                  </Button>

                  <div className="space-y-3 pt-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">₱{tour.price || tour.pricePerPerson} x 1 person</span>
                      <span className="font-semibold">₱{tour.price || tour.pricePerPerson}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-primary">₱{tour.price || tour.pricePerPerson}</span>
                    </div>
                  </div>

                  <div className="bg-accent/10 p-4 rounded-xl space-y-2">
                    <p className="text-xs font-semibold text-accent-foreground flex items-center gap-1">
                      <Shield className="h-3 w-3" /> Safe Booking Guarantee
                    </p>
                    <p className="text-[10px] text-muted-foreground">
                      Full refund if cancelled at least 24 hours before the tour starts. 
                    </p>
                  </div>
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
