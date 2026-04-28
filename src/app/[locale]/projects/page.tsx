"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { useState } from "react";
import { Tabs, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Badge } from "@/components/ui/badge";
import { MapPin } from "lucide-react";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from "@/components/ui/dialog";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const imgs = [
  "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1497440001374-f26997328c1b?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1560472355-536de3962603?w=800&h=600&fit=crop",
  "https://images.unsplash.com/photo-1611365892117-00ac318e46f6?w=800&h=600&fit=crop",
];

const projects = [
  { name: "Hari Pura Solar Farm", loc: "Hyderabad", cat: "Solar", img: 0, desc: "25KW commercial solar for agricultural facility." },
  { name: "City Mall HVAC", loc: "Latifabad", cat: "HVAC", img: 1, desc: "Central AC for 50,000 sq ft mall." },
  { name: "Textile Generator", loc: "SITE Area", cat: "Generator", img: 2, desc: "500 KVA diesel generator with ATS." },
  { name: "Govt Office Solar", loc: "Qasimabad", cat: "Solar", img: 3, desc: "10KW grid-tied with net metering." },
  { name: "Hospital Central AC", loc: "Hyderabad", cat: "HVAC", img: 4, desc: "VRV system for 200-bed hospital." },
  { name: "Society Backup Gen", loc: "Latifabad", cat: "Generator", img: 5, desc: "200 KVA standby generator." },
  { name: "Warehouse Solar", loc: "Jamshoro", cat: "Solar", img: 6, desc: "50KW rooftop solar with batteries." },
  { name: "Restaurant HVAC", loc: "Saddar", cat: "HVAC", img: 7, desc: "Split AC replacement." },
  { name: "Industrial Generator", loc: "SITE Area", cat: "Generator", img: 8, desc: "1000 KVA gas generator." },
];

type Project = typeof projects[0];

export default function ProjectsPage() {
  const t = useTranslations("projects");
  const [filter, setFilter] = useState("All");
  const [sel, setSel] = useState<Project | null>(null);
  const list = filter === "All" ? projects : projects.filter((p) => p.cat === filter);

  return (
    <div className="pt-24 pb-16">
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <p className="section-label mb-4">{t("sectionLabel")}</p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-8">{t("sectionTitle")}</h1>
          </motion.div>
          <Tabs value={filter} onValueChange={setFilter} className="mb-8">
            <TabsList className="bg-white/5 border border-white/10">
              <TabsTrigger value="All">{t("filterAll")}</TabsTrigger>
              <TabsTrigger value="Solar">{t("filterSolar")}</TabsTrigger>
              <TabsTrigger value="HVAC">{t("filterHVAC")}</TabsTrigger>
              <TabsTrigger value="Generator">{t("filterGenerators")}</TabsTrigger>
            </TabsList>
          </Tabs>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {list.map((p, i) => (
              <motion.div key={p.name} initial="hidden" animate="visible" variants={fadeUp} transition={{ delay: i * 0.05 }} onClick={() => setSel(p)} className="group cursor-pointer rounded-lg overflow-hidden border border-white/10 bg-card card-hover">
                <div className="aspect-[4/3] overflow-hidden">
                  <img src={imgs[p.img]} alt={p.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
                </div>
                <div className="p-4">
                  <Badge variant="secondary" className="mb-2 bg-orange/10 text-orange border-orange/20 text-[10px] uppercase tracking-wider">{p.cat}</Badge>
                  <h3 className="font-bold text-sm mb-1">{p.name}</h3>
                  <p className="text-xs text-muted-foreground flex items-center gap-1"><MapPin className="h-3 w-3" />{p.loc}</p>
                </div>
              </motion.div>
            ))}
          </div>
          <Dialog open={!!sel} onOpenChange={() => setSel(null)}>
            <DialogContent className="max-w-lg bg-card border-white/10">
              {sel && (<>
                <div className="aspect-video overflow-hidden rounded-lg mb-4">
                  <img src={imgs[sel.img]} alt={sel.name} className="w-full h-full object-cover" />
                </div>
                <DialogHeader>
                  <Badge className="w-fit mb-2 bg-orange/10 text-orange border-orange/20 text-[10px] uppercase tracking-wider">{sel.cat}</Badge>
                  <DialogTitle>{sel.name}</DialogTitle>
                  <DialogDescription><MapPin className="h-3 w-3 inline" /> {sel.loc}</DialogDescription>
                </DialogHeader>
                <p className="text-sm text-muted-foreground">{sel.desc}</p>
              </>)}
            </DialogContent>
          </Dialog>
        </div>
      </section>
    </div>
  );
}
