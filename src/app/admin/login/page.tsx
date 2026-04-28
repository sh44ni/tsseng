"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Shield } from "lucide-react";

export default function AdminLoginPage() {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const router = useRouter();

  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    const res = await fetch("/api/admin/login", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      router.push("/admin");
      router.refresh();
    } else {
      setError("Invalid password");
    }
  };

  return (
    <html lang="en" className="dark">
      <body className="min-h-screen bg-navy flex items-center justify-center font-sans antialiased">
        <div className="w-full max-w-sm mx-auto p-8">
          <div className="text-center mb-8">
            <div className="h-16 w-16 rounded-xl bg-orange/10 flex items-center justify-center mx-auto mb-4">
              <Shield className="h-8 w-8 text-orange" />
            </div>
            <h1 className="text-xl font-bold text-white">Admin Panel</h1>
            <p className="text-sm text-white/50 mt-1">TSS Engineering</p>
          </div>
          <form onSubmit={handleLogin} className="space-y-4">
            <Input
              type="password"
              value={password}
              onChange={(e) => { setPassword(e.target.value); setError(""); }}
              placeholder="Enter admin password"
              className="bg-white/5 border-white/10 text-white"
            />
            {error && <p className="text-xs text-red-400">{error}</p>}
            <Button type="submit" className="w-full bg-orange hover:bg-orange-dark text-white font-semibold">
              Login
            </Button>
          </form>
        </div>
      </body>
    </html>
  );
}
