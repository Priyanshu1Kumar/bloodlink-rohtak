
import Link from "next/link";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Droplets, Shield, Heart, MapPin, ArrowRight, CheckCircle2 } from "lucide-react";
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
            How it Works
          </Link>
          <Link className="text-sm font-medium hover:text-primary transition-colors mt-2" href="/about">
            Mission
          </Link>
          <Button asChild className="bg-primary hover:bg-primary/90 rounded-full px-6">
            <Link href="/login">Get Started</Link>
          </Button>
        </nav>
      </header>
      <main className="flex-1">
        <section className="w-full py-12 md:py-24 lg:py-32 xl:py-40 bg-background relative overflow-hidden">
          <div className="container px-4 md:px-6 mx-auto relative z-10">
            <div className="grid gap-12 lg:grid-cols-[1fr_500px] xl:grid-cols-[1fr_600px] items-center">
              <div className="flex flex-col justify-center space-y-6">
                <div className="inline-flex items-center gap-2 rounded-full bg-accent/10 px-4 py-1.5 text-sm font-bold text-accent mb-2 w-fit">
                  <CheckCircle2 className="h-4 w-4" /> Verified Network: 750+ Centers in India
                </div>
                <h1 className="text-4xl font-bold tracking-tight sm:text-6xl text-primary font-headline leading-tight">
                  Be the Hero <br />
                  <span className="text-accent">Someone Needs Today</span>
                </h1>
                <p className="max-w-[600px] text-muted-foreground md:text-xl leading-relaxed">
                  Join BloodLink, India's most efficient blood donation platform. We connect donors with New Delhi's top medical centers in seconds.
                </p>
                <div className="flex flex-col gap-3 min-[400px]:flex-row pt-4">
                  <Button asChild size="lg" className="bg-accent hover:bg-accent/90 text-white px-10 font-bold rounded-full text-lg shadow-xl shadow-accent/20">
                    <Link href="/login">Register as Donor</Link>
                  </Button>
                  <Button asChild variant="outline" size="lg" className="border-primary text-primary px-10 rounded-full font-bold">
                    <Link href="/requests">Active Needs</Link>
                  </Button>
                </div>
              </div>
              <div className="relative aspect-square overflow-hidden rounded-[2.5rem] shadow-2xl rotate-2 hover:rotate-0 transition-transform duration-500">
                {heroImage && (
                  <Image
                    src={heroImage.imageUrl}
                    alt={heroImage.description}
                    fill
                    className="object-cover"
                    data-ai-hint={heroImage.imageHint}
                  />
                )}
                <div className="absolute inset-0 bg-gradient-to-tr from-primary/30 to-transparent" />
              </div>
            </div>
          </div>
          {/* Decorative elements */}
          <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl opacity-50" />
          <div className="absolute -top-24 -right-24 w-64 h-64 bg-accent/10 rounded-full blur-3xl opacity-50" />
        </section>

        <section id="features" className="w-full py-20 bg-white">
          <div className="container px-4 md:px-6 mx-auto">
            <div className="flex flex-col items-center justify-center space-y-4 text-center mb-16">
              <h2 className="text-3xl font-bold tracking-tighter sm:text-5xl font-headline text-primary">Saving Lives, Simplified</h2>
              <p className="max-w-[800px] text-muted-foreground md:text-xl">
                Our secure platform ensures your contribution reaches the right person at the right time.
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {[
                { title: "Smart Location Matching", icon: MapPin, desc: "Instantly find the nearest hospitals in New Delhi requiring your specific blood group." },
                { title: "Secure Appointments", icon: Shield, desc: "Schedule visits to verified centers with one tap. No more waiting in long queues." },
                { title: "Impact Awareness", icon: Heart, desc: "Get real-time updates when your donation is processed and track the lives you've helped save." }
              ].map((feature, i) => (
                <div key={i} className="flex flex-col items-center text-center p-8 rounded-3xl border border-primary/10 bg-primary/5 hover:bg-primary/10 transition-all duration-300">
                  <div className="mb-6 p-5 rounded-2xl bg-white shadow-sm text-accent">
                    <feature.icon className="h-10 w-10" />
                  </div>
                  <h3 className="text-2xl font-bold mb-3 text-primary">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>
      </main>
      <footer className="border-t py-16 bg-white">
        <div className="container px-4 md:px-6 mx-auto">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12">
            <div className="col-span-2 space-y-4">
              <div className="flex items-center gap-2">
                <Droplets className="h-8 w-8 text-accent fill-accent" />
                <span className="font-headline font-bold text-2xl text-primary">BloodLink</span>
              </div>
              <p className="text-muted-foreground max-w-sm leading-relaxed">
                Empowering the Indian community to support one another through life-saving blood donations in the digital age.
              </p>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-primary">Platform</h4>
              <ul className="space-y-4 text-sm font-medium text-muted-foreground">
                <li><Link href="/requests" className="hover:text-accent transition-colors">Emergency Requests</Link></li>
                <li><Link href="/centers" className="hover:text-accent transition-colors">Delhi Centers</Link></li>
                <li><Link href="/login" className="hover:text-accent transition-colors">Donor Login</Link></li>
              </ul>
            </div>
            <div>
              <h4 className="font-bold mb-6 text-primary">Organization</h4>
              <ul className="space-y-4 text-sm font-medium text-muted-foreground">
                <li><Link href="/about" className="hover:text-accent transition-colors">About Mission</Link></li>
                <li><Link href="#" className="hover:text-accent transition-colors">Privacy Policy</Link></li>
                <li><Link href="#" className="hover:text-accent transition-colors">Contact Support</Link></li>
              </ul>
            </div>
          </div>
          <div className="mt-16 pt-8 border-t text-center text-sm text-muted-foreground">
            © 2026 BloodLink India. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}
