import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { Calendar as CalendarIcon, Users, Wind, Wifi, Coffee, MapPin, Star } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function RoomDetailsPage({ params }: { params: { id: string } }) {
  // Mock data for a single room
  const room = {
    id: params.id,
    name: "Standard Shore Cottage",
    price: 2500,
    capacity: 2,
    description: "Nestled just steps away from the crystal clear waters of Balatasan, our Standard Shore Cottage offers an authentic tropical experience. Constructed using sustainable local materials, it features a spacious veranda where you can enjoy the ocean breeze.",
    imageUrl: PlaceHolderImages.find(img => img.id === "beachfront-villa")?.imageUrl || "",
    amenities: ["Free WiFi", "Breakfast included", "Air Conditioning", "Private Balcony", "Beach Access"]
  };

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main className="flex-grow">
        <section className="container mx-auto py-10 px-4">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Left Content */}
            <div className="lg:col-span-2 space-y-8">
              <div className="relative h-[400px] md:h-[500px] rounded-3xl overflow-hidden shadow-2xl">
                <Image
                  src={room.imageUrl}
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
                    <span>4.9 (12 reviews)</span>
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

                <div className="space-y-4">
                  <h3 className="text-2xl font-headline font-bold">What this place offers</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {room.amenities.map((amenity, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-secondary/30">
                        <CheckCircle className="h-5 w-5 text-primary" />
                        <span className="font-medium">{amenity}</span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Booking Sidebar */}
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
                      <div className="p-3 border-r bg-background/50 cursor-pointer hover:bg-background">
                        <label className="text-[10px] uppercase font-bold text-muted-foreground">Check-in</label>
                        <p className="text-sm font-semibold">Select Date</p>
                      </div>
                      <div className="p-3 bg-background/50 cursor-pointer hover:bg-background">
                        <label className="text-[10px] uppercase font-bold text-muted-foreground">Check-out</label>
                        <p className="text-sm font-semibold">Select Date</p>
                      </div>
                    </div>
                    <div className="p-3 border rounded-xl bg-background/50 cursor-pointer hover:bg-background">
                      <label className="text-[10px] uppercase font-bold text-muted-foreground">Guests</label>
                      <p className="text-sm font-semibold">{room.capacity} Guests</p>
                    </div>
                  </div>

                  <Button className="w-full h-14 text-lg font-bold shadow-lg shadow-primary/20">
                    Book Now
                  </Button>

                  <div className="space-y-3 pt-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">₱{room.price} x 3 nights</span>
                      <span className="font-semibold">₱{room.price * 3}</span>
                    </div>
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">Service fee</span>
                      <span className="font-semibold">₱250</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-primary">₱{(room.price * 3) + 250}</span>
                    </div>
                  </div>

                  <p className="text-[10px] text-center text-muted-foreground italic">
                    You won't be charged yet. Payment is made manually via GCash after confirmation.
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

function CheckCircle(props: any) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
      <polyline points="22 4 12 14.01 9 11.01" />
    </svg>
  );
}