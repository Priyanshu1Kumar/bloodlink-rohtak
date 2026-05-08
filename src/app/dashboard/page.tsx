
"use client";

import { Navbar } from "@/components/layout/Navbar";
import { DonorOverview } from "@/components/dashboard/DonorOverview";
import { BloodRequestCard } from "@/components/requests/BloodRequestCard";
import { UrgentAlertGenerator } from "@/components/alerts/UrgentAlertGenerator";
import { Toaster } from "@/components/ui/toaster";
import { Button } from "@/components/ui/button";
import { MapPin, Search, Loader2 } from "lucide-react";
import Link from "next/link";
import { useUser, useFirestore, useCollection, useDoc, useMemoFirebase } from "@/firebase";
import { collection, query, limit, doc } from "firebase/firestore";

export default function Dashboard() {
  const { user, isUserLoading } = useUser();
  const db = useFirestore();

  // Fetch real profile data to replace dummy name
  const profileRef = useMemoFirebase(() => user ? doc(db, "userProfiles", user.uid) : null, [db, user]);
  const { data: profile } = useDoc(profileRef);

  const donorRef = useMemoFirebase(() => user && profile?.userType === 'donor' ? doc(db, "donors", user.uid) : null, [db, user, profile]);
  const { data: donorData } = useDoc(donorRef);

  const bankRef = useMemoFirebase(() => user && profile?.userType === 'blood_bank' ? doc(db, "bloodBanks", user.uid) : null, [db, user, profile]);
  const { data: bankData } = useDoc(bankRef);

  const requestsQuery = useMemoFirebase(() => query(collection(db, "bloodRequests"), limit(4)), [db]);
  const { data: activeRequests, isLoading: isLoadingRequests } = useCollection(requestsQuery);

  const displayName = profile?.userType === 'donor' 
    ? donorData?.firstName || "Donor" 
    : bankData?.organizationName || "Medical Partner";

  if (isUserLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin h-8 w-8 text-primary" />
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col pb-12">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-primary font-headline">Namaste, {displayName}!</h1>
            <div className="flex items-center gap-1.5 text-muted-foreground mt-1">
              <MapPin className="h-4 w-4" />
              <span className="text-sm">
                {donorData?.city || bankData?.city || "New Delhi"}, India • 
                {profile?.userType === 'donor' ? ` ${donorData?.bloodType || 'O'}${donorData?.rhFactor === 'positive' ? '+' : '-'} Blood Type` : " Accredited Center"}
              </span>
            </div>
          </div>
          <Button asChild variant="outline" className="border-primary text-primary font-bold">
            <Link href="/centers">
              <Search className="mr-2 h-4 w-4" />
              Find Donation Centers
            </Link>
          </Button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                Network Status (2026)
              </h2>
              <DonorOverview />
            </section>

            <section>
              <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold">Latest Urgent Needs</h2>
                <Link href="/requests" className="text-sm font-bold text-accent hover:underline">
                  View all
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
                      bankName="Verified Center"
                      bloodType={`${req.requestedBloodType}${req.requestedRhFactor === 'positive' ? '+' : '-'}`}
                      urgency={req.urgencyLevel as any}
                      location="New Delhi"
                      distance="Nearby"
                      postedAt="Recently"
                    />
                  ))}
                </div>
              ) : (
                <div className="p-12 text-center bg-white rounded-xl border border-dashed border-muted-foreground/20">
                  <p className="text-muted-foreground italic">No critical requests at this moment. Thank you for staying alert.</p>
                </div>
              )}
            </section>
          </div>

          <div className="space-y-8">
            <section>
              <h2 className="text-xl font-bold mb-4">Administrator Tools</h2>
              <UrgentAlertGenerator />
            </section>

            <section className="bg-primary text-primary-foreground p-6 rounded-xl shadow-lg relative overflow-hidden">
              <h3 className="text-lg font-bold mb-2">Refer a Donor</h3>
              <p className="text-sm opacity-90 mb-4">
                Know someone who can help? Refer a friend and save lives together in your community.
              </p>
              <Button variant="secondary" className="w-full bg-white text-primary font-bold hover:bg-white/90">
                Invite Friends
              </Button>
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-white/10 rounded-full" />
            </section>
          </div>
        </div>
      </main>
      <Toaster />
    </div>
  );
}
