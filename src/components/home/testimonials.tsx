"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Star, Quote } from "lucide-react";

export function Testimonials() {
  const t = useTranslations("testimonials");

  const items = t.raw("items") as Array<{
    quote: string;
    name: string;
    location: string;
    company: string;
    rating: number;
  }>;

  return (
    <section className="py-24 relative section-alt">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12"
        >
          <p className="section-label mb-3">04 — {t("sectionLabel")}</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            {t("sectionTitle")}
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {items.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="relative overflow-hidden rounded-xl card-premium p-6 card-hover"
            >
              {/* Left orange accent */}
              <div className="absolute top-0 bottom-0 start-0 w-1 bg-orange" />

              <Quote className="h-8 w-8 text-orange/20 mb-4" />

              <p className="text-sm leading-relaxed text-muted-foreground mb-6">
                &ldquo;{item.quote}&rdquo;
              </p>

              <div className="flex items-center gap-1 mb-3">
                {Array.from({ length: item.rating }).map((_, j) => (
                  <Star
                    key={j}
                    className="h-3.5 w-3.5 fill-orange text-orange"
                  />
                ))}
              </div>

              <div>
                <p className="font-bold text-sm">{item.name}</p>
                <p className="text-xs text-muted-foreground">{item.location}</p>
                {item.company && (
                  <p className="text-xs text-orange mt-0.5">{item.company}</p>
                )}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
