"use client";

import { useTranslations } from "next-intl";
import { motion, useInView } from "framer-motion";
import { useRef, useEffect, useState } from "react";
import { Calendar, FolderCheck, Users, Headset } from "lucide-react";

function AnimatedCounter({ target, suffix = "" }: { target: number; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLSpanElement>(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const duration = 2000;
    const stepTime = duration / target;
    const timer = setInterval(() => {
      start += 1;
      setCount(start);
      if (start >= target) clearInterval(timer);
    }, stepTime);
    return () => clearInterval(timer);
  }, [isInView, target]);

  return (
    <span ref={ref}>
      {count}
      {suffix}
    </span>
  );
}

export function StatsSection() {
  const t = useTranslations("whyChoose");

  const stats = [
    { icon: Calendar, value: 12, suffix: "+", label: t("years.label") },
    { icon: FolderCheck, value: 150, suffix: "+", label: t("projects.label") },
    { icon: Users, value: 25, suffix: "+", label: t("engineers.label") },
    { icon: Headset, value: 24, suffix: "/7", label: t("support.label") },
  ];

  return (
    <section className="py-24 relative section-dark">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="section-label mb-3">02 — {t("sectionLabel")}</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {t("sectionTitle")}
          </h2>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((stat, i) => {
            const Icon = stat.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="relative overflow-hidden rounded-xl card-dark p-6 text-center card-hover"
              >
                <div className="absolute top-0 inset-x-0 h-1 bg-orange" />
                <Icon className="h-8 w-8 text-orange mx-auto mb-3" />
                <p className="text-3xl sm:text-4xl font-bold text-orange">
                  <AnimatedCounter target={stat.value} suffix={stat.suffix} />
                </p>
                <p className="text-xs font-medium uppercase tracking-wider text-white/50 mt-2">
                  {stat.label}
                </p>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
