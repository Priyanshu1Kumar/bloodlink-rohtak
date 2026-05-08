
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
  Lock, PlusCircle, Activity, AlertTriangle, Database, MapPin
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
                <Button className="bg-accent hover:bg-accent/90 flex-1 md:flex-none">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Hospital
                </Button>
              </DialogTrigger>
              <DialogContent>
                <form onSubmit={handleAddHospital}>
                  <DialogHeader>
                    <DialogTitle>Register New Medical Node</DialogTitle>
                    <DialogDescription>Add a verified hospital to the Rohtak regional grid.</DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="orgName">Hospital Name</Label>
                      <Input id="orgName" name="orgName" placeholder="e.g. Haryana Multispeciality" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="sector">Sector / Area</Label>
                      <Input id="sector" name="sector" placeholder="e.g. Model Town" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="license">License ID</Label>
                      <Input id="license" name="license" placeholder="LIC-HR-2026-X" required />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit" disabled={isAdding} className="w-full">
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
            <Card key={stat.label} className="border-none shadow-sm bg-white p-6 flex items-center gap-4">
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
            <div className="mt-6 p-6 bg-primary text-white rounded-2xl shadow-lg relative overflow-hidden">
              <Activity className="absolute -right-4 -bottom-4 h-24 w-24 opacity-10" />
              <h3 className="font-bold mb-2">Network Health</h3>
              <p className="text-xs opacity-80 leading-relaxed">
                Rohtak district is currently operating at optimal capacity. Monitor the "Pending Approvals" to maintain supply stability.
              </p>
            </div>
          </div>

          <div className="lg:col-span-3">
            <Tabs defaultValue="hospitals">
              <TabsList className="bg-muted p-1 rounded-xl w-fit">
                <TabsTrigger value="hospitals" className="px-8 rounded-lg">Verified Hospitals</TabsTrigger>
                <TabsTrigger value="donors" className="px-8 rounded-lg">Donor Network</TabsTrigger>
              </TabsList>
              
              <TabsContent value="hospitals" className="mt-6">
                <Card className="border-none shadow-lg bg-white overflow-hidden">
                  <Table>
                    <TableHeader className="bg-muted/50">
                      <TableRow>
                        <TableHead>Hospital</TableHead>
                        <TableHead>Sector</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {isLoadingHospitals ? (
                        <TableRow><TableCell colSpan={4} className="text-center py-10"><Loader2 className="animate-spin mx-auto" /></TableCell></TableRow>
                      ) : hospitals?.map((h) => (
                        <TableRow key={h.id}>
                          <TableCell className="font-bold">{h.organizationName}</TableCell>
                          <TableCell className="flex items-center gap-1.5 text-muted-foreground">
                            <MapPin className="h-3 w-3" /> {h.sector || "Rohtak Central"}
                          </TableCell>
                          <TableCell>
                            <Badge variant={h.isApproved ? "default" : "secondary"} className={h.isApproved ? "bg-green-500" : "bg-yellow-500"}>
                              {h.isApproved ? "Verified" : "Pending Approval"}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button size="sm" variant="ghost" className="text-red-500 hover:bg-red-50" onClick={() => deleteDoc(doc(db, "bloodBanks", h.id))}>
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
                <Card className="border-none shadow-lg bg-white overflow-hidden">
                  <Table>
                    <TableHeader className="bg-muted/50">
                      <TableRow>
                        <TableHead>Donor Profile</TableHead>
                        <TableHead>Blood Group</TableHead>
                        <TableHead>Area</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {isLoadingDonors ? (
                        <TableRow><TableCell colSpan={5} className="text-center py-10"><Loader2 className="animate-spin mx-auto" /></TableCell></TableRow>
                      ) : donors?.map((d) => (
                        <TableRow key={d.id}>
                          <TableCell className="font-bold">{d.firstName} {d.lastName}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-accent border-accent/20 font-bold bg-accent/5">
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
                            <Button size="sm" variant="ghost" className="text-red-500 hover:bg-red-50" onClick={() => deleteDoc(doc(db, "donors", d.id))}>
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
