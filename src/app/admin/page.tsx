"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { UrgentAlertGenerator } from "@/components/alerts/UrgentAlertGenerator";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ShieldAlert, Users, Droplets, Activity, CheckCircle2, AlertTriangle, PlusCircle, Hospital, Loader2 } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { useFirestore } from "@/firebase";
import { collection, addDoc, serverTimestamp } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";

export default function AdminPage() {
  const [isAdding, setIsAdding] = useState(false);
  const [open, setOpen] = useState(false);
  const db = useFirestore();
  const { toast } = useToast();

  const stats = [
    { label: "Active Donors", value: "1,240", icon: Users, color: "text-blue-600" },
    { label: "Units Available", value: "458", icon: Droplets, color: "text-red-600" },
    { label: "Pending Approvals", value: "12", icon: AlertTriangle, color: "text-yellow-600" },
    { label: "Lives Saved (MTD)", value: "342", icon: Activity, color: "text-green-600" },
  ];

  const handleAddHospital = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsAdding(true);
    const formData = new FormData(e.currentTarget);
    
    const newHospital = {
      organizationName: formData.get("orgName"),
      city: formData.get("city"),
      state: "Delhi",
      country: "India",
      phoneNumber: formData.get("phone"),
      licenseNumber: formData.get("license"),
      operatingHours: formData.get("hours"),
      isApproved: true,
      createdAt: serverTimestamp(),
      updatedAt: serverTimestamp(),
    };

    addDoc(collection(db, "bloodBanks"), newHospital)
      .then(() => {
        toast({ title: "Hospital Added", description: `${newHospital.organizationName} is now in the network.` });
        setOpen(false);
      })
      .catch((err) => {
        toast({ title: "Error", description: err.message, variant: "destructive" });
      })
      .finally(() => setIsAdding(false));
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-primary font-headline flex items-center gap-3">
              <ShieldAlert className="h-8 w-8 text-accent" />
              Administrator Control Panel
            </h1>
            <p className="text-muted-foreground">Manage regional shortages and organizational approvals for New Delhi (2026).</p>
          </div>
          
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-accent hover:bg-accent/90">
                <PlusCircle className="mr-2 h-4 w-4" />
                Add New Hospital
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <form onSubmit={handleAddHospital}>
                <DialogHeader>
                  <DialogTitle>Register Hospital</DialogTitle>
                  <DialogDescription>
                    Add a new verified blood bank to the BloodLink network.
                  </DialogDescription>
                </DialogHeader>
                <div className="grid gap-4 py-4">
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="orgName" className="text-right text-xs">Name</Label>
                    <Input id="orgName" name="orgName" placeholder="Max Super Speciality" className="col-span-3" required />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="license" className="text-right text-xs">License</Label>
                    <Input id="license" name="license" placeholder="LIC-DL-2026-XXXX" className="col-span-3" required />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="city" className="text-right text-xs">City</Label>
                    <Input id="city" name="city" defaultValue="New Delhi" className="col-span-3" required />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="phone" className="text-right text-xs">Phone</Label>
                    <Input id="phone" name="phone" placeholder="011-XXXXXXXX" className="col-span-3" required />
                  </div>
                  <div className="grid grid-cols-4 items-center gap-4">
                    <Label htmlFor="hours" className="text-right text-xs">Hours</Label>
                    <Input id="hours" name="hours" placeholder="e.g. 24/7 or 9AM-6PM" className="col-span-3" />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" disabled={isAdding}>
                    {isAdding && <Loader2 className="animate-spin mr-2 h-4 w-4" />}
                    Register Center
                  </Button>
                </DialogFooter>
              </form>
            </DialogContent>
          </Dialog>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <Card key={stat.label} className="border-none shadow-md">
              <CardContent className="p-6 flex items-center gap-4">
                <div className={`p-3 rounded-full bg-background shadow-inner`}>
                  <stat.icon className={`h-6 w-6 ${stat.color}`} />
                </div>
                <div>
                  <p className="text-xs font-medium text-muted-foreground uppercase tracking-widest">{stat.label}</p>
                  <p className="text-2xl font-bold">{stat.value}</p>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <UrgentAlertGenerator />
            
            <Card className="border-none shadow-lg bg-primary text-primary-foreground">
              <CardHeader>
                <CardTitle>System Health</CardTitle>
                <CardDescription className="text-primary-foreground/80">Network nodes across Delhi-NCR</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span>Backend Services</span>
                  <Badge className="bg-green-500 border-none">Online</Badge>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span>GenAI Alert Dispatch</span>
                  <Badge className="bg-green-500 border-none">Ready</Badge>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span>Cloud DB Replication</span>
                  <Badge className="bg-green-500 border-none">Synced</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-2">
            <Tabs defaultValue="approvals">
              <TabsList className="bg-muted p-1 rounded-xl w-fit">
                <TabsTrigger value="approvals" className="rounded-lg">Hospital Approvals</TabsTrigger>
                <TabsTrigger value="logs" className="rounded-lg">System Logs</TabsTrigger>
                <TabsTrigger value="shortages" className="rounded-lg">Inventory Shortages</TabsTrigger>
              </TabsList>
              
              <TabsContent value="approvals" className="mt-6">
                <Card className="border-none shadow-lg">
                  <CardHeader>
                    <CardTitle>Pending Hospital Licenses</CardTitle>
                    <CardDescription>Verify and approve new medical centers for the network.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { name: "City Care Hospital", location: "Dwarka, Delhi", id: "LIC-4492" },
                      { name: "Metro Health Point", location: "Noida, Sector 18", id: "LIC-8812" },
                    ].map((hosp) => (
                      <div key={hosp.id} className="flex items-center justify-between p-4 border rounded-xl hover:bg-muted/50 transition-colors">
                        <div className="flex items-center gap-4">
                          <div className="p-2 bg-yellow-100 rounded-lg text-yellow-700">
                            <AlertTriangle className="h-5 w-5" />
                          </div>
                          <div>
                            <p className="font-bold">{hosp.name}</p>
                            <p className="text-xs text-muted-foreground">{hosp.location} • {hosp.id}</p>
                          </div>
                        </div>
                        <div className="flex gap-2">
                          <Button size="sm" variant="outline" className="text-green-600 border-green-200 hover:bg-green-50">Approve</Button>
                          <Button size="sm" variant="ghost" className="text-red-600 hover:bg-red-50">Reject</Button>
                        </div>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="shortages" className="mt-6">
                <Card className="border-none shadow-lg">
                  <CardHeader>
                    <CardTitle>Critical Inventory Alerts</CardTitle>
                    <CardDescription>Real-time data from hospitals across New Delhi.</CardDescription>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    {[
                      { type: "O-", bank: "AIIMS Delhi", level: "12%", status: "Critical" },
                      { type: "AB+", bank: "Max Saket", level: "18%", status: "Urgent" },
                      { type: "B-", bank: "Fortis Okhla", level: "22%", status: "Monitor" },
                    ].map((s) => (
                      <div key={s.bank} className="flex items-center justify-between p-4 border rounded-xl">
                        <div className="flex items-center gap-4">
                          <div className={`p-3 rounded-full ${s.status === 'Critical' ? 'bg-red-100 text-red-600' : 'bg-yellow-100 text-yellow-600'} font-bold w-12 text-center`}>
                            {s.type}
                          </div>
                          <div>
                            <p className="font-bold">{s.bank}</p>
                            <p className="text-xs text-muted-foreground">Current Stock: {s.level}</p>
                          </div>
                        </div>
                        <Badge variant={s.status === 'Critical' ? 'destructive' : 'default'}>{s.status}</Badge>
                      </div>
                    ))}
                  </CardContent>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  );
}
