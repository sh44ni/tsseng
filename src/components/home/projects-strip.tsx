"use client";

import { useTranslations } from "next-intl";
import { motion, useMotionValue, useTransform } from "framer-motion";
import { Link } from "@/i18n/routing";
import { ArrowRight, MapPin } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useRef, useState } from "react";

/* Project-specific images that actually match the categories */
const projectImages = [
  "https://images.unsplash.com/photo-1509391366360-2e959784a276?w=600&h=400&fit=crop", // Solar farm
  "https://images.unsplash.com/photo-1585771724684-38269d6639fd?w=600&h=400&fit=crop", // HVAC / ventilation
  "https://images.unsplash.com/photo-1621905252507-b35492cc74b4?w=600&h=400&fit=crop", // Industrial generator
  "https://images.unsplash.com/photo-1508514177221-188b1cf16e9d?w=600&h=400&fit=crop", // Solar panels rooftop
  "https://images.unsplash.com/photo-1581094794329-c8112a89af12?w=600&h=400&fit=crop", // AC / Climate control
  "https://images.unsplash.com/photo-1473341304170-971dccb5ac1e?w=600&h=400&fit=crop", // Power/electrical
];

export function ProjectsStrip() {
  const t = useTranslations("recentProjects");
  const scrollRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const projects = t.raw("projects") as Array<{
    name: string;
    location: string;
    category: string;
  }>;

  const checkScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    setCanScrollLeft(el.scrollLeft > 10);
    setCanScrollRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 10);
  };

  const scroll = (direction: "left" | "right") => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollBy({ left: direction === "left" ? -320 : 320, behavior: "smooth" });
  };

  return (
    <section className="py-24 relative bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="flex items-end justify-between mb-12"
        >
          <div>
            <p className="section-label mb-3">03 — {t("sectionLabel")}</p>
            <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
              {t("sectionTitle")}
            </h2>
          </div>
          <div className="hidden sm:flex items-center gap-3">
            {/* Scroll arrows */}
            <div className="flex gap-1.5">
              <button
                onClick={() => scroll("left")}
                disabled={!canScrollLeft}
                className="h-9 w-9 rounded-full border border-border flex items-center justify-center hover:bg-accent disabled:opacity-30 transition-all"
                aria-label="Scroll left"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M15 18l-6-6 6-6" />
                </svg>
              </button>
              <button
                onClick={() => scroll("right")}
                disabled={!canScrollRight}
                className="h-9 w-9 rounded-full border border-border flex items-center justify-center hover:bg-accent disabled:opacity-30 transition-all"
                aria-label="Scroll right"
              >
                <svg viewBox="0 0 24 24" className="h-4 w-4 fill-none stroke-current" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M9 18l6-6-6-6" />
                </svg>
              </button>
            </div>
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 text-sm font-semibold text-orange hover:underline underline-offset-4"
            >
              {t("viewAll")}
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </motion.div>

        {/* Horizontal scroll — no visible scrollbar */}
        <div
          ref={scrollRef}
          onScroll={checkScroll}
          className="flex gap-5 overflow-x-auto pb-2 -mx-4 px-4 scrollbar-hide snap-x snap-mandatory"
        >
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.08, duration: 0.5 }}
              className="shrink-0 w-72 sm:w-80 snap-start"
            >
              <div className="group relative overflow-hidden rounded-xl card-premium card-hover">
                <div className="aspect-[3/2] overflow-hidden">
                  <img
                    src={projectImages[i]}
                    alt={project.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  {/* Category badge overlay */}
                  <div className="absolute top-3 start-3">
                    <Badge className="bg-white/90 text-foreground border-0 text-[10px] uppercase tracking-wider font-semibold shadow-sm backdrop-blur-sm">
                      {project.category}
                    </Badge>
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="font-bold text-sm mb-1">{project.name}</h3>
                  <p className="text-xs text-muted-foreground flex items-center gap-1">
                    <MapPin className="h-3 w-3" />
                    {project.location}
                  </p>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="sm:hidden mt-6 text-center">
          <Link
            href="/projects"
            className="inline-flex items-center gap-1 text-sm font-semibold text-orange hover:underline underline-offset-4"
          >
            {t("viewAll")}
            <ArrowRight className="h-3.5 w-3.5" />
          </Link>
        </div>
      </div>
    </section>
  );
}
