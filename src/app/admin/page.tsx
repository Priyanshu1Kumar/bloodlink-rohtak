
"use client";

import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { UrgentAlertGenerator } from "@/components/alerts/UrgentAlertGenerator";
import { Card } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { 
  ShieldAlert, Users, Hospital, Loader2, Trash2,
  Lock, PlusCircle, Activity, AlertTriangle, Database, MapPin, Building2,
  Navigation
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
import { useFirestore, useCollection, useMemoFirebase, useUser } from "@/firebase";
import { collection, query, addDoc, doc, deleteDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";
import { cn } from "@/lib/utils";

export default function AdminPage() {
  const { user, isUserLoading } = useUser();
  const [isAdding, setIsAdding] = useState(false);
  const [isSeeding, setIsSeeding] = useState(false);
  const [open, setOpen] = useState(false);
  const db = useFirestore();
  const { toast } = useToast();

  const hospitalsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(db, "bloodBanks"));
  }, [db, user]);

  const donorsQuery = useMemoFirebase(() => {
    if (!user) return null;
    return query(collection(db, "donors"));
  }, [db, user]);

  const { data: hospitals, isLoading: isLoadingHospitals } = useCollection(hospitalsQuery);
  const { data: donors, isLoading: isLoadingDonors } = useCollection(donorsQuery);

  const stats = [
    { label: "Total Donors", value: donors?.length || "0", icon: Users, color: "text-blue-600" },
    { label: "Active Hospitals", value: hospitals?.length || "0", icon: Hospital, color: "text-red-600" },
    { label: "Pending Approvals", value: hospitals?.filter(h => !h.isApproved).length || "0", icon: AlertTriangle, color: "text-yellow-600" },
    { label: "Regional Safety", value: "98.4%", icon: Activity, color: "text-green-600" },
  ];

  const handleSeedData = async () => {
    setIsSeeding(true);
    const demoHospitals = [
      { organizationName: "PGIMS Rohtak", city: "Rohtak", sector: "Medical Enclave", licenseNumber: "HR-ROH-001", isApproved: true },
      { organizationName: "Noble Heart Hospital", city: "Rohtak", sector: "Sector 1", licenseNumber: "HR-ROH-002", isApproved: true },
      { organizationName: "Civil Hospital Rohtak", city: "Rohtak", sector: "Old City", licenseNumber: "HR-ROH-003", isApproved: false },
      { organizationName: "Rohtak Blood Bank", city: "Rohtak", sector: "Model Town", licenseNumber: "HR-ROH-004", isApproved: true },
      { organizationName: "Jeevan Jyoti Hospital", city: "Rohtak", sector: "Delhi Road", licenseNumber: "HR-ROH-005", isApproved: true }
    ];

    const demoDonors = [
      { firstName: "Amit", lastName: "Sharma", bloodType: "O", rhFactor: "positive", eligibilityStatus: "eligible", city: "Rohtak", sector: "Model Town" },
      { firstName: "Priya", lastName: "Yadav", bloodType: "B", rhFactor: "negative", eligibilityStatus: "eligible", city: "Rohtak", sector: "Sector 1" },
      { firstName: "Vikram", lastName: "Singh", bloodType: "AB", rhFactor: "positive", eligibilityStatus: "in-recovery", city: "Rohtak", sector: "Medical Enclave" },
      { firstName: "Rahul", lastName: "Verma", bloodType: "A", rhFactor: "positive", eligibilityStatus: "eligible", city: "Rohtak", sector: "Sector 14" },
      { firstName: "Sneha", lastName: "Gupta", bloodType: "O", rhFactor: "negative", eligibilityStatus: "eligible", city: "Rohtak", sector: "Old City" },
      { firstName: "Deepak", lastName: "Hooda", bloodType: "B", rhFactor: "positive", eligibilityStatus: "eligible", city: "Rohtak", sector: "Model Town" }
    ];

    try {
      for (const h of demoHospitals) {
        await addDoc(collection(db, "bloodBanks"), { ...h, createdAt: new Date().toISOString() });
      }
      for (const d of demoDonors) {
        await addDoc(collection(db, "donors"), { ...d, createdAt: new Date().toISOString() });
      }
      toast({ title: "Rohtak Network Populated", description: "Random hospitals and donors added successfully." });
    } catch (err: any) {
      toast({ title: "Seeding Failed", description: err.message, variant: "destructive" });
    } finally {
      setIsSeeding(false);
    }
  };

  const handleAddHospital = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsAdding(true);
    const formData = new FormData(e.currentTarget);
    
    const newHospital = {
      organizationName: formData.get("orgName"),
      city: "Rohtak",
      sector: formData.get("sector"),
      licenseNumber: formData.get("license"),
      isApproved: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    try {
      await addDoc(collection(db, "bloodBanks"), newHospital);
      toast({ title: "Hospital Registered", description: `${newHospital.organizationName} is now in the network.` });
      setOpen(false);
    } catch (err: any) {
      toast({ title: "Error", description: err.message, variant: "destructive" });
    } finally {
      setIsAdding(false);
    }
  };

  if (isUserLoading) return <div className="min-h-screen flex items-center justify-center"><Loader2 className="animate-spin text-primary" /></div>;

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 py-20 text-center space-y-6">
          <Lock className="h-10 w-10 mx-auto text-accent" />
          <h1 className="text-3xl font-bold font-headline">Admin Access Required</h1>
          <Button asChild><Link href="/login">Sign In</Link></Button>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 container mx-auto px-4 py-8">
        <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-primary font-headline flex items-center gap-3">
              <ShieldAlert className="h-8 w-8 text-accent" />
              Rohtak Regional Admin
            </h1>
            <p className="text-muted-foreground">Orchestrating the Haryana life-saving infrastructure.</p>
          </div>
          
          <div className="flex gap-2 w-full md:w-auto">
            <Button variant="outline" onClick={handleSeedData} disabled={isSeeding} className="flex-1 md:flex-none border-primary text-primary hover:bg-primary/5">
              {isSeeding ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : <Database className="mr-2 h-4 w-4" />}
              Seed Rohtak Data
            </Button>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button className="bg-accent hover:bg-accent/90 flex-1 md:flex-none shadow-lg shadow-accent/20">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Register Hospital
                </Button>
              </DialogTrigger>
              <DialogContent className="rounded-[2rem]">
                <form onSubmit={handleAddHospital}>
                  <DialogHeader>
                    <div className="flex items-center gap-2 text-accent mb-1">
                      <Building2 className="h-5 w-5" />
                      <span className="text-[10px] font-bold uppercase tracking-widest">Medical Verification</span>
                    </div>
                    <DialogTitle className="text-2xl text-primary font-headline">Add New Medical Node</DialogTitle>
                    <DialogDescription className="font-medium italic">Manually authorize a verified medical facility for the Rohtak grid.</DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-6">
                    <div className="space-y-2">
                      <Label htmlFor="orgName" className="font-bold">Hospital/Center Name</Label>
                      <Input id="orgName" name="orgName" placeholder="e.g. Haryana Multispeciality" className="rounded-xl" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="sector" className="font-bold">Sector / Local Area</Label>
                      <Input id="sector" name="sector" placeholder="e.g. Model Town" className="rounded-xl" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="license" className="font-bold">Verified License ID</Label>
                      <Input id="license" name="license" placeholder="LIC-HR-2026-X" className="rounded-xl" required />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit" disabled={isAdding} className="w-full h-12 rounded-xl text-lg font-bold bg-primary">
                      {isAdding && <Loader2 className="animate-spin mr-2 h-4 w-4" />}
                      Authorize Center
                    </Button>
                  </DialogFooter>
                </form>
              </DialogContent>
            </Dialog>
          </div>
        </header>

        <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
          {stats.map((stat) => (
            <Card key={stat.label} className="border-none shadow-sm bg-white p-6 flex items-center gap-4 hover:shadow-md transition-shadow">
              <div className={cn("p-3 rounded-xl bg-muted/30", stat.color)}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-[10px] font-bold text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <UrgentAlertGenerator />
            <div className="mt-6 p-6 bg-primary text-white rounded-[2rem] shadow-xl relative overflow-hidden group">
              <Activity className="absolute -right-4 -bottom-4 h-24 w-24 opacity-10 group-hover:scale-110 transition-transform" />
              <h3 className="font-bold mb-2 flex items-center gap-2">
                <Navigation className="h-4 w-4" />
                Network Health
              </h3>
              <p className="text-xs opacity-80 leading-relaxed font-medium">
                Rohtak district is currently operating at optimal capacity. Verify all "Pending Approvals" within 24h to maintain supply stability.
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <Tabs defaultValue="hospitals">
              <TabsList className="bg-muted p-1 rounded-xl w-fit">
                <TabsTrigger value="hospitals" className="px-8 rounded-lg font-bold">Verified Hospitals</TabsTrigger>
                <TabsTrigger value="donors" className="px-8 rounded-lg font-bold">Donor Network</TabsTrigger>
              </TabsList>
              
              <TabsContent value="hospitals" className="mt-6">
                <Card className="border-none shadow-lg bg-white overflow-hidden rounded-[2rem]">
                  <Table>
                    <TableHeader className="bg-muted/50">
                      <TableRow>
                        <TableHead className="font-bold">Hospital</TableHead>
                        <TableHead className="font-bold">Sector</TableHead>
                        <TableHead className="font-bold">Status</TableHead>
                        <TableHead className="text-right font-bold">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {isLoadingHospitals ? (
                        <TableRow><TableCell colSpan={4} className="text-center py-10"><Loader2 className="animate-spin mx-auto" /></TableCell></TableRow>
                      ) : hospitals?.map((h) => (
                        <TableRow key={h.id} className="hover:bg-muted/30">
                          <TableCell className="font-bold text-primary">{h.organizationName}</TableCell>
                          <TableCell className="flex items-center gap-1.5 text-muted-foreground text-xs">
                            <MapPin className="h-3 w-3 text-accent" /> {h.sector || "Rohtak Central"}
                          </TableCell>
                          <TableCell>
                            <Badge variant={h.isApproved ? "default" : "secondary"} className={cn("font-bold text-[10px]", h.isApproved ? "bg-green-500" : "bg-yellow-500")}>
                              {h.isApproved ? "Verified" : "Pending Approval"}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button size="sm" variant="ghost" className="text-red-500 hover:bg-red-50 rounded-lg" onClick={() => deleteDoc(doc(db, "bloodBanks", h.id))}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </Card>
              </TabsContent>

              <TabsContent value="donors" className="mt-6">
                <Card className="border-none shadow-lg bg-white overflow-hidden rounded-[2rem]">
                  <Table>
                    <TableHeader className="bg-muted/50">
                      <TableRow>
                        <TableHead className="font-bold">Donor Profile</TableHead>
                        <TableHead className="font-bold">Blood Group</TableHead>
                        <TableHead className="font-bold">Area</TableHead>
                        <TableHead className="font-bold">Status</TableHead>
                        <TableHead className="text-right font-bold">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {isLoadingDonors ? (
                        <TableRow><TableCell colSpan={5} className="text-center py-10"><Loader2 className="animate-spin mx-auto" /></TableCell></TableRow>
                      ) : donors?.map((d) => (
                        <TableRow key={d.id} className="hover:bg-muted/30">
                          <TableCell className="font-bold text-primary">{d.firstName} {d.lastName}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-accent border-accent/20 font-bold bg-accent/5 px-3">
                              {d.bloodType}{d.rhFactor === "positive" ? "+" : "-"}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-muted-foreground text-xs">{d.sector || "Rohtak"}</TableCell>
                          <TableCell>
                            <span className={cn(
                              "text-[10px] font-bold uppercase tracking-tighter px-2 py-0.5 rounded",
                              d.eligibilityStatus === 'eligible' ? "text-green-600 bg-green-50" : "text-yellow-600 bg-yellow-50"
                            )}>
                              {d.eligibilityStatus}
                            </span>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button size="sm" variant="ghost" className="text-red-500 hover:bg-red-50 rounded-lg" onClick={() => deleteDoc(doc(db, "donors", d.id))}>
                              <Trash2 className="h-4 w-4" />
                            </Button>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </main>
    </div>
  );
}
