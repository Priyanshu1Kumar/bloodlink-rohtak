
"use client";

import { Card } from "@/components/ui/card";
import { Hospital, User, Navigation, Maximize2, Map as MapIcon, Layers, Info } from "lucide-react";
import { cn } from "@/lib/utils";
import { useState } from "react";

interface LocationNode {
  id: string;
  name: string;
  type: "hospital" | "donor-cluster";
  sector: string;
  x: number; // percentage for the tactical grid
  y: number; // percentage for the tactical grid
  status: "active" | "critical";
  details?: string;
}

const ROHTAK_LOCATIONS: LocationNode[] = [
  { id: "1", name: "PGIMS Rohtak", type: "hospital", sector: "Medical Enclave", x: 45, y: 50, status: "active", details: "State-of-the-art trauma center. Near Gate No. 2." },
  { id: "2", name: "Model Town Cluster", type: "donor-cluster", sector: "Model Town", x: 25, y: 30, status: "active", details: "High-density donor region. 500+ registered." },
  { id: "3", name: "Noble Heart Hospital", type: "hospital", sector: "Sector 1", x: 75, y: 25, status: "critical", details: "Urgent need for O-Negative. Contact Desk 4." },
  { id: "4", name: "Civil Hospital", type: "hospital", sector: "Old City", x: 40, y: 70, status: "active", details: "Public blood bank node. 24/7 support." },
  { id: "5", name: "Sector 14 Donors", type: "donor-cluster", sector: "Sector 14", x: 65, y: 65, status: "active", details: "Volunteer group 'Rohtak Savers' headquarters." },
];

export function RohtakNetworkMap() {
  const [viewMode, setViewMode] = useState<"live" | "tactical">("live");

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center px-2">
        <div className="flex items-center gap-2">
          <Navigation className="h-4 w-4 text-accent animate-pulse" />
          <span className="text-sm font-bold text-primary font-headline tracking-tight uppercase">
            {viewMode === "live" ? "Real-Time Satellite View" : "Regional Tactical Grid v2.0"}
          </span>
        </div>
        <div className="flex items-center gap-2 bg-muted p-1 rounded-xl">
          <button 
            onClick={() => setViewMode("live")}
            className={cn("px-4 py-1 text-[10px] font-bold rounded-lg transition-all flex items-center gap-1.5", viewMode === "live" ? "bg-white shadow-sm text-primary" : "text-muted-foreground")}
          >
            <MapIcon className="h-3 w-3" /> LIVE MAP
          </button>
          <button 
            onClick={() => setViewMode("tactical")}
            className={cn("px-4 py-1 text-[10px] font-bold rounded-lg transition-all flex items-center gap-1.5", viewMode === "tactical" ? "bg-white shadow-sm text-primary" : "text-muted-foreground")}
          >
            <Maximize2 className="h-3 w-3" /> 3D GRID
          </button>
        </div>
      </div>

      <Card className="relative w-full aspect-[21/9] bg-slate-900 border-none shadow-2xl overflow-hidden rounded-[2.5rem] transition-all duration-500">
        {viewMode === "live" ? (
          <div className="w-full h-full relative group">
            <iframe
              title="Rohtak Live Map"
              width="100%"
              height="100%"
              frameBorder="0"
              style={{ border: 0, filter: "contrast(1.1) brightness(0.9) saturate(1.2)" }}
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d55831.082725244585!2d76.577242!3d28.89551!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390d853039d91585%3A0xc622f6445585f903!2sRohtak%2C%20Haryana!5e0!3m2!1sen!2sin!4v1715421234567!5m2!1sen!2sin"
              allowFullScreen
            ></iframe>
            <div className="absolute inset-0 pointer-events-none border-[12px] border-slate-950/20 rounded-[2.5rem]" />
            <div className="absolute top-4 right-4 bg-white/90 backdrop-blur p-2 rounded-xl shadow-lg flex items-center gap-2 pointer-events-none">
              <span className="flex h-2 w-2 rounded-full bg-green-500 animate-pulse" />
              <span className="text-[10px] font-bold">ROHTAK_CORE_SYNC</span>
            </div>
          </div>
        ) : (
          <div className="absolute inset-0 perspective-[1500px] overflow-hidden">
            {/* Tactical Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#1e293b_1px,transparent_1px),linear-gradient(to_bottom,#1e293b_1px,transparent_1px)] bg-[size:50px_50px] opacity-20" />
            
            <div className="absolute inset-0 transition-all duration-1000 rotate-x-[55deg] scale-125 translate-y-[15%]">
              {/* Connection Lines */}
              <svg className="absolute inset-0 w-full h-full opacity-30">
                <path d="M 25 30 L 45 50 L 75 25" stroke="#E23653" fill="none" strokeWidth="2" strokeDasharray="10,5" className="animate-[dash_30s_linear_infinite]" />
              </svg>

              {ROHTAK_LOCATIONS.map((loc) => (
                <div
                  key={loc.id}
                  style={{ left: `${loc.x}%`, top: `${loc.y}%` }}
                  className="absolute -translate-x-1/2 -translate-y-1/2 group/node"
                >
                  <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-[1px] h-20 bg-gradient-to-t from-primary/60 to-transparent opacity-50" />
                  
                  <div className={cn(
                    "relative p-3 rounded-2xl shadow-2xl transition-all duration-500 hover:scale-125 cursor-pointer border backdrop-blur-md -translate-y-20",
                    loc.status === "critical" 
                      ? "bg-accent/40 border-accent animate-bounce ring-4 ring-accent/20" 
                      : "bg-white/10 border-white/20 hover:bg-white/20"
                  )}>
                    {loc.type === "hospital" ? (
                      <Hospital className={cn("h-6 w-6", loc.status === "critical" ? "text-accent" : "text-primary")} />
                    ) : (
                      <User className="h-6 w-6 text-blue-400" />
                    )}
                    
                    {/* Perspective Shadow */}
                    <div className="absolute top-[100%] left-1/2 -translate-x-1/2 translate-y-16 w-10 h-3 bg-black/60 blur-md rounded-full -z-10" />

                    {/* Node Hover Details */}
                    <div className="absolute -top-20 left-1/2 -translate-x-1/2 opacity-0 group-hover/node:opacity-100 transition-all duration-300 pointer-events-none min-w-[200px] z-50">
                      <div className="bg-slate-900 border border-white/10 p-3 rounded-2xl shadow-2xl">
                        <p className="font-bold text-xs text-white mb-1">{loc.name}</p>
                        <p className="text-[10px] text-accent font-bold uppercase mb-2">{loc.sector}</p>
                        <p className="text-[9px] text-muted-foreground leading-tight italic">"{loc.details}"</p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* HUD Elements */}
        <div className="absolute top-6 left-6 space-y-2">
          <div className="flex items-center gap-2 bg-slate-950/60 backdrop-blur-md px-3 py-1.5 rounded-xl border border-white/10 text-[9px] text-white font-bold tracking-widest">
            <Layers className="h-3.5 w-3.5 text-accent" />
            HARYANA DISTRICT GRID: DISTRICT_ID_76
          </div>
        </div>

        <div className="absolute bottom-6 left-6">
          <div className="bg-slate-950/60 backdrop-blur-md p-4 rounded-3xl border border-white/10 flex items-center gap-6">
             <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-primary" />
                <span className="text-[8px] text-white font-bold uppercase">Med Node</span>
             </div>
             <div className="flex items-center gap-2">
                <div className="h-2 w-2 rounded-full bg-accent animate-pulse" />
                <span className="text-[8px] text-white font-bold uppercase">Critical</span>
             </div>
          </div>
        </div>
      </Card>

      <style jsx global>{`
        @keyframes dash {
          to { stroke-dashoffset: -1000; }
        }
        .perspective-[1500px] { perspective: 1500px; }
        .rotate-x-[55deg] { transform: rotateX(55deg); }
      `}</style>
    </div>
  );
}
