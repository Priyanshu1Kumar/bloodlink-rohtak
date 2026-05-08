
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Droplets, Heart, History, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function DonorOverview() {
  // Mock data for 2026
  const nextEligibility = 85; 
  const stats = [
    { label: "Total Donations", value: "14", icon: Heart, color: "text-accent" },
    { label: "Lives Saved", value: "42", icon: Droplets, color: "text-primary" },
    { label: "Last Donated", value: "May 10, 2026", icon: History, color: "text-muted-foreground" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-none shadow-md overflow-hidden bg-white">
            <CardContent className="p-6 flex items-center gap-4">
              <div className={cn("p-3 rounded-full bg-primary/5", stat.color)}>
                <stat.icon className="h-6 w-6" />
              </div>
              <div>
                <p className="text-xs font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</p>
                <p className="text-2xl font-bold">{stat.value}</p>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Card className="border-none shadow-md bg-white">
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Donation Eligibility</CardTitle>
              <CardDescription>Based on the 90-day recovery protocol for New Delhi (2026)</CardDescription>
            </div>
            <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 border-none">
              Processing
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Progress value={nextEligibility} className="h-3" />
          <div className="flex justify-between text-sm text-muted-foreground font-medium">
            <span>Last: May 10, 2026</span>
            <span>Next Eligible: August 8, 2026</span>
          </div>
          <div className="bg-accent/5 p-4 rounded-lg flex items-start gap-3 border border-accent/10">
            <AlertCircle className="h-5 w-5 text-accent shrink-0" />
            <p className="text-sm">
              You are currently in the recovery phase. Your next window to save lives opens on <strong>August 8, 2026</strong>. Stay hydrated and healthy!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
