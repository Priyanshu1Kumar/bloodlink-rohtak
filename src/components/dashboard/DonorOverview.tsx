
"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Droplets, Calendar, Heart, History, AlertCircle } from "lucide-react";

export function DonorOverview() {
  const nextEligibility = 45; // percentage towards next eligibility
  const stats = [
    { label: "Total Donations", value: "12", icon: Heart, color: "text-accent" },
    { label: "Lives Saved", value: "36", icon: Droplets, color: "text-primary" },
    { label: "Last Donated", value: "Feb 12, 2024", icon: History, color: "text-muted-foreground" },
  ];

  return (
    <div className="space-y-6">
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {stats.map((stat) => (
          <Card key={stat.label} className="border-none shadow-md overflow-hidden bg-white/50">
            <CardContent className="p-6 flex items-center gap-4">
              <div className={cn("p-3 rounded-full bg-background", stat.color)}>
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

      <Card className="border-none shadow-md">
        <CardHeader>
          <div className="flex justify-between items-center">
            <div>
              <CardTitle>Donation Eligibility</CardTitle>
              <CardDescription>You can donate again in 52 days</CardDescription>
            </div>
            <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 border-none">
              On Recovery
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Progress value={nextEligibility} className="h-3" />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Last: Feb 12</span>
            <span>Next: May 12</span>
          </div>
          <div className="bg-primary/5 p-4 rounded-lg flex items-start gap-3 border border-primary/10">
            <AlertCircle className="h-5 w-5 text-primary shrink-0" />
            <p className="text-sm">
              Your O+ blood type is currently in <strong>Critical Demand</strong> in your local area. Consider scheduling an appointment once you reach eligibility.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}

import { cn } from "@/lib/utils";
