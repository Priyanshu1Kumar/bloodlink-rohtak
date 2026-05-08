
import { Navbar } from "@/components/layout/Navbar";
import { BloodRequestCard } from "@/components/requests/BloodRequestCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter, Droplets } from "lucide-react";

export default function RequestsPage() {
  const requests = [
    { id: "1", bankName: "City Red Cross", bloodType: "O-", urgency: "Critical" as const, location: "Main Street, Downtown", distance: "2.4 miles", postedAt: "2 hours ago" },
    { id: "2", bankName: "Sunrise Hospital", bloodType: "A+", urgency: "Urgent" as const, location: "East Side Medical Park", distance: "5.1 miles", postedAt: "5 hours ago" },
    { id: "3", bankName: "Central Health Bank", bloodType: "B-", urgency: "Normal" as const, location: "North Hills", distance: "8.2 miles", postedAt: "1 day ago" },
    { id: "4", bankName: "West Memorial Clinic", bloodType: "AB+", urgency: "Urgent" as const, location: "West Side", distance: "3.5 miles", postedAt: "12 hours ago" },
    { id: "5", bankName: "Pediatric Center", bloodType: "O+", urgency: "Critical" as const, location: "North Seattle", distance: "6.7 miles", postedAt: "1 hour ago" },
    { id: "6", bankName: "Veterans Hospital", bloodType: "A-", urgency: "Normal" as const, location: "South Lake Union", distance: "4.2 miles", postedAt: "2 days ago" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-bold text-primary font-headline">Active Blood Requests</h1>
            <p className="text-muted-foreground mt-1">Real-time needs from clinics and hospitals near you.</p>
          </div>
          <div className="flex w-full md:w-auto gap-2">
            <div className="relative flex-1 md:w-64">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search locations..." className="pl-10" />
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
