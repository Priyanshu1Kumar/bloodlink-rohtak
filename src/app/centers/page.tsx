"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, limit } from "firebase/firestore";
import { MapPin, Search, Phone, Star, Hospital, Loader2, Info, Globe, Clock, ShieldCheck } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";

export default function CentersPage() {
  const db = useFirestore();
  const centersQuery = useMemoFirebase(() => query(collection(db, "bloodBanks"), limit(10)), [db]);
  const { data: centers, isLoading } = useCollection(centersQuery);

  // Fallback mock data for visual demo if DB is empty
  const mockCenters = [
    { 
      id: "c1", 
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
      id: "c2", 
      organizationName: "Indian Red Cross Society", 
      city: "New Delhi", 
      state: "Delhi", 
      isApproved: true, 
      phone: "011-23711551",
      operatingHours: "9:00 AM - 6:00 PM",
      websiteUrl: "https://www.indianredcross.org",
      licenseNumber: "IRCS-HQ-2026-99",
      addressLine1: "1, Red Cross Road"
    },
    { 
      id: "c3", 
      organizationName: "Apollo Hospitals Blood Bank", 
      city: "New Delhi", 
      state: "Delhi", 
      isApproved: true, 
      phone: "011-26925858",
      operatingHours: "24/7 Open",
      websiteUrl: "https://delhi.apollohospitals.com",
      licenseNumber: "APO-DL-2026-442",
      addressLine1: "Sarita Vihar, Mathura Rd"
    },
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
              <Card key={center.id} className="border-none shadow-lg overflow-hidden flex flex-col sm:flex-row">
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
                    <Button className="flex-1 bg-primary">Book Slot</Button>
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
                          <div className="flex items-center gap-3">
                            <Globe className="h-5 w-5 text-primary" />
                            <div>
                              <p className="text-xs text-muted-foreground">Website</p>
                              <a href={center.websiteUrl} target="_blank" rel="noopener noreferrer" className="text-sm font-medium text-accent hover:underline">
                                {center.websiteUrl || "Visit Website"}
                              </a>
                            </div>
                          </div>
                          <div className="flex items-center gap-3">
                            <Phone className="h-5 w-5 text-green-600" />
                            <div>
                              <p className="text-xs text-muted-foreground">Contact</p>
                              <p className="text-sm font-medium">{center.phone || center.phoneNumber}</p>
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
