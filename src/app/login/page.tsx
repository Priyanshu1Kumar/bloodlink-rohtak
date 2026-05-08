"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Droplets, Heart, Hospital, Mail, Lock, ArrowRight, Loader2, User } from "lucide-react";
import { useAuth, useFirestore } from "@/firebase";
import { signInWithEmailAndPassword, createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { useToast } from "@/hooks/use-toast";
import { cn } from "@/lib/utils";

export default function LoginPage() {
  const [isLoading, setIsLoading] = useState(false);
  const auth = useAuth();
  const db = useFirestore();
  const router = useRouter();
  const { toast } = useToast();

  const handleAuth = async (e: React.FormEvent<HTMLFormElement>, type: 'login' | 'signup', role: 'donor' | 'hospital') => {
    e.preventDefault();
    setIsLoading(true);
    const formData = new FormData(e.currentTarget);
    const email = formData.get("email") as string;
    const password = formData.get("password") as string;
    const name = formData.get("name") as string;

    try {
      if (type === 'signup') {
        const userCredential = await createUserWithEmailAndPassword(auth, email, password);
        const user = userCredential.user;

        // Create User Profile
        await setDoc(doc(db, "userProfiles", user.uid), {
          id: user.uid,
          email,
          userType: role === 'donor' ? 'donor' : 'blood_bank',
          createdAt: new Date().toISOString(),
          updatedAt: new Date().toISOString()
        });

        // Create specific profile
        if (role === 'donor') {
          await setDoc(doc(db, "donors", user.uid), {
            id: user.uid,
            userProfileId: user.uid,
            firstName: name.split(' ')[0] || "New",
            lastName: name.split(' ').slice(1).join(' ') || "Donor",
            eligibilityStatus: "eligible",
            isAvailableForAlerts: true,
            bloodType: "O+", // Default
            rhFactor: "positive",
            phoneNumber: "",
            addressLine1: "",
            city: "New Delhi",
            state: "Delhi",
            postalCode: "",
            country: "India",
            latitude: 28.6139,
            longitude: 77.2090
          });
        } else {
          await setDoc(doc(db, "bloodBanks", user.uid), {
            id: user.uid,
            userProfileId: user.uid,
            organizationName: name,
            isApproved: false,
            licenseNumber: "PENDING",
            contactPersonName: name,
            contactPersonEmail: email,
            contactPersonPhone: "",
            phoneNumber: "",
            addressLine1: "",
            city: "New Delhi",
            state: "Delhi",
            postalCode: "",
            country: "India",
            latitude: 28.6139,
            longitude: 77.2090
          });
        }

        toast({ title: "Account created!", description: "Welcome to BloodLink." });
      } else {
        await signInWithEmailAndPassword(auth, email, password);
        toast({ title: "Welcome back!", description: "Successfully signed in." });
      }
      router.push("/dashboard");
    } catch (error: any) {
      toast({
        title: "Authentication Error",
        description: error.message,
        variant: "destructive"
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Navbar />
      <main className="flex-1 flex items-center justify-center p-4 md:p-8 bg-primary/5">
        <div className="w-full max-w-4xl grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
          <div className="hidden lg:flex flex-col space-y-6">
            <h1 className="text-4xl font-bold font-headline text-primary">
              Connect. Donate.<br /><span className="text-accent">Save Lives.</span>
            </h1>
            <p className="text-lg text-muted-foreground">
              BloodLink is the bridge between heroes and those in need. Join India's fastest-growing donation network.
            </p>
            <div className="space-y-4">
              <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm">
                <div className="bg-primary/10 p-2 rounded-lg">
                  <Droplets className="h-6 w-6 text-primary" />
                </div>
                <div>
                  <h4 className="font-bold">Real-time Matching</h4>
                  <p className="text-sm text-muted-foreground">Find urgent needs in New Delhi instantly.</p>
                </div>
              </div>
              <div className="flex items-center gap-4 p-4 bg-white rounded-xl shadow-sm">
                <div className="bg-accent/10 p-2 rounded-lg">
                  <Heart className="h-6 w-6 text-accent" />
                </div>
                <div>
                  <h4 className="font-bold">Donor Community</h4>
                  <p className="text-sm text-muted-foreground">Track your impact and save up to 3 lives per donation.</p>
                </div>
              </div>
            </div>
          </div>

          <Tabs defaultValue="donor" className="w-full">
            <TabsList className="grid w-full grid-cols-2 mb-4 bg-muted p-1 rounded-xl">
              <TabsTrigger value="donor" className="rounded-lg data-[state=active]:bg-primary data-[state=active]:text-white">
                <User className="w-4 h-4 mr-2" /> Donor
              </TabsTrigger>
              <TabsTrigger value="hospital" className="rounded-lg data-[state=active]:bg-accent data-[state=active]:text-white">
                <Hospital className="w-4 h-4 mr-2" /> Hospital
              </TabsTrigger>
            </TabsList>

            <TabsContent value="donor">
              <Card className="border-none shadow-2xl">
                <CardHeader>
                  <CardTitle>Donor Portal</CardTitle>
                  <CardDescription>Sign in or create a new donor account.</CardDescription>
                </CardHeader>
                <CardContent>
                  <AuthForm role="donor" isLoading={isLoading} onSubmit={handleAuth} />
                </CardContent>
              </Card>
            </TabsContent>

            <TabsContent value="hospital">
              <Card className="border-none shadow-2xl">
                <CardHeader>
                  <CardTitle>Hospital Portal</CardTitle>
                  <CardDescription>Manage your blood stock and urgent requests.</CardDescription>
                </CardHeader>
                <CardContent>
                  <AuthForm role="hospital" isLoading={isLoading} onSubmit={handleAuth} />
                </CardContent>
              </Card>
            </TabsContent>
          </Tabs>
        </div>
      </main>
    </div>
  );
}

function AuthForm({ role, isLoading, onSubmit }: { role: 'donor' | 'hospital', isLoading: boolean, onSubmit: (e: React.FormEvent<HTMLFormElement>, type: 'login' | 'signup', role: 'donor' | 'hospital') => void }) {
  const [mode, setMode] = useState<'login' | 'signup'>('login');

  return (
    <form onSubmit={(e) => onSubmit(e, mode, role)} className="space-y-4">
      {mode === 'signup' && (
        <div className="space-y-2">
          <Label htmlFor="name">{role === 'donor' ? 'Full Name' : 'Hospital Name'}</Label>
          <div className="relative">
            <User className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input id="name" name="name" placeholder={role === 'donor' ? "Rahul Sharma" : "Apollo Delhi"} className="pl-10" required />
          </div>
        </div>
      )}
      <div className="space-y-2">
        <Label htmlFor="email">Email Address</Label>
        <div className="relative">
          <Mail className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input id="email" name="email" type="email" placeholder="rahul@example.com" className="pl-10" required />
        </div>
      </div>
      <div className="space-y-2">
        <Label htmlFor="password">Password</Label>
        <div className="relative">
          <Lock className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input id="password" name="password" type="password" placeholder="••••••••" className="pl-10" required />
        </div>
      </div>
      <Button type="submit" className={cn("w-full font-bold", role === 'donor' ? 'bg-primary hover:bg-primary/90' : 'bg-accent hover:bg-accent/90')} disabled={isLoading}>
        {isLoading ? <Loader2 className="animate-spin mr-2" /> : <ArrowRight className="mr-2 h-4 w-4" />}
        {mode === 'login' ? 'Sign In' : 'Create Account'}
      </Button>
      <div className="text-center">
        <button
          type="button"
          onClick={() => setMode(mode === 'login' ? 'signup' : 'login')}
          className="text-sm text-primary hover:underline font-medium"
        >
          {mode === 'login' ? "Don't have an account? Sign up" : "Already have an account? Sign in"}
        </button>
      </div>
    </form>
  );
}