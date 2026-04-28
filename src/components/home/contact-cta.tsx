"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Phone, Mail, MapPin, Clock, Send, ArrowRight } from "lucide-react";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export function ContactCta() {
  const t = useTranslations("contact");
  const services = useTranslations("services");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    const formData = new FormData(e.currentTarget);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: formData.get("name"),
          email: formData.get("email"),
          phone: formData.get("phone"),
          service: formData.get("service"),
          message: formData.get("message"),
        }),
      });
      setSubmitted(true);
    } catch {
      alert(t("form.error"));
    } finally {
      setIsSubmitting(false);
    }
  };

  const contactItems = [
    { icon: MapPin, label: "Visit Us", text: t("info.address"), href: undefined },
    { icon: Phone, label: "Call Us", text: t("info.phone"), href: "tel:+923272196629" },
    { icon: Mail, label: "Email Us", text: t("info.email"), href: "mailto:info@tss-eng.com" },
    { icon: Clock, label: "Working Hours", text: t("info.hours"), href: undefined },
  ];

  const inputStyle = {
    background: "rgba(255,255,255,0.05)",
    border: "1px solid rgba(255,255,255,0.1)",
    color: "#fff",
  };

  return (
    <section className="py-24 section-dark">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Heading */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeUp}
          className="mb-12"
        >
          <p className="section-label mb-3">05 — {t("sectionLabel")}</p>
          <h2 className="text-3xl sm:text-4xl font-bold tracking-tight text-white">
            {t("sectionTitle")}
          </h2>
          <p className="text-white/50 mt-3 max-w-lg">
            Ready to power your next project? Get in touch and we&apos;ll respond within 24 hours.
          </p>
        </motion.div>

        {/* Two columns — stretch to match height */}
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-6 items-stretch">
          {/* ── Form ── */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            className="lg:col-span-3"
          >
            <div
              className="rounded-2xl p-6 sm:p-8 h-full flex flex-col"
              style={{ background: "rgba(255,255,255,0.03)", border: "1px solid rgba(255,255,255,0.06)" }}
            >
              {submitted ? (
                <div className="text-center py-16 flex-1 flex flex-col items-center justify-center">
                  <div className="h-16 w-16 rounded-full bg-orange/10 flex items-center justify-center mx-auto mb-4">
                    <Send className="h-8 w-8 text-orange" />
                  </div>
                  <p className="text-xl font-bold mb-2 text-white">Thank you!</p>
                  <p className="text-sm text-white/60">{t("form.success")}</p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="flex flex-col flex-1 gap-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-semibold uppercase tracking-wider text-white/40 mb-2 block">
                        {t("form.name")}
                      </label>
                      <input
                        name="name"
                        required
                        placeholder="Muhammad Ali"
                        style={inputStyle}
                        className="w-full h-11 rounded-lg px-3 text-sm outline-none transition-colors focus:border-orange placeholder:text-white/25"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-semibold uppercase tracking-wider text-white/40 mb-2 block">
                        {t("form.email")}
                      </label>
                      <input
                        name="email"
                        type="email"
                        required
                        placeholder="ali@example.com"
                        style={inputStyle}
                        className="w-full h-11 rounded-lg px-3 text-sm outline-none transition-colors focus:border-orange placeholder:text-white/25"
                      />
                    </div>
                  </div>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <div>
                      <label className="text-[11px] font-semibold uppercase tracking-wider text-white/40 mb-2 block">
                        {t("form.phone")}
                      </label>
                      <input
                        name="phone"
                        type="tel"
                        placeholder="+92-300-0000000"
                        style={inputStyle}
                        className="w-full h-11 rounded-lg px-3 text-sm outline-none transition-colors focus:border-orange placeholder:text-white/25"
                      />
                    </div>
                    <div>
                      <label className="text-[11px] font-semibold uppercase tracking-wider text-white/40 mb-2 block">
                        {t("form.service")}
                      </label>
                      <select
                        name="service"
                        style={inputStyle}
                        className="w-full h-11 rounded-lg px-3 text-sm outline-none transition-colors focus:border-orange"
                      >
                        <option value="" style={{ background: "#0c2031" }}>{t("form.servicePlaceholder")}</option>
                        <option value="solar" style={{ background: "#0c2031" }}>{services("solar.title")}</option>
                        <option value="hvac" style={{ background: "#0c2031" }}>{services("hvac.title")}</option>
                        <option value="generators" style={{ background: "#0c2031" }}>{services("generators.title")}</option>
                        <option value="electrical" style={{ background: "#0c2031" }}>{services("electrical.title")}</option>
                        <option value="other" style={{ background: "#0c2031" }}>Other</option>
                      </select>
                    </div>
                  </div>
                  <div className="flex-1 flex flex-col">
                    <label className="text-[11px] font-semibold uppercase tracking-wider text-white/40 mb-2 block">
                      {t("form.message")}
                    </label>
                    <textarea
                      name="message"
                      required
                      placeholder="Tell us about your project..."
                      style={inputStyle}
                      className="w-full flex-1 min-h-[100px] rounded-lg px-3 py-2.5 text-sm outline-none transition-colors focus:border-orange resize-none placeholder:text-white/25"
                    />
                  </div>
                  <Button
                    type="submit"
                    disabled={isSubmitting}
                    className="w-full bg-orange hover:bg-orange-dark text-white font-semibold uppercase text-sm tracking-wider h-12 rounded-xl gap-2 mt-auto"
                  >
                    {isSubmitting ? t("form.sending") : t("form.submit")}
                    <ArrowRight className="h-4 w-4" />
                  </Button>
                </form>
              )}
            </div>
          </motion.div>

          {/* ── Contact Info + Map ── */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            variants={fadeUp}
            transition={{ delay: 0.15 }}
            className="lg:col-span-2 flex flex-col gap-3"
          >
            {contactItems.map((item, i) => {
              const Icon = item.icon;
              const isLink = !!item.href;
              const Wrapper = isLink ? "a" : "div";
              return (
                <Wrapper
                  key={i}
                  {...(isLink ? { href: item.href } : {})}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/[0.04] border border-white/[0.06] hover:bg-white/[0.08] transition-colors group"
                >
                  <div className="h-11 w-11 rounded-xl bg-orange/15 flex items-center justify-center shrink-0 group-hover:bg-orange/25 transition-colors">
                    <Icon className="h-5 w-5 text-orange" />
                  </div>
                  <div>
                    <p className="text-[10px] font-semibold uppercase tracking-wider text-white/30 mb-0.5">{item.label}</p>
                    <p className="text-sm font-medium text-white/80">{item.text}</p>
                  </div>
                </Wrapper>
              );
            })}

            {/* Map — fills remaining height */}
            <div className="rounded-xl overflow-hidden border border-white/[0.06] flex-1 min-h-[140px]">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57032.30670498984!2d68.3219!3d25.3960!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x394c704e38e74e67%3A0xdc38d97e2c3c3f5b!2sHyderabad%2C%20Sindh%2C%20Pakistan!5e0!3m2!1sen!2s!4v1"
                className="w-full h-full"
                style={{ border: 0, minHeight: 140 }}
                allowFullScreen
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                title="TSS Engineering Location"
              />
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
