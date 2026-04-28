"use client";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Separator } from "@/components/ui/separator";
import { Save } from "lucide-react";

export default function SettingsPage() {
  return (
    <div className="space-y-8 max-w-2xl">
      <h1 className="text-2xl font-bold">Settings</h1>

      {/* Password */}
      <div className="rounded-lg border border-white/10 bg-card p-6 space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-wider">Change Admin Password</h2>
        <Input type="password" placeholder="Current password" className="bg-white/5 border-white/10" />
        <Input type="password" placeholder="New password" className="bg-white/5 border-white/10" />
        <Input type="password" placeholder="Confirm new password" className="bg-white/5 border-white/10" />
        <Button className="bg-orange hover:bg-orange-dark text-white gap-2"><Save className="h-3.5 w-3.5" /> Save Password</Button>
      </div>

      <Separator className="bg-white/10" />

      {/* Chatbot Config */}
      <div className="rounded-lg border border-white/10 bg-card p-6 space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-wider">Chatbot Configuration</h2>
        <div>
          <label className="text-xs text-muted-foreground mb-1 block">System Prompt</label>
          <Textarea rows={4} defaultValue="You are TSS Assistant, the helpful AI representative of TSS Engineering..." className="bg-white/5 border-white/10" />
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Model</label>
            <Input defaultValue="llama-3.1-8b-instant" className="bg-white/5 border-white/10" />
          </div>
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Temperature</label>
            <Input type="number" step="0.1" defaultValue="0.7" className="bg-white/5 border-white/10" />
          </div>
        </div>
        <Button className="bg-orange hover:bg-orange-dark text-white gap-2"><Save className="h-3.5 w-3.5" /> Save Chatbot Config</Button>
      </div>

      <Separator className="bg-white/10" />

      {/* Site Config */}
      <div className="rounded-lg border border-white/10 bg-card p-6 space-y-4">
        <h2 className="text-sm font-bold uppercase tracking-wider">Site Configuration</h2>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Site Name</label>
            <Input defaultValue="TSS Engineering" className="bg-white/5 border-white/10" />
          </div>
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Tagline</label>
            <Input defaultValue="First Is Trust" className="bg-white/5 border-white/10" />
          </div>
        </div>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Contact Email</label>
            <Input defaultValue="info@tss-eng.com" className="bg-white/5 border-white/10" />
          </div>
          <div>
            <label className="text-xs text-muted-foreground mb-1 block">Phone</label>
            <Input defaultValue="+92-327-2196629" className="bg-white/5 border-white/10" />
          </div>
        </div>
        <div>
          <label className="text-xs text-muted-foreground mb-1 block">Address</label>
          <Input defaultValue="Hyderabad, Sindh, Pakistan" className="bg-white/5 border-white/10" />
        </div>
        <Button className="bg-orange hover:bg-orange-dark text-white gap-2"><Save className="h-3.5 w-3.5" /> Save Site Config</Button>
      </div>
    </div>
  );
}
