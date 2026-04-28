"use client";

import { Eye, Users, Monitor, Smartphone, Tablet } from "lucide-react";

export default function AnalyticsPage() {
  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold">Analytics</h1>

      {/* Real-time */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {[
          { label: "Active Users Now", value: "4", icon: Users },
          { label: "Page Views Today", value: "312", icon: Eye },
          { label: "Unique Visitors Today", value: "187", icon: Eye },
        ].map((stat, i) => {
          const Icon = stat.icon;
          return (
            <div key={i} className="rounded-lg border border-white/10 bg-card p-5">
              <Icon className="h-5 w-5 text-orange mb-2" />
              <p className="text-2xl font-bold">{stat.value}</p>
              <p className="text-xs text-muted-foreground uppercase tracking-wider mt-1">{stat.label}</p>
            </div>
          );
        })}
      </div>

      {/* Top Pages & Device Breakdown */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="rounded-lg border border-white/10 bg-card p-6">
          <h2 className="text-sm font-bold uppercase tracking-wider mb-4">Top Pages</h2>
          <div className="space-y-3">
            {[
              { page: "/", views: 890, pct: 100 },
              { page: "/services", views: 456, pct: 51 },
              { page: "/contact", views: 312, pct: 35 },
              { page: "/projects", views: 234, pct: 26 },
              { page: "/about", views: 178, pct: 20 },
            ].map((item, i) => (
              <div key={i} className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span className="font-medium">{item.page}</span>
                  <span className="text-muted-foreground">{item.views} views</span>
                </div>
                <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                  <div className="h-full bg-orange rounded-full" style={{ width: `${item.pct}%` }} />
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-lg border border-white/10 bg-card p-6">
          <h2 className="text-sm font-bold uppercase tracking-wider mb-4">Device Breakdown</h2>
          <div className="space-y-4">
            {[
              { device: "Desktop", icon: Monitor, pct: 45, color: "bg-orange" },
              { device: "Mobile", icon: Smartphone, pct: 48, color: "bg-blue-400" },
              { device: "Tablet", icon: Tablet, pct: 7, color: "bg-green-400" },
            ].map((item, i) => {
              const Icon = item.icon;
              return (
                <div key={i} className="flex items-center gap-4">
                  <Icon className="h-5 w-5 text-muted-foreground shrink-0" />
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between text-sm">
                      <span>{item.device}</span>
                      <span className="text-muted-foreground">{item.pct}%</span>
                    </div>
                    <div className="h-1.5 bg-white/5 rounded-full overflow-hidden">
                      <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.pct}%` }} />
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
