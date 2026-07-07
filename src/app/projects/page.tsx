"use client";

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import {
  Milestone,
  CheckCircle2,
  Compass,
  Calendar,
  ArrowUpRight,
  ShieldCheck,
  Users,
  MapPin,
  Clock,
  Sparkles,
  Star,
  Quote,
  MessageSquare,
  Award,
  ChevronLeft,
  ChevronRight,
  X,
  Maximize2,
  ChevronDown,
  Thermometer,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ProjectItem {
  title: string;
  location: string;
  category: string;
  size: string;
  image: string;
  desc: string;
  clientName?: string;
  industry?: string;
  capacity?: string;
  temperatureRange?: string;
  completionDate?: string;
  projectPhotos?: string[];
}

export default function ProjectsPage() {
  const [filter, setFilter] = useState<string>("all");
  const [projects, setProjects] = useState<ProjectItem[]>([
    {
      title: "Large-Scale Dairy Cold Warehouse",
      location: "Pune, Maharashtra",
      category: "interiors",
      size: "500 MT Capacity",
      image: "/images/dairy_warehouse_storage.png",
      desc: "Rigged with pre-insulated heavy duty cam-lock panels and custom concrete floor slabs to support constant forklift operations.",
    },
    {
      title: "Multi-Compressor Condensing Rack",
      location: "Nashik, Maharashtra",
      category: "machinery",
      size: "Multi-Scroll 120 HP",
      image: "/images/compressors.png",
      desc: "Centralized parallel rack system delivering massive cooling loads with step-by-step digital scroll motor modulation.",
    },
    {
      title: "Fast-cycle Shock Meat Blast Freezer",
      location: "Aurangabad, Maharashtra",
      category: "execution",
      size: "10 MT Batch",
      image: "/images/meat_blast_freezer.png",
      desc: "Achieves rapid cooling from +70°C down to severe sub-zero -18°C in under 90 minutes to preserve food cell texture.",
    },
    {
      title: "Deep Freezer Room Assembly",
      location: "Hyderabad, Telangana",
      category: "interiors",
      size: "-25°C Sub-Zero Hold",
      image: "/images/deep_freezer_room.png",
      desc: "Equipped with severe low-temperature air drop pressure relief valves and pre-insulated anti-frost floor grids.",
    },
    {
      title: "Integrated Electrical PLC Control Panel",
      location: "Pune, Maharashtra",
      category: "machinery",
      size: "IP65 Weatherproof",
      image: "/images/control_panel_unit.png",
      desc: "Features interactive touch controls, high-voltage phase sequence selectors, and real-time remote cloud telemetry integrations.",
    },
    {
      title: "Dairy Processing & Chilling Plant",
      location: "Anand, Gujarat",
      category: "interiors",
      size: "20,000 LPD Chilling",
      image: "/images/milk_chilling_room.png",
      desc: "Raw milk holding cold rooms designed with integrated SS-304 food-grade sanitization washdowns.",
    },
    {
      title: "Dual-Discharge Ceiling Air Evaporator",
      location: "Kolhapur, Maharashtra",
      category: "machinery",
      size: "Heavy Duty Finned",
      image: "/images/evaporator.png",
      desc: "High velocity evaporator coils using standard hot gas defrost bypass circuits to eliminate operational ice blockages.",
    },
    {
      title: "Frozen Prawn Storage Hold",
      location: "Ratnagiri, Maharashtra",
      category: "execution",
      size: "-25°C Blast-Locked",
      image: "/images/prawn_storage.png",
      desc: "Sub-zero storage of export-grade catches featuring airtight insulated panels and dual-evaporator cooling grids.",
    },
    {
      title: "Controlled Atmosphere Banana Ripening Room",
      location: "Solapur, Maharashtra",
      category: "execution",
      size: "40 MT Capacity",
      image: "/images/ripening_chamber.png",
      desc: "Uniform ripening chambers utilizing automatic ethylene gas dosing selectors, carbon dioxide venting controls, and PLC curves.",
    },
    {
      title: "Dairy Product Cold Storage",
      location: "Bangalore, Karnataka",
      category: "interiors",
      size: "Paneer & Curd Rooms",
      image: "/images/dairy_product_cold_room.png",
      desc: "Medium temperature cold room optimized for packing, curing, and storage of high-velocity fresh milk derivatives.",
    },
    {
      title: "Heavy Industrial Flake Ice Machine",
      location: "Chennai, Tamil Nadu",
      category: "machinery",
      size: "15 TPD Output",
      image: "/images/ice_flake_machine.png",
      desc: "Vertical freezing ice drums delivering dry, highly sub-cooled ice flakes for seaport storage and transport boxes.",
    },
    {
      title: "Heavy Sliding Door Cold Room Assembly",
      location: "Indore, Madhya Pradesh",
      category: "execution",
      size: "Airtight Seal",
      image: "/images/cold_room_door.png",
      desc: "Equipped with severe low-temp gasket heating cables, heavy duty lock latches, and integrated internal safety release buttons.",
    },
    {
      title: "On-Site Telemetry Calibration & AMC Checks",
      location: "Mumbai, Maharashtra",
      category: "execution",
      size: "AMC Support",
      image: "/images/technician.png",
      desc: "Preventative diagnostics checking oil levels, suction lines, suction gas superheat, and wireless telemetry signals.",
    },
  ]);
  const [activeLightboxProject, setActiveLightboxProject] = useState<ProjectItem | null>(null);
  const [visibleCount, setVisibleCount] = useState(6);

  const handleFilterChange = (newFilter: string) => {
    setFilter(newFilter);
    setVisibleCount(6);
  };

  useEffect(() => {
    async function loadProjects() {
      try {
        const res = await fetch("/api/thermo-admin");
        const json = await res.json();
        if (json.success && json.data?.projects) {
          setProjects(json.data.projects);
        }
      } catch (err) {
        console.error("Error loading projects:", err);
      }
    }
    loadProjects();
  }, []);

  const filteredProjects = filter === "all" ? projects : projects.filter((p) => p.category === filter);

  // Lightbox index calculations for carousel
  const activeIdx = activeLightboxProject 
    ? filteredProjects.findIndex((p) => p.title === activeLightboxProject.title) 
    : -1;

  const handlePrevProject = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (activeIdx > 0) {
      setActiveLightboxProject(filteredProjects[activeIdx - 1]);
    } else {
      setActiveLightboxProject(filteredProjects[filteredProjects.length - 1]);
    }
  };

  const handleNextProject = (e?: React.MouseEvent) => {
    if (e) e.stopPropagation();
    if (activeIdx < filteredProjects.length - 1) {
      setActiveLightboxProject(filteredProjects[activeIdx + 1]);
    } else {
      setActiveLightboxProject(filteredProjects[0]);
    }
  };

  // Keyboard navigation listener
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!activeLightboxProject) return;
      if (e.key === "Escape") setActiveLightboxProject(null);
      if (e.key === "ArrowLeft") handlePrevProject();
      if (e.key === "ArrowRight") handleNextProject();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [activeLightboxProject, filteredProjects]);

  const defaultTestimonials = [
    {
      name: "Suresh Yadav",
      company: "Dairy & Milk Processing Plant, Pune",
      rating: 5,
      testimonial: "ThermoVault installed a state-of-the-art milk chilling and cold storage system for our 20,000 LPD dairy plant. The SS-304 food-grade panels and integrated washdown system exceeded every expectation. Our milk freshness window increased by 3 days.",
      photo: "/images/logo.png",
    },
    {
      name: "Priya Iyer",
      company: "Pharma Logistics, Chennai",
      rating: 5,
      testimonial: "We needed strict temperature-controlled storage for our pharmaceutical products at 2°C to 8°C. ThermoVault delivered a validated cold room with digital monitoring and alarm systems. Regulatory audits have been smooth ever since.",
      photo: "/images/logo.png",
    },
    {
      name: "Mohammed Shaikh",
      company: "Seafood Export House, Ratnagiri",
      rating: 5,
      testimonial: "Our blast freezer and -25°C frozen prawn storage facility was designed and executed by ThermoVault within 6 weeks. The dual evaporator grid and airtight insulated panels maintain perfect sub-zero conditions for our export-grade catch.",
      photo: "/images/logo.png",
    },
    {
      name: "Ramesh Patil",
      company: "Agro Cold Chain Operator, Nashik",
      rating: 5,
      testimonial: "ThermoVault guided us through the entire NHB subsidy process and helped us get a 35% back-ended capital grant on our 500 MT horticulture cold store. The project was completed on schedule and within budget. Highly recommended!",
      photo: "/images/logo.png",
    },
  ];

  const [testimonials, setTestimonials] = useState<any[]>(defaultTestimonials);

  useEffect(() => {
    async function loadTestimonials() {
      try {
        const res = await fetch("/api/thermo-admin");
        const json = await res.json();
        if (json.success && json.data?.testimonials && json.data.testimonials.length > 0) {
          setTestimonials(json.data.testimonials);
        }
      } catch (err) {
        console.error("Error loading testimonials:", err);
      }
    }
    loadTestimonials();
  }, []);

  const [carouselIndex, setCarouselIndex] = useState(0);
  const [carouselPaused, setCarouselPaused] = useState(false);

  // Auto-advance carousel every 4 seconds
  useEffect(() => {
    if (carouselPaused || testimonials.length <= 1) return;
    const timer = setInterval(() => {
      setCarouselIndex((prev) => (prev + 1) % testimonials.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [carouselPaused, testimonials.length]);


  // Dynamic filter counters
  const allCount = projects.length;
  const interiorsCount = projects.filter((p) => p.category === "interiors").length;
  const machineryCount = projects.filter((p) => p.category === "machinery").length;
  const executionCount = projects.filter((p) => p.category === "execution").length;

  return (
    <div className="flex flex-col flex-1 min-h-screen bg-white text-slate-800 selection:bg-blue-600 selection:text-white">
      {/* Header */}
      <Navbar />

      {/* Hero Header with image background */}
      <section 
        className="relative bg-cover bg-center bg-no-repeat py-20 text-white overflow-hidden"
        style={{ backgroundImage: "url('/images/hero_background.png')" }}
      >
        {/* Dark Navy Tint Overlay */}
        <div className="absolute inset-0 bg-[#0C2340]/80" />

        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4 z-10 text-center md:text-left">
          <div className="flex items-center justify-center md:justify-start gap-2 text-[10px] font-bold uppercase tracking-wider text-teal-light font-mono">
            <Sparkles className="h-3.5 w-3.5" />
            <Link href="/" className="hover:text-white transition-colors">Home</Link>
            <span className="text-white/40">/</span>
            <span className="text-slate-300">Projects</span>
          </div>
          <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl font-display">
            Proposed Engineering &amp; <span className="text-blue-400">3D Concept Gallery</span>
          </h1>
          <p className="max-w-2xl text-xs sm:text-sm text-slate-200/90 leading-relaxed font-body">
            Explore 3D blueprints, custom engineering layouts, and concept designs illustrating how our upcoming cold chain systems and refrigeration projects will look.
          </p>

          <div className="flex flex-wrap items-center justify-center md:justify-start gap-5 pt-2 text-[10px] font-bold text-slate-300">
            <span className="flex items-center gap-1.5"><CheckCircle2 className="h-4 w-4 text-blue-400" /> Custom Solutions</span>
            <span className="flex items-center gap-1.5"><ShieldCheck className="h-4 w-4 text-blue-400" /> Quality Assured</span>
            <span className="flex items-center gap-1.5"><Clock className="h-4 w-4 text-blue-400" /> On-Time Delivery</span>
            <span className="flex items-center gap-1.5"><Compass className="h-4 w-4 text-blue-400" /> Pan India Service</span>
          </div>
        </div>
      </section>

      {/* Navy Stats Ribbon */}
      <section className="bg-[#0C2340] text-white py-6 border-b border-white/5 relative z-10">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-5 gap-1.5 sm:gap-6 text-center">
          {[
            { label: "PUF Core Density", value: "40 kg/m³", icon: ShieldCheck },
            { label: "Thermal Conductivity", value: "0.022 W/mK", icon: Thermometer },
            { label: "Govt Subsidy Audited", value: "35% - 50%", icon: Award },
            { label: "Micro-Climate Tracking", value: "24/7", icon: Clock },
            { label: "Food-Grade Materials", value: "100%", icon: CheckCircle2 },
          ].map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <div key={idx} className="flex flex-col items-center gap-1 p-0.5 sm:p-2">
                <Icon className="h-3.5 w-3.5 sm:h-5 sm:w-5 text-blue-400" />
                <div className="text-[10px] sm:text-2xl font-extrabold font-mono leading-none">{stat.value}</div>
                <div className="text-[6px] sm:text-[9px] font-bold uppercase tracking-wider text-slate-300 font-mono text-center leading-tight">
                  {stat.label}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Projects Gallery Section */}
      <section className="py-20 bg-slate-50 relative overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(#e2e8f0_1px,transparent_1px)] [background-size:24px_24px] opacity-60 pointer-events-none" />
        
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-12 relative z-10">
          <div className="text-center space-y-3 max-w-3xl mx-auto">
            <span className="text-[10px] font-bold uppercase tracking-wider text-blue-600 font-mono block">
              PROPOSED DESIGNS &amp; 3D CONCEPTS
            </span>
            <h2 className="text-3xl font-extrabold text-[#0c2340] font-display">
              Proposed Cold Storage Concepts. <span className="text-blue-600">Uncompromised Engineering.</span>
            </h2>
            <p className="text-xs text-slate-500 font-body leading-relaxed">
              Browse through our 3D CAD blueprints and conceptual models showing the design precision of our planned structural panels, clean rooms, heavy-duty condensing machinery, and real-time electronic panel setups. Click any project card to open full-screen lightbox details.
            </p>
          </div>

          {/* Dynamic Tabs Filters with Counters */}
          <div className="flex flex-wrap justify-center gap-2 pb-8 max-w-3xl mx-auto border-b border-slate-200">
            {[
              { id: "all", label: "All Concepts", count: allCount },
              { id: "interiors", label: "Interior Concepts", count: interiorsCount },
              { id: "machinery", label: "Machinery Systems", count: machineryCount },
              { id: "execution", label: "Proposed Deployments", count: executionCount },
            ].map((btn) => (
              <button
                key={btn.id}
                onClick={() => handleFilterChange(btn.id as any)}
                className={`rounded-full px-4 py-2 text-xs font-bold transition-all duration-300 active:scale-95 flex items-center gap-2 border ${
                  filter === btn.id
                    ? "bg-[#0c2340] text-white border-[#0c2340] shadow-md shadow-slate-900/10"
                    : "bg-white text-slate-600 border-slate-200 hover:text-slate-900 hover:bg-slate-50 hover:border-slate-300"
                }`}
              >
                <span>{btn.label}</span>
                <span className={`text-[9px] font-extrabold font-mono px-1.5 py-0.5 rounded-full ${
                  filter === btn.id ? "bg-white/20 text-white" : "bg-slate-100 text-slate-500"
                }`}>
                  {btn.count}
                </span>
              </button>
            ))}
          </div>

          {/* Staggered Masonry Layout Column Container */}
          <motion.div 
            layout 
            className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6 [column-fill:_balance]"
          >
            <AnimatePresence mode="popLayout">
              {filteredProjects.slice(0, visibleCount).map((p, idx) => (
                <motion.div
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.4, ease: "easeOut" }}
                  whileHover={{ 
                    y: -5,
                    scale: 1.015,
                    boxShadow: "0 20px 25px -5px rgba(24, 95, 165, 0.08), 0 10px 10px -5px rgba(24, 95, 165, 0.03)"
                  }}
                  key={p.title}
                  onClick={() => setActiveLightboxProject(p)}
                  className="break-inside-avoid inline-block w-full rounded-2xl overflow-hidden border border-slate-200 bg-white shadow-sm flex flex-col justify-between transition-all duration-300 cursor-pointer group"
                >
                  <div className="relative w-full overflow-hidden" style={{ aspectRatio: idx % 3 === 0 ? "4/3" : idx % 3 === 1 ? "16/10" : "16/11" }}>
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      className="object-cover transition-transform duration-500 group-hover:scale-105"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                    
                    {/* Dark/Neon Hover Overlay */}
                    <div className="absolute inset-0 bg-slate-950/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center pointer-events-none z-10">
                      <div className="bg-[#0C2340]/90 text-white p-3 rounded-full shadow-lg border border-white/10 transform translate-y-3 group-hover:translate-y-0 transition-all duration-300">
                        <Maximize2 className="h-4.5 w-4.5 text-teal-light" />
                      </div>
                    </div>

                    {/* Size Badge */}
                    <div className="absolute bottom-3 left-3 rounded-lg bg-[#0c2340]/90 border border-white/5 backdrop-blur-sm px-2.5 py-0.5 text-[9px] font-bold text-white font-mono uppercase z-10 shadow-sm">
                      {p.size}
                    </div>
                  </div>

                  <div className="p-5 space-y-2 text-left">
                    <span className="text-[9px] font-extrabold uppercase tracking-wider text-blue-600 font-mono block">
                      {p.category === "interiors" ? "Cold Room Interior" : p.category === "machinery" ? "Machinery & Systems" : "Installation & Execution"}
                    </span>
                    <h3 className="text-sm font-extrabold text-[#0c2340] font-display tracking-tight group-hover:text-blue-600 transition-colors">
                      {p.title}
                    </h3>
                    <p className="text-[11px] text-slate-500 leading-relaxed font-body">
                      {p.desc}
                    </p>
                    <div className="flex items-center gap-1.5 text-[10px] text-slate-400 font-mono pt-1.5 border-t border-slate-100 mt-2">
                      <MapPin className="h-3.5 w-3.5 text-slate-300 shrink-0" />
                      <span>{p.location}</span>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </motion.div>

          {/* Premium Glassmorphic "View More" Button */}
          {filteredProjects.length > visibleCount && (
            <div className="flex justify-center pt-10">
              <button
                onClick={() => setVisibleCount((prev) => prev + 6)}
                className="group relative inline-flex items-center gap-2.5 rounded-full bg-[#0C2340] hover:bg-blue-600 border border-white/10 px-8 py-4 text-xs font-bold text-white shadow-lg active:scale-[0.98] transition-all duration-300 font-display select-none cursor-pointer"
              >
                <span>View More Projects</span>
                <motion.div
                  animate={{ y: [0, 4, 0] }}
                  transition={{ repeat: Infinity, duration: 1.5, ease: "easeInOut" }}
                >
                  <ChevronDown className="h-4 w-4 text-blue-400 group-hover:text-white" />
                </motion.div>
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Immersive Frameless Lightbox Overlay */}
      <AnimatePresence>
        {activeLightboxProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setActiveLightboxProject(null)}
            className="fixed inset-0 z-50 bg-slate-950/95 backdrop-blur-md flex items-center justify-center p-4 md:p-10 select-none"
          >
            {/* Close button top right */}
            <button
              onClick={() => setActiveLightboxProject(null)}
              className="absolute top-4 right-4 z-50 p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-all active:scale-95 shadow-lg"
            >
              <X className="h-5 w-5" />
            </button>

            {/* Left Nav Arrow */}
            <button
              onClick={handlePrevProject}
              className="absolute left-4 z-40 p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-all active:scale-95 shadow-lg"
            >
              <ChevronLeft className="h-5 w-5" />
            </button>

            {/* Right Nav Arrow */}
            <button
              onClick={handleNextProject}
              className="absolute right-4 z-40 p-3 rounded-full bg-white/5 border border-white/10 hover:bg-white/10 text-white transition-all active:scale-95 shadow-lg"
            >
              <ChevronRight className="h-5 w-5" />
            </button>

            {/* Lightbox Content Container */}
            <div 
              onClick={(e) => e.stopPropagation()} 
              className="relative w-full max-w-5xl bg-[#0C2340]/90 border border-white/5 rounded-3xl overflow-hidden grid grid-cols-1 md:grid-cols-12 shadow-2xl overflow-y-auto max-h-[90vh]"
            >
              {/* Image Frame Column */}
              <div className="md:col-span-8 relative aspect-[4/3] md:aspect-auto md:h-[500px] bg-[#071628] flex items-center justify-center">
                <Image
                  src={activeLightboxProject.image}
                  alt={activeLightboxProject.title}
                  fill
                  className="object-contain p-2 md:p-4"
                  sizes="(max-width: 1024px) 100vw, 66vw"
                  priority
                />
              </div>

              {/* Sidebar Description Column */}
              <div className="md:col-span-4 p-6 sm:p-8 flex flex-col justify-between border-t md:border-t-0 md:border-l border-white/5 space-y-6 text-left">
                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-2 border-b border-white/5 pb-4">
                    <span className="text-[9px] font-extrabold uppercase tracking-wider text-teal-light font-mono bg-teal-accent/10 px-2.5 py-0.5 rounded border border-teal-accent/20">
                      {activeLightboxProject.category === "interiors" ? "Cold Room Interior" : activeLightboxProject.category === "machinery" ? "Machinery & Systems" : "Installation & Execution"}
                    </span>
                    <span className="text-[9px] font-extrabold uppercase tracking-wider text-slate-400 font-mono">
                      {activeLightboxProject.size}
                    </span>
                  </div>

                  <h2 className="text-lg sm:text-xl font-bold tracking-tight text-white font-display">
                    {activeLightboxProject.title}
                  </h2>

                  <p className="text-xs text-slate-300 leading-relaxed font-body">
                    {activeLightboxProject.desc}
                  </p>
                </div>

                <div className="space-y-3 pt-6 border-t border-white/5">
                  <div className="flex items-center gap-2 text-xs text-slate-300 font-mono">
                    <MapPin className="h-4 w-4 text-teal-light shrink-0" />
                    <span>Location: <strong>{activeLightboxProject.location}</strong></span>
                  </div>
                  {activeLightboxProject.clientName && (
                    <div className="flex items-center gap-2 text-xs text-slate-300 font-mono">
                      <Users className="h-4 w-4 text-teal-light shrink-0" />
                      <span>Client: <strong>{activeLightboxProject.clientName}</strong></span>
                    </div>
                  )}
                  {activeLightboxProject.capacity && (
                    <div className="flex items-center gap-2 text-xs text-slate-300 font-mono">
                      <Thermometer className="h-4 w-4 text-teal-light shrink-0" />
                      <span>Capacity: <strong>{activeLightboxProject.capacity}</strong></span>
                    </div>
                  )}
                  {activeLightboxProject.temperatureRange && (
                    <div className="flex items-center gap-2 text-xs text-slate-300 font-mono">
                      <Thermometer className="h-4 w-4 text-teal-light shrink-0" />
                      <span>Temp Range: <strong>{activeLightboxProject.temperatureRange}</strong></span>
                    </div>
                  )}
                  {activeLightboxProject.completionDate && (
                    <div className="flex items-center gap-2 text-xs text-slate-300 font-mono">
                      <Calendar className="h-4 w-4 text-teal-light shrink-0" />
                      <span>Completion: <strong>{activeLightboxProject.completionDate}</strong></span>
                    </div>
                  )}
                  <div className="flex items-center gap-2 text-xs text-slate-300 font-mono">
                    <Clock className="h-4 w-4 text-teal-light shrink-0" />
                    <span>Status: <strong className="text-blue-400">Proposed Concept Design / Under Engineering</strong></span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Testimonials Carousel */}
      <section
        className="py-24 relative overflow-hidden"
        style={{ background: "linear-gradient(135deg, #071628 0%, #0C2340 60%, #0d2d54 100%)" }}
      >
        {/* Decorative orbs */}
        <div className="absolute top-0 left-0 w-[500px] h-[500px] bg-blue-500/5 rounded-full -translate-x-1/2 -translate-y-1/2 pointer-events-none blur-3xl" />
        <div className="absolute bottom-0 right-0 w-96 h-96 bg-blue-400/5 rounded-full translate-x-1/2 translate-y-1/2 pointer-events-none blur-3xl" />

        <div className="mx-auto max-w-4xl px-6 sm:px-8 lg:px-10 relative z-10">

          {/* Section Header */}
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 bg-blue-500/10 border border-blue-400/20 rounded-full px-4 py-1.5 mb-5">
              <Star className="h-3 w-3 fill-blue-400 text-transparent" />
              <span className="text-[10px] font-bold uppercase tracking-widest text-blue-400 font-mono">
                Client Testimonials
              </span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-extrabold text-white font-display mb-3">
              Trusted by Businesses <span className="text-blue-400">Across India</span>
            </h2>
            <p className="text-sm text-slate-400 max-w-lg mx-auto leading-relaxed">
              From dairy farms to pharmaceutical logistics — our clients trust ThermoVault for precision cold chain engineering.
            </p>
          </div>

          {/* Carousel */}
          {testimonials.length > 0 && (
            <div
              className="flex flex-col gap-8"
              onMouseEnter={() => setCarouselPaused(true)}
              onMouseLeave={() => setCarouselPaused(false)}
            >
              {/* Card area */}
              <div className="overflow-hidden">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={carouselIndex}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -20 }}
                    transition={{ duration: 0.38, ease: "easeOut" }}
                  >
                    <div
                      className="rounded-2xl p-8 sm:p-10"
                      style={{
                        background: "rgba(255,255,255,0.04)",
                        border: "1px solid rgba(255,255,255,0.1)",
                        boxShadow: "0 25px 50px -12px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.06)"
                      }}
                    >
                      {/* Stars row */}
                      <div className="flex items-center gap-1 mb-6">
                        {[...Array(testimonials[carouselIndex]?.rating || 5)].map((_, i) => (
                          <Star key={i} className="h-5 w-5 fill-amber-400 text-transparent" />
                        ))}
                        <span className="ml-2 text-[10px] text-amber-400/70 font-mono font-bold">
                          {testimonials[carouselIndex]?.rating || 5}.0
                        </span>
                      </div>

                      {/* Large opening quote */}
                      <div className="relative">
                        <span
                          className="absolute -top-4 -left-2 text-7xl font-serif leading-none select-none"
                          style={{ color: "rgba(96,165,250,0.15)" }}
                        >
                          &ldquo;
                        </span>
                        <p className="relative text-base sm:text-xl text-slate-100 leading-relaxed font-light pl-6">
                          {testimonials[carouselIndex]?.testimonial || testimonials[carouselIndex]?.quote}
                        </p>
                      </div>

                      {/* Divider */}
                      <div className="my-8 h-px bg-white/10" />

                      {/* Author */}
                      <div className="flex items-center gap-4">
                        <div
                          className="relative h-14 w-14 rounded-full shrink-0 overflow-hidden"
                          style={{ border: "2px solid rgba(96,165,250,0.4)", background: "#071628" }}
                        >
                          <Image
                            src={testimonials[carouselIndex]?.photo || "/images/logo.png"}
                            alt={testimonials[carouselIndex]?.name || "Client"}
                            fill
                            className="object-cover"
                          />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-base font-bold text-white truncate">
                            {testimonials[carouselIndex]?.name}
                          </p>
                          <p className="text-xs text-blue-300 font-mono mt-0.5 truncate">
                            {testimonials[carouselIndex]?.company || testimonials[carouselIndex]?.role}
                          </p>
                        </div>
                        <div className="shrink-0 hidden sm:flex items-center gap-1.5 bg-green-500/10 border border-green-500/20 rounded-full px-3 py-1">
                          <div className="w-1.5 h-1.5 rounded-full bg-green-400 animate-pulse" />
                          <span className="text-[9px] font-bold text-green-400 uppercase tracking-wider font-mono">Verified</span>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </AnimatePresence>
              </div>

              {/* Progress bar */}
              <div className="w-full h-[3px] bg-white/10 rounded-full overflow-hidden">
                <motion.div
                  key={`progress-${carouselIndex}`}
                  className="h-full rounded-full"
                  style={{ background: "linear-gradient(90deg, #3b82f6, #60a5fa)" }}
                  initial={{ width: "0%" }}
                  animate={{ width: "100%" }}
                  transition={{ duration: carouselPaused ? 0 : 4, ease: "linear" }}
                />
              </div>

              {/* Controls: Prev | Dots | Next */}
              <div className="flex items-center justify-between gap-4">
                <button
                  onClick={() => setCarouselIndex((prev) => (prev - 1 + testimonials.length) % testimonials.length)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all active:scale-95"
                  style={{ background: "rgba(255,255,255,0.06)", border: "1px solid rgba(255,255,255,0.12)" }}
                  aria-label="Previous"
                >
                  <ChevronLeft className="h-4 w-4" />
                  <span className="hidden sm:inline">Previous</span>
                </button>

                <div className="flex items-center gap-2.5">
                  {testimonials.map((_, idx) => (
                    <button
                      key={idx}
                      onClick={() => setCarouselIndex(idx)}
                      aria-label={`Go to ${idx + 1}`}
                      className={`rounded-full transition-all duration-300 ${
                        idx === carouselIndex
                          ? "w-10 h-2.5 bg-blue-400"
                          : "w-2.5 h-2.5 hover:bg-white/50"
                      }`}
                      style={idx !== carouselIndex ? { background: "rgba(255,255,255,0.2)" } : {}}
                    />
                  ))}
                </div>

                <button
                  onClick={() => setCarouselIndex((prev) => (prev + 1) % testimonials.length)}
                  className="flex items-center gap-2 px-5 py-2.5 rounded-full text-sm font-semibold text-white transition-all active:scale-95"
                  style={{ background: "rgba(59,130,246,0.2)", border: "1px solid rgba(96,165,250,0.3)" }}
                  aria-label="Next"
                >
                  <span className="hidden sm:inline">Next</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>

              {/* Counter */}
              <div className="text-center">
                <span className="text-[11px] font-mono text-slate-500">
                  {carouselIndex + 1} / {testimonials.length}
                </span>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* Bottom CTA Ribbon */}
      <section className="py-12 bg-[#0C2340] text-white border-t border-white/5">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between gap-6">
          <div className="space-y-2 text-center md:text-left">
            <h3 className="text-xl font-bold font-display">Have a Project in Mind?</h3>
            <p className="text-xs text-slate-300">Let's build a reliable and efficient cold chain solution for your business.</p>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href="tel:+918055010620"
              className="rounded-md bg-blue-600 px-5 py-3 text-xs font-bold text-white transition-all hover:bg-blue-500 shadow-md active:scale-95"
            >
              Call Now Support
            </a>

            <a
              href="https://wa.me/918055010620"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 rounded-md border border-white/40 bg-white/5 px-5 py-3 text-xs font-bold text-white transition-all hover:bg-white/10 active:scale-95"
            >
              <MessageSquare className="h-4 w-4" />
              <span>WhatsApp Us</span>
            </a>
          </div>
        </div>
      </section>

      {/* Footer */}
      <Footer />
    </div>
  );
}
