import { motion } from "framer-motion";
import { useTranslation } from "react-i18next";
import { ArrowUpRight, BellRing, BrainCircuit, LayoutDashboard, ListChecks, ShieldAlert, Workflow } from "lucide-react";
import { Button } from "@/components/ui/button";
import { METRIC360_URL } from "@/data/mockData";

const moduleIcons = [LayoutDashboard, BellRing, BrainCircuit, ShieldAlert, ListChecks, Workflow];

/** Unified Metric360 platform banner: links out to the platform that joins all services. */
export default function Metric360Banner() {
  const { t } = useTranslation();
  const modules = t("metric360.modules", { returnObjects: true }) as string[];

  return (
    <section className="section-padding">
      <div className="container">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="relative overflow-hidden rounded-2xl border border-primary/15 bg-gradient-to-br from-primary/15 via-card to-accent/10 p-8 md:p-12"
        >
          <div className="absolute inset-0 bg-[radial-gradient(circle_at_80%_20%,hsl(var(--primary)/0.12),transparent_55%)]" />
          <div className="relative z-10 grid items-center gap-10 md:grid-cols-2">
            <div>
              <span className="mb-4 inline-block rounded-full border border-primary/20 bg-primary/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-primary">
                {t("metric360.badge")}
              </span>
              <h2 className="text-balance text-2xl font-bold tracking-tight md:text-3xl lg:text-4xl" style={{ lineHeight: "1.15" }}>
                {t("metric360.title")}
              </h2>
              <p className="mt-4 max-w-xl text-muted-foreground" style={{ lineHeight: "1.7" }}>
                {t("metric360.subtitle")}
              </p>
              <Button asChild size="lg" className="mt-8 gap-2 active:scale-[0.97]">
                <a href={METRIC360_URL} target="_blank" rel="noopener noreferrer">
                  {t("metric360.cta")} <ArrowUpRight aria-hidden="true" focusable="false" size={16} />
                </a>
              </Button>
            </div>
            <ul className="grid gap-3 sm:grid-cols-2">
              {modules.map((m, i) => {
                const Icon = moduleIcons[i];
                return (
                  <li
                    key={m}
                    className="flex items-center gap-3 rounded-xl border border-border bg-background/60 px-4 py-3"
                  >
                    {Icon && (
                      <Icon aria-hidden="true" focusable="false" size={18} className="shrink-0 text-primary" />
                    )}
                    <span className="text-sm font-medium">{m}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
