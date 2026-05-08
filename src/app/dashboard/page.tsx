
"use client";

import { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { DonorOverview } from "@/components/dashboard/DonorOverview";
import { BloodRequestCard } from "@/components/requests/BloodRequestCard";
import { UrgentAlertGenerator } from "@/components/alerts/UrgentAlertGenerator";
import { Toaster } from "@/components/ui/toaster";
import { Button } from "@/components/ui/button";
import { MapPin, Search, Loader2, Lock, Droplets, Sparkles } from "lucide-react";
import Link from "next/link";
import { useUser, useFirestore, useCollection, useDoc, useMemoFirebase } from "@/firebase";
import { collection, query, limit, doc } from "firebase/firestore";

const GREETING_TEMPLATES = [
  "Ram Ram, {name}!",
  "Welcome back, Hero {name}!",
  "The Rohtak community is glad to see you, {name}!",
  "Ready to save another life today, {name}?",
  "Jai Haryana, {name}! Your spirit is inspiring.",
  "Good to see you again, {name}!",
  "A true life-saver has arrived. Welcome, {name}.",
  "Your contribution makes Rohtak stronger, {name}."
];

export default function Dashboard() {
  const { user, isUserLoading } = useUser();
  const db = useFirestore();
  const [greeting, setGreeting] = useState("");

  const profileRef = useMemoFirebase(() => user ? doc(db, "userProfiles", user.uid) : null, [db, user]);
  const { data: profile, isLoading: isProfileLoading } = useDoc(profileRef);

  const donorRef = useMemoFirebase(() => user && profile?.userType === 'donor' ? doc(db, "donors", user.uid) : null, [db, user, profile]);
  const { data: donorData } = useDoc(donorRef);

  const bankRef = useMemoFirebase(() => user && profile?.userType === 'blood_bank' ? doc(db, "bloodBanks", user.uid) : null, [db, user, profile]);
  const { data: bankData } = useDoc(bankRef);

  const requestsQuery = useMemoFirebase(() => query(collection(db, "bloodRequests"), limit(4)), [db]);
  const { data: activeRequests, isLoading: isLoadingRequests } = useCollection(requestsQuery);

  const displayName = profile?.userType === 'donor' 
    ? donorData?.firstName || "Donor" 
    : bankData?.organizationName || "Medical Partner";

  useEffect(() => {
    if (displayName) {
      const randomIndex = Math.floor(Math.random() * GREETING_TEMPLATES.length);
      const template = GREETING_TEMPLATES[randomIndex];
      setGreeting(template.replace("{name}", displayName));
    }
  }, [displayName]);

  if (isUserLoading || isProfileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin h-8 w-8 text-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background flex flex-col">
        <Navbar />
        <main className="flex-1 container mx-auto px-4 py-20 text-center space-y-6">
          <div className="bg-accent/10 w-20 h-20 rounded-full flex items-center justify-center mx-auto text-accent">
            <Lock className="h-10 w-10" />
          </div>
          <h1 className="text-3xl font-bold text-primary font-headline">Private Dashboard</h1>
          <p className="text-muted-foreground max-w-md mx-auto">
            Please sign in to view your donation eligibility and network status in Rohtak.
          </p>
          <Button asChild className="bg-primary px-8">
            <Link href="/login">Sign In Now</Link>
          </Button>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col pb-12 bg-primary/5">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2 text-accent">
              <Sparkles className="h-5 w-5 fill-accent/20" />
              <span className="text-xs font-bold uppercase tracking-widest">Regional Network Active</span>
            </div>
            <h1 className="text-3xl font-bold text-primary font-headline italic">
              {greeting || "Loading your dashboard..."}
            </h1>
            <div className="flex items-center gap-1.5 text-muted-foreground mt-1">
              <MapPin className="h-4 w-4 text-accent" />
              <span className="text-sm font-medium">
                {donorData?.city || bankData?.city || "Rohtak"}, Haryana • 
                {profile?.userType === 'donor' ? ` ${donorData?.bloodType || 'O'}${donorData?.rhFactor === 'positive' ? '+' : '-'} Verified` : " Accredited Blood Bank"}
              </span>
            </div>
          </div>
          <Button asChild variant="outline" className="border-primary text-primary font-bold hover:bg-primary/10">
            <Link href="/centers">
              <Search className="mr-2 h-4 w-4" />
              Find Centers in Rohtak
            </Link>
          </Button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2 text-primary">
                Your Impact & Eligibility
              </h2>
              <DonorOverview />
            </section>

            <section>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-primary">Active Haryana Needs</h2>
                <Link href="/requests" className="text-sm font-bold text-accent hover:underline">
                  Browse All
                </Link>
              </div>
              
              {isLoadingRequests ? (
                <div className="flex justify-center py-12"><Loader2 className="animate-spin text-primary" /></div>
              ) : activeRequests && activeRequests.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {activeRequests.map((req) => (
                    <BloodRequestCard 
                      key={req.id} 
                      id={req.id}
                      bankName="Verified Haryana Center"
                      bloodType={`${req.requestedBloodType}${req.requestedRhFactor === 'positive' ? '+' : '-'}`}
                      urgency={req.urgencyLevel as any}
                      location="Rohtak"
                      distance="Local"
                      postedAt="Just now"
                    />
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center bg-white rounded-xl border border-dashed border-muted-foreground/20">
                  <p className="text-muted-foreground italic">No critical requests in Rohtak currently. Thank you for staying ready.</p>
                </div>
              )}
            </section>
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-bold mb-4 text-primary">Network Tools</h2>
              <UrgentAlertGenerator />
            </section>

            <section className="bg-primary text-primary-foreground p-8 rounded-2xl shadow-xl relative overflow-hidden">
              <div className="relative z-10">
                <h3 className="text-xl font-bold mb-3">Haryana Life-Savers</h3>
                <p className="text-sm opacity-90 mb-6 leading-relaxed">
                  Every drop counts. Invite your friends from Rohtak and Haryana to join the network and help us reach 100% safety.
                </p>
                <Button variant="secondary" className="w-full bg-white text-primary font-bold hover:bg-white/90">
                  Invite Rohtak Friends
                </Button>
              </div>
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/5 rounded-full" />
              <div className="absolute top-0 right-0 p-4 opacity-20">
                <Droplets className="h-12 w-12" />
              </div>
            </section>
          </div>
        </div>
      </main>
      <Toaster />
    </div>
  );
}
