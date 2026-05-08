"use client";

import { Card } from "@/components/ui/card";
import { Hospital, User, Activity, Navigation, Layers, Box, Maximize2 } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface LocationNode {
  id: string;
  name: string;
  type: "hospital" | "donor-cluster";
  sector: string;
  x: number; // percentage
  y: number; // percentage
  status: "active" | "critical";
  details?: string;
}

const ROHTAK_LOCATIONS: LocationNode[] = [
  { id: "1", name: "PGIMS Rohtak", type: "hospital", sector: "Medical Enclave", x: 45, y: 50, status: "active", details: "Regional Tertiary Care Center" },
  { id: "2", name: "Model Town Cluster", type: "donor-cluster", sector: "Model Town", x: 25, y: 30, status: "active", details: "High-density Donor Zone" },
  { id: "3", name: "Noble Heart Hospital", type: "hospital", sector: "Sector 1", x: 75, y: 25, status: "critical", details: "Cardiology Specialization" },
  { id: "4", name: "Civil Hospital", type: "hospital", sector: "Old City", x: 40, y: 70, status: "active", details: "Public Health Facility" },
  { id: "5", name: "Sector 14 Donors", type: "donor-cluster", sector: "Sector 14", x: 65, y: 65, status: "active", details: "Residential Volunteer Hub" },
];

export function RohtakNetworkMap() {
  const [is3D, setIs3D] = useState(true);

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center px-2">
        <div className="flex items-center gap-2">
          <Navigation className="h-4 w-4 text-accent animate-pulse" />
          <span className="text-sm font-bold text-primary font-headline tracking-tight">ROHTAK REGIONAL GRID V2.0</span>
        </div>
        <div className="flex items-center gap-2 bg-muted p-1 rounded-xl">
          <button 
            onClick={() => setIs3D(false)}
            className={cn("px-4 py-1 text-[10px] font-bold rounded-lg transition-all", !is3D ? "bg-white shadow-sm text-primary" : "text-muted-foreground")}
          >
            FLAT
          </button>
          <button 
            onClick={() => setIs3D(true)}
            className={cn("px-4 py-1 text-[10px] font-bold rounded-lg transition-all flex items-center gap-1", is3D ? "bg-white shadow-sm text-primary" : "text-muted-foreground")}
          >
            <Maximize2 className="h-3 w-3" /> 3D GRID
          </button>
        </div>
      </div>

      <Card className={cn(
        "relative w-full aspect-[21/9] bg-slate-900 border-none shadow-2xl overflow-hidden rounded-[2.5rem] transition-all duration-1000 ease-in-out",
        is3D ? "perspective-[1500px]" : ""
      )}>
        {/* Ambient Grid Background */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:50px_50px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_70%,transparent_100%)] opacity-20" />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-transparent to-transparent opacity-90" />
        </div>

        {/* Interactive Surface */}
        <div 
          className={cn(
            "absolute inset-0 transition-all duration-1000 ease-in-out",
            is3D ? "rotate-x-[55deg] scale-125 translate-y-[15%]" : ""
          )}
        >
          {/* Topographic Micro-Grid */}
          <div className="absolute inset-0 opacity-10 bg-[radial-gradient(#98441B_1px,transparent_1px)] [background-size:25px_25px]" />
          
          {/* Tactical Connection Paths */}
          <svg className="absolute inset-0 w-full h-full opacity-30 pointer-events-none">
            <path d="M 25 30 L 45 50 L 75 25" stroke="currentColor" fill="none" strokeWidth="2" className="text-primary stroke-dasharray-4 animate-[dash_30s_linear_infinite]" />
            <path d="M 45 50 L 40 70 L 65 65" stroke="currentColor" fill="none" strokeWidth="2" className="text-accent stroke-dasharray-4 animate-[dash_30s_linear_infinite]" />
          </svg>

          {/* Location Markers */}
          {ROHTAK_LOCATIONS.map((loc) => (
            <div
              key={loc.id}
              style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
              className="absolute -translate-x-1/2 -translate-y-1/2 group/node"
            >
              {/* 3D Vertical Pillar */}
              {is3D && (
                <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-20 bg-gradient-to-t from-primary/60 to-transparent opacity-50" />
              )}

              <div className={cn(
                "relative p-3 rounded-2xl shadow-2xl transition-all duration-500 hover:scale-125 cursor-pointer border backdrop-blur-md",
                is3D ? "-translate-y-20" : "",
                loc.status === "critical" 
                  ? "bg-accent/30 border-accent animate-bounce ring-4 ring-accent/10" 
                  : "bg-white/10 border-white/20 hover:border-primary hover:bg-white/20"
              )}>
                {loc.type === "hospital" ? (
                  <Hospital className={cn("h-6 w-6", loc.status === "critical" ? "text-accent" : "text-primary")} />
                ) : (
                  <User className="h-6 w-6 text-blue-400" />
                )}
                
                {/* Tactical Tooltip */}
                <div className="absolute -top-16 left-1/2 -translate-x-1/2 opacity-0 group-hover/node:opacity-100 transition-all duration-300 transform group-hover/node:-translate-y-2 pointer-events-none z-50">
                  <div className="bg-slate-900/95 text-white p-3 rounded-2xl border border-white/10 shadow-[0_20px_50px_rgba(0,0,0,0.5)] min-w-[180px]">
                    <div className="flex justify-between items-start mb-1">
                      <p className="font-bold text-xs">{loc.name}</p>
                      <Box className="h-3 w-3 text-accent/50" />
                    </div>
                    <p className="text-[10px] text-accent/80 font-bold uppercase tracking-widest">{loc.sector}</p>
                    <div className="mt-2 pt-2 border-t border-white/5">
                      <p className="text-[9px] text-muted-foreground leading-relaxed italic">"{loc.details}"</p>
                    </div>
                  </div>
                </div>

                {/* Perspective Shadow */}
                {is3D && (
                  <div className="absolute top-[100%] left-1/2 -translate-x-1/2 translate-y-16 w-10 h-3 bg-black/60 blur-md rounded-full -z-10" />
                )}

                {/* Real-time Status Indicator */}
                {loc.status === "critical" && (
                  <span className="absolute -top-1.5 -right-1.5 flex h-4 w-4">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-4 w-4 bg-accent shadow-[0_0_10px_#E23653]"></span>
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>

        {/* HUD Elements */}
        <div className="absolute top-8 left-8 space-y-3">
          <div className="flex items-center gap-3 bg-slate-900/50 backdrop-blur-lg px-4 py-2 rounded-2xl border border-white/10 text-[10px] text-white font-bold tracking-widest">
            <Layers className="h-4 w-4 text-accent" />
            LIVE SCANNING: ROHTAK SECTORS
          </div>
        </div>

        <div className="absolute bottom-8 right-8">
          <div className="bg-slate-900/80 backdrop-blur-2xl p-5 rounded-[2.5rem] border border-white/10 shadow-2xl flex items-center gap-8">
            <div className="flex flex-col items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-primary" />
              <span className="text-[9px] font-bold text-white uppercase tracking-tighter">Medical Node</span>
            </div>
            <div className="h-10 w-px bg-white/10" />
            <div className="flex flex-col items-center gap-1.5">
              <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
              <span className="text-[9px] font-bold text-white uppercase tracking-tighter">Emergency</span>
            </div>
          </div>
        </div>
      </Card>

      <style jsx global>{`
        @keyframes dash {
          to {
            stroke-dashoffset: -1000;
          }
        }
        .stroke-dasharray-4 {
          stroke-dasharray: 10 5;
        }
        .perspective-[1500px] {
          perspective: 1500px;
        }
        .rotate-x-[55deg] {
          transform: rotateX(55deg);
        }
      `}</style>
    </div>
  );
}
