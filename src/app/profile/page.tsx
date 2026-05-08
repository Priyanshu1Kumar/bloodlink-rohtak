
"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useUser, useDoc, useFirestore, useMemoFirebase } from "@/firebase";
import { doc, updateDoc } from "firebase/firestore";
import { User, Mail, MapPin, Phone, Droplets, ShieldCheck, Loader2 } from "lucide-react";
import { useState } from "react";
import { useToast } from "@/hooks/use-toast";
import Link from "next/link";

export default function ProfilePage() {
  const { user, isUserLoading } = useUser();
  const db = useFirestore();
  const { toast } = useToast();
  const [isUpdating, setIsUpdating] = useState(false);

  const profileRef = useMemoFirebase(() => user ? doc(db, "userProfiles", user.uid) : null, [db, user]);
  const { data: profile, isLoading: isProfileLoading } = useDoc(profileRef);

  const donorRef = useMemoFirebase(() => user && profile?.userType === 'donor' ? doc(db, "donors", user.uid) : null, [db, user, profile]);
  const { data: donorData } = useDoc(donorRef);

  const bankRef = useMemoFirebase(() => user && profile?.userType === 'blood_bank' ? doc(db, "bloodBanks", user.uid) : null, [db, user, profile]);
  const { data: bankData } = useDoc(bankRef);

  const handleUpdate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!user) return;
    setIsUpdating(true);
    const formData = new FormData(e.currentTarget);
    
    try {
      const coll = profile?.userType === 'donor' ? "donors" : "bloodBanks";
      const updates = profile?.userType === 'donor' ? {
        firstName: formData.get("firstName"),
        lastName: formData.get("lastName"),
        phoneNumber: formData.get("phone"),
        city: formData.get("city"),
      } : {
        organizationName: formData.get("orgName"),
        phoneNumber: formData.get("phone"),
        city: formData.get("city"),
      };

      await updateDoc(doc(db, coll, user.uid), updates);
      toast({ title: "Profile updated", description: "Your changes have been saved." });
    } catch (error: any) {
      toast({ title: "Update failed", description: error.message, variant: "destructive" });
    } finally {
      setIsUpdating(false);
    }
  };

  if (isUserLoading || isProfileLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <Loader2 className="animate-spin h-8 w-8 text-primary" />
      </div>
    );
  }

  if (!user) {
    return (
      <div className="min-h-screen bg-background">
        <Navbar />
        <main className="container mx-auto px-4 py-20 text-center">
          <h1 className="text-2xl font-bold">Please sign in to view your profile.</h1>
          <Button asChild className="mt-4"><Link href="/login">Sign In</Link></Button>
        </main>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8 max-w-4xl">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="w-full md:w-1/3 space-y-6">
            <Card className="border-none shadow-lg text-center">
              <CardContent className="pt-8 space-y-4">
                <div className="w-24 h-24 bg-primary/10 rounded-full flex items-center justify-center mx-auto">
                  <User className="h-12 w-12 text-primary" />
                </div>
                <div>
                  <h2 className="text-xl font-bold">
                    {profile?.userType === 'donor' 
                      ? `${donorData?.firstName || ''} ${donorData?.lastName || ''}` 
                      : bankData?.organizationName || 'Hospital Profile'}
                  </h2>
                  <p className="text-sm text-muted-foreground capitalize">{profile?.userType}</p>
                </div>
                {profile?.userType === 'donor' && (
                  <div className="bg-accent/10 p-3 rounded-lg inline-flex items-center gap-2">
                    <Droplets className="h-5 w-5 text-accent fill-accent" />
                    <span className="font-bold text-accent">{donorData?.bloodType}{donorData?.rhFactor === 'positive' ? '+' : '-'}</span>
                  </div>
                )}
              </CardContent>
            </Card>

            <Card className="border-none shadow-md">
              <CardHeader>
                <CardTitle className="text-lg">Account Status</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center gap-2 text-sm">
                  <Mail className="h-4 w-4 text-muted-foreground" />
                  <span className="truncate">{user.email}</span>
                </div>
                <div className="flex items-center gap-2 text-sm">
                  <ShieldCheck className="h-4 w-4 text-green-500" />
                  <span className="text-green-600 font-medium">Verified Account</span>
                </div>
              </CardContent>
            </Card>
          </div>

          <div className="flex-1">
            <Card className="border-none shadow-lg">
              <CardHeader>
                <CardTitle>Profile Details</CardTitle>
                <CardDescription>Update your personal information below.</CardDescription>
              </CardHeader>
              <CardContent>
                <form onSubmit={handleUpdate} className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {profile?.userType === 'donor' ? (
                    <>
                      <div className="space-y-2">
                        <Label htmlFor="firstName">First Name</Label>
                        <Input id="firstName" name="firstName" defaultValue={donorData?.firstName} />
                      </div>
                      <div className="space-y-2">
                        <Label htmlFor="lastName">Last Name</Label>
                        <Input id="lastName" name="lastName" defaultValue={donorData?.lastName} />
                      </div>
                    </>
                  ) : (
                    <div className="space-y-2 md:col-span-2">
                      <Label htmlFor="orgName">Organization Name</Label>
                      <Input id="orgName" name="orgName" defaultValue={bankData?.organizationName} />
                    </div>
                  )}
                  <div className="space-y-2">
                    <Label htmlFor="phone">Phone Number</Label>
                    <Input id="phone" name="phone" defaultValue={donorData?.phoneNumber || bankData?.phoneNumber} />
                  </div>
                  <div className="space-y-2">
                    <Label htmlFor="city">City</Label>
                    <Input id="city" name="city" defaultValue={donorData?.city || bankData?.city} />
                  </div>
                  <Button type="submit" className="md:col-span-2 mt-4 bg-primary font-bold" disabled={isUpdating}>
                    {isUpdating && <Loader2 className="animate-spin mr-2" />}
                    Save Changes
                  </Button>
                </form>
              </CardContent>
            </Card>
          </div>
        </div>
      </main>
    </div>
  );
}
