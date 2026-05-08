"use client";

import { Navbar } from "@/components/layout/Navbar";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { useUser, useFirestore, useCollection, useDoc, useMemoFirebase } from "@/firebase";
import { collection, query, where, orderBy, doc } from "firebase/firestore";
import { Calendar, Clock, Hospital, Loader2, ArrowRight } from "lucide-react";
import Link from "next/link";
import { format } from "date-fns";

export default function AppointmentsPage() {
  const { user } = useUser();
  const db = useFirestore();

  // Fetch the user's profile to determine their role (donor or blood_bank)
  const profileRef = useMemoFirebase(() => user ? doc(db, "userProfiles", user.uid) : null, [db, user]);
  const { data: profile, isLoading: isProfileLoading } = useDoc(profileRef);

  // Memoize the query to ensure it only updates when the user profile or database changes
  const appointmentsQuery = useMemoFirebase(() => {
    if (!user || !profile) return null;
    
    // Determine the query field based on the user's role (donors see their donations, banks see their arrivals)
    const field = profile.userType === 'donor' ? 'donorId' : 'bloodBankId';
    
    return query(
      collection(db, "appointments"),
      where(field, "==", user.uid),
      orderBy("appointmentDateTime", "desc")
    );
  }, [user, profile, db]);

  const { data: appointments, isLoading: isAppointmentsLoading } = useCollection(appointmentsQuery);

  // Centralized loading state
  const isLoading = isProfileLoading || (user && !profile) || isAppointmentsLoading;

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="container mx-auto px-4 py-8">
        <header className="mb-8 flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
          <div>
            <h1 className="text-3xl font-bold text-primary font-headline">Donation Appointments</h1>
            <p className="text-muted-foreground">Manage your scheduled life-saving events in Rohtak, Haryana.</p>
          </div>
          {profile?.userType === 'donor' && (
            <Button asChild className="bg-accent">
              <Link href="/centers">Schedule New Appointment</Link>
            </Button>
          )}
        </header>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader2 className="animate-spin h-8 w-8 text-primary" />
          </div>
        ) : appointments && appointments.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {appointments.map((appt) => (
              <Card key={appt.id} className="border-none shadow-lg hover:shadow-xl transition-shadow bg-white overflow-hidden">
                <CardHeader className="pb-2">
                  <div className="flex justify-between items-start">
                    <div className="bg-primary/10 p-2 rounded-lg">
                      <Calendar className="h-6 w-6 text-primary" />
                    </div>
                    <Badge variant={appt.status === 'scheduled' ? 'default' : 'secondary'} className="capitalize">
                      {appt.status}
                    </Badge>
                  </div>
                  <CardTitle className="mt-4 text-xl">Donation Appointment</CardTitle>
                  <CardDescription>ID: {appt.id.slice(0, 8)}</CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 pt-4">
                  <div className="flex items-center gap-3 text-sm">
                    <Clock className="h-4 w-4 text-muted-foreground" />
                    <span className="font-medium">
                      {appt.appointmentDateTime ? format(new Date(appt.appointmentDateTime), "PPP p") : "Pending"}
                    </span>
                  </div>
                  <div className="flex items-center gap-3 text-sm">
                    <Hospital className="h-4 w-4 text-muted-foreground" />
                    <span>{appt.bankName || "PGIMS Rohtak Blood Center"}</span>
                  </div>
                </CardContent>
                <CardFooter className="bg-muted/30 p-4">
                  <Button variant="ghost" className="w-full text-primary font-bold group">
                    View Details <ArrowRight className="ml-2 h-4 w-4 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardFooter>
              </Card>
            ))}
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center py-20 text-center space-y-4">
            <div className="p-6 rounded-full bg-muted">
              <Calendar className="h-12 w-12 text-muted-foreground" />
            </div>
            <h2 className="text-2xl font-bold text-muted-foreground">No appointments scheduled</h2>
            <p className="text-muted-foreground max-w-xs">
              {profile?.userType === 'donor' 
                ? "You haven't scheduled any donations yet. Find a center in Rohtak to start saving lives." 
                : "No donation appointments have been scheduled at your facility yet."}
            </p>
            {profile?.userType === 'donor' && (
              <Button asChild variant="outline" className="border-primary text-primary">
                <Link href="/centers">Find Donation Centers</Link>
              </Button>
            )}
          </div>
        )}
      </main>
    </div>
  );
}