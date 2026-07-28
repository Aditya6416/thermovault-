"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  Building2,
  MapPin,
  Calendar,
  Layers,
  CheckCircle2,
  ArrowRight,
  Sparkles,
  PhoneCall,
  Mail,
  MessageSquare,
  Clock,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { motion } from "framer-motion";
import { UpcomingFacility, UpcomingFacilitiesPageData } from "@/types/facility";
import initialFacilitiesData from "@/data/upcomingFacilities.json";

export default function UpcomingFacilitiesPage() {
  const [data, setData] = useState<UpcomingFacilitiesPageData>(
    initialFacilitiesData as unknown as UpcomingFacilitiesPageData
  );
  const [isLoading, setIsLoading] = useState(true);
  const [selectedFacility, setSelectedFacility] = useState<UpcomingFacility | null>(null);
  const [inquirySent, setInquirySent] = useState(false);
  const [inquiryForm, setInquiryForm] = useState({ name: "", phone: "", email: "", msg: "" });

  useEffect(() => {
    let isMounted = true;
    async function fetchFacilities() {
      try {
        const res = await fetch("/api/facilities");
        const json = await res.json();
        if (isMounted && json.success && json.data) {
          setData(json.data);
        }
      } catch (err) {
        console.warn("API fetch failed for upcoming facilities, using fallback:", err);
      } finally {
        if (isMounted) setIsLoading(false);
      }
    }
    fetchFacilities();
    return () => {
      isMounted = false;
    };
  }, []);

  const handleInquirySubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inquiryForm.name || !inquiryForm.phone) return;
    setInquirySent(true);
    setInquiryForm({ name: "", phone: "", email: "", msg: "" });
    setTimeout(() => {
      setInquirySent(false);
      setSelectedFacility(null);
    }, 3000);
  };

  const statusColors: Record<string, string> = {
    "Under Construction": "bg-blue-500/10 border-blue-500/30 text-blue-400",
    "Planning Phase": "bg-amber-500/10 border-amber-500/30 text-amber-400",
    Commissioning: "bg-emerald-500/10 border-emerald-500/30 text-emerald-400",
    Completed: "bg-purple-500/10 border-purple-500/30 text-purple-400",
  };

  return (
    <div className="flex flex-col flex-1 min-h-screen bg-white text-slate-800 selection:bg-blue-600 selection:text-white overflow-x-hidden">
      <Navbar />

      {/* Hero Section */}
      <section className="relative bg-[#0C2340] py-24 md:py-32 text-white overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-20" style={{ backgroundImage: "url('/images/hero_background.png')" }} />
        <div className="absolute top-0 right-0 w-[500px] h-[500px] rounded-full bg-blue-500/15 blur-[140px] pointer-events-none" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-6 z-10 text-center">
          <div className="inline-flex items-center gap-2 text-xs font-bold tracking-widest text-blue-400 font-mono uppercase bg-blue-500/10 border border-blue-500/20 px-3.5 py-1.5 rounded-full">
            <Sparkles className="h-3.5 w-3.5 animate-spin-slow" />
            <span>{data.pageSubtitle || "EXPANSION & INFRASTRUCTURE PIPELINE"}</span>
          </div>

          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl font-display text-white max-w-4xl mx-auto leading-tight">
            {data.pageTitle || "Upcoming Cold Chain Facilities"}
          </h1>

          <p className="max-w-2xl mx-auto text-xs sm:text-sm text-slate-300 leading-relaxed font-body">
            {data.pageDescription || "Explore ThermoVault's state-of-the-art cold storage hubs, controlled atmosphere depots, and pharma sterile chambers under construction across major industrial hubs."}
          </p>

          <div className="pt-4 flex justify-center gap-4">
            <a
              href="#facilities-grid"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/30 transition-all"
            >
              <span>Explore Facilities Pipeline</span>
              <ArrowRight className="h-4 w-4" />
            </a>
          </div>
        </div>
      </section>

      {/* Facilities Cards Grid */}
      <section id="facilities-grid" className="py-24 bg-slate-50 relative">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12">
          <div className="text-center max-w-2xl mx-auto space-y-3">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 font-mono block">
              INFRASTRUCTURE PIPELINE
            </span>
            <h2 className="text-3xl font-bold text-[#0c2340] font-display">
              Next-Gen Cold Vault Hubs
            </h2>
            <p className="text-xs text-slate-500 leading-relaxed font-body">
              Pre-book storage capacity or discuss customized tenant engineering for upcoming locations.
            </p>
          </div>

          {isLoading ? (
            <div className="p-12 text-center text-slate-400 font-mono text-xs">
              Loading upcoming facilities...
            </div>
          ) : (data.facilities || []).length === 0 ? (
            <div className="p-12 text-center text-slate-500 font-body">
              No upcoming facilities published currently.
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
              {(data.facilities || []).map((facility, idx) => (
                <motion.div
                  key={facility.id || idx}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: idx * 0.1 }}
                  className="rounded-3xl border border-slate-200 bg-white overflow-hidden shadow-sm hover:shadow-xl hover:border-blue-300 transition-all space-y-5 p-6 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    {/* Photo & Status Badge */}
                    <div className="relative h-52 w-full rounded-2xl overflow-hidden bg-slate-900">
                      <Image
                        src={facility.image || "/images/hero.png"}
                        alt={facility.name}
                        fill
                        className="object-cover"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />

                      <div className="absolute top-3 left-3">
                        <span
                          className={`px-3 py-1 rounded-full text-[10px] font-mono font-bold uppercase tracking-wider border backdrop-blur-md ${
                            statusColors[facility.status] || "bg-blue-500/20 text-white border-blue-400"
                          }`}
                        >
                          {facility.status}
                        </span>
                      </div>

                      <div className="absolute bottom-3 left-3 right-3 flex items-center justify-between text-[11px] font-mono text-white">
                        <span className="flex items-center gap-1">
                          <MapPin className="h-3.5 w-3.5 text-blue-400" />
                          {facility.location}
                        </span>
                        <span className="flex items-center gap-1 font-bold text-amber-300">
                          <Calendar className="h-3.5 w-3.5" />
                          {facility.expectedDate}
                        </span>
                      </div>
                    </div>

                    <div>
                      <h3 className="text-xl font-bold font-display text-[#0c2340]">
                        {facility.name}
                      </h3>
                      <p className="text-xs text-slate-500 font-body leading-relaxed mt-2">
                        {facility.description}
                      </p>
                    </div>

                    {/* Specifications */}
                    <div className="p-3.5 rounded-xl bg-slate-50 border border-slate-100 flex items-center justify-between text-xs font-mono">
                      <span className="text-slate-500">Planned Capacity:</span>
                      <strong className="text-blue-600 font-bold">{facility.capacity}</strong>
                    </div>

                    {/* Features List */}
                    <div className="space-y-2 pt-1">
                      <span className="text-[10px] font-bold font-mono uppercase text-slate-400">Key Infrastructure Highlights:</span>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-slate-700 font-body">
                        {(facility.features || []).map((feat, fIdx) => (
                          <div key={fIdx} className="flex items-center gap-2">
                            <CheckCircle2 className="h-3.5 w-3.5 text-blue-600 shrink-0" />
                            <span className="truncate">{feat}</span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="pt-2 border-t border-slate-100 flex items-center justify-between">
                    <button
                      onClick={() => setSelectedFacility(facility)}
                      className="w-full py-3 rounded-xl bg-[#0C2340] hover:bg-blue-600 text-white text-xs font-bold font-display tracking-wide transition-all shadow-md flex items-center justify-center gap-2"
                    >
                      <MessageSquare className="h-4 w-4" />
                      <span>Inquire / Reserve Capacity</span>
                    </button>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Inquiry Modal */}
      {selectedFacility && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
          <div className="relative w-full max-w-lg rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between border-b pb-3">
              <div>
                <h3 className="text-base font-bold font-display text-[#0c2340]">
                  Reserve Storage Capacity
                </h3>
                <p className="text-xs text-slate-500 font-mono">{selectedFacility.name}</p>
              </div>
              <button onClick={() => setSelectedFacility(null)} className="text-slate-400 hover:text-slate-700">
                ✕
              </button>
            </div>

            {inquirySent ? (
              <div className="p-8 text-center space-y-3">
                <CheckCircle2 className="h-10 w-10 text-emerald-500 mx-auto" />
                <h4 className="text-sm font-bold text-slate-900">Inquiry Submitted Successfully!</h4>
                <p className="text-xs text-slate-500">Our engineering project manager will contact you within 4 business hours.</p>
              </div>
            ) : (
              <form onSubmit={handleInquirySubmit} className="space-y-3 text-xs font-body">
                <div>
                  <label className="block text-slate-700 font-bold mb-1">Full Name *</label>
                  <input
                    type="text"
                    required
                    value={inquiryForm.name}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, name: e.target.value })}
                    placeholder="Enter your name"
                    className="w-full border rounded-xl p-2.5 text-slate-900 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    value={inquiryForm.phone}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, phone: e.target.value })}
                    placeholder="Enter 10-digit phone number"
                    className="w-full border rounded-xl p-2.5 text-slate-900 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Email Address</label>
                  <input
                    type="email"
                    value={inquiryForm.email}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, email: e.target.value })}
                    placeholder="Enter business email"
                    className="w-full border rounded-xl p-2.5 text-slate-900 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div>
                  <label className="block text-slate-700 font-bold mb-1">Target Storage Capacity / Requirements</label>
                  <textarea
                    rows={3}
                    value={inquiryForm.msg}
                    onChange={(e) => setInquiryForm({ ...inquiryForm, msg: e.target.value })}
                    placeholder="e.g., Interested in reserving 500 MT cold room space starting Q3 2026..."
                    className="w-full border rounded-xl p-2.5 text-slate-900 focus:outline-none focus:border-blue-500"
                  />
                </div>

                <div className="pt-2 flex justify-end gap-2">
                  <button
                    type="button"
                    onClick={() => setSelectedFacility(null)}
                    className="px-4 py-2 rounded-xl border text-slate-600 hover:bg-slate-100"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold"
                  >
                    Submit Inquiry
                  </button>
                </div>
              </form>
            )}
          </div>
        </div>
      )}

      <Footer />
    </div>
  );
}
