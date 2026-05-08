import { Navbar } from "@/components/layout/Navbar";
import { BloodRequestCard } from "@/components/requests/BloodRequestCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter, Droplets } from "lucide-react";

export default function RequestsPage() {
  const requests = [
    { id: "1", bankName: "AIIMS Delhi", bloodType: "O-", urgency: "Critical" as const, location: "Ansari Nagar, New Delhi", distance: "0.8 km", postedAt: "5 mins ago" },
    { id: "2", bankName: "Safdarjung Hospital", bloodType: "A+", urgency: "Urgent" as const, location: "New Delhi", distance: "2.2 km", postedAt: "28 mins ago" },
    { id: "3", bankName: "Apollo Hospital Delhi", bloodType: "B-", urgency: "Normal" as const, location: "Jasola Vihar, New Delhi", distance: "8.2 km", postedAt: "1 hour ago" },
    { id: "4", bankName: "Max Healthcare", bloodType: "AB+", urgency: "Urgent" as const, location: "Saket, New Delhi", distance: "3.5 km", postedAt: "3 hours ago" },
    { id: "5", bankName: "Ram Manohar Lohia Hospital", bloodType: "O+", urgency: "Critical" as const, location: "Connaught Place, New Delhi", distance: "4.7 km", postedAt: "15 mins ago" },
    { id: "6", bankName: "Sir Ganga Ram Hospital", bloodType: "A-", urgency: "Normal" as const, location: "Old Rajinder Nagar, New Delhi", distance: "6.2 km", postedAt: "5 hours ago" },
    { id: "7", bankName: "Indian Red Cross Society", bloodType: "O-", urgency: "Critical" as const, location: "Golf Links, New Delhi", distance: "2.5 km", postedAt: "10 mins ago" },
    { id: "8", bankName: "Fortis Escorts", bloodType: "B+", urgency: "Urgent" as const, location: "Okhla, New Delhi", distance: "5.9 km", postedAt: "1 hour ago" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-bold text-primary font-headline">Latest Blood Requests</h1>
            <p className="text-muted-foreground mt-1">Live updates from New Delhi medical centers (2026).</p>
          </div>
          <div className="flex w-full md:w-auto gap-2">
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
