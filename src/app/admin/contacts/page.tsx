"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Search, Download } from "lucide-react";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const contacts = [
  { id: 1, name: "Ali Hassan", email: "ali@example.com", phone: "+92-300-1234567", service: "Solar", message: "Looking for 10KW solar system for my house in Qasimabad...", date: "2026-04-28", status: "new" },
  { id: 2, name: "Fatima Khan", email: "fatima@example.com", phone: "+92-321-9876543", service: "HVAC", message: "Need central AC for our new office building...", date: "2026-04-27", status: "read" },
  { id: 3, name: "Rizwan Ahmed", email: "rizwan@corp.pk", phone: "+92-333-5551234", service: "Generator", message: "500 KVA generator quote needed for textile factory...", date: "2026-04-26", status: "replied" },
  { id: 4, name: "Sarah Baloch", email: "sarah@gmail.com", phone: "+92-345-7778899", service: "Solar", message: "Interested in net metering setup for my house...", date: "2026-04-25", status: "new" },
  { id: 5, name: "Kamran Soomro", email: "kamran@biz.com", phone: "+92-312-4445566", service: "Electrical", message: "Complete electrical works for new plaza construction...", date: "2026-04-24", status: "read" },
];

const statusColors: Record<string, string> = {
  new: "bg-orange/10 text-orange border-orange/20",
  read: "bg-blue-500/10 text-blue-400 border-blue-500/20",
  replied: "bg-green-500/10 text-green-400 border-green-500/20",
};

export default function ContactsPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold">Contact Submissions</h1>
        <Button variant="outline" size="sm" className="gap-2 border-white/10">
          <Download className="h-3.5 w-3.5" /> Export CSV
        </Button>
      </div>

      <div className="flex gap-3">
        <div className="relative flex-1 max-w-sm">
          <Search className="absolute start-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
          <Input placeholder="Search contacts..." className="ps-9 bg-white/5 border-white/10" />
        </div>
      </div>

      <div className="rounded-lg border border-white/10 bg-card overflow-hidden">
        <Table>
          <TableHeader>
            <TableRow className="border-white/10 hover:bg-transparent">
              <TableHead>Name</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone</TableHead>
              <TableHead>Service</TableHead>
              <TableHead>Message</TableHead>
              <TableHead>Date</TableHead>
              <TableHead>Status</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {contacts.map((c) => (
              <TableRow key={c.id} className="border-white/5 cursor-pointer hover:bg-white/5">
                <TableCell className="font-medium text-sm">{c.name}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{c.email}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{c.phone}</TableCell>
                <TableCell><Badge variant="secondary" className="bg-orange/10 text-orange border-orange/20 text-[10px]">{c.service}</Badge></TableCell>
                <TableCell className="text-sm text-muted-foreground max-w-[200px] truncate">{c.message}</TableCell>
                <TableCell className="text-sm text-muted-foreground">{c.date}</TableCell>
                <TableCell><Badge variant="secondary" className={`text-[10px] uppercase ${statusColors[c.status]}`}>{c.status}</Badge></TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
