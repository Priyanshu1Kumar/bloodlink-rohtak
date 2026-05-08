
"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { RohtakNetworkMap } from "@/components/maps/RohtakNetworkMap";
import { useFirestore, useCollection, useMemoFirebase, useUser } from "@/firebase";
import { collection, query, limit } from "firebase/firestore";
import { MapPin, Search, Phone, Star, Hospital, Loader2, Info, ShieldCheck, Map as MapIcon, Navigation } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog";
import { Calendar } from "@/components/ui/calendar";
import { useToast } from "@/hooks/use-toast";
import { addDocumentNonBlocking } from "@/firebase/non-blocking-updates";
import { useRouter } from "next/navigation";
import { cn } from "@/lib/utils";

export default function CentersPage() {
  const db = useFirestore();
  const { user } = useUser();
  const { toast } = useToast();
  const router = useRouter();
  const [date, setDate] = useState<Date | undefined>(new Date());
  const [searchQuery, setSearchQuery] = useState("");
  const [view, setView] = useState<"list" | "map">("list");

  const centersQuery = useMemoFirebase(() => query(collection(db, "bloodBanks"), limit(20)), [db]);
  const { data: centers, isLoading } = useCollection(centersQuery);

  const handleBookSlot = (center: any) => {
    if (!user) {
      toast({ title: "Auth Required", description: "Please sign in to schedule an appointment.", variant: "destructive" });
      router.push("/login");
      return;
    }

    if (!date) {
      toast({ title: "Select Date", description: "Please pick a date for your appointment." });
      return;
    }

    const appointmentData = {
      donorId: user.uid,
      bloodBankId: center.id,
      bankName: center.organizationName,
      appointmentDateTime: date.toISOString(),
      status: "scheduled",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    addDocumentNonBlocking(collection(db, "appointments"), appointmentData);
    
    toast({
      title: "Success",
      description: `Appointment confirmed for ${center.organizationName} on ${date.toLocaleDateString()}.`,
    });
  };

  const filteredCenters = centers?.filter(c => 
    c.organizationName?.toLowerCase().includes(searchQuery.toLowerCase()) ||
    c.sector?.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <header className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <div className="text-center md:text-left">
            <h1 className="text-3xl font-bold text-primary font-headline">Donation Centers</h1>
            <p className="text-muted-foreground mt-1">Discover verified blood banks in Rohtak, Haryana.</p>
          </div>
          <div className="flex flex-col sm:flex-row w-full md:w-auto gap-4">
            <div className="relative flex-1 sm:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input 
                placeholder="Hospital name or sector..." 
                className="pl-10" 
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <div className="flex bg-muted p-1 rounded-xl">
              <Button 
                variant={view === "list" ? "default" : "ghost"} 
                size="sm" 
                className="rounded-lg flex-1 font-bold"
                onClick={() => setView("list")}
              >
                List
              </Button>
              <Button 
                variant={view === "map" ? "default" : "ghost"} 
                size="sm" 
                className="rounded-lg flex-1 font-bold"
                onClick={() => setView("map")}
              >
                <MapIcon className="h-4 w-4 mr-1" /> Map
              </Button>
            </div>
          </div>
        </header>

        {view === "map" ? (
          <div className="space-y-8 animate-in fade-in duration-500">
            <RohtakNetworkMap />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                { name: "Model Town", status: "2 Active Centers", color: "text-primary", icon: Navigation },
                { name: "PGIMS Enclave", status: "Critical Hub", color: "text-accent", icon: Hospital },
                { name: "Sector 1", status: "Noble Node", color: "text-blue-600", icon: ShieldCheck }
              ].map((loc, i) => (
                <Card key={i} className="p-6 flex items-center gap-4 bg-white border-none shadow-xl hover:translate-y-[-4px] transition-transform">
                  <div className={cn("p-4 rounded-2xl bg-muted/30", loc.color)}>
                    <loc.icon className="h-6 w-6" />
                  </div>
                  <div>
                    <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest mb-0.5">District Sector</p>
                    <p className="font-bold text-lg">{loc.name}</p>
                    <p className="text-xs text-muted-foreground">{loc.status}</p>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        ) : (
          <>
            {isLoading ? (
              <div className="flex justify-center py-20">
                <Loader2 className="animate-spin h-8 w-8 text-primary" />
              </div>
            ) : filteredCenters && filteredCenters.length > 0 ? (
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {filteredCenters.map((center) => (
                  <Card key={center.id} className="border-none shadow-lg overflow-hidden flex flex-col sm:flex-row bg-white hover:ring-2 hover:ring-primary/20 transition-all group">
                    <div className="w-full sm:w-1/3 bg-primary/5 p-6 flex items-center justify-center transition-colors group-hover:bg-primary/10">
                      <div className="bg-white p-5 rounded-[2rem] shadow-md text-primary group-hover:scale-110 transition-transform">
                        <Hospital className="h-10 w-10" />
                      </div>
                    </div>
                    <div className="flex-1 p-6 space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-xl leading-tight text-primary">{center.organizationName}</h3>
                          <div className="flex items-center gap-1.5 text-muted-foreground text-sm mt-1">
                            <MapPin className="h-4 w-4 text-accent" />
                            <span>{center.sector || "Rohtak Central"}, Haryana</span>
                          </div>
                        </div>
                        <Badge variant="secondary" className={center.isApproved ? "bg-green-100 text-green-700 font-bold" : "font-bold"}>
                          {center.isApproved ? "Verified" : "Pending"}
                        </Badge>
                      </div>

                      <div className="flex items-center gap-6 text-sm border-y py-3 border-dashed">
                        <div className="flex items-center gap-1.5">
                          <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                          <span className="font-bold">4.9</span>
                        </div>
                        <div className="flex items-center gap-1.5 text-muted-foreground">
                          <Phone className="h-4 w-4" />
                          <span className="font-medium">{center.phoneNumber || "01262-XXXXXX"}</span>
                        </div>
                      </div>

                      <div className="flex gap-3 pt-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button className="flex-1 bg-primary font-bold shadow-lg shadow-primary/20">Book Slot</Button>
                          </DialogTrigger>
                          <DialogContent className="rounded-[2rem]">
                            <DialogHeader>
                              <DialogTitle className="text-2xl font-headline text-primary">Schedule Donation</DialogTitle>
                              <DialogDescription className="font-medium">Pick a date to visit the {center.organizationName} facility in Rohtak.</DialogDescription>
                            </DialogHeader>
                            <div className="flex justify-center py-4">
                              <Calendar
                                mode="single"
                                selected={date}
                                onSelect={setDate}
                                className="rounded-2xl border bg-white shadow-sm"
                                disabled={(date) => date < new Date()}
                              />
                            </div>
                            <DialogFooter>
                              <Button className="w-full font-bold h-12 rounded-xl text-lg bg-accent hover:bg-accent/90" onClick={() => handleBookSlot(center)}>
                                Confirm Appointment
                              </Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>

                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" className="flex-1 font-bold border-primary text-primary">
                              <Info className="mr-2 h-4 w-4" />
                              Details
                            </Button>
                          </DialogTrigger>
                          <DialogContent className="rounded-[2rem]">
                            <DialogHeader>
                              <DialogTitle className="text-2xl text-primary">{center.organizationName}</DialogTitle>
                              <DialogDescription className="font-bold text-accent uppercase tracking-widest text-[10px]">Rohtak Regional Node</DialogDescription>
                            </DialogHeader>
                            <div className="space-y-6 py-6">
                              <div className="grid grid-cols-2 gap-4">
                                <div className="p-4 bg-muted/50 rounded-2xl flex items-center gap-3">
                                  <ShieldCheck className="h-5 w-5 text-green-600" />
                                  <div className="text-[10px]">
                                    <p className="font-bold text-muted-foreground uppercase">License</p>
                                    <p className="font-bold">{center.licenseNumber || "HR-ROH-2026-X"}</p>
                                  </div>
                                </div>
                                <div className="p-4 bg-muted/50 rounded-2xl flex items-center gap-3">
                                  <Navigation className="h-5 w-5 text-blue-600" />
                                  <div className="text-[10px]">
                                    <p className="font-bold text-muted-foreground uppercase">Sector</p>
                                    <p className="font-bold">{center.sector || "Rohtak Core"}</p>
                                  </div>
                                </div>
                              </div>
                              <div className="space-y-2">
                                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-widest ml-1">About this Facility</p>
                                <div className="p-6 bg-primary/5 rounded-[2rem] border border-primary/10 text-sm italic leading-relaxed text-primary">
                                  "This specialized Rohtak center acts as a primary supply node for PGIMS emergency wards and surrounding trauma clinics. Your contribution here directly supports critical surgeries in Haryana."
                                </div>
                              </div>
                            </div>
                          </DialogContent>
                        </Dialog>
                      </div>
                    </div>
                  </Card>
                ))}
              </div>
            ) : (
              <div className="text-center py-24 bg-white rounded-[3rem] border-4 border-dashed border-muted shadow-inner">
                <Hospital className="h-16 w-16 mx-auto mb-6 text-muted-foreground opacity-50" />
                <h3 className="text-2xl font-bold text-muted-foreground">No centers active in this view</h3>
                <p className="text-muted-foreground mt-2 max-w-xs mx-auto">Try refreshing your search or explore the Rohtak District Grid map.</p>
                <Button variant="link" className="mt-4 text-accent font-bold" onClick={() => setSearchQuery("")}>Clear Filters</Button>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
