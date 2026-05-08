"use client";

import { Card } from "@/components/ui/card";
import { Hospital, MapPin, User, Activity } from "lucide-react";
import { cn } from "@/lib/utils";

interface LocationNode {
  id: string;
  name: string;
  type: "hospital" | "donor-cluster";
  sector: string;
  x: number; // percentage
  y: number; // percentage
  status: "active" | "critical";
}

const ROHTAK_LOCATIONS: LocationNode[] = [
  { id: "1", name: "PGIMS Rohtak", type: "hospital", sector: "Medical Enclave", x: 45, y: 50, status: "active" },
  { id: "2", name: "Model Town Cluster", type: "donor-cluster", sector: "Model Town", x: 25, y: 30, status: "active" },
  { id: "3", name: "Noble Heart Hospital", type: "hospital", sector: "Sector 1", x: 75, y: 25, status: "critical" },
  { id: "4", name: "Civil Hospital", type: "hospital", sector: "Old City", x: 40, y: 70, status: "active" },
  { id: "5", name: "Sector 14 Donors", type: "donor-cluster", sector: "Sector 14", x: 65, y: 65, status: "active" },
];

export function RohtakNetworkMap() {
  return (
    <Card className="relative w-full aspect-[16/9] bg-slate-50 border-none shadow-inner overflow-hidden rounded-3xl group">
      {/* Map Grid/Background */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="h-full w-full bg-[radial-gradient(#98441B_1px,transparent_1px)] [background-size:20px_20px]" />
      </div>

      {/* Decorative Sector Labels */}
      <div className="absolute top-4 left-4 text-[10px] font-bold text-muted-foreground uppercase tracking-widest opacity-40">
        Rohtak Regional Network v2.0
      </div>

      {/* Connection Lines (Aesthetic) */}
      <svg className="absolute inset-0 w-full h-full opacity-20 pointer-events-none">
        <path d="M 25 30 L 45 50 L 75 25" stroke="currentColor" fill="none" strokeWidth="1" className="text-primary" />
        <path d="M 45 50 L 40 70 L 65 65" stroke="currentColor" fill="none" strokeWidth="1" className="text-accent" />
      </svg>

      {/* Location Nodes */}
      {ROHTAK_LOCATIONS.map((loc) => (
        <div
          key={loc.id}
          style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
          className="absolute -translate-x-1/2 -translate-y-1/2 group/node"
        >
          <div className={cn(
            "relative p-2 rounded-xl shadow-lg transition-all duration-300 hover:scale-110 cursor-pointer border bg-white",
            loc.status === "critical" ? "border-accent ring-2 ring-accent/20" : "border-primary/20"
          )}>
            {loc.type === "hospital" ? (
              <Hospital className={cn("h-5 w-5", loc.status === "critical" ? "text-accent" : "text-primary")} />
            ) : (
              <User className="h-5 w-5 text-blue-600" />
            )}
            
            {/* Tooltip */}
            <div className="absolute bottom-full left-1/2 -translate-x-1/2 mb-2 opacity-0 group-hover/node:opacity-100 transition-opacity bg-primary text-white text-[10px] py-1 px-2 rounded whitespace-nowrap z-20">
              <p className="font-bold">{loc.name}</p>
              <p className="opacity-80">{loc.sector}</p>
            </div>

            {/* Status Pulse */}
            {loc.status === "critical" && (
              <span className="absolute -top-1 -right-1 flex h-3 w-3">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                <span className="relative inline-flex rounded-full h-3 w-3 bg-accent"></span>
              </span>
            )}
          </div>
        </div>
      ))}

      {/* Legend */}
      <div className="absolute bottom-4 left-4 flex gap-4 bg-white/80 backdrop-blur-md p-2 rounded-lg border text-[10px] font-bold">
        <div className="flex items-center gap-1"><Hospital className="h-3 w-3 text-primary" /> Hospitals</div>
        <div className="flex items-center gap-1"><User className="h-3 w-3 text-blue-600" /> Donor Hubs</div>
        <div className="flex items-center gap-1"><Activity className="h-3 w-3 text-accent animate-pulse" /> Critical Need</div>
      </div>
    </Card>
  );
}
