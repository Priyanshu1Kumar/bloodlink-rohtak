
"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useFirestore, useCollection, useMemoFirebase, useUser } from "@/firebase";
import { collection, query, limit } from "firebase/firestore";
import { MapPin, Search, Phone, Star, Hospital, Loader2, Info, Globe, Clock, ShieldCheck, Calendar as CalendarIcon } from "lucide-react";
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
  const [bookingCenter, setBookingCenter] = useState<any>(null);

  const centersQuery = useMemoFirebase(() => query(collection(db, "bloodBanks"), limit(10)), [db]);
  const { data: centers, isLoading } = useCollection(centersQuery);

  const handleBookSlot = (center: any) => {
    if (!user) {
      toast({ title: "Auth Required", description: "Please sign in to schedule an appointment.", variant: "destructive" });
      router.push("/login");
      return;
    }

    if (!date) return;

    const appointmentData = {
      donorId: user.uid,
      bloodBankId: center.id,
      appointmentDateTime: date.toISOString(),
      status: "scheduled",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    addDocumentNonBlocking(collection(db, "appointments"), appointmentData);
    
    toast({
      title: "Appointment Requested",
      description: `Scheduled for ${center.organizationName} on ${date.toLocaleDateString()}.`,
    });
    setBookingCenter(null);
  };

  const mockCenters = [
    { 
      id: "mock1", 
      organizationName: "AIIMS Delhi Blood Center", 
      city: "New Delhi", 
      state: "Delhi", 
      isApproved: true, 
      phone: "011-26588500",
      operatingHours: "24/7 Emergency Services",
      websiteUrl: "https://www.aiims.edu",
      licenseNumber: "DL-HOSP-2026-001",
      addressLine1: "Ansari Nagar East"
    },
    { 
      id: "mock2", 
      organizationName: "Indian Red Cross Society", 
      city: "New Delhi", 
      state: "Delhi", 
      isApproved: true, 
      phone: "011-23711551",
      operatingHours: "9:00 AM - 6:00 PM",
      websiteUrl: "https://www.indianredcross.org",
      licenseNumber: "IRCS-HQ-2026-99",
      addressLine1: "1, Red Cross Road"
    }
  ];

  const displayCenters = centers && centers.length > 0 ? centers : mockCenters;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-bold text-primary font-headline">Donation Centers</h1>
            <p className="text-muted-foreground mt-1">Accredited blood banks and collection centers in New Delhi (2026).</p>
          </div>
          <div className="flex w-full md:w-auto gap-2">
            <div className="relative flex-1 md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search hospital name or area..." className="pl-10" />
            </div>
            <Button className="bg-primary">Search</Button>
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin h-8 w-8 text-primary" />
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {displayCenters.map((center) => (
              <Card key={center.id} className="border-none shadow-lg overflow-hidden flex flex-col sm:flex-row bg-white">
                <div className="w-full sm:w-1/3 bg-primary/5 p-6 flex items-center justify-center">
                  <div className="bg-white p-4 rounded-2xl shadow-sm">
                    <Hospital className="h-12 w-12 text-primary" />
                  </div>
                </div>
                <div className="flex-1 p-6 space-y-4">
                  <div className="flex justify-between items-start">
                    <div>
                      <h3 className="font-bold text-xl leading-tight">{center.organizationName}</h3>
                      <div className="flex items-center gap-1.5 text-muted-foreground text-sm mt-1">
                        <MapPin className="h-4 w-4" />
                        <span>{center.city}, {center.state}</span>
                      </div>
                    </div>
                    {center.isApproved && (
                      <Badge className="bg-green-100 text-green-700 hover:bg-green-100 border-none">
                        Approved
                      </Badge>
                    )}
                  </div>

                  <div className="flex items-center gap-6 text-sm">
                    <div className="flex items-center gap-1">
                      <Star className="h-4 w-4 text-yellow-500 fill-yellow-500" />
                      <span className="font-bold">4.8</span>
                    </div>
                    <div className="flex items-center gap-1 text-muted-foreground">
                      <Phone className="h-4 w-4" />
                      <span>{center.phone || center.phoneNumber || "011-XXXXXXX"}</span>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Dialog>
                      <DialogTrigger asChild>
                        <Button className="flex-1 bg-primary" onClick={() => setBookingCenter(center)}>Book Slot</Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                          <DialogTitle>Schedule Donation</DialogTitle>
                          <DialogDescription>Select a date to visit {center.organizationName}.</DialogDescription>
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
                          <Button className="w-full" onClick={() => handleBookSlot(center)}>
                            Confirm Appointment
                          </Button>
                        </DialogFooter>
                      </DialogContent>
                    </Dialog>

                    <Dialog>
                      <DialogTrigger asChild>
                        <Button variant="outline" className="flex-1 border-primary text-primary">
                          <Info className="mr-2 h-4 w-4" />
                          Details
                        </Button>
                      </DialogTrigger>
                      <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                          <DialogTitle>{center.organizationName}</DialogTitle>
                          <DialogDescription>Verified Blood Bank Information</DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                          <div className="flex items-center gap-3">
                            <ShieldCheck className="h-5 w-5 text-green-600" />
                            <div>
                              <p className="text-xs text-muted-foreground">License Number</p>
                              <p className="text-sm font-medium">{center.licenseNumber || "LIC-PENDING-2026"}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <Clock className="h-5 w-5 text-blue-600" />
                            <div>
                              <p className="text-xs text-muted-foreground">Operating Hours</p>
                              <p className="text-sm font-medium">{center.operatingHours || "Not specified"}</p>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <MapPin className="h-5 w-5 text-red-600" />
                            <div>
                              <p className="text-xs text-muted-foreground">Address</p>
                              <p className="text-sm font-medium">{center.addressLine1}, {center.city}</p>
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
        )}
      </main>
    </div>
  );
}
