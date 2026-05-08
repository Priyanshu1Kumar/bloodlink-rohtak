
import { Navbar } from "@/components/layout/Navbar";
import { Droplets, Shield, Heart, Users, Globe } from "lucide-react";
import Image from "next/image";
import { PlaceHolderImages } from "@/lib/placeholder-images";

export default function AboutPage() {
  const labImage = PlaceHolderImages.find(img => img.id === "blood-bank-lab");

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1">
        {/* Hero Section */}
        <section className="py-16 md:py-24 bg-primary text-primary-foreground">
          <div className="container mx-auto px-4 text-center">
            <h1 className="text-4xl md:text-5xl font-bold font-headline mb-6">Our Mission: Every Drop Counts</h1>
            <p className="text-xl max-w-2xl mx-auto opacity-90 leading-relaxed font-body">
              BloodLink is India's leading digital platform dedicated to bridging the gap between life-saving donors and patients in critical need.
            </p>
          </div>
        </section>

        {/* Content Section */}
        <section className="py-16 container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div className="space-y-6">
              <h2 className="text-3xl font-bold text-primary font-headline">Who We Are</h2>
              <p className="text-muted-foreground leading-relaxed">
                Founded in 2024, BloodLink emerged from a simple yet powerful observation: technology could solve the information asymmetry in India's blood donation ecosystem. While millions are willing to donate, finding exactly where and when their specific blood type is needed can be a challenge.
              </p>
              <p className="text-muted-foreground leading-relaxed">
                We partner with accredited hospitals like Apollo, AIIMS, and the Indian Red Cross Society to provide real-time updates on blood shortages across major Indian cities including Bengaluru, Delhi, and Mumbai.
              </p>
              <div className="grid grid-cols-2 gap-4 pt-4">
                <div className="p-4 bg-white rounded-xl shadow-sm border border-primary/10">
                  <h4 className="font-bold text-2xl text-accent">500+</h4>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Partner Centers</p>
                </div>
                <div className="p-4 bg-white rounded-xl shadow-sm border border-primary/10">
                  <h4 className="font-bold text-2xl text-accent">50k+</h4>
                  <p className="text-xs text-muted-foreground uppercase tracking-wider font-bold">Registered Donors</p>
                </div>
              </div>
            </div>
            <div className="relative aspect-video rounded-2xl overflow-hidden shadow-2xl">
              {labImage && (
                <Image
                  src={labImage.imageUrl}
                  alt={labImage.description}
                  fill
                  className="object-cover"
                  data-ai-hint={labImage.imageHint}
                />
              )}
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="py-16 bg-white">
          <div className="container mx-auto px-4">
            <h2 className="text-3xl font-bold text-center mb-12 font-headline text-primary">Our Core Values</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {[
                {
                  title: "Transparency",
                  icon: Shield,
                  desc: "We ensure every request is verified and every donation is tracked securely within the medical ecosystem."
                },
                {
                  title: "Community First",
                  icon: Users,
                  desc: "We believe in the power of the Indian community coming together to support one another in times of crisis."
                },
                {
                  title: "Innovation",
                  icon: Globe,
                  desc: "Leveraging AI and real-time logistics to ensure blood reaches where it's needed, exactly when it's needed."
                }
              ].map((value, i) => (
                <div key={i} className="p-8 rounded-2xl border bg-background/50 text-center space-y-4">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center mx-auto text-primary">
                    <value.icon className="h-6 w-6" />
                  </div>
                  <h3 className="text-xl font-bold">{value.title}</h3>
                  <p className="text-sm text-muted-foreground leading-relaxed">{value.desc}</p>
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
            © {new Date().getFullYear()} BloodLink. All rights reserved.
          </div>
        </div>
      </footer>
    </div>
  );
}

import Link from "next/link";
