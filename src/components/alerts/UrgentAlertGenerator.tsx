
"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Sparkles, Megaphone, Loader2, Send } from "lucide-react";
import { generateCriticalBloodShortageAlert } from "@/ai/flows/critical-blood-shortage-alert-generation";
import { useToast } from "@/hooks/use-toast";

export function UrgentAlertGenerator() {
  const [loading, setLoading] = useState(false);
  const [isDispatching, setIsDispatching] = useState(false);
  const [result, setResult] = useState("");
  const { toast } = useToast();

  const handleGenerate = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    
    try {
      const output = await generateCriticalBloodShortageAlert({
        donorName: formData.get("donorName") as string,
        bloodType: formData.get("bloodType") as string,
        urgencyLevel: formData.get("urgency") as string,
        bloodBankName: "Regional Blood Center",
        callToAction: "Please visit the nearest center or schedule a pickup today."
      });
      setResult(output.alertMessage);
      toast({
        title: "Alert Prepared",
        description: "AI has drafted the urgent notification.",
      });
    } catch (error) {
      toast({
        title: "Error",
        description: "Failed to generate alert. Please try again.",
        variant: "destructive"
      });
    } finally {
      setLoading(false);
    }
  };

  const handleDispatch = () => {
    setIsDispatching(true);
    // Simulate real SMS/Email dispatch
    setTimeout(() => {
      toast({
        title: "Alert Dispatched",
        description: "Notification sent to regional donor network via SMS & Email.",
      });
      setIsDispatching(false);
      setResult("");
    }, 1500);
  };

  return (
    <Card className="border-accent/20 bg-accent/5">
      <CardHeader>
        <div className="flex items-center gap-2">
          <Sparkles className="h-5 w-5 text-accent" />
          <CardTitle>AI Alert Dispatcher</CardTitle>
        </div>
        <CardDescription>
          Generate urgent personalized messages for regional shortages.
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleGenerate} className="space-y-4">
          <div className="grid grid-cols-2 gap-4">
            <div className="space-y-2">
              <Label htmlFor="donorName">Target Area/Name</Label>
              <Input id="donorName" name="donorName" placeholder="e.g. South Delhi" required />
            </div>
            <div className="space-y-2">
              <Label htmlFor="bloodType">Blood Type</Label>
              <Select name="bloodType" defaultValue="O-">
                <SelectTrigger>
                  <SelectValue placeholder="Select type" />
                </SelectTrigger>
                <SelectContent>
                  {["A+", "A-", "B+", "B-", "AB+", "AB-", "O+", "O-"].map(t => (
                    <SelectItem key={t} value={t}>{t}</SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="space-y-2">
            <Label htmlFor="urgency">Urgency Level</Label>
            <Select name="urgency" defaultValue="Critical">
              <SelectTrigger>
                <SelectValue placeholder="Select urgency" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="Critical">Critical (Immediate Action)</SelectItem>
                <SelectItem value="Urgent">Urgent (Within 24h)</SelectItem>
                <SelectItem value="Moderate">Moderate (This week)</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <Button type="submit" className="w-full bg-accent hover:bg-accent/90" disabled={loading}>
            {loading ? <Loader2 className="animate-spin mr-2" /> : <Megaphone className="mr-2 h-4 w-4" />}
            Draft AI Alert
          </Button>
        </form>

        {result && (
          <div className="mt-6 p-4 bg-white rounded-lg border border-accent/20 animate-in fade-in slide-in-from-bottom-2">
            <h4 className="text-xs font-bold text-accent uppercase tracking-widest mb-2">Message Preview</h4>
            <p className="text-sm italic text-muted-foreground leading-relaxed">"{result}"</p>
            <Button 
              onClick={handleDispatch}
              disabled={isDispatching}
              className="mt-4 w-full bg-primary font-bold text-xs"
            >
              {isDispatching ? <Loader2 className="animate-spin mr-2 h-3 w-3" /> : <Send className="mr-2 h-3 w-3" />}
              Dispatch Now
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}
