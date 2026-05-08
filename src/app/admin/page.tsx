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
  ShieldAlert, Users, Hospital, Loader2, CheckCircle2, Trash2,
  Lock, PlusCircle, Activity, AlertTriangle, Database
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
import { collection, query, addDoc, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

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
    { label: "Regional Safety", value: "99%", icon: Activity, color: "text-green-600" },
  ];

  const handleSeedData = async () => {
    setIsSeeding(true);
    const demoHospitals = [
      { organizationName: "PGIMS Rohtak", city: "Rohtak", state: "Haryana", licenseNumber: "HR-ROH-001", isApproved: true },
      { organizationName: "Noble Heart Hospital", city: "Rohtak", state: "Haryana", licenseNumber: "HR-ROH-002", isApproved: true },
      { organizationName: "Civil Hospital Rohtak", city: "Rohtak", state: "Haryana", licenseNumber: "HR-ROH-003", isApproved: false }
    ];

    const demoDonors = [
      { firstName: "Amit", lastName: "Sharma", bloodType: "O", rhFactor: "positive", eligibilityStatus: "eligible", city: "Rohtak" },
      { firstName: "Priya", lastName: "Yadav", bloodType: "B", rhFactor: "negative", eligibilityStatus: "eligible", city: "Rohtak" },
      { firstName: "Vikram", lastName: "Singh", bloodType: "AB", rhFactor: "positive", eligibilityStatus: "in-recovery", city: "Rohtak" }
    ];

    try {
      for (const h of demoHospitals) {
        await addDoc(collection(db, "bloodBanks"), { ...h, createdAt: new Date().toISOString() });
      }
      for (const d of demoDonors) {
        await addDoc(collection(db, "donors"), { ...d, createdAt: new Date().toISOString() });
      }
      toast({ title: "Demo Data Seeded", description: "Rohtak network populated with sample nodes." });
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
      city: formData.get("city"),
      state: "Haryana",
      licenseNumber: formData.get("license"),
      isApproved: true,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    try {
      await addDoc(collection(db, "bloodBanks"), newHospital);
      toast({ title: "Hospital Added", description: `${newHospital.organizationName} is now live.` });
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
              Regional Administration
            </h1>
            <p className="text-muted-foreground">Managing the Rohtak, Haryana Life-Saving Network.</p>
          </div>
          
          <div className="flex gap-2 w-full md:w-auto">
            <Button variant="outline" onClick={handleSeedData} disabled={isSeeding} className="flex-1 md:flex-none">
              {isSeeding ? <Loader2 className="animate-spin mr-2 h-4 w-4" /> : <Database className="mr-2 h-4 w-4" />}
              Seed Demo Data
            </Button>
            <Dialog open={open} onOpenChange={setOpen}>
              <DialogTrigger asChild>
                <Button className="bg-accent flex-1 md:flex-none">
                  <PlusCircle className="mr-2 h-4 w-4" />
                  Add Hospital
                </Button>
              </DialogTrigger>
              <DialogContent>
                <form onSubmit={handleAddHospital}>
                  <DialogHeader>
                    <DialogTitle>Register Medical Center</DialogTitle>
                    <DialogDescription>Add a verified blood bank to the Rohtak regional network.</DialogDescription>
                  </DialogHeader>
                  <div className="grid gap-4 py-4">
                    <div className="space-y-2">
                      <Label htmlFor="orgName">Hospital Name</Label>
                      <Input id="orgName" name="orgName" placeholder="e.g. PGIMS Rohtak" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="license">License Number</Label>
                      <Input id="license" name="license" placeholder="LIC-HR-2026-X" required />
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="city">City</Label>
                      <Input id="city" name="city" defaultValue="Rohtak" required />
                    </div>
                  </div>
                  <DialogFooter>
                    <Button type="submit" disabled={isAdding} className="w-full">
                      {isAdding && <Loader2 className="animate-spin mr-2 h-4 w-4" />}
                      Complete Registration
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
              <stat.icon className={cn("h-8 w-8", stat.color)} />
              <div>
                <p className="text-[10px] font-bold text-muted-foreground uppercase">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            </Card>
          ))}
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
          <div className="lg:col-span-1">
            <UrgentAlertGenerator />
          </div>

          <div className="lg:col-span-3">
            <Tabs defaultValue="hospitals">
              <TabsList className="bg-muted p-1 rounded-xl">
                <TabsTrigger value="hospitals" className="px-8 rounded-lg">Hospitals</TabsTrigger>
                <TabsTrigger value="donors" className="px-8 rounded-lg">Donors</TabsTrigger>
              </TabsList>
              
              <TabsContent value="hospitals" className="mt-6">
                <Card className="border-none shadow-lg bg-white overflow-hidden">
                  <Table>
                    <TableHeader className="bg-muted/50">
                      <TableRow>
                        <TableHead>Organization</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Status</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {hospitals?.map((h) => (
                        <TableRow key={h.id}>
                          <TableCell className="font-bold">{h.organizationName}</TableCell>
                          <TableCell>{h.city}</TableCell>
                          <TableCell>
                            <Badge variant={h.isApproved ? "default" : "secondary"} className={h.isApproved ? "bg-green-500" : "bg-yellow-500"}>
                              {h.isApproved ? "Approved" : "Pending"}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">
                            <Button size="sm" variant="ghost" className="text-red-500" onClick={() => deleteDoc(doc(db, "bloodBanks", h.id))}>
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
                        <TableHead>Donor Name</TableHead>
                        <TableHead>Blood Type</TableHead>
                        <TableHead>Eligibility</TableHead>
                        <TableHead className="text-right">Actions</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {donors?.map((d) => (
                        <TableRow key={d.id}>
                          <TableCell className="font-bold">{d.firstName} {d.lastName}</TableCell>
                          <TableCell>
                            <Badge variant="outline" className="text-accent font-bold">
                              {d.bloodType}{d.rhFactor === "positive" ? "+" : "-"}
                            </Badge>
                          </TableCell>
                          <TableCell className="capitalize">{d.eligibilityStatus}</TableCell>
                          <TableCell className="text-right">
                            <Button size="sm" variant="ghost" className="text-red-500" onClick={() => deleteDoc(doc(db, "donors", d.id))}>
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
