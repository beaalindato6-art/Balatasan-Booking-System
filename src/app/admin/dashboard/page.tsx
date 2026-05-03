"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Calendar as CalendarIcon, 
  CheckCircle, 
  Clock, 
  TrendingUp,
  MoreVertical,
  Check,
  X,
  Loader2,
  ShieldAlert
} from "lucide-react";
import { 
  Table, 
  TableBody, 
  TableCell, 
  TableHead, 
  TableHeader, 
  TableRow 
} from "@/components/ui/table";
import { 
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger
} from "@/components/ui/dropdown-menu";
import { useFirestore, useCollection, useMemoFirebase, updateDocumentNonBlocking, useUser, setDocumentNonBlocking, useDoc } from "@/firebase";
import { collectionGroup, query, doc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { useState, useMemo } from "react";

export default function AdminDashboard() {
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();
  const { toast } = useToast();
  const [isInitializing, setIsInitializing] = useState(false);

  // Check for admin role document
  const adminDocRef = useMemoFirebase(() => 
    (firestore && user) ? doc(firestore, "roles_admin", user.uid) : null, 
    [firestore, user]
  );
  
  const { data: adminRole, isLoading: isAdminRoleLoading } = useDoc(adminDocRef);
  
  const isMasterAdminEmail = user?.email?.toLowerCase() === "admin@gmail.com";
  const hasAdminRecord = !!adminRole;
  
  // Only load data if we have confirmed admin status
  const canLoadData = !isUserLoading && !isAdminRoleLoading && hasAdminRecord;

  const bookingsQuery = useMemoFirebase(() => {
    if (!firestore || !user || !canLoadData) return null;
    // Removed orderBy to avoid missing index errors which manifest as permission denied
    return query(collectionGroup(firestore, "bookings"));
  }, [firestore, user, canLoadData]);

  const { data: rawBookings, isLoading: isBookingsLoading } = useCollection(bookingsQuery);

  // Sort bookings client-side
  const bookings = useMemo(() => {
    if (!rawBookings) return [];
    return [...rawBookings].sort((a, b) => {
      const dateA = a.startDate || "";
      const dateB = b.startDate || "";
      return dateB.localeCompare(dateA);
    });
  }, [rawBookings]);

  const updateStatus = (userId: string, bookingId: string, status: string) => {
    if (!firestore) return;
    const bookingRef = doc(firestore, "users", userId, "bookings", bookingId);
    updateDocumentNonBlocking(bookingRef, { status });
    toast({
      title: `Booking ${status}`,
      description: `The reservation status has been updated to ${status}.`,
    });
  };

  const handleInitializeAdmin = () => {
    if (!firestore || !user) return;
    setIsInitializing(true);
    const adminRef = doc(firestore, "roles_admin", user.uid);
    setDocumentNonBlocking(adminRef, { 
      email: user.email, 
      assignedAt: new Date().toISOString(),
      role: 'admin'
    }, { merge: true });
    
    toast({
      title: "Admin Initialized",
      description: "Database record created. You now have full administrative rights.",
    });
    setIsInitializing(false);
  };

  if (isUserLoading || isAdminRoleLoading) {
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

  if (!isMasterAdminEmail && !hasAdminRecord) {
    return (
      <div className="flex min-h-screen flex-col bg-secondary/10">
        <Navbar />
        <main className="flex-grow flex items-center justify-center p-4">
          <Card className="max-w-md text-center border-none shadow-xl">
            <CardHeader>
              <div className="mx-auto bg-destructive/10 p-4 rounded-full w-fit mb-4">
                <ShieldAlert className="h-12 w-12 text-destructive" />
              </div>
              <CardTitle>Access Restricted</CardTitle>
              <CardDescription>
                You do not have administrative privileges to view this page.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button onClick={() => window.location.href = '/'}>Return Home</Button>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  if (isMasterAdminEmail && !hasAdminRecord) {
    return (
      <div className="flex min-h-screen flex-col bg-secondary/10">
        <Navbar />
        <main className="flex-grow flex items-center justify-center p-4">
          <Card className="max-w-md text-center border-none shadow-xl">
            <CardHeader>
              <div className="mx-auto bg-primary/10 p-4 rounded-full w-fit mb-4">
                <ShieldAlert className="h-12 w-12 text-primary" />
              </div>
              <CardTitle>Admin Setup Required</CardTitle>
              <CardDescription>
                Welcome, {user?.email}. To access global data, you must first initialize your admin record.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Button 
                onClick={handleInitializeAdmin} 
                disabled={isInitializing}
                className="w-full"
              >
                {isInitializing ? <Loader2 className="h-4 w-4 animate-spin mr-2" /> : null}
                Initialize Admin Record
              </Button>
            </CardContent>
          </Card>
        </main>
        <Footer />
      </div>
    );
  }

  const stats = [
    { label: "Total Bookings", value: bookings.length.toString(), icon: CalendarIcon, color: "text-blue-500", bg: "bg-blue-50" },
    { label: "Pending", value: bookings.filter(b => b.status === "Pending").length.toString(), icon: Clock, color: "text-yellow-500", bg: "bg-yellow-50" },
    { label: "Confirmed", value: bookings.filter(b => b.status === "Confirmed").length.toString(), icon: CheckCircle, color: "text-green-500", bg: "bg-green-50" },
    { 
      label: "Revenue", 
      value: `₱${bookings.reduce((acc, b) => acc + (b.totalPrice || 0), 0).toLocaleString()}`, 
      icon: TrendingUp, 
      color: "text-primary", 
      bg: "bg-primary/5" 
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-secondary/10">
      <Navbar />
      <main className="flex-grow container mx-auto py-10 px-4 space-y-8">
        <div>
          <h1 className="text-3xl font-headline font-bold text-primary">Admin Dashboard</h1>
          <p className="text-muted-foreground">Monitor resort bookings and performance in real-time.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, i) => (
            <Card key={i} className="border-none shadow-sm">
              <CardContent className="pt-6">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl ${stat.bg}`}>
                    <stat.icon className={`h-6 w-6 ${stat.color}`} />
                  </div>
                  <div>
                    <p className="text-sm text-muted-foreground">{stat.label}</p>
                    <p className="text-2xl font-bold">{stat.value}</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <Card className="border-none shadow-sm">
          <CardHeader>
            <CardTitle>Global Reservations</CardTitle>
            <CardDescription>Manage guest booking requests across all users.</CardDescription>
          </CardHeader>
          <CardContent>
            {isBookingsLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : bookings.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                No bookings found in the system.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Guest</TableHead>
                      <TableHead>Item</TableHead>
                      <TableHead>Dates</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bookings.map((booking) => (
                      <TableRow key={booking.id}>
                        <TableCell>
                          <div className="font-medium">{booking.guestName}</div>
                          <div className="text-xs text-muted-foreground">{booking.contactNumber}</div>
                        </TableCell>
                        <TableCell>{booking.itemName}</TableCell>
                        <TableCell className="text-xs">{booking.startDate} to {booking.endDate}</TableCell>
                        <TableCell>
                          <Badge 
                            variant={booking.status === "Confirmed" ? "default" : booking.status === "Pending" ? "secondary" : "destructive"}
                          >
                            {booking.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-bold text-primary">₱{booking.totalPrice?.toLocaleString()}</TableCell>
                        <TableCell className="text-right">
                          <DropdownMenu>
                            <DropdownMenuTrigger asChild>
                              <Button variant="ghost" size="icon"><MoreVertical className="h-4 w-4" /></Button>
                            </DropdownMenuTrigger>
                            <DropdownMenuContent align="end">
                              <DropdownMenuItem onClick={() => updateStatus(booking.userId, booking.id, "Confirmed")}>
                                <Check className="mr-2 h-4 w-4 text-green-600" /> Confirm
                              </DropdownMenuItem>
                              <DropdownMenuItem onClick={() => updateStatus(booking.userId, booking.id, "Cancelled")}>
                                <X className="mr-2 h-4 w-4 text-destructive" /> Cancel
                              </DropdownMenuItem>
                            </DropdownMenuContent>
                          </DropdownMenu>
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>
            )}
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
