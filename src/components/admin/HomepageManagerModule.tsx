"use client";

/* eslint-disable @typescript-eslint/no-explicit-any */
import React, { useState, useEffect } from "react";
import {
  LayoutDashboard,
  Save,
  Eye,
  RotateCcw,
  Sparkles,
  Plus,
  Trash2,
  Image as ImageIcon,
  CheckCircle,
  AlertCircle,
  ChevronDown,
  ChevronUp,
  Layers,
  Settings,
  Globe,
  Upload,
  Folder,
  X,
  RefreshCw,
  Sun,
  Moon,
  MoveUp,
  MoveDown,
  Check,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { HomepageConfig, MediaAsset, UserRole } from "@/types/homepage";

export default function HomepageManagerModule() {
  const [config, setConfig] = useState<HomepageConfig | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [userRole, setUserRole] = useState<UserRole>("super_admin");
  const [activeTab, setActiveTab] = useState<string>("sections");
  const [openSectionId, setOpenSectionId] = useState<string | null>("hero");

  // Media Library Modal state
  const [isMediaModalOpen, setIsMediaModalOpen] = useState(false);
  const [mediaList, setMediaList] = useState<MediaAsset[]>([]);
  const [mediaSearch, setMediaSearch] = useState("");
  const [targetMediaField, setTargetMediaField] = useState<{ section: string; field: string; index?: number } | null>(null);

  // Live Preview Modal state
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [previewTheme, setPreviewTheme] = useState<"dark" | "light">("dark");

  // Toast feedback
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Fetch admin homepage configuration
  const fetchHomepage = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/admin/homepage");
      const json = await res.json();
      if (json.success && json.data) {
        setConfig(json.data);
      } else {
        showToast("Failed to fetch homepage data", "error");
      }
    } catch {
      showToast("Error connecting to API server", "error");
    } finally {
      setIsLoading(false);
    }
  };

  // Fetch Media Library Assets
  const fetchMediaAssets = async () => {
    try {
      const res = await fetch(`/api/media?search=${encodeURIComponent(mediaSearch)}`);
      const json = await res.json();
      if (json.success) {
        setMediaList(json.data || []);
      }
    } catch (err) {
      console.warn("Failed to fetch media assets", err);
    }
  };

  useEffect(() => {
    fetchHomepage();
    fetchMediaAssets();
  }, []);

  useEffect(() => {
    fetchMediaAssets();
  }, [mediaSearch]);

  // Save / Publish Homepage Config
  const handleSaveHomepage = async () => {
    if (!config) return;

    if (userRole === "viewer") {
      showToast("Read Only: Viewers cannot save homepage changes", "error");
      return;
    }

    try {
      const res = await fetch("/api/admin/homepage", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          config,
          userRole,
          updatedBy: userRole === "super_admin" ? "Super Admin" : "Editor",
        }),
      });

      const json = await res.json();
      if (json.success) {
        setConfig(json.data);
        showToast("Homepage CMS updated and published live!");
      } else {
        showToast(json.error || "Failed to publish homepage CMS", "error");
      }
    } catch {
      showToast("Error saving homepage CMS", "error");
    }
  };

  // Move section position up or down
  const handleMoveSection = async (sectionId: string, direction: "up" | "down") => {
    if (!config) return;
    const order = [...(config.sectionOrder || [])];
    const index = order.indexOf(sectionId);
    if (index === -1) return;

    const targetIdx = direction === "up" ? index - 1 : index + 1;
    if (targetIdx < 0 || targetIdx >= order.length) return;

    const temp = order[index];
    order[index] = order[targetIdx];
    order[targetIdx] = temp;

    setConfig({ ...config, sectionOrder: order });

    if (userRole !== "viewer") {
      await fetch("/api/admin/homepage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reorder", sectionOrder: order, userRole }),
      });
      showToast("Section order updated");
    }
  };

  // Toggle Section Enabled / Disabled
  const handleToggleSectionEnabled = (sectionKey: keyof HomepageConfig) => {
    if (!config) return;
    const currentSec = config[sectionKey] as any;
    if (currentSec && typeof currentSec === "object" && "enabled" in currentSec) {
      setConfig({
        ...config,
        [sectionKey]: {
          ...currentSec,
          enabled: !currentSec.enabled,
        },
      });
    }
  };

  // Open Media Selector Drawer
  const openMediaPicker = (section: string, field: string, index?: number) => {
    setTargetMediaField({ section, field, index });
    setIsMediaModalOpen(true);
  };

  // Select Media Asset and bind to target field
  const handleSelectMediaAsset = (asset: MediaAsset) => {
    if (!config || !targetMediaField) return;

    const { section, field, index } = targetMediaField;
    const secObj = { ...((config as any)[section] || {}) };

    if (index !== undefined && Array.isArray(secObj[field])) {
      const arr = [...secObj[field]];
      arr[index] = { ...arr[index], image: asset.url, photo: asset.url, logo: asset.url };
      secObj[field] = arr;
    } else {
      secObj[field] = asset.url;
    }

    setConfig({ ...config, [section]: secObj });
    setIsMediaModalOpen(false);
    showToast(`Asset "${asset.name}" applied to ${section}.${field}`);
  };

  // Restore Revision Snapshot
  const handleRestoreRevision = async (revisionId: string) => {
    if (userRole === "viewer") {
      showToast("Read Only: Viewers cannot restore revisions", "error");
      return;
    }

    try {
      const res = await fetch("/api/admin/homepage", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "restore_revision", revisionId, userRole }),
      });
      const json = await res.json();
      if (json.success) {
        setConfig(json.data);
        showToast("Homepage restored to selected version snapshot");
      } else {
        showToast(json.error || "Failed to restore version", "error");
      }
    } catch {
      showToast("Error restoring revision", "error");
    }
  };

  if (isLoading || !config) {
    return (
      <div className="p-12 text-center text-slate-400 font-mono text-xs flex items-center justify-center gap-2">
        <RefreshCw className="h-4 w-4 animate-spin text-blue-400" />
        <span>Loading Homepage CMS Manager...</span>
      </div>
    );
  }

  const sectionsList = [
    { id: "hero", title: "1. Hero Section", key: "hero" as keyof HomepageConfig },
    { id: "about", title: "2. About ThermoVault Section", key: "about" as keyof HomepageConfig },
    { id: "whyChooseUs", title: "3. Why Choose Us (USPs)", key: "whyChooseUs" as keyof HomepageConfig },
    { id: "servicesPreview", title: "4. Services Preview Grid", key: "servicesPreview" as keyof HomepageConfig },
    { id: "processSection", title: "5. Proven Process Steps", key: "processSection" as keyof HomepageConfig },
    { id: "industriesWeServe", title: "6. Industries We Serve", key: "industriesWeServe" as keyof HomepageConfig },
    { id: "statisticsSection", title: "7. Statistics & Counters", key: "statisticsSection" as keyof HomepageConfig },
    { id: "testimonials", title: "8. Testimonials Showcase", key: "testimonials" as keyof HomepageConfig },
    { id: "clientsLogoSlider", title: "9. Clients Logo Slider", key: "clientsLogoSlider" as keyof HomepageConfig },
    { id: "certifications", title: "10. Certifications & Badges", key: "certifications" as keyof HomepageConfig },
    { id: "gallery", title: "11. Project Photo Gallery", key: "gallery" as keyof HomepageConfig },
    { id: "faqPreview", title: "12. FAQ Preview Accordion", key: "faqPreview" as keyof HomepageConfig },
    { id: "ctaSection", title: "13. Call-To-Action (CTA) Banner", key: "ctaSection" as keyof HomepageConfig },
    { id: "footerPreview", title: "14. Footer Preview Copy", key: "footerPreview" as keyof HomepageConfig },
  ];

  return (
    <div className="space-y-6 text-left">
      {/* Toast Alert Feedback */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className={`fixed top-5 right-5 z-50 px-4 py-3 rounded-2xl border shadow-xl flex items-center gap-3 text-xs font-bold font-mono ${
              toast.type === "success"
                ? "bg-emerald-950/90 border-emerald-500/40 text-emerald-300"
                : "bg-rose-950/90 border-rose-500/40 text-rose-300"
            }`}
          >
            {toast.type === "success" ? (
              <CheckCircle className="h-4 w-4 text-emerald-400" />
            ) : (
              <AlertCircle className="h-4 w-4 text-rose-400" />
            )}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Header & Main Actions */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-bold uppercase tracking-wider mb-2">
            <Sparkles className="h-3.5 w-3.5" />
            Website CMS Module
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-display tracking-tight flex items-center gap-3">
            <LayoutDashboard className="h-7 w-7 text-blue-400" />
            Homepage Manager
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 font-body mt-1">
            Manage all 14 homepage sections, reorder layouts, edit theme tokens, and update SEO metadata in real-time.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <button
            onClick={() => setIsPreviewOpen(true)}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-white font-bold text-xs transition-all cursor-pointer"
          >
            <Eye className="h-4 w-4 text-blue-400" />
            <span>Live Preview</span>
          </button>

          <button
            onClick={handleSaveHomepage}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/20 active:scale-95 transition-all cursor-pointer"
          >
            <Save className="h-4 w-4" />
            <span>Publish Homepage</span>
          </button>
        </div>
      </div>

      {/* Main Tab Controls */}
      <div className="flex items-center gap-2 border-b border-white/10 pb-3 font-mono text-xs overflow-x-auto">
        <button
          onClick={() => setActiveTab("sections")}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === "sections"
              ? "bg-blue-600 text-white font-bold"
              : "bg-white/5 text-slate-400 hover:text-white"
          }`}
        >
          <Layers className="h-4 w-4" />
          <span>14 Homepage Sections</span>
        </button>

        <button
          onClick={() => setActiveTab("global")}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === "global"
              ? "bg-blue-600 text-white font-bold"
              : "bg-white/5 text-slate-400 hover:text-white"
          }`}
        >
          <Settings className="h-4 w-4" />
          <span>Global Theme &amp; Style</span>
        </button>

        <button
          onClick={() => setActiveTab("seo")}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === "seo"
              ? "bg-blue-600 text-white font-bold"
              : "bg-white/5 text-slate-400 hover:text-white"
          }`}
        >
          <Globe className="h-4 w-4" />
          <span>SEO &amp; Metadata</span>
        </button>

        <button
          onClick={() => setActiveTab("revisions")}
          className={`px-4 py-2 rounded-xl flex items-center gap-2 transition-all cursor-pointer ${
            activeTab === "revisions"
              ? "bg-blue-600 text-white font-bold"
              : "bg-white/5 text-slate-400 hover:text-white"
          }`}
        >
          <RotateCcw className="h-4 w-4" />
          <span>Version History ({config.revisions?.length || 0})</span>
        </button>
      </div>

      {/* TAB 1: 14 HOMEPAGE SECTIONS EDITOR */}
      {activeTab === "sections" && (
        <div className="space-y-4">
          <div className="p-4 rounded-2xl bg-[#0C2340]/40 border border-white/10 text-xs font-mono text-slate-300 flex items-center justify-between">
            <span>
              Active Section Order: <strong className="text-blue-300">{config.sectionOrder?.length || 14} sections configured</strong>
            </span>
            <span className="text-slate-400">Use ▲ / ▼ buttons to change display order on website</span>
          </div>

          <div className="space-y-3">
            {sectionsList.map((sec) => {
              const secConfig = (config as any)[sec.key];
              const isEnabled = secConfig?.enabled ?? true;
              const isOpen = openSectionId === sec.id;

              return (
                <div
                  key={sec.id}
                  className={`rounded-2xl border transition-all overflow-hidden ${
                    isOpen
                      ? "bg-[#0C2340]/90 border-blue-500/40 shadow-xl"
                      : "bg-[#0C2340]/40 border-white/10 hover:border-white/20"
                  }`}
                >
                  {/* Section Accordion Header */}
                  <div className="p-4 flex items-center justify-between gap-4 select-none">
                    <div className="flex items-center gap-3">
                      <button
                        onClick={() => handleToggleSectionEnabled(sec.key)}
                        title="Toggle Section Visibility"
                        className={`px-2.5 py-1 rounded-lg font-mono text-[10px] font-bold uppercase transition-all cursor-pointer ${
                          isEnabled
                            ? "bg-emerald-500/20 text-emerald-400 border border-emerald-500/30"
                            : "bg-slate-800 text-slate-400 border border-slate-700"
                        }`}
                      >
                        {isEnabled ? "Visible" : "Hidden"}
                      </button>

                      <h3
                        onClick={() => setOpenSectionId(isOpen ? null : sec.id)}
                        className="text-sm font-bold font-display text-white cursor-pointer hover:text-blue-300 transition-colors"
                      >
                        {sec.title}
                      </h3>
                    </div>

                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => handleMoveSection(sec.id, "up")}
                        title="Move Section Up"
                        className="p-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-blue-600/20 text-slate-400 hover:text-white transition-all cursor-pointer"
                      >
                        <MoveUp className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => handleMoveSection(sec.id, "down")}
                        title="Move Section Down"
                        className="p-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-blue-600/20 text-slate-400 hover:text-white transition-all cursor-pointer"
                      >
                        <MoveDown className="h-3.5 w-3.5" />
                      </button>
                      <button
                        onClick={() => setOpenSectionId(isOpen ? null : sec.id)}
                        className="p-1.5 rounded-lg text-slate-400 hover:text-white transition-all cursor-pointer"
                      >
                        {isOpen ? <ChevronUp className="h-4 w-4 text-blue-400" /> : <ChevronDown className="h-4 w-4" />}
                      </button>
                    </div>
                  </div>

                  {/* Section Editor Drawer */}
                  <AnimatePresence>
                    {isOpen && (
                      <motion.div
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.25 }}
                        className="p-5 pt-0 border-t border-white/10 space-y-4 text-xs font-body"
                      >
                        {/* 1. HERO SECTION EDITOR */}
                        {sec.id === "hero" && (
                          <div className="space-y-4 pt-3">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <label className="block font-bold text-slate-300 mb-1">Badge Text</label>
                                <input
                                  type="text"
                                  value={config.hero.badgeText}
                                  onChange={(e) => setConfig({ ...config, hero: { ...config.hero, badgeText: e.target.value } })}
                                  className="w-full bg-[#061527] border border-white/10 rounded-xl p-2.5 text-white"
                                />
                              </div>
                              <div>
                                <label className="block font-bold text-slate-300 mb-1">Headline Main</label>
                                <input
                                  type="text"
                                  value={config.hero.headline}
                                  onChange={(e) => setConfig({ ...config, hero: { ...config.hero, headline: e.target.value } })}
                                  className="w-full bg-[#061527] border border-white/10 rounded-xl p-2.5 text-white"
                                />
                              </div>
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <label className="block font-bold text-slate-300 mb-1">Highlighted Gradient Text</label>
                                <input
                                  type="text"
                                  value={config.hero.highlightedText}
                                  onChange={(e) => setConfig({ ...config, hero: { ...config.hero, highlightedText: e.target.value } })}
                                  className="w-full bg-[#061527] border border-white/10 rounded-xl p-2.5 text-white"
                                />
                              </div>
                              <div>
                                <label className="block font-bold text-slate-300 mb-1">Sub Heading</label>
                                <input
                                  type="text"
                                  value={config.hero.subHeading}
                                  onChange={(e) => setConfig({ ...config, hero: { ...config.hero, subHeading: e.target.value } })}
                                  className="w-full bg-[#061527] border border-white/10 rounded-xl p-2.5 text-white"
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block font-bold text-slate-300 mb-1">Hero Description</label>
                              <textarea
                                rows={3}
                                value={config.hero.description}
                                onChange={(e) => setConfig({ ...config, hero: { ...config.hero, description: e.target.value } })}
                                className="w-full bg-[#061527] border border-white/10 rounded-xl p-2.5 text-white"
                              />
                            </div>

                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <label className="block font-bold text-slate-300 mb-1">Primary Button Text &amp; URL</label>
                                <div className="flex gap-2">
                                  <input
                                    type="text"
                                    value={config.hero.primaryButtonText}
                                    onChange={(e) => setConfig({ ...config, hero: { ...config.hero, primaryButtonText: e.target.value } })}
                                    placeholder="Text"
                                    className="w-1/2 bg-[#061527] border border-white/10 rounded-xl p-2.5 text-white"
                                  />
                                  <input
                                    type="text"
                                    value={config.hero.primaryButtonUrl}
                                    onChange={(e) => setConfig({ ...config, hero: { ...config.hero, primaryButtonUrl: e.target.value } })}
                                    placeholder="URL"
                                    className="w-1/2 bg-[#061527] border border-white/10 rounded-xl p-2.5 text-white"
                                  />
                                </div>
                              </div>

                              <div>
                                <label className="block font-bold text-slate-300 mb-1">Secondary Button Text &amp; URL</label>
                                <div className="flex gap-2">
                                  <input
                                    type="text"
                                    value={config.hero.secondaryButtonText}
                                    onChange={(e) => setConfig({ ...config, hero: { ...config.hero, secondaryButtonText: e.target.value } })}
                                    placeholder="Text"
                                    className="w-1/2 bg-[#061527] border border-white/10 rounded-xl p-2.5 text-white"
                                  />
                                  <input
                                    type="text"
                                    value={config.hero.secondaryButtonUrl}
                                    onChange={(e) => setConfig({ ...config, hero: { ...config.hero, secondaryButtonUrl: e.target.value } })}
                                    placeholder="URL"
                                    className="w-1/2 bg-[#061527] border border-white/10 rounded-xl p-2.5 text-white"
                                  />
                                </div>
                              </div>
                            </div>

                            <div>
                              <label className="block font-bold text-slate-300 mb-1">Hero Background Image</label>
                              <div className="flex gap-2">
                                <input
                                  type="text"
                                  value={config.hero.backgroundImage}
                                  onChange={(e) => setConfig({ ...config, hero: { ...config.hero, backgroundImage: e.target.value } })}
                                  className="flex-1 bg-[#061527] border border-white/10 rounded-xl p-2.5 text-white font-mono"
                                />
                                <button
                                  onClick={() => openMediaPicker("hero", "backgroundImage")}
                                  className="px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold"
                                >
                                  Select Asset
                                </button>
                              </div>
                            </div>
                          </div>
                        )}

                        {/* 2. ABOUT SECTION EDITOR */}
                        {sec.id === "about" && (
                          <div className="space-y-4 pt-3">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                              <div>
                                <label className="block font-bold text-slate-300 mb-1">Title</label>
                                <input
                                  type="text"
                                  value={config.about.title}
                                  onChange={(e) => setConfig({ ...config, about: { ...config.about, title: e.target.value } })}
                                  className="w-full bg-[#061527] border border-white/10 rounded-xl p-2.5 text-white"
                                />
                              </div>
                              <div>
                                <label className="block font-bold text-slate-300 mb-1">Highlighted Title</label>
                                <input
                                  type="text"
                                  value={config.about.highlightedTitle}
                                  onChange={(e) => setConfig({ ...config, about: { ...config.about, highlightedTitle: e.target.value } })}
                                  className="w-full bg-[#061527] border border-white/10 rounded-xl p-2.5 text-white"
                                />
                              </div>
                            </div>

                            <div>
                              <label className="block font-bold text-slate-300 mb-1">Story Description</label>
                              <textarea
                                rows={4}
                                value={config.about.description}
                                onChange={(e) => setConfig({ ...config, about: { ...config.about, description: e.target.value } })}
                                className="w-full bg-[#061527] border border-white/10 rounded-xl p-2.5 text-white"
                              />
                            </div>
                          </div>
                        )}

                        {/* GENERAL GENERIC JSON/FORM FALLBACK FOR OTHER SECTIONS */}
                        {!["hero", "about"].includes(sec.id) && (
                          <div className="pt-3 space-y-2">
                            <label className="block font-bold text-slate-300 mb-1">Section JSON Configuration</label>
                            <textarea
                              rows={8}
                              value={JSON.stringify((config as any)[sec.key], null, 2)}
                              onChange={(e) => {
                                try {
                                  const parsed = JSON.parse(e.target.value);
                                  setConfig({ ...config, [sec.key]: parsed });
                                } catch {
                                  // Live edit JSON
                                }
                              }}
                              className="w-full bg-[#061527] border border-white/10 rounded-xl p-3 text-white font-mono text-xs"
                            />
                          </div>
                        )}
                      </motion.div>
                    )}
                  </AnimatePresence>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* TAB 2: GLOBAL THEME SETTINGS */}
      {activeTab === "global" && (
        <div className="p-6 rounded-2xl bg-[#0C2340]/60 border border-white/10 space-y-6 text-xs font-body">
          <h3 className="text-base font-bold font-display text-white">Global Color Palette &amp; Style Controls</h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block font-bold text-slate-300 mb-1">Primary Color (Hex)</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={config.globalSettings.primaryColor}
                  onChange={(e) => setConfig({ ...config, globalSettings: { ...config.globalSettings, primaryColor: e.target.value } })}
                  className="h-10 w-12 rounded bg-transparent cursor-pointer"
                />
                <input
                  type="text"
                  value={config.globalSettings.primaryColor}
                  onChange={(e) => setConfig({ ...config, globalSettings: { ...config.globalSettings, primaryColor: e.target.value } })}
                  className="flex-1 bg-[#061527] border border-white/10 rounded-xl p-2 text-white font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-300 mb-1">Secondary Color (Hex)</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={config.globalSettings.secondaryColor}
                  onChange={(e) => setConfig({ ...config, globalSettings: { ...config.globalSettings, secondaryColor: e.target.value } })}
                  className="h-10 w-12 rounded bg-transparent cursor-pointer"
                />
                <input
                  type="text"
                  value={config.globalSettings.secondaryColor}
                  onChange={(e) => setConfig({ ...config, globalSettings: { ...config.globalSettings, secondaryColor: e.target.value } })}
                  className="flex-1 bg-[#061527] border border-white/10 rounded-xl p-2 text-white font-mono"
                />
              </div>
            </div>

            <div>
              <label className="block font-bold text-slate-300 mb-1">Accent Color (Hex)</label>
              <div className="flex gap-2">
                <input
                  type="color"
                  value={config.globalSettings.accentColor}
                  onChange={(e) => setConfig({ ...config, globalSettings: { ...config.globalSettings, accentColor: e.target.value } })}
                  className="h-10 w-12 rounded bg-transparent cursor-pointer"
                />
                <input
                  type="text"
                  value={config.globalSettings.accentColor}
                  onChange={(e) => setConfig({ ...config, globalSettings: { ...config.globalSettings, accentColor: e.target.value } })}
                  className="flex-1 bg-[#061527] border border-white/10 rounded-xl p-2 text-white font-mono"
                />
              </div>
            </div>
          </div>
        </div>
      )}

      {/* TAB 3: SEO SETTINGS */}
      {activeTab === "seo" && (
        <div className="p-6 rounded-2xl bg-[#0C2340]/60 border border-white/10 space-y-4 text-xs font-body">
          <h3 className="text-base font-bold font-display text-white">Homepage Meta &amp; Schema.org SEO Settings</h3>

          <div>
            <label className="block font-bold text-slate-300 mb-1">Meta Title</label>
            <input
              type="text"
              value={config.seoSettings.metaTitle}
              onChange={(e) => setConfig({ ...config, seoSettings: { ...config.seoSettings, metaTitle: e.target.value } })}
              className="w-full bg-[#061527] border border-white/10 rounded-xl p-2.5 text-white"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-300 mb-1">Meta Description</label>
            <textarea
              rows={3}
              value={config.seoSettings.metaDescription}
              onChange={(e) => setConfig({ ...config, seoSettings: { ...config.seoSettings, metaDescription: e.target.value } })}
              className="w-full bg-[#061527] border border-white/10 rounded-xl p-2.5 text-white"
            />
          </div>
        </div>
      )}

      {/* TAB 4: REVISION HISTORY */}
      {activeTab === "revisions" && (
        <div className="space-y-3">
          {(config.revisions || []).map((rev, idx) => (
            <div key={rev.revisionId || idx} className="p-4 rounded-xl border border-white/10 bg-[#0C2340]/60 flex items-center justify-between text-xs font-mono">
              <div>
                <span className="text-blue-400 font-bold">Version Snapshot #{config.revisions!.length - idx}</span>
                <p className="text-slate-400 mt-1">Saved on {new Date(rev.updatedAt).toLocaleString("en-GB")} by {rev.updatedBy}</p>
              </div>
              <button
                onClick={() => handleRestoreRevision(rev.revisionId)}
                className="px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold transition-all"
              >
                Restore Snapshot
              </button>
            </div>
          ))}
        </div>
      )}

      {/* MEDIA LIBRARY DRAWER MODAL */}
      <AnimatePresence>
        {isMediaModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <div className="relative w-full max-w-4xl rounded-3xl border border-white/15 bg-[#0A1F38] text-white p-6 shadow-2xl space-y-4 my-8 max-h-[85vh] flex flex-col">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <h3 className="text-base font-bold font-display flex items-center gap-2">
                  <ImageIcon className="h-5 w-5 text-blue-400" />
                  Central Media Library Manager
                </h3>
                <button onClick={() => setIsMediaModalOpen(false)} className="text-slate-400 hover:text-white">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <input
                type="text"
                value={mediaSearch}
                onChange={(e) => setMediaSearch(e.target.value)}
                placeholder="Search media assets by name or alt text..."
                className="w-full bg-[#061527] border border-white/10 rounded-xl px-3 py-2 text-xs text-white"
              />

              <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 overflow-y-auto p-2 flex-1">
                {mediaList.map((asset) => (
                  <div
                    key={asset.id}
                    onClick={() => handleSelectMediaAsset(asset)}
                    className="p-2 rounded-xl border border-white/10 bg-white/5 hover:border-blue-500 hover:bg-blue-600/20 cursor-pointer transition-all space-y-2 group"
                  >
                    <div className="h-28 rounded-lg overflow-hidden bg-slate-900 relative">
                      <img src={asset.url} alt={asset.altText} className="w-full h-full object-cover group-hover:scale-105 transition-transform" />
                    </div>
                    <p className="text-[11px] font-mono font-bold truncate text-white">{asset.name}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>

      {/* LIVE HOMEPAGE PREVIEW MODAL */}
      <AnimatePresence>
        {isPreviewOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/90 backdrop-blur-lg overflow-y-auto">
            <div className="relative w-full max-w-5xl rounded-3xl border border-white/15 bg-[#061527] text-white p-6 shadow-2xl space-y-4 my-8">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <h3 className="text-base font-bold font-display">Live Draft Homepage Preview</h3>
                <button onClick={() => setIsPreviewOpen(false)} className="text-slate-400 hover:text-white">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="p-8 rounded-2xl border border-white/10 bg-[#0C2340] space-y-6 text-center">
                <h1 className="text-3xl font-extrabold text-white">{config.hero.headline} {config.hero.highlightedText}</h1>
                <p className="text-xs text-slate-300 max-w-xl mx-auto">{config.hero.description}</p>
                <div className="flex justify-center gap-3">
                  <span className="px-5 py-2.5 rounded-xl bg-blue-600 text-white font-bold text-xs">{config.hero.primaryButtonText}</span>
                  <span className="px-5 py-2.5 rounded-xl border border-white/10 bg-white/5 text-white font-bold text-xs">{config.hero.secondaryButtonText}</span>
                </div>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
