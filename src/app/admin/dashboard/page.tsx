
"use client";

import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { 
  Users, 
  Calendar as CalendarIcon, 
  CheckCircle, 
  Clock, 
  TrendingUp,
  MoreVertical,
  Check,
  X,
  Eye,
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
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

const stats = [
  { label: "Active Bookings", value: "24", icon: CalendarIcon, color: "text-blue-500", bg: "bg-blue-50" },
  { label: "Pending Approval", value: "8", icon: Clock, color: "text-yellow-500", bg: "bg-yellow-50" },
  { label: "Confirmed Today", value: "12", icon: CheckCircle, color: "text-green-500", bg: "bg-green-50" },
  { label: "Total Revenue", value: "₱145k", icon: TrendingUp, color: "text-primary", bg: "bg-primary/5" },
];

const recentBookings = [
  { id: "BK-101", guest: "Maria Santos", item: "Deluxe Cottage", dates: "Oct 12 - 14", status: "confirmed", amount: "₱5,000" },
  { id: "BK-102", guest: "John Doe", item: "Island Hopping", dates: "Oct 15", status: "pending", amount: "₱3,000" },
  { id: "BK-103", guest: "Elena Cruz", item: "Standard Room", dates: "Oct 18 - 20", status: "pending", amount: "₱4,500" },
  { id: "BK-104", guest: "Robert Lim", item: "Glamping Tent", dates: "Oct 22 - 24", status: "cancelled", amount: "₱7,000" },
];

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen flex-col bg-secondary/10">
      <Navbar />
      <main className="flex-grow container mx-auto py-10 px-4 space-y-8">
        <div className="flex justify-between items-end">
          <div>
            <h1 className="text-3xl font-headline font-bold text-primary">Admin Dashboard</h1>
            <p className="text-muted-foreground">Monitor resort bookings and performance in real-time.</p>
          </div>
          <Button variant="outline" className="gap-2">
            <CalendarIcon className="h-4 w-4" />
            Booking Calendar
          </Button>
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
              <CardTitle>Recent Reservations</CardTitle>
              <CardDescription>Manage your latest guest booking requests.</CardDescription>
            </div>
            <Button size="sm" variant="ghost">View All</Button>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>Booking ID</TableHead>
                  <TableHead>Guest</TableHead>
                  <TableHead>Accommodation/Tour</TableHead>
                  <TableHead>Dates</TableHead>
                  <TableHead>Status</TableHead>
                  <TableHead>Amount</TableHead>
                  <TableHead className="text-right">Actions</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {recentBookings.map((booking) => (
                  <TableRow key={booking.id}>
                    <TableCell className="font-mono text-xs font-semibold">{booking.id}</TableCell>
                    <TableCell className="font-medium">{booking.guest}</TableCell>
                    <TableCell>{booking.item}</TableCell>
                    <TableCell className="text-muted-foreground">{booking.dates}</TableCell>
                    <TableCell>
                      <Badge 
                        variant={booking.status === "confirmed" ? "default" : booking.status === "pending" ? "secondary" : "destructive"}
                        className="capitalize"
                      >
                        {booking.status}
                      </Badge>
                    </TableCell>
                    <TableCell className="font-bold text-primary">{booking.amount}</TableCell>
                    <TableCell className="text-right">
                      <div className="flex justify-end gap-2">
                        <Button variant="ghost" size="icon" className="h-8 w-8" title="View Details">
                          <Eye className="h-4 w-4 text-blue-500" />
                        </Button>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8"><MoreVertical className="h-4 w-4" /></Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end" className="w-40">
                            <DropdownMenuItem className="gap-2 text-green-600"><Check className="h-4 w-4" /> Confirm</DropdownMenuItem>
                            <DropdownMenuItem className="gap-2 text-destructive"><X className="h-4 w-4" /> Cancel</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      </main>
      <Footer />
    </div>
  );
}
