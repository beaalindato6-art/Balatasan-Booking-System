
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
import { collectionGroup, query, orderBy, doc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { useState } from "react";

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
  
  // CRITICAL: We only load data if the user has an explicit record in 'roles_admin'.
  // Even for the master admin, we require them to "Initialize" first to ensure 
  // the security rules have a concrete document to check against, avoiding race conditions.
  const canLoadData = !isUserLoading && !isAdminRoleLoading && hasAdminRecord;

  const bookingsQuery = useMemoFirebase(() => {
    if (!firestore || !user || !canLoadData) return null;
    return query(collectionGroup(firestore, "bookings"), orderBy("startDate", "desc"));
  }, [firestore, user, canLoadData]);

  const { data: bookings, isLoading: isBookingsLoading } = useCollection(bookingsQuery);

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
      assignedAt: new Date().toISOString() 
    }, { merge: true });
    
    toast({
      title: "Admin Initialized",
      description: "Database record created. You now have full persistent administrative rights.",
    });
    setIsInitializing(false);
  };

  // Show global loader while determining identity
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

  // If not master admin and no record exists, deny access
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

  // If master admin but no record yet, show initialization screen instead of crashing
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
                Welcome, {user?.email}. To access global data, you must first initialize your admin record in the database.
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
    { label: "Total Bookings", value: bookings?.length || "0", icon: CalendarIcon, color: "text-blue-500", bg: "bg-blue-50" },
    { label: "Pending", value: bookings?.filter(b => b.status === "Pending").length || "0", icon: Clock, color: "text-yellow-500", bg: "bg-yellow-50" },
    { label: "Confirmed", value: bookings?.filter(b => b.status === "Confirmed").length || "0", icon: CheckCircle, color: "text-green-500", bg: "bg-green-50" },
    { 
      label: "Revenue", 
      value: `₱${bookings?.reduce((acc, b) => acc + (b.totalPrice || 0), 0).toLocaleString() || "0"}`, 
      icon: TrendingUp, 
      color: "text-primary", 
      bg: "bg-primary/5" 
    },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-secondary/10">
      <Navbar />
      <main className="flex-grow container mx-auto py-10 px-4 space-y-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end gap-4">
          <div>
            <h1 className="text-3xl font-headline font-bold text-primary">Admin Dashboard</h1>
            <p className="text-muted-foreground">Monitor resort bookings and performance in real-time.</p>
          </div>
        </div>

        {/* Stats Grid */}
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

        {/* Recent Bookings Table */}
        <Card className="border-none shadow-sm">
          <CardHeader className="flex flex-row items-center justify-between">
            <div>
              <CardTitle>Global Reservations</CardTitle>
              <CardDescription>Manage guest booking requests across all users.</CardDescription>
            </div>
          </CardHeader>
          <CardContent>
            {isBookingsLoading ? (
              <div className="flex justify-center py-12">
                <Loader2 className="h-8 w-8 animate-spin text-primary" />
              </div>
            ) : !bookings || bookings.length === 0 ? (
              <div className="text-center py-12 text-muted-foreground">
                No bookings found in the system.
              </div>
            ) : (
              <div className="overflow-x-auto">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>Booking ID</TableHead>
                      <TableHead>Guest</TableHead>
                      <TableHead>Dates</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead>Amount</TableHead>
                      <TableHead className="text-right">Actions</TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {bookings.map((booking) => (
                      <TableRow key={booking.id}>
                        <TableCell className="font-mono text-xs font-semibold">{booking.id.slice(0, 8)}</TableCell>
                        <TableCell className="font-medium">
                          <div>
                            <p>{booking.guestName}</p>
                            <p className="text-[10px] text-muted-foreground">{booking.contactNumber}</p>
                          </div>
                        </TableCell>
                        <TableCell className="text-muted-foreground">{booking.startDate}</TableCell>
                        <TableCell>
                          <Badge 
                            variant={booking.status === "Confirmed" ? "default" : booking.status === "Pending" ? "secondary" : "destructive"}
                            className="capitalize"
                          >
                            {booking.status}
                          </Badge>
                        </TableCell>
                        <TableCell className="font-bold text-primary">₱{booking.totalPrice?.toLocaleString()}</TableCell>
                        <TableCell className="text-right">
                          <div className="flex justify-end gap-2">
                            <DropdownMenu>
                              <DropdownMenuTrigger asChild>
                                <Button variant="ghost" size="icon" className="h-8 w-8"><MoreVertical className="h-4 w-4" /></Button>
                              </DropdownMenuTrigger>
                              <DropdownMenuContent align="end" className="w-40">
                                <DropdownMenuItem 
                                  className="gap-2 text-green-600"
                                  onClick={() => updateStatus(booking.userId, booking.id, "Confirmed")}
                                >
                                  <Check className="h-4 w-4" /> Confirm
                                </DropdownMenuItem>
                                <DropdownMenuItem 
                                  className="gap-2 text-destructive"
                                  onClick={() => updateStatus(booking.userId, booking.id, "Cancelled")}
                                >
                                  <X className="h-4 w-4" /> Cancel
                                </DropdownMenuItem>
                              </DropdownMenuContent>
                            </DropdownMenu>
                          </div>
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
