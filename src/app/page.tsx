import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Button } from "@/components/ui/button";
import { RoomCard } from "@/components/room-card";
import { TourCard } from "@/components/tour-card";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, MapPin, Compass, ShieldCheck } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

// Sample data - in a real app these would come from Firestore
const featuredRooms = [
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
  }
];

const featuredTours = [
  {
    id: "tour-1",
    title: "Bulalacao Island Hopping",
    pricePerPerson: 1500,
    duration: "6 Hours",
    imageUrl: PlaceHolderImages.find(img => img.id === "island-hopping")?.imageUrl || "",
    description: "Visit the stunning hidden gems of Bulalacao islands including Target and Tambaron Islands."
  }
];

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-beach")?.imageUrl || "";

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden">
          <Image
            src={heroImage}
            alt="Balatasan Coastline"
            fill
            className="object-cover brightness-[0.7]"
            priority
          />
          <div className="relative z-10 container mx-auto px-4 text-center text-white space-y-6 max-w-4xl">
            <h1 className="font-headline text-5xl md:text-7xl font-extrabold tracking-tight drop-shadow-lg">
              Escape to the <span className="text-accent italic">Coastal Paradise</span>
            </h1>
            <p className="text-lg md:text-xl text-white/90 font-medium max-w-2xl mx-auto drop-shadow-md">
              Discover the hidden gems of Bulalacao. Book your stay at Balatasan Beach Resort – where community meets luxury.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-4">
              <Link href="/accommodations">
                <Button size="lg" className="px-8 py-6 text-lg rounded-full shadow-xl">
                  Book Your Stay
                </Button>
              </Link>
              <Link href="/tours">
                <Button size="lg" variant="outline" className="px-8 py-6 text-lg bg-white/10 backdrop-blur border-white/40 text-white rounded-full hover:bg-white/20">
                  Explore Tours
                </Button>
              </Link>
            </div>
          </div>
        </section>

        {/* Features / Why Us */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="text-center mb-16 space-y-4">
              <h2 className="font-headline text-3xl md:text-4xl font-bold text-primary">Experience Authentic Eco-Tourism</h2>
              <div className="h-1.5 w-24 bg-accent mx-auto rounded-full" />
            </div>
            
            <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-primary/10 rounded-2xl">
                  <MapPin className="h-10 w-10 text-primary" />
                </div>
                <h3 className="font-headline text-xl font-bold">Unspoiled Location</h3>
                <p className="text-muted-foreground">Located in the tranquil Balatasan, we offer access to the most pristine beaches in Mindoro.</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-primary/10 rounded-2xl">
                  <Compass className="h-10 w-10 text-primary" />
                </div>
                <h3 className="font-headline text-xl font-bold">Guided Adventures</h3>
                <p className="text-muted-foreground">Expert-led tours that show you the local culture and hidden natural wonders safely.</p>
              </div>
              <div className="flex flex-col items-center text-center space-y-4">
                <div className="p-4 bg-primary/10 rounded-2xl">
                  <ShieldCheck className="h-10 w-10 text-primary" />
                </div>
                <h3 className="font-headline text-xl font-bold">Sustainable Stay</h3>
                <p className="text-muted-foreground">We pride ourselves on eco-friendly practices that support our local community.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Featured Accommodations */}
        <section className="py-20 bg-secondary/20">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div className="space-y-2">
                <span className="text-primary font-bold tracking-widest text-sm uppercase">Stay With Us</span>
                <h2 className="font-headline text-3xl md:text-4xl font-bold">Our Accommodations</h2>
              </div>
              <Link href="/accommodations">
                <Button variant="link" className="text-primary font-semibold gap-2">
                  View All Rooms <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-2 gap-8">
              {featuredRooms.map(room => (
                <RoomCard key={room.id} room={room} />
              ))}
            </div>
          </div>
        </section>

        {/* Featured Tours */}
        <section className="py-20 bg-background">
          <div className="container mx-auto px-4">
            <div className="flex flex-col md:flex-row justify-between items-end mb-12 gap-6">
              <div className="space-y-2">
                <span className="text-primary font-bold tracking-widest text-sm uppercase">Adventure Awaits</span>
                <h2 className="font-headline text-3xl md:text-4xl font-bold">Island Hopping & Tours</h2>
              </div>
              <Link href="/tours">
                <Button variant="link" className="text-primary font-semibold gap-2">
                  See All Tours <ArrowRight className="h-4 w-4" />
                </Button>
              </Link>
            </div>
            
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredTours.map(tour => (
                <TourCard key={tour.id} tour={tour} />
              ))}
              {/* Promotional block */}
              <div className="bg-primary rounded-xl p-8 flex flex-col justify-center items-start text-primary-foreground space-y-6">
                <h3 className="font-headline text-2xl font-bold">Book a Combo Package!</h3>
                <p className="text-primary-foreground/80">Save up to 15% when you book a room and an island tour together.</p>
                <Button variant="secondary" className="font-bold">Contact Sales</Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}