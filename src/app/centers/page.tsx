"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { RohtakNetworkMap } from "@/components/maps/RohtakNetworkMap";
import { useFirestore, useCollection, useMemoFirebase, useUser } from "@/firebase";
import { collection, query, limit } from "firebase/firestore";
import { MapPin, Search, Phone, Star, Hospital, Loader2, Info, ShieldCheck, Map as MapIcon } from "lucide-react";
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
    c.city?.toLowerCase().includes(searchQuery.toLowerCase())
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
                className="rounded-lg flex-1"
                onClick={() => setView("list")}
              >
                List
              </Button>
              <Button 
                variant={view === "map" ? "default" : "ghost"} 
                size="sm" 
                className="rounded-lg flex-1"
                onClick={() => setView("map")}
              >
                <MapIcon className="h-4 w-4 mr-1" /> Map
              </Button>
            </div>
          </div>
        </header>

        {view === "map" ? (
          <div className="space-y-6">
            <RohtakNetworkMap />
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <Card className="p-4 flex items-center gap-4 bg-white border-none shadow-md">
                <div className="bg-primary/10 p-2 rounded-lg text-primary font-bold">A</div>
                <div className="text-xs">
                  <p className="font-bold">Model Town</p>
                  <p className="text-muted-foreground">2 Active Centers</p>
                </div>
              </Card>
              <Card className="p-4 flex items-center gap-4 bg-white border-none shadow-md">
                <div className="bg-accent/10 p-2 rounded-lg text-accent font-bold">B</div>
                <div className="text-xs">
                  <p className="font-bold">Medical Enclave</p>
                  <p className="text-muted-foreground">PGIMS Hub</p>
                </div>
              </Card>
              <Card className="p-4 flex items-center gap-4 bg-white border-none shadow-md">
                <div className="bg-blue-100 p-2 rounded-lg text-blue-600 font-bold">C</div>
                <div className="text-xs">
                  <p className="font-bold">Sector 1</p>
                  <p className="text-muted-foreground">Noble Heart Node</p>
                </div>
              </Card>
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
                  <Card key={center.id} className="border-none shadow-lg overflow-hidden flex flex-col sm:flex-row bg-white hover:ring-2 hover:ring-primary/20 transition-all">
                    <div className="w-full sm:w-1/3 bg-primary/5 p-6 flex items-center justify-center">
                      <div className="bg-white p-4 rounded-2xl shadow-sm text-primary">
                        <Hospital className="h-12 w-12" />
                      </div>
                    </div>
                    <div className="flex-1 p-6 space-y-4">
                      <div className="flex justify-between items-start">
                        <div>
                          <h3 className="font-bold text-xl leading-tight">{center.organizationName}</h3>
                          <div className="flex items-center gap-1.5 text-muted-foreground text-sm mt-1">
                            <MapPin className="h-4 w-4" />
                            <span>{center.city || "Rohtak"}, Haryana</span>
                          </div>
                        </div>
                        <Badge variant="secondary" className={center.isApproved ? "bg-green-100 text-green-700" : ""}>
                          {center.isApproved ? "Verified" : "Pending"}
                        </Badge>
                      </div>

                      <div className="flex items-center gap-6 text-sm">
                        <div className="flex items-center gap-1">
                          <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                          <span className="font-bold">4.9</span>
                        </div>
                        <div className="flex items-center gap-1 text-muted-foreground">
                          <Phone className="h-4 w-4" />
                          <span>{center.phoneNumber || "01262-XXXXXX"}</span>
                        </div>
                      </div>

                      <div className="flex gap-2 pt-2">
                        <Dialog>
                          <DialogTrigger asChild>
                            <Button className="flex-1 bg-primary">Book Appointment</Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>Schedule Donation</DialogTitle>
                              <DialogDescription>Select a convenient date to visit {center.organizationName} in Rohtak.</DialogDescription>
                            </DialogHeader>
                            <div className="flex justify-center py-4">
                              <Calendar
                                mode="single"
                                selected={date}
                                onSelect={setDate}
                                className="rounded-md border"
                                disabled={(date) => date < new Date()}
                              />
                            </div>
                            <DialogFooter>
                              <Button className="w-full font-bold" onClick={() => handleBookSlot(center)}>
                                Confirm Appointment
                              </Button>
                            </DialogFooter>
                          </DialogContent>
                        </Dialog>

                        <Dialog>
                          <DialogTrigger asChild>
                            <Button variant="outline" className="flex-1">
                              <Info className="mr-2 h-4 w-4" />
                              Details
                            </Button>
                          </DialogTrigger>
                          <DialogContent>
                            <DialogHeader>
                              <DialogTitle>{center.organizationName}</DialogTitle>
                              <DialogDescription>Haryana Regional Network Node</DialogDescription>
                            </DialogHeader>
                            <div className="space-y-4 py-4">
                              <div className="flex items-center gap-3">
                                <ShieldCheck className="h-5 w-5 text-green-600" />
                                <div>
                                  <p className="text-[10px] font-bold text-muted-foreground uppercase">Registration</p>
                                  <p className="text-sm font-medium">{center.licenseNumber || "HR-ROH-2026-X"}</p>
                                </div>
                              </div>
                              <div className="flex items-center gap-3">
                                <MapPin className="h-5 w-5 text-red-600" />
                                <div>
                                  <p className="text-[10px] font-bold text-muted-foreground uppercase">Address</p>
                                  <p className="text-sm font-medium">{center.city}, Rohtak Regional District</p>
                                </div>
                              </div>
                              <div className="p-4 bg-primary/5 rounded-xl border border-primary/10 text-xs italic">
                                "This Rohtak center supports critical emergency supply chains for PGIMS and surrounding trauma centers."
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
              <div className="text-center py-20 bg-muted/20 rounded-3xl border-2 border-dashed">
                <Hospital className="h-12 w-12 mx-auto mb-4 text-muted-foreground" />
                <h3 className="text-xl font-bold">No centers found</h3>
                <p className="text-muted-foreground">Try adjusting your search or use the Seed Data tool in Admin.</p>
              </div>
            )}
          </>
        )}
      </main>
    </div>
  );
}
