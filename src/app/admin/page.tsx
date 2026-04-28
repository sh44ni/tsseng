"use client";

import { Users, MessageSquare, Mail, Eye, TrendingUp, Clock } from "lucide-react";

const stats = [
  { label: "Total Visitors", value: "1,247", icon: Eye, change: "+12%" },
  { label: "Contact Submissions", value: "23", icon: Mail, change: "+5" },
  { label: "Chat Conversations", value: "89", icon: MessageSquare, change: "+18" },
  { label: "Avg. Session", value: "2m 34s", icon: Clock, change: "+8%" },
];

export default function AdminDashboard() {
  const now = new Date();
  
  return (
    <div className="space-y-8">
      {/* Welcome */}
      <div>
        <h1 className="text-2xl font-bold">Welcome back, Admin</h1>
        <p className="text-sm text-muted-foreground mt-1">
          {now.toLocaleDateString("en-US", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}
        </p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        {stats.map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="rounded-lg border border-white/10 bg-card p-5">
              <div className="flex items-center justify-between mb-3">
                <Icon className="h-5 w-5 text-orange" />
                <span className="text-xs font-medium text-green-400 bg-green-400/10 px-2 py-0.5 rounded-full">{stat.change}</span>
              </div>
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-muted-foreground mt-1 uppercase tracking-wider">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Recent activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-lg border border-white/10 bg-card p-6">
          <h2 className="text-sm font-bold uppercase tracking-wider mb-4">Recent Contact Submissions</h2>
          <div className="space-y-3">
            {[
              { name: "Ali Hassan", service: "Solar", time: "2 hours ago" },
              { name: "Fatima Khan", service: "HVAC", time: "5 hours ago" },
              { name: "Rizwan Ahmed", service: "Generator", time: "1 day ago" },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                <div>
                  <p className="text-sm font-medium">{item.name}</p>
                  <p className="text-xs text-muted-foreground">{item.service}</p>
                </div>
                <span className="text-xs text-muted-foreground">{item.time}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-card p-6">
          <h2 className="text-sm font-bold uppercase tracking-wider mb-4">Recent Chat Conversations</h2>
          <div className="space-y-3">
            {[
              { preview: "How much does solar cost?", msgs: 6, time: "1 hour ago" },
              { preview: "Generator size for factory", msgs: 4, time: "3 hours ago" },
              { preview: "AC maintenance inquiry", msgs: 3, time: "6 hours ago" },
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between py-2 border-b border-white/5 last:border-0">
                <div>
                  <p className="text-sm font-medium">{item.preview}</p>
                  <p className="text-xs text-muted-foreground">{item.msgs} messages</p>
                </div>
                <span className="text-xs text-muted-foreground">{item.time}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
