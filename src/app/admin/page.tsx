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
import { 
  ShieldAlert, Users, Droplets, Activity, AlertTriangle, 
  PlusCircle, Hospital, Loader2, CheckCircle2, XCircle, 
  Search, Filter, MoreVertical, Trash2
} from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { useFirestore, useCollection, useMemoFirebase } from "@/firebase";
import { collection, query, addDoc, serverTimestamp, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";

export default function AdminPage() {
  const [isAdding, setIsAdding] = useState(false);
  const [open, setOpen] = useState(false);
  const db = useFirestore();
  const { toast } = useToast();

  // Queries
  const hospitalsQuery = useMemoFirebase(() => query(collection(db, "bloodBanks")), [db]);
  const donorsQuery = useMemoFirebase(() => query(collection(db, "donors")), [db]);

  const { data: hospitals, isLoading: isLoadingHospitals } = useCollection(hospitalsQuery);
  const { data: donors, isLoading: isLoadingDonors } = useCollection(donorsQuery);

  const stats = [
    { label: "Total Donors", value: donors?.length || "...", icon: Users, color: "text-blue-600" },
    { label: "Active Hospitals", value: hospitals?.length || "...", icon: Hospital, color: "text-red-600" },
    { label: "Pending Approvals", value: hospitals?.filter(h => !h.isApproved).length || "0", icon: AlertTriangle, color: "text-yellow-600" },
    { label: "Lives Saved (2026)", value: "1,402", icon: Activity, color: "text-green-600" },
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
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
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

  const handleApproveHospital = (hospitalId: string) => {
    updateDoc(doc(db, "bloodBanks", hospitalId), { isApproved: true, updatedAt: new Date().toISOString() })
      .then(() => toast({ title: "Approved", description: "Hospital access granted." }))
      .catch((err) => toast({ title: "Error", description: err.message, variant: "destructive" }));
  };

  const handleDeleteEntry = (coll: string, id: string) => {
    deleteDoc(doc(db, coll, id))
      .then(() => toast({ title: "Deleted", description: "Entry removed from system." }))
      .catch((err) => toast({ title: "Error", description: err.message, variant: "destructive" }));
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-primary font-headline flex items-center gap-3">
              <ShieldAlert className="h-8 w-8 text-accent" />
              Administrative Panel
            </h1>
            <p className="text-muted-foreground">System orchestration for BloodLink New Delhi (2026).</p>
          </div>
          
          <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
              <Button className="bg-accent hover:bg-accent/90">
                <PlusCircle className="mr-2 h-4 w-4" />
                Register New Center
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-[425px]">
              <form onSubmit={handleAddHospital}>
                <DialogHeader>
                  <DialogTitle>Register Hospital</DialogTitle>
                  <DialogDescription>
                    Manually add a verified blood bank to the regional network.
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
                    <Input id="hours" name="hours" placeholder="e.g. 24/7" className="col-span-3" />
                  </div>
                </div>
                <DialogFooter>
                  <Button type="submit" disabled={isAdding}>
                    {isAdding && <Loader2 className="animate-spin mr-2 h-4 w-4" />}
                    Confirm Registration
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
                <div className="p-3 rounded-full bg-background shadow-inner">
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

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1 space-y-6">
            <UrgentAlertGenerator />
            
            <Card className="border-none shadow-lg bg-primary text-primary-foreground">
              <CardHeader>
                <CardTitle>Security Status</CardTitle>
                <CardDescription className="text-primary-foreground/80">Regional Access Monitor</CardDescription>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex justify-between items-center text-sm">
                  <span>Firestore Layer</span>
                  <Badge className="bg-green-500 border-none">Secure</Badge>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span>GenAI API</span>
                  <Badge className="bg-green-500 border-none">Active</Badge>
                </div>
                <div className="flex justify-between items-center text-sm">
                  <span>Admin Logs</span>
                  <Badge className="bg-blue-500 border-none">Writing</Badge>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="lg:col-span-3">
            <Tabs defaultValue="hospitals">
              <TabsList className="bg-muted p-1 rounded-xl w-fit">
                <TabsTrigger value="hospitals" className="rounded-lg">Hospitals</TabsTrigger>
                <TabsTrigger value="donors" className="rounded-lg">Donors</TabsTrigger>
                <TabsTrigger value="shortages" className="rounded-lg">Inventory Map</TabsTrigger>
              </TabsList>
              
              <TabsContent value="hospitals" className="mt-6">
                <Card className="border-none shadow-lg">
                  <CardHeader className="flex flex-row items-center justify-between space-y-0">
                    <div>
                      <CardTitle>Medical Center Registry</CardTitle>
                      <CardDescription>Verify and manage hospital credentials.</CardDescription>
                    </div>
                    <div className="flex gap-2">
                      <Input placeholder="Search hospitals..." className="h-8 w-64" />
                    </div>
                  </CardHeader>
                  <CardContent>
                    {isLoadingHospitals ? (
                      <div className="flex justify-center py-8"><Loader2 className="animate-spin text-primary" /></div>
                    ) : (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Hospital Name</TableHead>
                            <TableHead>Location</TableHead>
                            <TableHead>License</TableHead>
                            <TableHead>Status</TableHead>
                            <TableHead className="text-right">Actions</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {hospitals?.map((h) => (
                            <TableRow key={h.id}>
                              <TableCell className="font-bold">{h.organizationName}</TableCell>
                              <TableCell>{h.city}, {h.state}</TableCell>
                              <TableCell className="font-mono text-xs">{h.licenseNumber}</TableCell>
                              <TableCell>
                                <Badge variant={h.isApproved ? "default" : "secondary"} className={h.isApproved ? "bg-green-500" : "bg-yellow-500"}>
                                  {h.isApproved ? "Approved" : "Pending"}
                                </Badge>
                              </TableCell>
                              <TableCell className="text-right space-x-2">
                                {!h.isApproved && (
                                  <Button size="sm" variant="outline" className="text-green-600 h-8" onClick={() => handleApproveHospital(h.id)}>
                                    <CheckCircle2 className="h-4 w-4" />
                                  </Button>
                                )}
                                <Button size="sm" variant="ghost" className="text-red-500 h-8" onClick={() => handleDeleteEntry("bloodBanks", h.id)}>
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="donors" className="mt-6">
                <Card className="border-none shadow-lg">
                  <CardHeader>
                    <CardTitle>Donor Network</CardTitle>
                    <CardDescription>Monitoring regional life-savers.</CardDescription>
                  </CardHeader>
                  <CardContent>
                    {isLoadingDonors ? (
                      <div className="flex justify-center py-8"><Loader2 className="animate-spin text-primary" /></div>
                    ) : (
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>Name</TableHead>
                            <TableHead>Blood Type</TableHead>
                            <TableHead>City</TableHead>
                            <TableHead>Eligibility</TableHead>
                            <TableHead className="text-right">Manage</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {donors?.map((d) => (
                            <TableRow key={d.id}>
                              <TableCell className="font-bold">{d.firstName} {d.lastName}</TableCell>
                              <TableCell>
                                <Badge variant="outline" className="text-accent border-accent">
                                  {d.bloodType}{d.rhFactor === 'positive' ? '+' : '-'}
                                </Badge>
                              </TableCell>
                              <TableCell>{d.city}</TableCell>
                              <TableCell>
                                <span className={d.eligibilityStatus === 'eligible' ? 'text-green-600' : 'text-red-500'}>
                                  {d.eligibilityStatus}
                                </span>
                              </TableCell>
                              <TableCell className="text-right">
                                <Button size="sm" variant="ghost" className="text-red-500 h-8" onClick={() => handleDeleteEntry("donors", d.id)}>
                                  <Trash2 className="h-4 w-4" />
                                </Button>
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    )}
                  </CardContent>
                </Card>
              </TabsContent>

              <TabsContent value="shortages" className="mt-6">
                <Card className="border-none shadow-lg">
                  <CardHeader>
                    <CardTitle>Critical Inventory Alerts</CardTitle>
                    <CardDescription>Live data from AIIMS, Apollo, and Safdarjung.</CardDescription>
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