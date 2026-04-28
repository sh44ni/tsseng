"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Link } from "@/i18n/routing";
import { Sun, Wind, Zap, ArrowRight, Shield, CheckCircle } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function ServicesGrid() {
  const t = useTranslations("services");

  const services = [
    {
      key: "solar",
      icon: Sun,
      span: "sm:col-span-2 sm:row-span-2",
      large: true,
    },
    {
      key: "hvac",
      icon: Wind,
      span: "",
      large: false,
    },
    {
      key: "generators",
      icon: Zap,
      span: "",
      large: false,
    },
  ];

  return (
    <section className="py-28 relative bg-background">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Section header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={fadeUp}
          className="mb-14"
        >
          <p className="section-label mb-3">01 — {t("sectionLabel")}</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight">
            {t("sectionTitle")}
          </h2>
        </motion.div>

        {/* Bento grid — 3 service cards */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
          {services.map((service, i) => {
            const Icon = service.icon;
            return (
              <motion.div
                key={service.key}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, margin: "-50px" }}
                variants={fadeUp}
                transition={{ delay: i * 0.1 }}
                className={`${service.span} group relative overflow-hidden rounded-xl card-premium p-6 sm:p-8 card-hover`}
              >
                {/* Orange top accent */}
                <div className="absolute top-0 inset-x-0 h-1 bg-gradient-to-r from-orange to-orange-light" />

                <div className={`flex flex-col ${service.large ? "gap-6" : "gap-4"}`}>
                  <div className={`${service.large ? "h-14 w-14" : "h-12 w-12"} flex items-center justify-center rounded-xl bg-orange/10`}>
                    <Icon className={`${service.large ? "h-7 w-7" : "h-6 w-6"} text-orange`} />
                  </div>

                  <div>
                    <h3 className={`font-bold tracking-tight mb-2 ${service.large ? "text-2xl" : "text-lg"}`}>
                      {t(`${service.key}.title`)}
                    </h3>
                    <p className={`text-muted-foreground leading-relaxed ${service.large ? "text-base" : "text-sm"}`}>
                      {t(`${service.key}.description`)}
                    </p>
                  </div>

                  {service.large && (
                    <div className="grid grid-cols-2 gap-2 mt-2">
                      {(t.raw(`${service.key}.features`) as string[]).map(
                        (feature: string, j: number) => (
                          <span
                            key={j}
                            className="text-xs font-medium px-3 py-1.5 rounded-md bg-orange/5 border border-orange/15 text-foreground/70"
                          >
                            {feature}
                          </span>
                        )
                      )}
                    </div>
                  )}

                  <Link
                    href="/services"
                    className="inline-flex items-center gap-1 text-sm font-semibold text-orange hover:underline underline-offset-4 mt-auto"
                  >
                    {t("learnMore")}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Trust banner — full-width, integrated, not a disconnected card */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mt-8 rounded-xl overflow-hidden"
          style={{ background: "oklch(0.12 0.03 240)" }}
        >
          <div className="flex flex-col sm:flex-row items-center justify-between gap-6 px-8 py-6">
            <div className="flex items-center gap-4">
              <Shield className="h-10 w-10 text-orange shrink-0" />
              <div>
                <p className="text-lg font-bold text-white uppercase tracking-wider">
                  First Is Trust
                </p>
                <div className="flex flex-wrap items-center gap-x-4 gap-y-1 mt-1">
                  {["PEC Registered", "ISO 9001:2015", "AEDB Certified"].map((cert, i) => (
                    <span key={i} className="text-xs text-white/50 flex items-center gap-1">
                      <CheckCircle className="h-3 w-3 text-orange" />
                      {cert}
                    </span>
                  ))}
                </div>
              </div>
            </div>
            <Link href="/contact">
              <button className="bg-orange hover:bg-orange-dark text-white font-semibold uppercase text-xs tracking-wider px-6 py-3 rounded-lg transition-colors whitespace-nowrap">
                Get a Free Quote
              </button>
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
