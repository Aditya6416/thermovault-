"use client";

import React, { useState, useEffect, useMemo } from "react";
import { usePathname } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import {
  HelpCircle,
  ChevronDown,
  Search,
  CheckCircle2,
  Copy,
  ThumbsUp,
  ThumbsDown,
  Sparkles,
  MessageSquare,
  Sun,
  Moon,
  ShieldCheck,
  RefreshCw,
} from "lucide-react";
import { FaqEntity, FaqItem, FaqSchemaLD } from "@/types/faq";
import { getFaqsForService } from "@/data/serviceFaqs";

interface ServiceFaqSectionProps {
  /** Optional explicit service slug. If omitted, automatically derived from route pathname */
  serviceSlug?: string;
  /** Optional custom section title */
  title?: string;
  /** Optional subtitle or description */
  description?: string;
  /** Force specific theme mode if desired */
  themeMode?: "dark" | "light";
}

export default function ServiceFaqSection({
  serviceSlug,
  title = "Frequently Asked Questions",
  description = "Technical specifications, operating economics, warranty terms, and subsidy guidance answered by ThermoVault engineering experts.",
  themeMode = "dark",
}: ServiceFaqSectionProps) {
  const pathname = usePathname();

  // Determine active service slug from prop or current route URL
  const activeSlug = useMemo(() => {
    if (serviceSlug) return serviceSlug;
    if (!pathname) return "cold-storage";
    return pathname.replace(/^\/services\//, "").replace(/^\//, "");
  }, [serviceSlug, pathname]);

  // State management
  const [faqs, setFaqs] = useState<FaqItem[]>([]);
  const [schema, setSchema] = useState<FaqSchemaLD | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isDarkMode, setIsDarkMode] = useState(themeMode === "dark");
  const [expandedIdx, setExpandedIdx] = useState<number | null>(0); // Single open at a time
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedTopicFilter, setSelectedTopicFilter] = useState<string>("all");
  const [copiedId, setCopiedId] = useState<string | null>(null);
  const [helpfulMap, setHelpfulMap] = useState<Record<string, "yes" | "no">>({});

  // Dynamic API Fetch from /api/faqs?serviceSlug={slug}
  useEffect(() => {
    let isMounted = true;
    setIsLoading(true);

    async function fetchFaqs() {
      try {
        const res = await fetch(`/api/faqs?serviceSlug=${encodeURIComponent(activeSlug)}`);
        const json = await res.json();

        if (isMounted && json.success && Array.isArray(json.data) && json.data.length > 0) {
          const apiFaqs: FaqItem[] = json.data.map((item: FaqEntity) => ({
            id: item.id,
            q: item.question,
            a: item.answer,
            topic: (item.seoKeywords && item.seoKeywords[1]) ? (item.seoKeywords[1] as any) : "installation",
            displayOrder: item.displayOrder,
            status: item.status,
            serviceSlug: item.serviceSlug,
          }));

          setFaqs(apiFaqs);
          if (json.schema) setSchema(json.schema);
          setIsLoading(false);
          return;
        }
      } catch (err) {
        console.warn("API fetch failed, falling back to seed FAQs:", err);
      }

      // Fallback to static data if offline or API returns empty
      if (isMounted) {
        const fallback = getFaqsForService(activeSlug);
        setFaqs(fallback);
        setIsLoading(false);
      }
    }

    fetchFaqs();

    return () => {
      isMounted = false;
    };
  }, [activeSlug]);

  // Topic category options
  const topicCategories = [
    { key: "all", label: "All Questions" },
    { key: "specs", label: "Installation & Specs" },
    { key: "finance", label: "Cost & Energy" },
    { key: "subsidy", label: "Subsidies & ROI" },
    { key: "support", label: "Warranty & Support" },
  ];

  // Filter FAQs based on search & category
  const filteredFaqs = useMemo(() => {
    return faqs.filter((item) => {
      const query = searchQuery.toLowerCase().trim();
      const matchesQuery =
        !query ||
        item.q.toLowerCase().includes(query) ||
        item.a.toLowerCase().includes(query);

      let matchesTopic = true;
      if (selectedTopicFilter === "specs") {
        matchesTopic = ["installation", "capacity", "customisation"].includes(
          item.topic || ""
        ) || item.q.toLowerCase().includes("install") || item.q.toLowerCase().includes("capacity");
      } else if (selectedTopicFilter === "finance") {
        matchesTopic = [
          "electricity_consumption",
          "operating_cost",
        ].includes(item.topic || "") || item.q.toLowerCase().includes("electric") || item.q.toLowerCase().includes("cost");
      } else if (selectedTopicFilter === "subsidy") {
        matchesTopic = ["subsidies", "roi"].includes(item.topic || "") || item.q.toLowerCase().includes("subsidy") || item.q.toLowerCase().includes("roi");
      } else if (selectedTopicFilter === "support") {
        matchesTopic = [
          "warranty",
          "lifespan",
          "maintenance",
          "support",
          "safety",
          "service_locations",
        ].includes(item.topic || "") || item.q.toLowerCase().includes("warranty") || item.q.toLowerCase().includes("support");
      }

      return matchesQuery && matchesTopic;
    });
  }, [faqs, searchQuery, selectedTopicFilter]);

  const handleCopyLink = (e: React.MouseEvent, id: string) => {
    e.stopPropagation();
    const url = `${window.location.origin}${window.location.pathname}#faq-${id}`;
    navigator.clipboard.writeText(url);
    setCopiedId(id);
    setTimeout(() => setCopiedId(null), 2000);
  };

  const handleHelpfulToggle = (id: string, vote: "yes" | "no") => {
    setHelpfulMap((prev) => ({ ...prev, [id]: vote }));
  };

  const handleKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      setExpandedIdx(expandedIdx === idx ? null : idx);
    }
  };

  return (
    <section
      className={`relative w-full py-14 transition-colors duration-300 ${
        isDarkMode
          ? "bg-gradient-to-b from-[#061527]/90 via-[#0A1F38]/60 to-[#061527]/90 text-white border-t border-white/10"
          : "bg-gradient-to-b from-slate-50 via-white to-slate-50 text-slate-900 border-t border-slate-200"
      }`}
    >
      {/* Schema.org JSON-LD Structured Data */}
      {schema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }}
        />
      )}

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 pb-6 border-b border-white/10">
          <div className="space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-bold uppercase tracking-wider">
              <Sparkles className="h-3.5 w-3.5" />
              Live DB &amp; FAQ Schema Integrated
            </div>
            <h2 className={`text-2xl sm:text-3xl font-extrabold font-display uppercase tracking-tight flex items-center gap-3 ${isDarkMode ? "text-white" : "text-[#0c2340]"}`}>
              <HelpCircle className="h-7 w-7 text-blue-500 shrink-0" />
              {title}
            </h2>
            <p className={`text-xs sm:text-sm max-w-2xl leading-relaxed font-body ${isDarkMode ? "text-slate-300" : "text-slate-600"}`}>
              {description}
            </p>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {/* Dark / Light Mode Toggle */}
            <button
              onClick={() => setIsDarkMode(!isDarkMode)}
              title="Toggle Light / Dark Mode"
              className={`p-2.5 rounded-xl border text-xs font-mono transition-all flex items-center gap-1.5 ${
                isDarkMode
                  ? "bg-white/5 border-white/10 text-amber-300 hover:bg-white/10"
                  : "bg-slate-100 border-slate-300 text-slate-700 hover:bg-slate-200"
              }`}
            >
              {isDarkMode ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
              <span className="hidden sm:inline">{isDarkMode ? "Light Mode" : "Dark Mode"}</span>
            </button>

            <a
              href="#sizing-form-card"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs tracking-wide transition-all shadow-lg shadow-blue-600/20 active:scale-95"
            >
              <MessageSquare className="h-3.5 w-3.5" />
              Ask Engineers
            </a>
          </div>
        </div>

        {/* Search Bar & Topic Filter Tabs */}
        <div className="space-y-4">
          <div className="relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search questions by keyword (e.g., electricity, warranty, subsidy, installation)..."
              className={`w-full border rounded-2xl pl-11 pr-12 py-3.5 text-xs sm:text-sm placeholder-slate-400 focus:outline-none focus:border-blue-500 focus:ring-1 focus:ring-blue-500 transition-all font-body ${
                isDarkMode
                  ? "bg-[#0C2340]/60 border-white/10 text-white"
                  : "bg-white border-slate-300 text-slate-900 shadow-sm"
              }`}
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery("")}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs text-slate-400 hover:text-blue-500 font-bold"
              >
                Clear
              </button>
            )}
          </div>

          {/* Topic Filter Pills */}
          <div className="flex items-center gap-2 overflow-x-auto pb-2 scrollbar-none">
            {topicCategories.map((cat) => {
              const isActive = selectedTopicFilter === cat.key;
              return (
                <button
                  key={cat.key}
                  onClick={() => setSelectedTopicFilter(cat.key)}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold whitespace-nowrap transition-all select-none ${
                    isActive
                      ? "bg-blue-600 text-white shadow-md shadow-blue-600/30 border border-blue-400"
                      : isDarkMode
                      ? "bg-[#0C2340]/40 border border-white/5 text-slate-400 hover:text-slate-200 hover:bg-white/5"
                      : "bg-slate-100 border border-slate-200 text-slate-600 hover:bg-slate-200 hover:text-slate-900"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* Accordion FAQ List */}
        <div className="space-y-3.5">
          {isLoading ? (
            // Skeleton Loading State
            <div className="space-y-3">
              {[1, 2, 3, 4].map((n) => (
                <div
                  key={n}
                  className={`p-5 rounded-2xl border animate-pulse flex items-center justify-between ${
                    isDarkMode ? "bg-white/5 border-white/5" : "bg-slate-100 border-slate-200"
                  }`}
                >
                  <div className="h-4 bg-slate-400/20 rounded w-3/4"></div>
                  <div className="h-4 w-4 bg-slate-400/20 rounded-full"></div>
                </div>
              ))}
            </div>
          ) : filteredFaqs.length === 0 ? (
            <div
              className={`p-10 rounded-2xl border text-center space-y-3 ${
                isDarkMode ? "border-white/5 bg-[#0C2340]/30" : "border-slate-200 bg-white"
              }`}
            >
              <HelpCircle className="h-8 w-8 text-slate-400 mx-auto" />
              <p className={`text-sm font-bold font-display ${isDarkMode ? "text-slate-300" : "text-slate-800"}`}>
                No matching questions found
              </p>
              <p className="text-xs text-slate-400 font-body">
                Try refining your search term or selecting a different topic filter above.
              </p>
            </div>
          ) : (
            filteredFaqs.map((item, idx) => {
              const isOpen = expandedIdx === idx;
              const hasVoted = helpfulMap[item.id];
              const contentId = `faq-content-${item.id}`;

              return (
                <div
                  key={item.id}
                  id={`faq-${item.id}`}
                  className={`rounded-2xl border transition-all duration-300 overflow-hidden ${
                    isOpen
                      ? isDarkMode
                        ? "bg-[#0C2340]/90 border-blue-500/40 shadow-[0_0_20px_rgba(59,130,246,0.12)]"
                        : "bg-white border-blue-500 shadow-md ring-1 ring-blue-500/20"
                      : isDarkMode
                      ? "bg-[#0C2340]/40 border-white/5 hover:border-white/15 hover:bg-[#0C2340]/60"
                      : "bg-white border-slate-200 hover:border-blue-400 hover:shadow-sm"
                  }`}
                >
                  {/* Accessible Accordion Header Button */}
                  <button
                    aria-expanded={isOpen}
                    aria-controls={contentId}
                    onKeyDown={(e) => handleKeyDown(e, idx)}
                    onClick={() => setExpandedIdx(isOpen ? null : idx)}
                    className="w-full flex items-start justify-between gap-4 p-5 text-left transition-all select-none group focus:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
                  >
                    <div className="flex items-start gap-3.5">
                      <div
                        className={`h-7 w-7 rounded-lg flex items-center justify-center shrink-0 mt-0.5 transition-colors ${
                          isOpen
                            ? "bg-blue-600 text-white shadow-sm"
                            : isDarkMode
                            ? "bg-white/5 border border-white/10 text-slate-400 group-hover:text-slate-200"
                            : "bg-slate-100 border border-slate-200 text-slate-600 group-hover:text-blue-600"
                        }`}
                      >
                        <span className="text-xs font-mono font-bold">
                          Q{idx + 1}
                        </span>
                      </div>
                      <span
                        className={`text-xs sm:text-sm font-bold font-display tracking-wide leading-snug transition-colors ${
                          isOpen
                            ? "text-blue-400"
                            : isDarkMode
                            ? "text-white group-hover:text-blue-300"
                            : "text-[#0c2340] group-hover:text-blue-600"
                        }`}
                      >
                        {item.q}
                      </span>
                    </div>

                    <div className="flex items-center gap-2 shrink-0 pt-0.5">
                      <button
                        title="Copy direct link to this question"
                        onClick={(e) => handleCopyLink(e, item.id)}
                        className="p-1 rounded-md text-slate-400 hover:text-blue-500 hover:bg-white/5 transition-colors"
                      >
                        {copiedId === item.id ? (
                          <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                        ) : (
                          <Copy className="h-3.5 w-3.5" />
                        )}
                      </button>
                      <ChevronDown
                        className={`h-4 w-4 transition-transform duration-300 ${
                          isOpen
                            ? "rotate-180 text-blue-500"
                            : "text-slate-400 group-hover:text-blue-500"
                        }`}
                      />
                    </div>
                  </button>

                  {/* Accordion Body */}
                  <AnimatePresence initial={false}>
                    {isOpen && (
                      <motion.div
                        id={contentId}
                        role="region"
                        aria-labelledby={`faq-${item.id}`}
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25, ease: "easeInOut" }}
                      >
                        <div className={`p-5 pt-0 border-t space-y-4 ${isDarkMode ? "border-white/5" : "border-slate-100"}`}>
                          <div
                            className={`text-xs sm:text-sm leading-relaxed font-body pt-4 ${
                              isDarkMode ? "text-slate-300" : "text-slate-700"
                            }`}
                            dangerouslySetInnerHTML={{ __html: item.a }}
                          />

                          {/* Footer Meta & Feedback */}
                          <div className={`flex flex-wrap items-center justify-between gap-3 pt-3 border-t text-[11px] font-mono ${isDarkMode ? "border-white/5 text-slate-400" : "border-slate-100 text-slate-500"}`}>
                            <span className="capitalize px-2.5 py-0.5 rounded bg-blue-500/10 border border-blue-500/20 text-blue-400 font-bold">
                              Topic: {(item.topic || "general").replace(/_/g, " ")}
                            </span>

                            <div className="flex items-center gap-3">
                              <span>Was this helpful?</span>
                              <div className="flex items-center gap-1.5">
                                <button
                                  onClick={() => handleHelpfulToggle(item.id, "yes")}
                                  className={`p-1 rounded transition-colors ${
                                    hasVoted === "yes"
                                      ? "text-emerald-500 font-bold"
                                      : "text-slate-400 hover:text-blue-500"
                                  }`}
                                >
                                  <ThumbsUp className="h-3.5 w-3.5" />
                                </button>
                                <button
                                  onClick={() => handleHelpfulToggle(item.id, "no")}
                                  className={`p-1 rounded transition-colors ${
                                    hasVoted === "no"
                                      ? "text-rose-500 font-bold"
                                      : "text-slate-400 hover:text-blue-500"
                                  }`}
                                >
                                  <ThumbsDown className="h-3.5 w-3.5" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })
          )}
        </div>
      </div>
    </section>
  );
}
