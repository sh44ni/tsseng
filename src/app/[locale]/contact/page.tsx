"use client";

import { useTranslations } from "next-intl";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Phone, Mail, MapPin, Clock, Send, MessageCircle } from "lucide-react";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 24 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

export default function ContactPage() {
  const t = useTranslations("contact");
  const s = useTranslations("services");
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setSubmitting(true);
    const fd = new FormData(e.currentTarget);
    try {
      await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ name: fd.get("name"), email: fd.get("email"), phone: fd.get("phone"), service: fd.get("service"), message: fd.get("message") }),
      });
      setDone(true);
    } catch { /* */ } finally { setSubmitting(false); }
  };

  return (
    <div className="pt-24 pb-16">
      <section className="py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div initial="hidden" animate="visible" variants={fadeUp}>
            <p className="section-label mb-4">{t("sectionLabel")}</p>
            <h1 className="text-4xl sm:text-5xl font-bold tracking-tight mb-4">{t("sectionTitle")}</h1>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 mt-12">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="lg:col-span-3">
              <div className="rounded-lg border border-white/10 bg-card p-6 sm:p-8">
                {done ? (
                  <div className="text-center py-12">
                    <div className="h-16 w-16 rounded-full bg-orange/10 flex items-center justify-center mx-auto mb-4"><Send className="h-8 w-8 text-orange" /></div>
                    <p className="text-lg font-bold mb-2">Thank you!</p>
                    <p className="text-sm text-muted-foreground">{t("form.success")}</p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5 block">{t("form.name")}</label>
                        <Input name="name" required placeholder="Muhammad Ali" className="bg-white/5 border-white/10" />
                      </div>
                      <div>
                        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5 block">{t("form.email")}</label>
                        <Input name="email" type="email" required placeholder="ali@example.com" className="bg-white/5 border-white/10" />
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5 block">{t("form.phone")}</label>
                        <Input name="phone" type="tel" placeholder="+92-300-0000000" className="bg-white/5 border-white/10" />
                      </div>
                      <div>
                        <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5 block">{t("form.service")}</label>
                        <Select name="service">
                          <SelectTrigger className="bg-white/5 border-white/10"><SelectValue placeholder={t("form.servicePlaceholder")} /></SelectTrigger>
                          <SelectContent>
                            <SelectItem value="solar">{s("solar.title")}</SelectItem>
                            <SelectItem value="hvac">{s("hvac.title")}</SelectItem>
                            <SelectItem value="generators">{s("generators.title")}</SelectItem>
                            <SelectItem value="electrical">{s("electrical.title")}</SelectItem>
                            <SelectItem value="other">Other</SelectItem>
                          </SelectContent>
                        </Select>
                      </div>
                    </div>
                    <div>
                      <label className="text-xs font-semibold uppercase tracking-wider text-muted-foreground mb-1.5 block">{t("form.message")}</label>
                      <Textarea name="message" required rows={5} placeholder="Tell us about your project..." className="bg-white/5 border-white/10" />
                    </div>
                    <Button type="submit" disabled={submitting} className="w-full bg-orange hover:bg-orange-dark text-white font-semibold uppercase text-sm tracking-wider h-11">
                      {submitting ? t("form.sending") : t("form.submit")}
                    </Button>
                    <p className="text-xs text-muted-foreground flex items-center gap-1.5"><MessageCircle className="h-3.5 w-3.5 text-orange" />{t("chatNote")}</p>
                  </form>
                )}
              </div>
            </motion.div>

            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} className="lg:col-span-2 space-y-4">
              {[
                { icon: MapPin, text: t("info.address") },
                { icon: Phone, text: t("info.phone"), href: "tel:+923272196629" },
                { icon: Mail, text: t("info.email"), href: "mailto:info@tss-eng.com" },
                { icon: Clock, text: t("info.hours") },
              ].map((item, i) => {
                const Icon = item.icon;
                const Tag = item.href ? "a" : "div";
                return (
                  <Tag key={i} {...(item.href ? { href: item.href } : {})} className="flex items-center gap-4 p-4 rounded-lg border border-white/10 bg-card card-hover">
                    <div className="h-10 w-10 rounded-lg bg-orange/10 flex items-center justify-center shrink-0"><Icon className="h-5 w-5 text-orange" /></div>
                    <p className="text-sm font-medium">{item.text}</p>
                  </Tag>
                );
              })}
              <div className="rounded-lg border border-white/10 bg-card overflow-hidden h-64">
                <iframe src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d57032.3!2d68.3219!3d25.3960!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x394c704e38e74e67%3A0xdc38d97e2c3c3f5b!2sHyderabad%2C%20Sindh!5e0!3m2!1sen!2s!4v1" width="100%" height="100%" style={{ border: 0 }} allowFullScreen loading="lazy" title="Location" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
}
