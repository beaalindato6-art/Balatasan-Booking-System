
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Menu, X, Waves, User, ShoppingBag, LayoutDashboard, LogOut, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";
import { useUser, useAuth, useDoc, useMemoFirebase, useFirestore } from "@/firebase";
import { doc } from "firebase/firestore";
import { signOut } from "firebase/auth";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "Accommodations", href: "/accommodations" },
  { name: "Tours", href: "/tours" },
];

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const pathname = usePathname();
  const { user, isUserLoading } = useUser();
  const firestore = useFirestore();
  const auth = useAuth();

  const adminDocRef = useMemoFirebase(() => {
    if (!user || !firestore) return null;
    return doc(firestore, "roles_admin", user.uid);
  }, [user, firestore]);

  const { data: adminRole } = useDoc(adminDocRef);

  // Check if user is the designated admin email for prototype convenience
  const isDesignatedAdmin = user?.email?.toLowerCase() === "admin@gmail.com";
  const hasAdminAccess = !!adminRole || isDesignatedAdmin;

  const handleSignOut = () => {
    signOut(auth);
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <div className="flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2">
            <Waves className="h-6 w-6 text-primary" />
            <span className="font-headline text-xl font-bold tracking-tight text-primary">
              Balatasan <span className="text-accent-foreground">Stay</span>
            </span>
          </Link>
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex md:items-center md:gap-6">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary",
                pathname === link.href ? "text-primary" : "text-muted-foreground"
              )}
            >
              {link.name}
            </Link>
          ))}
          {!isUserLoading && (
            user ? (
              <div className="flex items-center gap-4">
                <Link href="/my-bookings">
                  <Button variant="ghost" size="sm" className="gap-2">
                    <ShoppingBag className="h-4 w-4" />
                    My Bookings
                  </Button>
                </Link>
                {hasAdminAccess && (
                  <div className="flex gap-2">
                    <Link href="/admin/dashboard">
                      <Button variant="outline" size="sm" className="gap-2 border-primary/20 text-primary">
                        <LayoutDashboard className="h-4 w-4" />
                        Dashboard
                      </Button>
                    </Link>
                    <Link href="/admin/inventory">
                      <Button variant="ghost" size="sm" className="gap-2">
                        <ShieldCheck className="h-4 w-4" />
                        Inventory
                      </Button>
                    </Link>
                  </div>
                )}
                <div className="flex items-center gap-2 border-l pl-4">
                  <Button variant="ghost" size="icon" className="rounded-full">
                    <User className="h-5 w-5" />
                  </Button>
                  <Button variant="ghost" size="icon" onClick={handleSignOut} title="Sign Out">
                    <LogOut className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            ) : (
              <Link href="/login">
                <Button size="sm" className="px-6">Sign In</Button>
              </Link>
            )
          )}
        </div>

        {/* Mobile Nav Toggle */}
        <div className="flex items-center md:hidden">
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="inline-flex items-center justify-center p-2 text-muted-foreground hover:text-primary"
          >
            {isOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden border-t bg-background px-4 py-4 space-y-4">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="block text-base font-medium text-muted-foreground"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="pt-2 border-t">
            {user ? (
              <div className="space-y-2">
                <Link href="/my-bookings" onClick={() => setIsOpen(false)}>
                  <Button variant="outline" className="w-full justify-start gap-2">
                    <ShoppingBag className="h-4 w-4" />
                    My Bookings
                  </Button>
                </Link>
                {hasAdminAccess && (
                  <>
                    <Link href="/admin/dashboard" onClick={() => setIsOpen(false)}>
                      <Button variant="outline" className="w-full justify-start gap-2">
                        <LayoutDashboard className="h-4 w-4" />
                        Admin Dashboard
                      </Button>
                    </Link>
                    <Link href="/admin/inventory" onClick={() => setIsOpen(false)}>
                      <Button variant="outline" className="w-full justify-start gap-2">
                        <ShieldCheck className="h-4 w-4" />
                        Inventory
                      </Button>
                    </Link>
                  </>
                )}
                <Button variant="ghost" className="w-full justify-start gap-2 text-destructive" onClick={handleSignOut}>
                  <LogOut className="h-4 w-4" />
                  Sign Out
                </Button>
              </div>
            ) : (
              <Link href="/login" onClick={() => setIsOpen(false)}>
                <Button className="w-full">Sign In</Button>
              </Link>
            )}
          </div>
        </div>
      )}
    </nav>
  );
}
