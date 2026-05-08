"use client";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Droplets, Heart, History, AlertCircle } from "lucide-react";
import { cn } from "@/lib/utils";

export function DonorOverview() {
  const nextEligibility = 95; // high percentage as we approach July 6
  const stats = [
    { label: "Total Donations", value: "13", icon: Heart, color: "text-accent" },
    { label: "Lives Saved", value: "39", icon: Droplets, color: "text-primary" },
    { label: "Last Donated", value: "April 7, 2026", icon: History, color: "text-muted-foreground" },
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
              <CardDescription>In accordance with Indian health standards (90-day interval)</CardDescription>
            </div>
            <Badge variant="secondary" className="bg-yellow-100 text-yellow-800 border-none">
              Nearly Eligible
            </Badge>
          </div>
        </CardHeader>
        <CardContent className="space-y-4">
          <Progress value={nextEligibility} className="h-3" />
          <div className="flex justify-between text-sm text-muted-foreground">
            <span>Last: April 7, 2026</span>
            <span>Next: July 6, 2026</span>
          </div>
          <div className="bg-primary/5 p-4 rounded-lg flex items-start gap-3 border border-primary/10">
            <AlertCircle className="h-5 w-5 text-primary shrink-0" />
            <p className="text-sm">
              Your O+ blood type is currently in <strong>Critical Demand</strong> in New Delhi. You will be eligible to save lives again on <strong>July 6, 2026</strong>.
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
