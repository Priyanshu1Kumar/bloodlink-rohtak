import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Droplets, Shield, Heart, MapPin, ArrowRight } from "lucide-react";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function Home() {
  const heroImage = PlaceHolderImages.find(img => img.id === "hero-blood-donation");

  return (
    <div className="flex flex-col min-h-screen">
      <header className="px-4 lg:px-6 h-16 flex items-center border-b bg-white/50 backdrop-blur-sm sticky top-0 z-50">
        <Link className="flex items-center justify-center gap-2" href="/">
          <Droplets className="h-8 w-8 text-accent fill-accent" />
          <span className="font-headline font-bold text-2xl text-primary">BloodLink</span>
        </Link>
        <nav className="ml-auto flex gap-4 sm:gap-6">
          <Link className="text-sm font-medium hover:text-primary transition-colors mt-2" href="#features">
            Features
          </Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors mt-2" href="/about">
            About
          </Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors mt-2" href="/dashboard">
            Dashboard
          </Link>
          <Button asChild className="bg-primary hover:bg-primary/90">
            <Link href="/dashboard">Login</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-48 bg-background relative overflow-hidden">
          <div className="container px-4 md:px-6 mx-auto relative z-10">
            <div className="grid gap-6 lg:grid-cols-[1fr_500px] lg:gap-12 xl:grid-cols-[1fr_600px] items-center">
              <div className="flex flex-col justify-center space-y-4">
                <div className="inline-block rounded-full bg-accent/10 px-3 py-1 text-sm font-bold text-accent mb-2 w-fit">
                  Critical Shortage Alert: O- Required in New Delhi
                </div>
                <h1 className="text-3xl font-bold tracking-tighter sm:text-5xl xl:text-6xl/none text-primary font-headline">
                  Your Donation <br />
                  <span className="text-accent">Saves Three Lives</span>
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl leading-relaxed">
                  Join BloodLink today. We connect local donors with regional blood banks in New Delhi in real-time, 
                  ensuring life-saving help is always just a few minutes away.
                </p>
                <div className="flex flex-col gap-2 min-[400px]:flex-row pt-4">
                  <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-white px-8 font-bold">
                    <Link href="/dashboard">Register to Donate</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="border-primary text-primary px-8">
                    <Link href="/requests">View Urgent Needs</Link>
                  </Button>
                </div>
              </div>
              <div className="relative aspect-video lg:aspect-square overflow-hidden rounded-2xl shadow-2xl">
                {heroImage && (
                  <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={heroImage.imageHint}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 to-transparent" />
              </div>
            </div>
          </div>
          {/* Decorative shapes */}
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/5 rounded-full blur-3xl" />
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-accent/5 rounded-full blur-3xl" />
        </section>

        <section id="features" className="w-full py-12 md:py-24 lg:py-32 bg-white">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-12">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-4xl font-headline text-primary">Powerful Connections, Real Impact</h2>
              <p className="max-w-[900px] text-muted-foreground md:text-xl">
                Our platform provides everything needed for donors and medical centers to coordinate effectively in 2026.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[
                { title: "Smart Matching", icon: Shield, desc: "We use location data to find the nearest donation center with urgent needs for your blood type." },
                { title: "One-Tap Appointments", icon: MapPin, desc: "Schedule and manage your donations directly through our streamlined calendar system." },
                { title: "Impact Tracking", icon: Heart, desc: "See exactly how many lives you've saved and track your personal health journey over time." }
              ].map((feature, i) => (
                <div key={i} className="flex flex-col items-center text-center p-6 rounded-xl border bg-background/50 hover:bg-background transition-colors">
                  <div className="mb-4 p-4 rounded-full bg-primary/10">
                    <feature.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-bold mb-2">{feature.title}</h3>
                  <p className="text-muted-foreground text-sm leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t py-12 bg-white">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-4">
                <Droplets className="h-6 w-6 text-accent fill-accent" />
                <span className="font-headline font-bold text-xl text-primary">BloodLink</span>
              </div>
              <p className="text-sm text-muted-foreground max-w-xs">
                A modern blood donation management system dedicated to saving lives through technology and community.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-4">Platform</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/requests">Active Requests</Link></li>
                <li><Link href="/centers">Blood Centers</Link></li>
                <li><Link href="/dashboard">Dashboard</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-4">Company</h4>
              <ul className="space-y-2 text-sm text-muted-foreground">
                <li><Link href="/about">About Us</Link></li>
                <li><Link href="#">Contact</Link></li>
                <li><Link href="#">Privacy</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-12 pt-8 border-t text-center text-sm text-muted-foreground">
            © 2026 BloodLink. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
