
"use client";

import { Navbar } from "@/components/layout/Navbar";
import { BloodRequestCard } from "@/components/requests/BloodRequestCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter, Droplets, Loader2 } from "lucide-react";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, orderBy, limit } from "firebase/firestore";
import { formatDistanceToNow } from "date-fns";

export default function RequestsPage() {
  const db = useFirestore();
  
  const requestsQuery = useMemoFirebase(() => {
    return query(
      collection(db, "bloodRequests"),
      orderBy("createdAt", "desc"),
      limit(20)
    );
  }, [db]);

  const { data: dbRequests, isLoading } = useCollection(requestsQuery);

  // Fallback mock data if DB is empty for demo purposes
  const mockRequests = [
    { id: "1", bankName: "AIIMS Delhi", bloodType: "O-", urgency: "Critical" as const, location: "Ansari Nagar, New Delhi", distance: "0.8 km", postedAt: "5 mins ago" },
    { id: "2", bankName: "Safdarjung Hospital", bloodType: "A+", urgency: "Urgent" as const, location: "New Delhi", distance: "2.2 km", postedAt: "28 mins ago" },
    { id: "3", bankName: "Apollo Hospital Delhi", bloodType: "B-", urgency: "Normal" as const, location: "Jasola Vihar, New Delhi", distance: "8.2 km", postedAt: "1 hour ago" },
  ];

  const displayRequests = dbRequests && dbRequests.length > 0 
    ? dbRequests.map(req => ({
        id: req.id,
        bankName: "Verified Medical Center",
        bloodType: req.requestedBloodType + (req.requestedRhFactor === 'positive' ? '+' : '-'),
        urgency: (req.urgencyLevel.charAt(0).toUpperCase() + req.urgencyLevel.slice(1)) as any,
        location: "New Delhi",
        distance: "Local",
        postedAt: req.createdAt ? formatDistanceToNow(new Date(req.createdAt)) + " ago" : "Just now"
      }))
    : mockRequests;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-bold text-primary font-headline">Latest Blood Requests</h1>
            <p className="text-muted-foreground mt-1">Live updates from New Delhi medical centers (2026).</p>
          </div>
          <div className="flex w-full md:auto gap-2">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search area or hospital..." className="pl-10" />
            </div>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin h-8 w-8 text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayRequests.map((req) => (
              <BloodRequestCard key={req.id} {...req} />
            ))}
          </div>
        )}

        {!isLoading && displayRequests.length === 0 && (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="p-6 rounded-full bg-muted mb-4">
              <Droplets className="h-12 w-12 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-bold text-muted-foreground">No active requests matching your filters</h2>
            <p className="text-muted-foreground mt-2">Try adjusting your search criteria or check back later.</p>
          </div>
        )}
      </main>
    </div>
  );
}
