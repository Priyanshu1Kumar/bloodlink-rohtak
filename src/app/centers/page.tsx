
"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { useFirestore, useCollection } from "@/firebase";
import { collection, query, limit } from "firebase/firestore";
import { MapPin, Search, Phone, Star, Hospital, Loader2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useMemo } from "react";

export default function CentersPage() {
  const db = useFirestore();
  const centersQuery = useMemo(() => query(collection(db, "bloodBanks"), limit(10)), [db]);
  const { data: centers, isLoading } = useCollection(centersQuery as any);

  // Fallback mock data for visual demo if DB is empty
  const mockCenters = [
    { id: "c1", organizationName: "AIIMS Delhi Blood Center", city: "New Delhi", state: "Delhi", isApproved: true, phone: "011-26588500" },
    { id: "c2", organizationName: "Indian Red Cross Society", city: "New Delhi", state: "Delhi", isApproved: true, phone: "011-23711551" },
    { id: "c3", organizationName: "Apollo Hospitals Blood Bank", city: "New Delhi", state: "Delhi", isApproved: true, phone: "011-26925858" },
  ];

  const displayCenters = centers && centers.length > 0 ? centers : mockCenters;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6 mb-12">
          <div>
            <h1 className="text-3xl font-bold text-primary font-headline">Donation Centers</h1>
            <p className="text-muted-foreground mt-1">Accredited blood banks and collection centers in New Delhi.</p>
          </div>
          <div className="flex w-full md:w-auto gap-2">
            <div className="relative flex-1 md:w-80">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
              <Input placeholder="Search hospital name or pincode..." className="pl-10" />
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
                      <span>{center.phone || "011-XXXXXXX"}</span>
                    </div>
                  </div>

                  <div className="flex gap-2 pt-2">
                    <Button className="flex-1 bg-primary">Book Slot</Button>
                    <Button variant="outline" className="flex-1 border-primary text-primary">Details</Button>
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
