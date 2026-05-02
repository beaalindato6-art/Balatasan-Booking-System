import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Clock, Users, Shield, MapPin, Star, Calendar as CalendarIcon } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function TourDetailsPage({ params }: { params: { id: string } }) {
  // Mock data for a single tour
  const tour = {
    id: params.id,
    title: "Bulalacao Island Hopping",
    pricePerPerson: 1500,
    duration: "6 Hours",
    description: "Embark on an unforgettable journey through the pristine islands of Bulalacao. This guided tour takes you to target and Tambaron Islands, where you can swim in crystal-clear lagoons, snorkel among vibrant coral reefs, and enjoy a traditional Filipino picnic lunch on a secluded beach. Our expert local guides will share stories of the islands' history and ensure your safety throughout the trip.",
    imageUrl: PlaceHolderImages.find(img => img.id === "island-hopping")?.imageUrl || "",
    highlights: ["Target Island Visit", "Tambaron Lagoon", "Snorkeling Gear Included", "Picnic Lunch on the Beach", "Local Expert Guide"]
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
                  src={tour.imageUrl}
                  alt={tour.title}
                  fill
                  className="object-cover"
                />
              </div>

              <div className="space-y-6">
                <div className="flex flex-wrap justify-between items-start gap-4">
                  <div className="space-y-1">
                    <h1 className="text-4xl font-headline font-bold text-primary">{tour.title}</h1>
                    <div className="flex items-center gap-2 text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      <span>Bulalacao, Oriental Mindoro</span>
                    </div>
                  </div>
                  <div className="flex items-center gap-1 bg-accent/10 text-accent-foreground px-3 py-1.5 rounded-full font-bold">
                    <Star className="h-4 w-4 fill-current" />
                    <span>5.0 (24 reviews)</span>
                  </div>
                </div>

                <div className="flex gap-8 py-4 border-y">
                  <div className="flex flex-col items-center gap-1">
                    <Clock className="h-6 w-6 text-primary" />
                    <span className="text-xs font-medium">{tour.duration}</span>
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

                <div className="space-y-4">
                  <h3 className="text-2xl font-headline font-bold">What's included</h3>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {tour.highlights.map((highlight, i) => (
                      <div key={i} className="flex items-center gap-3 p-3 rounded-xl bg-secondary/30">
                        <CheckIcon className="h-5 w-5 text-primary" />
                        <span className="font-medium">{highlight}</span>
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
                    <span className="text-3xl font-bold text-primary">₱{tour.pricePerPerson}</span>
                    <span className="text-muted-foreground font-medium">/ person</span>
                  </div>

                  <Separator />

                  <div className="space-y-4">
                    <div className="p-3 border rounded-xl bg-background/50 cursor-pointer hover:bg-background">
                      <label className="text-[10px] uppercase font-bold text-muted-foreground flex items-center gap-1">
                        <CalendarIcon className="h-3 w-3" /> Select Date
                      </label>
                      <p className="text-sm font-semibold">Choose a tour date</p>
                    </div>
                    <div className="p-3 border rounded-xl bg-background/50 cursor-pointer hover:bg-background">
                      <label className="text-[10px] uppercase font-bold text-muted-foreground flex items-center gap-1">
                        <Users className="h-3 w-3" /> Guests
                      </label>
                      <p className="text-sm font-semibold">1 Adult</p>
                    </div>
                  </div>

                  <Button className="w-full h-14 text-lg font-bold shadow-lg shadow-primary/20">
                    Book Experience
                  </Button>

                  <div className="space-y-3 pt-4">
                    <div className="flex justify-between text-sm">
                      <span className="text-muted-foreground">₱{tour.pricePerPerson} x 1 person</span>
                      <span className="font-semibold">₱{tour.pricePerPerson}</span>
                    </div>
                    <Separator />
                    <div className="flex justify-between text-lg font-bold">
                      <span>Total</span>
                      <span className="text-primary">₱{tour.pricePerPerson}</span>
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

function CheckIcon(props: any) {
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
      <polyline points="20 6 9 17 4 12" />
    </svg>
  );
}
