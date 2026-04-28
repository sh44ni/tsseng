"use client";

import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Search } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const chats = [
  { id: "sess_001", ip: "192.168.x.x", started: "2026-04-28 10:23", messages: 6, preview: "How much does solar cost?", duration: "4m 12s" },
  { id: "sess_002", ip: "10.0.x.x", started: "2026-04-28 08:15", messages: 4, preview: "Generator size for factory", duration: "2m 45s" },
  { id: "sess_003", ip: "172.16.x.x", started: "2026-04-27 16:45", messages: 8, preview: "AC maintenance for 5 units", duration: "6m 30s" },
  { id: "sess_004", ip: "192.168.x.x", started: "2026-04-27 12:10", messages: 3, preview: "Do you service Jamshoro?", duration: "1m 55s" },
  { id: "sess_005", ip: "10.0.x.x", started: "2026-04-26 09:30", messages: 5, preview: "Net metering setup help", duration: "3m 20s" },
];

export default function ChatsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">AI Chat Logs</h1>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Total Conversations", value: "89" },
          { label: "Avg Messages/Chat", value: "5.2" },
          { label: "Most Common Topic", value: "Solar Pricing" },
        ].map((stat, i) => (
          <div key={i} className="rounded-lg border border-white/10 bg-card p-4">
            <p className="text-xs text-muted-foreground uppercase tracking-wider">{stat.label}</p>
            <p className="text-xl font-bold mt-1">{stat.value}</p>
          </div>
        ))}
      </div>

      <div className="relative max-w-sm">
        <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
        <Input placeholder="Search conversations..." className="ps-9 bg-white/5 border-white/10" />
      </div>

      <div className="rounded-lg border border-white/10 bg-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-white/10 hover:bg-transparent">
              <TableHead>Session ID</TableHead>
              <TableHead>Visitor IP</TableHead>
              <TableHead>Started</TableHead>
              <TableHead>Messages</TableHead>
              <TableHead>Last Message</TableHead>
              <TableHead>Duration</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {chats.map((c) => (
              <TableRow key={c.id} className="border-white/5 cursor-pointer hover:bg-white/5">
                <TableCell className="font-mono text-xs text-orange">{c.id}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{c.ip}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{c.started}</TableCell>
                <TableCell><Badge variant="secondary" className="bg-white/5 text-xs">{c.messages}</Badge></TableCell>
                <TableCell className="text-sm text-muted-foreground max-w-[200px] truncate">{c.preview}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{c.duration}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
