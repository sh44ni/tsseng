"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Shield, Target, Eye, Award, Users, Calendar } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function AboutPage() {
  const t = useTranslations("about");

  const timeline = t.raw("timeline.items") as Array<{
    year: string;
    title: string;
    description: string;
  }>;

  const certifications = t.raw("certifications.items") as string[];

  return (
    <div className="pt-24 pb-16">
      {/* Header */}
      <section className="py-16 relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <p className="section-label mb-4">{t("sectionLabel")}</p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-8">
              {t("sectionTitle")}
            </h1>
          </motion.div>

          <motion.div
            initial="hidden"
            animate="visible"
            variants={fadeUp}
            transition={{ delay: 0.2 }}
            className="max-w-3xl"
          >
            <p className="drop-cap text-lg leading-relaxed text-muted-foreground">
              {t("intro")}
            </p>
          </motion.div>
        </div>
      </section>

      {/* Mission / Vision */}
      <section className="py-16 section-alt">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              className="rounded-xl card-premium p-8 card-hover"
            >
              <div className="h-12 w-12 rounded-xl bg-orange/10 flex items-center justify-center mb-4">
                <Target className="h-6 w-6 text-orange" />
              </div>
              <h3 className="text-xl font-bold mb-3 uppercase tracking-wider">
                {t("mission.title")}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {t("mission.text")}
              </p>
            </motion.div>

            <motion.div
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              variants={fadeUp}
              transition={{ delay: 0.1 }}
              className="rounded-xl card-premium p-8 card-hover"
            >
              <div className="h-12 w-12 rounded-xl bg-orange/10 flex items-center justify-center mb-4">
                <Eye className="h-6 w-6 text-orange" />
              </div>
              <h3 className="text-xl font-bold mb-3 uppercase tracking-wider">
                {t("vision.title")}
              </h3>
              <p className="text-muted-foreground leading-relaxed">
                {t("vision.text")}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-12"
          >
            <p className="section-label mb-3">01 — {t("timeline.title")}</p>
            <h2 className="text-3xl font-bold tracking-tight">
              {t("timeline.title")}
            </h2>
          </motion.div>

          <div className="relative">
            {/* Vertical line */}
            <div className="absolute start-4 md:start-1/2 top-0 bottom-0 w-px bg-border -translate-x-1/2" />

            {timeline.map((item, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ delay: i * 0.1 }}
                className={`relative flex items-start gap-6 mb-8 ${
                  i % 2 === 0
                    ? "md:flex-row"
                    : "md:flex-row-reverse"
                }`}
              >
                <div className="md:w-1/2" />
                <div className="absolute start-4 md:start-1/2 -translate-x-1/2 w-8 h-8 rounded-full bg-white border-2 border-orange flex items-center justify-center z-10 shadow-md">
                  <Calendar className="h-3.5 w-3.5 text-orange" />
                </div>
                <div className="ms-12 md:ms-0 md:w-1/2 md:px-8">
                  <div className="rounded-xl card-premium p-5 card-hover">
                    <span className="text-xs font-bold text-orange uppercase tracking-wider">
                      {item.year}
                    </span>
                    <h3 className="font-bold text-base mt-1">{item.title}</h3>
                    <p className="text-sm text-muted-foreground mt-1">
                      {item.description}
                    </p>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team — dark band for contrast */}
      <section className="py-16 section-dark">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="text-center max-w-2xl mx-auto"
          >
            <p className="section-label mb-3">02 — {t("team.title")}</p>
            <h2 className="text-3xl font-bold tracking-tight mb-4 text-white">
              {t("team.title")}
            </h2>
            <p className="text-white/60">{t("team.description")}</p>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 mt-12">
            {["CEO", "Head Engineer", "Project Manager", "Lead Technician"].map(
              (role, i) => (
                <motion.div
                  key={i}
                  initial="hidden"
                  whileInView="visible"
                  viewport={{ once: true }}
                  variants={fadeUp}
                  transition={{ delay: i * 0.1 }}
                  className="rounded-xl card-dark p-6 text-center card-hover"
                >
                  <div className="h-20 w-20 rounded-full bg-white/5 mx-auto mb-4 flex items-center justify-center">
                    <Users className="h-8 w-8 text-white/40" />
                  </div>
                  <p className="font-bold text-sm text-white">TSS Team</p>
                  <p className="text-xs text-orange mt-0.5">{role}</p>
                </motion.div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Certifications */}
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="mb-12"
          >
            <p className="section-label mb-3">03 — {t("certifications.title")}</p>
            <h2 className="text-3xl font-bold tracking-tight">
              {t("certifications.title")}
            </h2>
          </motion.div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {certifications.map((cert, i) => (
              <motion.div
                key={i}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                variants={fadeUp}
                transition={{ delay: i * 0.1 }}
                className="rounded-xl card-premium p-6 text-center card-hover"
              >
                <Award className="h-8 w-8 text-orange mx-auto mb-3" />
                <p className="text-sm font-semibold">{cert}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
