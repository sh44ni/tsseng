"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Sun, Wind, Zap, Wrench, Building, Camera, Settings, FileCheck, ArrowRight } from "lucide-react";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Link } from "@/i18n/routing";
import { Button } from "@/components/ui/button";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const mainServices = [
  { key: "solar", icon: Sun, color: "from-yellow-500/20 to-orange/20" },
  { key: "hvac", icon: Wind, color: "from-blue-500/20 to-cyan-500/20" },
  { key: "generators", icon: Zap, color: "from-orange/20 to-red-500/20" },
];

const additionalServices = [
  { key: "electrical", icon: Wrench },
  { key: "mep", icon: Building },
  { key: "cctv", icon: Camera },
  { key: "motorWinding", icon: Settings },
  { key: "amc", icon: FileCheck },
];

const solarFaqs = [
  { q: "How much does a solar system cost in Pakistan?", a: "A residential solar system typically ranges from PKR 350,000 for a 3KW system to PKR 1,500,000+ for a 10KW+ system, depending on panel quality, inverter type, and installation complexity. Contact us for a free site assessment and custom quote." },
  { q: "What is net metering and how does it work?", a: "Net metering allows you to sell excess solar electricity back to HESCO (the local utility). When your panels produce more power than you use, the excess flows to the grid and your meter runs backward, giving you credits on your bill." },
  { q: "How long do solar panels last?", a: "Quality solar panels have a 25-30 year performance warranty, with most panels retaining 80%+ efficiency after 25 years. Inverters typically last 10-15 years. We use Tier-1 panels from trusted manufacturers." },
  { q: "Do solar panels work during cloudy days?", a: "Yes! Solar panels still produce electricity on cloudy days, though at reduced capacity (typically 10-25% of full output). In Hyderabad, we receive 300+ sunny days per year, making solar an excellent investment." },
];

export default function ServicesPage() {
  const t = useTranslations("services");

  return (
    <div className="pt-24 pb-16">
      {/* Header */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <p className="section-label mb-4">{t("sectionLabel")}</p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">
              {t("sectionTitle")}
            </h1>
            <p className="text-lg text-muted-foreground max-w-2xl">
              Comprehensive engineering solutions tailored to Hyderabad&apos;s unique climate and energy needs.
            </p>
          </motion.div>
        </div>
      </section>

      {/* Main Services */}
      {mainServices.map((service, i) => {
        const Icon = service.icon;
        return (
          <section key={service.key} className={`py-16 ${i % 2 === 1 ? "section-alt" : ""}`}>
            <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
              <motion.div
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center"
              >
                <div className={i % 2 === 1 ? "lg:order-2" : ""}>
                  <div className="flex items-center gap-3 mb-4">
                    <div className={`h-12 w-12 rounded-xl bg-gradient-to-br ${service.color} flex items-center justify-center`}>
                      <Icon className="h-6 w-6 text-orange" />
                    </div>
                    <span className="section-label">0{i + 1}</span>
                  </div>
                  <h2 className="text-3xl font-bold tracking-tight mb-4">
                    {t(`${service.key}.title`)}
                  </h2>
                  <p className="text-muted-foreground leading-relaxed mb-6">
                    {t(`${service.key}.description`)}
                  </p>

                  <div className="grid grid-cols-2 gap-2 mb-6">
                    {(t.raw(`${service.key}.features`) as string[]).map((feature, j) => (
                      <span
                        key={j}
                        className="text-xs font-medium px-3 py-2 rounded-md bg-orange/5 border border-orange/15 text-foreground/70"
                      >
                        {feature}
                      </span>
                    ))}
                  </div>

                  <Link href="/contact">
                    <Button className="bg-orange hover:bg-orange-dark text-white font-semibold uppercase text-xs tracking-wider gap-2">
                      Get a Quote <ArrowRight className="h-3.5 w-3.5" />
                    </Button>
                  </Link>
                </div>

                <div className={`rounded-xl overflow-hidden card-premium ${i % 2 === 1 ? "lg:order-1" : ""}`}>
                  <div className={`aspect-[4/3] bg-gradient-to-br ${service.color} flex items-center justify-center`}>
                    <Icon className="h-24 w-24 text-orange/20" />
                  </div>
                </div>
              </motion.div>
            </div>
          </section>
        );
      })}

      {/* FAQ Section — dark band */}
      <section className="py-16 section-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-12"
          >
            <p className="section-label mb-3">04 — FAQ</p>
            <h2 className="text-3xl font-bold tracking-tight text-white">Frequently Asked Questions</h2>
          </motion.div>

          <div className="max-w-3xl">
            <Accordion type="single" collapsible>
              {solarFaqs.map((faq, i) => (
                <AccordionItem key={i} value={`faq-${i}`} className="border-white/10">
                  <AccordionTrigger className="text-sm font-semibold text-start text-white/90 hover:text-orange">
                    {faq.q}
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-white/60 leading-relaxed">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </div>
        </div>
      </section>

      {/* Additional Services */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-12"
          >
            <p className="section-label mb-3">05 — Additional Services</p>
            <h2 className="text-3xl font-bold tracking-tight">More Ways We Help</h2>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {additionalServices.map((service, i) => {
              const Icon = service.icon;
              return (
                <motion.div
                  key={service.key}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ delay: i * 0.08 }}
                  className="relative overflow-hidden rounded-xl card-premium p-6 card-hover"
                >
                  <div className="absolute top-0 inset-x-0 h-1 bg-orange" />
                  <Icon className="h-8 w-8 text-orange mb-3" />
                  <h3 className="font-bold text-base mb-2">
                    {t(`${service.key}.title`)}
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    {t(`${service.key}.description`)}
                  </p>
                </motion.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
}
