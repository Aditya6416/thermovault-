"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import PerformanceFeatureBar from "@/components/layout/PerformanceFeatureBar";
import ServiceFaqSection from "@/components/ui/ServiceFaqSection";
import {
  ArrowRight,
  TrendingUp,
  Snowflake,
  ShieldCheck,
  CheckCircle2,
  Users,
  Settings,
  Sparkles,
  Zap,
  Activity,
  Cpu,
  HelpCircle,
  PhoneCall,
  Mail,
  MapPin,
  MessageSquare,
} from "lucide-react";
import { motion } from "framer-motion";
import { HomepageConfig } from "@/types/homepage";
import initialHomepageData from "@/data/homepage.json";

export default function LandingPage() {
  const [cms, setCms] = useState<HomepageConfig>(initialHomepageData as unknown as HomepageConfig);
  const [isLoading, setIsLoading] = useState(true);

  // Dynamic API Fetch from GET /api/homepage
  useEffect(() => {
    let isMounted = true;
    async function fetchCmsData() {
      try {
        const res = await fetch("/api/homepage");
        const json = await res.json();
        if (isMounted && json.success && json.data) {
          setCms(json.data);
        }
      } catch (err) {
        console.warn("Failed to fetch homepage CMS, using seed fallback:", err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }
    fetchCmsData();
    return () => {
      isMounted = false;
    };
  }, []);

  const hero = cms.hero || initialHomepageData.hero;
  const about = cms.about || initialHomepageData.about;
  const whyChooseUs = cms.whyChooseUs || initialHomepageData.whyChooseUs;
  const servicesPreview = cms.servicesPreview || initialHomepageData.servicesPreview;
  const processSection = cms.processSection || initialHomepageData.processSection;
  const industries = cms.industriesWeServe || initialHomepageData.industriesWeServe;
  const stats = cms.statisticsSection || initialHomepageData.statisticsSection;
  const cta = cms.ctaSection || initialHomepageData.ctaSection;

  return (
    <div className="flex flex-col flex-1 min-h-screen bg-white text-slate-800 selection:bg-blue-600 selection:text-white overflow-x-hidden">
      {/* Schema.org Organization & SEO JSON-LD */}
      {cms.seoSettings?.schemaJsonLd && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: cms.seoSettings.schemaJsonLd }}
        />
      )}

      {/* Header */}
      <Navbar />

      {/* 1. HERO SECTION */}
      {hero?.enabled && (
        <section
          className="relative bg-cover bg-center bg-no-repeat py-28 md:py-36 text-white overflow-hidden perspective-2000"
          style={{ backgroundImage: `url('${hero.backgroundImage || "/images/hero_background.png"}')` }}
        >
          <div className="absolute inset-0 bg-[#0C2340]/85 z-0" />
          <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-blue-500/20 blur-[130px] pointer-events-none z-0 animate-pulse-slow" />
          <div className="absolute bottom-0 left-0 w-[400px] h-[400px] rounded-full bg-blue-500/15 blur-[120px] pointer-events-none z-0" />

          <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 z-10">
            {hero.badgeText && (
              <motion.div
                initial={{ opacity: 0, y: -20, rotateX: -10 }}
                animate={{ opacity: 1, y: 0, rotateX: 0 }}
                transition={{ duration: 0.6 }}
                className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-blue-400 font-mono uppercase bg-blue-500/10 border border-blue-500/20 px-3.5 py-1.5 rounded-full"
              >
                <Sparkles className="h-3.5 w-3.5 animate-spin-slow" />
                <span>{hero.badgeText}</span>
              </motion.div>
            )}

            <motion.h1
              initial={{ opacity: 0, y: 30, rotateX: 20 }}
              animate={{ opacity: 1, y: 0, rotateX: 0 }}
              transition={{ duration: 0.8, delay: 0.1, ease: "easeOut" }}
              className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl font-display leading-[1.1] max-w-3xl"
            >
              {hero.headline}<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-400 font-extrabold">
                {hero.highlightedText}
              </span>
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="max-w-xl text-xs sm:text-sm text-slate-200/90 leading-relaxed font-body"
            >
              {hero.description}
            </motion.p>

            {/* Action buttons */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.3 }}
              className="flex flex-wrap items-center gap-4 pt-4"
            >
              {hero.primaryButtonText && (
                <Link
                  href={hero.primaryButtonUrl || "/contact"}
                  className="flex items-center gap-2 rounded-md bg-gradient-to-r from-blue-600 to-blue-500 px-6 py-3.5 text-xs font-bold text-white transition-all hover:scale-103 shadow-lg shadow-blue-500/25 active:scale-95"
                >
                  {hero.primaryButtonText}
                </Link>
              )}

              {hero.secondaryButtonText && (
                <Link
                  href={hero.secondaryButtonUrl || "/dashboard"}
                  className="rounded-md bg-white/5 border border-white/10 px-6 py-3.5 text-xs font-bold text-white transition-all hover:bg-white/10 active:scale-95 hover:scale-103"
                >
                  {hero.secondaryButtonText}
                </Link>
              )}
            </motion.div>

            {/* Trusted Ribbon */}
            {hero.trustedTags && hero.trustedTags.length > 0 && (
              <div className="pt-8 border-t border-white/10 mt-12 max-w-4xl relative">
                <div className="absolute top-0 left-0 w-20 h-[2px] bg-blue-500" />
                <div className="text-[10px] font-bold uppercase tracking-widest text-blue-400 font-mono mb-3 flex items-center gap-1.5">
                  <span className="h-1.5 w-1.5 rounded-full bg-blue-500 animate-ping" />
                  <span>{hero.trustedRibbonTitle || "TRUSTED BY LEADING ENTERPRISES ACROSS INDIA"}</span>
                </div>
                <div className="flex flex-wrap gap-x-6 gap-y-2 text-xs text-slate-300">
                  {hero.trustedTags.map((tag, idx) => (
                    <span key={idx} className="flex items-center gap-1.5">
                      <CheckCircle2 className="h-3.5 w-3.5 text-blue-400" /> {tag}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Performance Bar */}
      <div className="py-10 bg-white relative z-20">
        <PerformanceFeatureBar />
      </div>

      {/* 2. ABOUT SECTION */}
      {about?.enabled && (
        <section className="py-24 bg-white relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-6"
              >
                <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 font-mono">
                  <span className="h-2 w-2 bg-blue-600 rounded-full animate-pulse" />
                  <span>{about.subtitle || "ABOUT THERMOVAULT SYSTEMS"}</span>
                </div>

                <h2 className="text-3xl font-bold tracking-tight text-[#0c2340] font-display">
                  {about.title}{" "}
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-cyan-500">
                    {about.highlightedTitle}
                  </span>
                </h2>
                <p className="text-xs sm:text-sm text-slate-500 leading-relaxed font-body">
                  {about.description}
                </p>

                <div className="space-y-3.5 pt-2">
                  {(about.achievements || []).map((text, idx) => (
                    <div key={idx} className="flex items-center gap-3 text-xs text-slate-700 font-medium">
                      <div className="flex h-5 w-5 items-center justify-center rounded-full bg-blue-50 text-blue-600 shadow-sm shrink-0">
                        <CheckCircle2 className="h-3.5 w-3.5" />
                      </div>
                      <span>{text}</span>
                    </div>
                  ))}
                </div>

                {about.readMoreButtonText && (
                  <div className="pt-4">
                    <Link
                      href={about.readMoreButtonUrl || "/about"}
                      className="rounded-md bg-[#0C2340] text-white px-5 py-3 text-xs font-bold hover:bg-[#15345a] hover:scale-103 transition-all inline-flex items-center gap-2 active:scale-95"
                    >
                      <span>{about.readMoreButtonText}</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                )}
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 60 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-4"
              >
                <div className="relative p-2 rounded-2xl bg-gradient-to-br from-slate-100 to-slate-50 shadow-xl border border-slate-200/50">
                  <div className="relative h-[340px] rounded-xl overflow-hidden bg-slate-950 shadow-inner group">
                    <Image
                      src={about.image || "/images/hero.png"}
                      alt="ThermoVault Cold Chain Facility"
                      fill
                      className="object-cover opacity-85 group-hover:scale-105 transition-transform duration-700"
                      sizes="(max-width: 768px) 100vw, 50vw"
                    />
                  </div>
                </div>
              </motion.div>
            </div>
          </div>
        </section>
      )}

      {/* 3. SERVICES PREVIEW SECTION */}
      {servicesPreview?.enabled && (
        <section className="py-24 bg-slate-50 border-t border-slate-100 relative">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="text-center max-w-3xl mx-auto mb-16 space-y-3">
              <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 font-mono">
                {servicesPreview.subtitle || "OUR SOLUTIONS"}
              </span>
              <h2 className="text-3xl font-bold tracking-tight text-[#0c2340] font-display">
                {servicesPreview.heading}
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(servicesPreview.services || []).map((svc, idx) => (
                <motion.div
                  key={svc.id || idx}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.08 }}
                >
                  <Link
                    href={svc.buttonUrl || `/services/${svc.slug}`}
                    className="group relative h-64 rounded-2xl overflow-hidden border border-slate-100 shadow-md flex flex-col justify-end p-6 block bg-slate-900"
                  >
                    <Image
                      src={svc.image}
                      alt={svc.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-108 opacity-85"
                      sizes="(max-width: 768px) 100vw, 33vw"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/40 to-transparent" />
                    <div className="relative z-10 flex items-center justify-between w-full">
                      <div className="flex items-center gap-3">
                        <div className="flex h-9 w-9 items-center justify-center rounded-full bg-white text-blue-600 shrink-0">
                          <Snowflake className="h-4.5 w-4.5" />
                        </div>
                        <span className="text-xs font-bold text-white font-display uppercase tracking-wider">
                          {svc.title}
                        </span>
                      </div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-blue-600 px-4 py-2 text-[10px] font-bold text-white transition-all">
                        <span>{svc.buttonText || "Explore"}</span>
                        <ArrowRight className="h-3.5 w-3.5" />
                      </span>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>

            <div className="text-center pt-10">
              <Link
                href={servicesPreview.viewAllButtonUrl || "/services"}
                className="rounded-md bg-[#0c2340] px-6 py-3 text-xs font-bold text-white hover:bg-slate-800 transition-colors inline-block"
              >
                {servicesPreview.viewAllButtonText || "View All Services"}
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 4. WHY CHOOSE US SECTION */}
      {whyChooseUs?.enabled && (
        <section className="py-24 bg-[#0C2340] text-white relative overflow-hidden">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 relative z-10">
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
              <motion.div
                initial={{ opacity: 0, x: -40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.8 }}
                className="space-y-6"
              >
                <span className="text-[10px] font-bold uppercase tracking-wider text-blue-400 font-mono block">
                  {whyChooseUs.subtitle || "WHY CHOOSE US?"}
                </span>
                <h2 className="text-3xl font-bold tracking-tight text-white font-display">
                  {whyChooseUs.heading}
                </h2>

                <div className="space-y-4 pt-4">
                  {(whyChooseUs.usps || []).map((usp, idx) => (
                    <div key={usp.id || idx} className="flex gap-4 group">
                      <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-blue-500/10 text-blue-400 border border-blue-500/20 group-hover:bg-blue-600 group-hover:text-white transition-all">
                        <CheckCircle2 className="h-5 w-5" />
                      </div>
                      <div>
                        <h4 className="text-xs font-bold text-white font-display">{usp.title}</h4>
                        <p className="text-[11px] text-slate-300 mt-1 leading-relaxed">{usp.desc}</p>
                      </div>
                    </div>
                  ))}
                </div>
              </motion.div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-4">
                {(whyChooseUs.stats || []).map((stat, idx) => (
                  <motion.div
                    key={idx}
                    initial={{ opacity: 0, scale: 0.9 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="rounded-xl border border-white/10 bg-white/5 p-4 text-center space-y-2"
                  >
                    <div className="text-2xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-400 to-cyan-300 font-mono">
                      {stat.val}
                    </div>
                    <div className="text-[9px] font-bold uppercase tracking-wider text-slate-300 font-mono">
                      {stat.label}
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 5. DYNAMIC SERVICE FAQ SECTION */}
      <ServiceFaqSection serviceSlug="cold-storage" />

      {/* 6. CTA SECTION */}
      {cta?.enabled && (
        <section className="py-20 bg-[#0C2340] text-white border-t border-white/10 text-center">
          <div className="max-w-4xl mx-auto px-4 space-y-6">
            <h2 className="text-3xl font-bold font-display">{cta.heading}</h2>
            <p className="text-xs sm:text-sm text-slate-300 max-w-2xl mx-auto leading-relaxed">
              {cta.description}
            </p>
            <div className="flex justify-center gap-4 pt-2">
              <Link
                href={cta.primaryButtonUrl || "/contact"}
                className="px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/30 transition-all"
              >
                {cta.primaryButtonText}
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* Footer */}
      <Footer />
    </div>
  );
}
