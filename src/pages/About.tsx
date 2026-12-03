import { motion } from "framer-motion";
import { Target, Eye, Crosshair, Shield, Compass, BarChart3, Handshake, Lightbulb, ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import SectionHeader from "@/components/SectionHeader";
import CTABanner from "@/components/CTABanner";
import { METRIC360_URL } from "@/data/mockData";
import partnersLight from "@/assets/partners-light.png";
import partnersDark from "@/assets/partners-dark.png";
import sectionsImg from "@/assets/xidmetlerimiz-combined.png";
import aboutHeroImg from "@/assets/about-hero.png";
import cooperationMapLight from "@/assets/metric-cooperation-map-light.png";
import cooperationMapDark from "@/assets/metric-cooperation-map-dark.png";

export default function About() {
  const { t } = useTranslation();


  const features = [
    { icon: Crosshair, title: t("about.features.solutions"), desc: t("about.features.solutionsDesc") },
    { icon: Compass, title: t("about.features.experience"), desc: t("about.features.experienceDesc") },
    { icon: BarChart3, title: t("about.features.analytics"), desc: t("about.features.analyticsDesc") },
    { icon: Shield, title: t("about.features.security"), desc: t("about.features.securityDesc") },
  ];

  return (
    <div className="pt-16">
      <section className="hero-gradient section-padding">
        <div className="container">
          <SectionHeader as="h1" badge={t("about.badge")} title={t("about.title")} subtitle={t("about.subtitle")} />
        </div>
      </section>

      {/* Story with image */}
      <section className="section-padding">
        <div className="container">
          <div className="grid items-center gap-12 md:grid-cols-2">
            <motion.div initial={{ opacity: 0, x: -20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <img
                src={aboutHeroImg}
                alt="Metric Analytics"
                className="w-full rounded-2xl border border-border shadow-lg"
              />
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 20 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.6 }}>
              <h2 className="mb-4 text-2xl font-bold">{t("about.storyTitle")}</h2>
              <p className="mb-4 text-muted-foreground" style={{ lineHeight: "1.8" }}>
                {t("about.companyDescription")}
              </p>
              <p className="mb-4 text-muted-foreground" style={{ lineHeight: "1.8" }}>
                {t("about.companyPhilosophy")}
              </p>
              <p className="text-muted-foreground" style={{ lineHeight: "1.8" }}>
                {t("about.companyApproach")}
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding-sm bg-card/30">
        <div className="container">
          <div className="grid gap-6 md:grid-cols-2">
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} className="glow-card p-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-accent/10 text-accent"><Eye aria-hidden="true" focusable="false" size={24} /></div>
              <h3 className="mb-3 text-xl font-bold">{t("about.vision")}</h3>
              <p className="text-muted-foreground" style={{ lineHeight: "1.7" }}>{t("about.visionText")}</p>
            </motion.div>
            <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: 0.1 }} className="glow-card p-8">
              <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary"><Target aria-hidden="true" focusable="false" size={24} /></div>
              <h3 className="mb-3 text-xl font-bold">{t("about.mission")}</h3>
              <p className="text-muted-foreground" style={{ lineHeight: "1.7" }}>{t("about.missionText")}</p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Team */}
      <section className="section-padding">
        <div className="container">
          <SectionHeader title={t("about.team")} subtitle={t("about.teamSubtitle")} />
          <div className="grid gap-6 md:grid-cols-3">
            {[
              { icon: BarChart3, title: t("about.teamCards.experts.title"), desc: t("about.teamCards.experts.text") },
              { icon: Handshake, title: t("about.teamCards.curators.title"), desc: t("about.teamCards.curators.text") },
              { icon: Lightbulb, title: t("about.teamCards.innovation.title"), desc: t("about.teamCards.innovation.text") },
            ].map((c, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glow-card p-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary"><c.icon size={24} /></div>
                <h3 className="mb-2 font-semibold">{c.title}</h3>
                <p className="text-sm text-muted-foreground" style={{ lineHeight: "1.7" }}>{c.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Products Overview */}
      <section className="section-padding-sm">
        <div className="container">
          <SectionHeader title={t("about.productsTitle")} subtitle={t("about.productsSubtitle")} />
          <div className="mx-auto max-w-5xl">
            <motion.img
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              src={sectionsImg}
              alt="Metric - BI, Alert, AI, Fraud"
              className="w-full rounded-2xl"
            />
            <div className="mt-6 text-center">
              <a
                href={METRIC360_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`${t("metric360.nav")} - ${t("a11y.externalHint")}`}
                className="inline-flex items-center gap-1.5 text-sm font-medium text-primary transition-all duration-200 hover:gap-3"
              >
                {t("metric360.link")} <ArrowUpRight aria-hidden="true" focusable="false" size={14} />
              </a>
            </div>
          </div>
        </div>
      </section>

      {/* Why us */}
      <section className="section-padding bg-card/30">
        <div className="container">
          <SectionHeader title={t("about.whyUs")} subtitle={t("about.whyUsSubtitle")} />
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {features.map((f, i) => (
              <motion.div key={i} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.1 }} className="glow-card p-6 text-center">
                <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary"><f.icon size={24} /></div>
                <h3 className="mb-2 font-semibold">{f.title}</h3>
                <p className="text-sm text-muted-foreground">{f.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners */}
      <section className="section-padding-sm">
        <div className="container">
          <SectionHeader title={t("about.partnersTitle")} centered={true} />
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="mx-auto -mt-8 mb-3 max-w-2xl overflow-visible md:-mt-12 md:mb-5"
          >
            <img
              src={cooperationMapLight}
              alt="Metric Analytics əməkdaşlıq coğrafiyası"
              className="mx-auto h-auto w-1/2 object-contain dark:hidden md:w-full"
            />
            <img
              src={cooperationMapDark}
              alt="Metric Analytics əməkdaşlıq coğrafiyası"
              className="mx-auto hidden h-auto w-1/2 object-contain dark:block md:w-full"
            />
          </motion.div>
          <div className="mx-auto max-w-4xl">
            <img
              src={partnersLight}
              alt={t("partners.alt")}
              className="w-full rounded-2xl dark:hidden"
            />
            <img
              src={partnersDark}
              alt={t("partners.alt")}
              className="hidden w-full rounded-2xl dark:block"
            />
          </div>
        </div>
      </section>

      <CTABanner />
    </div>
  );
}
