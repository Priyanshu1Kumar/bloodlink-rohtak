
"use client";

import { Navbar } from "@/components/layout/Navbar";
import { BloodRequestCard } from "@/components/requests/BloodRequestCard";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Search, Filter, Droplets, Loader2, PlusCircle } from "lucide-react";
import { useFirestore, useCollection, useMemoFirebase, useUser } from "@/firebase";
import { collection, query, orderBy, limit, addDoc } from "firebase/firestore";
import { formatDistanceToNow } from "date-fns";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

export default function RequestsPage() {
  const db = useFirestore();
  const { user } = useUser();
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [open, setOpen] = useState(false);
  
  const requestsQuery = useMemoFirebase(() => {
    return query(
      collection(db, "bloodRequests"),
      orderBy("createdAt", "desc"),
      limit(20)
    );
  }, [db]);

  const { data: dbRequests, isLoading } = useCollection(requestsQuery);

  const handleCreateRequest = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    const newRequest = {
      bloodBankId: user.uid,
      requestedBloodType: formData.get("bloodType"),
      requestedRhFactor: formData.get("rhFactor"),
      urgencyLevel: formData.get("urgency"),
      status: "open",
      createdAt: new Date().toISOString(),
    };

    try {
      await addDoc(collection(db, "bloodRequests"), newRequest);
      toast({ title: "Request Posted", description: "Your urgent need is now visible to the network." });
      setOpen(false);
    } catch (error: any) {
      toast({ title: "Error", description: error.message, variant: "destructive" });
    } finally {
      setIsSubmitting(false);
    }
  };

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
            
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button className="bg-accent">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  New Request
                </Button>
              </DialogTrigger>
              <DialogContent>
                <form onSubmit={handleCreateRequest}>
                  <DialogHeader>
                    <DialogTitle>Post Urgent Requirement</DialogTitle>
                    <DialogDescription>Alert local donors about a critical blood shortage.</DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="grid grid-cols-2 gap-4">
                      <div className="space-y-2">
                        <Label>Blood Type</Label>
                        <Select name="bloodType" defaultValue="O">
                          <SelectTrigger><SelectValue /></SelectTrigger>
                          <SelectContent>
                            {["A", "B", "AB", "O"].map(t => <SelectItem key={t} value={t}>{t}</SelectItem>)}
                          </SelectContent>
                        </Select>
                      </div>
                      <div className="space-y-2">
                        <Label>Rh Factor</Label>
                        <Select name="rhFactor" defaultValue="positive">
                          <SelectTrigger><SelectValue /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="positive">Positive (+)</SelectItem>
                            <SelectItem value="negative">Negative (-)</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div className="space-y-2">
                      <Label>Urgency Level</Label>
                      <Select name="urgency" defaultValue="urgent">
                        <SelectTrigger><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="critical">Critical (Immediate)</SelectItem>
                          <SelectItem value="urgent">Urgent (24h)</SelectItem>
                          <SelectItem value="normal">Normal</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit" disabled={isSubmitting} className="w-full">
                      {isSubmitting ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : null}
                      Broadcast Request
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin h-8 w-8 text-primary" />
          </div>
        ) : dbRequests && dbRequests.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {dbRequests.map((req) => (
              <BloodRequestCard 
                key={req.id} 
                id={req.id}
                bankName="Verified Medical Center"
                bloodType={`${req.requestedBloodType}${req.requestedRhFactor === 'positive' ? '+' : '-'}`}
                urgency={(req.urgencyLevel.charAt(0).toUpperCase() + req.urgencyLevel.slice(1)) as any}
                location="New Delhi"
                distance="Local"
                postedAt={req.createdAt ? formatDistanceToNow(new Date(req.createdAt)) + " ago" : "Just now"}
              />
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="p-6 rounded-full bg-muted mb-4">
              <Droplets className="h-12 w-12 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-bold text-muted-foreground">No active requests</h2>
            <p className="text-muted-foreground mt-2">All current shortages are being managed. Stay alert.</p>
          </div>
        )}
      </main>
    </div>
  );
}
