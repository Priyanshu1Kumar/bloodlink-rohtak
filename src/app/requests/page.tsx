import { Navbar } from "@/components/layout/Navbar";
import { BloodRequestCard } from "@/components/requests/BloodRequestCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter, Droplets } from "lucide-react";

export default function RequestsPage() {
  const requests = [
    { id: "1", bankName: "Indian Red Cross Society", bloodType: "O-", urgency: "Critical" as const, location: "MG Road, Bengaluru", distance: "0.8 km", postedAt: "12 mins ago" },
    { id: "2", bankName: "Apollo Hospitals", bloodType: "A+", urgency: "Urgent" as const, location: "Bannerghatta Road, Bengaluru", distance: "3.2 km", postedAt: "45 mins ago" },
    { id: "3", bankName: "AIIMS Delhi", bloodType: "B-", urgency: "Normal" as const, location: "Ansari Nagar, New Delhi", distance: "8.2 km", postedAt: "1 hour ago" },
    { id: "4", bankName: "Max Healthcare", bloodType: "AB+", urgency: "Urgent" as const, location: "Saket, New Delhi", distance: "3.5 km", postedAt: "3 hours ago" },
    { id: "5", bankName: "Nanavati Max Hospital", bloodType: "O+", urgency: "Critical" as const, location: "Vile Parle, Mumbai", distance: "6.7 km", postedAt: "25 mins ago" },
    { id: "6", bankName: "Tata Memorial Hospital", bloodType: "A-", urgency: "Normal" as const, location: "Parel, Mumbai", distance: "4.2 km", postedAt: "5 hours ago" },
    { id: "7", bankName: "Manipal Hospital", bloodType: "O-", urgency: "Critical" as const, location: "Old Airport Road, Bengaluru", distance: "2.5 km", postedAt: "18 mins ago" },
    { id: "8", bankName: "St. John's Medical College", bloodType: "B+", urgency: "Urgent" as const, location: "Koramangala, Bengaluru", distance: "1.9 km", postedAt: "1 hour ago" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-bold text-primary font-headline">Latest Blood Requests</h1>
            <p className="text-muted-foreground mt-1">Live updates from partner medical centers (2025).</p>
          </div>
          <div className="flex w-full md:w-auto gap-2">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search city or hospital..." className="pl-10" />
            </div>
            <Button variant="outline">
              <Filter className="mr-2 h-4 w-4" />
              Filter
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {requests.map((req) => (
            <BloodRequestCard key={req.id} {...req} />
          ))}
        </div>

        {requests.length === 0 && (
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
