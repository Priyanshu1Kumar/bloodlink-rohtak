
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Droplets, Calendar, User, LayoutDashboard, MapPin, Menu, X, LogOut, ShieldCheck } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { useUser, useAuth } from "@/firebase";
import { signOut } from "firebase/auth";

const navItems = [
  { name: "Dashboard", href: "/dashboard", icon: LayoutDashboard },
  { name: "Requests", href: "/requests", icon: Droplets },
  { name: "Appointments", href: "/appointments", icon: Calendar },
  { name: "Centers", href: "/centers", icon: MapPin },
  { name: "Profile", href: "/profile", icon: User },
];

export function Navbar() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const { user, isUserLoading } = useUser();
  const auth = useAuth();

  const handleSignOut = () => {
    signOut(auth);
  };

  return (
    <nav className="sticky top-0 z-50 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-2 font-headline font-bold text-2xl text-primary">
          <Droplets className="text-accent h-8 w-8 fill-accent" />
          <span>BloodLink</span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={cn(
                "text-sm font-medium transition-colors hover:text-primary flex items-center gap-1.5",
                pathname === item.href ? "text-primary border-b-2 border-primary pb-1" : "text-muted-foreground"
              )}
            >
              <item.icon className="h-4 w-4" />
              {item.name}
            </Link>
          ))}
          
          <div className="flex items-center gap-2">
            <Link href="/admin">
              <Button variant="ghost" size="sm" className="text-muted-foreground hover:text-primary">
                <ShieldCheck className="h-4 w-4 mr-1" />
                Admin
              </Button>
            </Link>
            {user ? (
              <Button onClick={handleSignOut} variant="outline" size="sm" className="border-accent text-accent hover:bg-accent/10">
                <LogOut className="h-4 w-4 mr-1" />
                Sign Out
              </Button>
            ) : (
              <Button asChild variant="default" className="bg-accent hover:bg-accent/90">
                <Link href="/login">Sign In</Link>
              </Button>
            )}
          </div>
        </div>

        {/* Mobile menu toggle */}
        <button className="md:hidden p-2" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {isOpen && (
        <div className="md:hidden absolute top-16 left-0 w-full bg-background border-b px-4 py-6 flex flex-col gap-4 animate-in slide-in-from-top duration-300">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setIsOpen(false)}
              className={cn(
                "text-lg font-medium flex items-center gap-3 p-2 rounded-md",
                pathname === item.href ? "bg-primary/10 text-primary" : "text-muted-foreground"
              )}
            >
              <item.icon className="h-5 w-5" />
              {item.name}
            </Link>
          ))}
          <Link href="/admin" onClick={() => setIsOpen(false)} className="text-lg font-medium flex items-center gap-3 p-2 text-muted-foreground">
            <ShieldCheck className="h-5 w-5" />
            Admin Panel
          </Link>
          {user ? (
            <Button onClick={() => { handleSignOut(); setIsOpen(false); }} variant="outline" className="w-full mt-2 border-accent text-accent">
              <LogOut className="h-5 w-5 mr-2" />
              Sign Out
            </Button>
          ) : (
            <Button asChild variant="default" className="bg-accent w-full mt-2" onClick={() => setIsOpen(false)}>
              <Link href="/login">Sign In</Link>
            </Button>
          )}
        </div>
      )}
    </nav>
  );
}
