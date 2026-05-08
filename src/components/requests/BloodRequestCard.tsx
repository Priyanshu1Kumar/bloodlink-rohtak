
"use client";

import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { MapPin, Clock, Droplets, ArrowRight } from "lucide-react";
import { cn } from "@/lib/utils";

interface BloodRequestProps {
  id: string;
  bankName: string;
  bloodType: string;
  urgency: "Critical" | "Urgent" | "Normal";
  location: string;
  distance: string;
  postedAt: string;
}

export function BloodRequestCard({ 
  bankName, 
  bloodType, 
  urgency, 
  location, 
  distance, 
  postedAt 
}: BloodRequestProps) {
  const urgencyColors = {
    Critical: "bg-accent text-accent-foreground",
    Urgent: "bg-primary text-primary-foreground",
    Normal: "bg-secondary text-secondary-foreground",
  };

  return (
    <Card className="border-none shadow-md hover:shadow-lg transition-shadow bg-white overflow-hidden group">
      <CardHeader className="pb-2">
        <div className="flex justify-between items-start">
          <div className="flex items-center gap-3">
            <div className="bg-accent/10 p-2 rounded-lg">
              <Droplets className="h-6 w-6 text-accent fill-accent" />
            </div>
            <div>
              <h3 className="font-bold text-lg leading-tight">{bloodType} Required</h3>
              <p className="text-sm text-muted-foreground">{bankName}</p>
            </div>
          </div>
          <Badge className={cn("px-2.5 py-0.5 font-bold", urgencyColors[urgency])}>
            {urgency}
          </Badge>
        </div>
      </CardHeader>
      <CardContent className="space-y-3 pb-4">
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <MapPin className="h-4 w-4" />
          <span>{location} ({distance})</span>
        </div>
        <div className="flex items-center gap-2 text-sm text-muted-foreground">
          <Clock className="h-4 w-4" />
          <span>Posted {postedAt}</span>
        </div>
      </CardContent>
      <CardFooter className="pt-0 border-t bg-muted/20 p-4 group-hover:bg-muted/30 transition-colors">
        <Button variant="ghost" className="w-full justify-between font-bold text-primary p-0 hover:bg-transparent">
          <span>Donate Now</span>
          <ArrowRight className="h-4 w-4 transform group-hover:translate-x-1 transition-transform" />
        </Button>
      </CardFooter>
    </Card>
  );
}
