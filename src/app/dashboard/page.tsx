import { Navbar } from "@/components/layout/Navbar";
import { DonorOverview } from "@/components/dashboard/DonorOverview";
import { BloodRequestCard } from "@/components/requests/BloodRequestCard";
import { UrgentAlertGenerator } from "@/components/alerts/UrgentAlertGenerator";
import { Toaster } from "@/components/ui/toaster";
import { Button } from "@/components/ui/button";
import { MapPin, Search } from "lucide-react";
import Link from "next/link";

export default function Dashboard() {
  const activeRequests = [
    {
      id: "1",
      bankName: "AIIMS Blood Center",
      bloodType: "O-",
      urgency: "Critical" as const,
      location: "Ansari Nagar, New Delhi",
      distance: "1.2 km",
      postedAt: "5 mins ago"
    },
    {
      id: "2",
      bankName: "Safdarjung Hospital",
      bloodType: "A+",
      urgency: "Urgent" as const,
      location: "Safdarjung Enclave, New Delhi",
      distance: "2.5 km",
      postedAt: "32 mins ago"
    },
    {
      id: "3",
      bankName: "Max Super Speciality",
      bloodType: "B-",
      urgency: "Normal" as const,
      location: "Saket, New Delhi",
      distance: "4.8 km",
      postedAt: "1 hour ago"
    }
  ];

  return (
    <div className="min-h-screen flex flex-col pb-12">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <header className="mb-8 flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div>
            <h1 className="text-3xl font-bold text-primary font-headline">Namaste, Priyanshu!</h1>
            <div className="flex items-center gap-1.5 text-muted-foreground mt-1">
              <MapPin className="h-4 w-4" />
              <span className="text-sm">New Delhi, Delhi • O+ Blood Type</span>
            </div>
          </div>
          <Button variant="outline" className="border-primary text-primary font-bold">
            <Search className="mr-2 h-4 w-4" />
            Find Donation Centers
          </Button>
        </header>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Main Column */}
          <div className="lg:col-span-2 space-y-8">
            <section>
              <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                Your Progress (2026)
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
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {activeRequests.map((req) => (
                  <BloodRequestCard key={req.id} {...req} />
                ))}
              </div>
            </section>
          </div>

          {/* Sidebar Column */}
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
              {/* Decorative circle */}
              <div className="absolute -bottom-4 -right-4 w-20 h-20 bg-white/10 rounded-full" />
            </section>
          </div>
        </div>
      </main>
      <Toaster />
    </div>
  );
}
