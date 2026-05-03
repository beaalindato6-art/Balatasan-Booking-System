"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { useUser, useCollection, useMemoFirebase, useFirestore } from "@/firebase";
import { collection, query, orderBy } from "firebase/firestore";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Calendar, MapPin, Loader2, ShoppingBag, ChevronRight, CreditCard, Clock } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function MyBookingsPage() {
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const router = useRouter();

  useEffect(() => {
    if (!isUserLoading && !user) {
      router.push("/login");
    }
  }, [user, isUserLoading, router]);

  const bookingsQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(
      collection(firestore, "users", user.uid, "bookings"),
      orderBy("createdAt", "desc")
    );
  }, [firestore, user]);

  const { data: bookings, isLoading: isBookingsLoading } = useCollection(bookingsQuery);

  if (isUserLoading || (user && isBookingsLoading)) {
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
    <div className="flex min-h-screen flex-col bg-secondary/10">
      <Navbar />
      <main className="flex-grow container mx-auto py-12 px-4">
        <div className="max-w-4xl mx-auto space-y-8">
          <div className="flex justify-between items-end">
            <div>
              <h1 className="text-4xl font-headline font-bold text-primary">My Bookings</h1>
              <p className="text-muted-foreground">Manage your upcoming resort experiences and payments.</p>
            </div>
          </div>

          {!bookings || bookings.length === 0 ? (
            <Card className="border-dashed border-2 bg-transparent">
              <CardContent className="flex flex-col items-center justify-center py-20 text-center space-y-4">
                <div className="bg-primary/10 p-4 rounded-full">
                  <ShoppingBag className="h-10 w-10 text-primary" />
                </div>
                <div className="space-y-2">
                  <CardTitle className="text-2xl">No bookings found</CardTitle>
                  <CardDescription className="max-w-xs mx-auto">
                    You haven't made any reservations yet. Explore our tropical cottages and island tours!
                  </CardDescription>
                </div>
                <div className="flex gap-4 pt-4">
                  <Link href="/accommodations">
                    <Button>Browse Cottages</Button>
                  </Link>
                  <Link href="/tours">
                    <Button variant="outline">Explore Adventures</Button>
                  </Link>
                </div>
              </CardContent>
            </Card>
          ) : (
            <div className="grid gap-6">
              {bookings.map((booking: any) => (
                <Card key={booking.id} className="overflow-hidden border-none shadow-sm hover:shadow-md transition-shadow">
                  <CardContent className="p-0">
                    <div className="flex flex-col md:flex-row">
                      <div className="p-6 flex-grow space-y-4">
                        <div className="flex justify-between items-start">
                          <div className="space-y-1">
                            <Badge variant={
                              booking.status === "Confirmed" ? "default" : 
                              booking.status === "Pending Payment" ? "secondary" : 
                              booking.status === "Cancelled" ? "destructive" : "outline"
                            } className="mb-2">
                              {booking.status}
                            </Badge>
                            <h3 className="text-xl font-bold font-headline">{booking.itemName}</h3>
                            <p className="text-xs text-muted-foreground">Ref: {booking.id.slice(0, 8).toUpperCase()}</p>
                          </div>
                          <div className="text-right">
                            <p className="text-sm text-muted-foreground">Total Price</p>
                            <p className="text-xl font-bold text-primary">₱{booking.totalPrice?.toLocaleString()}</p>
                          </div>
                        </div>

                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2">
                          <div className="flex items-center gap-3 text-sm">
                            <div className="bg-primary/10 p-2 rounded-lg">
                              <Calendar className="h-4 w-4 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold">Date</p>
                              <p className="text-muted-foreground">{booking.startDate} {booking.endDate !== booking.startDate ? `to ${booking.endDate}` : ''}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3 text-sm">
                            <div className="bg-primary/10 p-2 rounded-lg">
                              <Clock className="h-4 w-4 text-primary" />
                            </div>
                            <div>
                              <p className="font-semibold">Guests</p>
                              <p className="text-muted-foreground">{booking.guestCount} {booking.guestCount === 1 ? 'Person' : 'People'}</p>
                            </div>
                          </div>
                        </div>

                        {booking.status === "Pending Payment" && (
                          <div className="mt-4 p-4 bg-yellow-50 rounded-xl border border-yellow-100 space-y-2">
                            <p className="text-xs font-bold text-yellow-800 flex items-center gap-1 uppercase tracking-wider">
                              <CreditCard className="h-3 w-3" /> Action Required: Payment
                            </p>
                            <p className="text-[11px] text-yellow-700 leading-relaxed">
                              Send your payment to <strong>G-Cash: 0912-345-6789 (Balatasan Resort)</strong>. After paying, please message us on Facebook or call +63 912 345 6789 with your Reference ID to confirm.
                            </p>
                          </div>
                        )}
                      </div>
                      <div className="p-6 flex items-center justify-center border-t md:border-t-0 md:border-l bg-white/50">
                        <button className="flex items-center gap-1 text-sm font-semibold text-foreground hover:text-primary transition-colors">
                          View Details <ChevronRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
}
