"use client";

import React, { useState, useEffect } from "react";
import {
  Building2,
  Plus,
  Edit,
  Trash2,
  Save,
  CheckCircle,
  AlertCircle,
  MapPin,
  Calendar,
  Layers,
  Sparkles,
  RefreshCw,
  X,
  Upload,
  Eye,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { UpcomingFacility, UpcomingFacilitiesPageData } from "@/types/facility";

export default function UpcomingFacilitiesManager() {
  const [data, setData] = useState<UpcomingFacilitiesPageData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [userRole, setUserRole] = useState<string>("super_admin");
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  // Edit Facility Modal
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [editingFacility, setEditingFacility] = useState<Partial<UpcomingFacility>>({
    name: "",
    location: "",
    capacity: "",
    expectedDate: "",
    status: "Under Construction",
    description: "",
    features: [],
    image: "/images/hero.png",
    displayOrder: 1,
    isPublished: true,
  });
  const [featuresInput, setFeaturesInput] = useState("");

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  const fetchAdminFacilities = async () => {
    setIsLoading(true);
    try {
      const res = await fetch("/api/admin/facilities");
      const json = await res.json();
      if (json.success && json.data) {
        setData(json.data);
      }
    } catch {
      showToast("Error connecting to facilities API server", "error");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminFacilities();
  }, []);

  const handleSaveAllData = async (updatedData?: UpcomingFacilitiesPageData) => {
    const payload = updatedData || data;
    if (!payload) return;

    try {
      const res = await fetch("/api/admin/facilities", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ data: payload, userRole }),
      });
      const json = await res.json();
      if (json.success) {
        setData(json.data);
        showToast("Upcoming Facilities CMS updated and saved!");
      } else {
        showToast(json.error || "Failed to save facilities data", "error");
      }
    } catch {
      showToast("Failed to save facilities data", "error");
    }
  };

  const openAddFacilityModal = () => {
    setEditingFacility({
      id: "",
      name: "",
      location: "",
      capacity: "",
      expectedDate: "",
      status: "Under Construction",
      description: "",
      features: [],
      image: "/images/hero.png",
      displayOrder: (data?.facilities?.length || 0) + 1,
      isPublished: true,
    });
    setFeaturesInput("");
    setIsModalOpen(true);
  };

  const openEditFacilityModal = (fac: UpcomingFacility) => {
    setEditingFacility({ ...fac });
    setFeaturesInput((fac.features || []).join("\n"));
    setIsModalOpen(true);
  };

  const handleSaveFacilityItem = () => {
    if (!data) return;

    if (!editingFacility.name || !editingFacility.name.trim()) {
      showToast("Facility name is required", "error");
      return;
    }

    const updatedFeatures = featuresInput
      .split("\n")
      .map((f) => f.trim())
      .filter(Boolean);

    const facilities = [...(data.facilities || [])];
    const newOrUpdatedItem: UpcomingFacility = {
      id: editingFacility.id || `fac-${Date.now()}`,
      name: editingFacility.name.trim(),
      location: editingFacility.location || "",
      capacity: editingFacility.capacity || "",
      expectedDate: editingFacility.expectedDate || "",
      status: editingFacility.status || "Under Construction",
      description: editingFacility.description || "",
      features: updatedFeatures,
      image: editingFacility.image || "/images/hero.png",
      displayOrder: editingFacility.displayOrder || facilities.length + 1,
      isPublished: editingFacility.isPublished !== undefined ? editingFacility.isPublished : true,
    };

    const index = facilities.findIndex((f) => f.id === newOrUpdatedItem.id);
    if (index >= 0) {
      facilities[index] = newOrUpdatedItem;
    } else {
      facilities.push(newOrUpdatedItem);
    }

    const updatedData: UpcomingFacilitiesPageData = {
      ...data,
      facilities,
    };

    setData(updatedData);
    handleSaveAllData(updatedData);
    setIsModalOpen(false);
  };

  const handleDeleteFacility = (id: string) => {
    if (!data) return;
    const facilities = (data.facilities || []).filter((f) => f.id !== id);
    const updatedData = { ...data, facilities };
    setData(updatedData);
    handleSaveAllData(updatedData);
    showToast("Facility deleted");
  };

  if (isLoading || !data) {
    return (
      <div className="p-12 text-center text-slate-400 font-mono text-xs flex items-center justify-center gap-2">
        <RefreshCw className="h-4 w-4 animate-spin text-blue-400" />
        <span>Loading Facilities CMS...</span>
      </div>
    );
  }

  return (
    <div className="space-y-6 text-left">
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

      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-bold uppercase tracking-wider mb-2">
            <Sparkles className="h-3.5 w-3.5" />
            Infrastructure CMS
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-display tracking-tight flex items-center gap-3">
            <Building2 className="h-7 w-7 text-blue-400" />
            Upcoming Facilities Manager
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 font-body mt-1">
            Configure the Upcoming Facilities header button, page headers, and pipeline facilities cards.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <button
            onClick={() => handleSaveAllData()}
            className="flex items-center gap-2 px-5 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/20 transition-all"
          >
            <Save className="h-4 w-4" />
            <span>Save All Changes</span>
          </button>
        </div>
      </div>

      {/* HEADER BUTTON CONFIGURATION CARD */}
      <div className="p-6 rounded-2xl bg-[#0C2340]/60 border border-white/10 space-y-4 text-xs font-body">
        <h3 className="text-sm font-bold font-display text-white flex items-center gap-2">
          <Sparkles className="h-4 w-4 text-blue-400" />
          Section Header Button Settings (Appears Above "INDUSTRIES WE SERVE")
        </h3>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
          <div>
            <label className="block font-bold text-slate-300 mb-1">Button Label Text</label>
            <input
              type="text"
              value={data.headerButtonText}
              onChange={(e) => setData({ ...data, headerButtonText: e.target.value })}
              className="w-full bg-[#061527] border border-white/10 rounded-xl p-2.5 text-white"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-300 mb-1">Button Link Target URL</label>
            <input
              type="text"
              value={data.headerButtonUrl}
              onChange={(e) => setData({ ...data, headerButtonUrl: e.target.value })}
              className="w-full bg-[#061527] border border-white/10 rounded-xl p-2.5 text-white font-mono"
            />
          </div>

          <div>
            <label className="block font-bold text-slate-300 mb-1">Header Button Visibility</label>
            <button
              type="button"
              onClick={() => setData({ ...data, headerButtonEnabled: !data.headerButtonEnabled })}
              className={`w-full py-2.5 px-3 rounded-xl border text-xs font-bold font-mono transition-all ${
                data.headerButtonEnabled
                  ? "bg-emerald-500/20 border-emerald-500/40 text-emerald-300"
                  : "bg-white/5 border-white/10 text-slate-400"
              }`}
            >
              {data.headerButtonEnabled ? "✓ Button Enabled" : "✕ Button Hidden"}
            </button>
          </div>
        </div>
      </div>

      {/* FACILITIES LIST & CARDS */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h3 className="text-sm font-bold font-display text-white">Upcoming Facilities Pipeline ({data.facilities?.length || 0})</h3>
          <button
            onClick={openAddFacilityModal}
            className="flex items-center gap-1.5 px-4 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs"
          >
            <Plus className="h-4 w-4" />
            <span>Add Upcoming Facility</span>
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {(data.facilities || []).map((fac) => (
            <div key={fac.id} className="p-5 rounded-2xl bg-[#0C2340]/40 border border-white/10 space-y-3">
              <div className="flex items-start justify-between">
                <div>
                  <span className="px-2 py-0.5 rounded bg-blue-500/20 text-blue-300 font-mono text-[10px] font-bold">
                    {fac.status}
                  </span>
                  <h4 className="text-sm font-bold text-white font-display mt-1">{fac.name}</h4>
                  <p className="text-xs text-slate-400 font-mono flex items-center gap-1 mt-0.5">
                    <MapPin className="h-3 w-3 text-blue-400" /> {fac.location}
                  </p>
                </div>

                <div className="flex items-center gap-1.5">
                  <button
                    onClick={() => openEditFacilityModal(fac)}
                    className="p-1.5 rounded-lg bg-white/5 border border-white/10 text-slate-300 hover:text-white hover:bg-blue-600/20"
                  >
                    <Edit className="h-3.5 w-3.5" />
                  </button>
                  <button
                    onClick={() => handleDeleteFacility(fac.id)}
                    className="p-1.5 rounded-lg bg-rose-950/20 border border-rose-500/20 text-rose-400 hover:bg-rose-600 hover:text-white"
                  >
                    <Trash2 className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>

              <div className="text-xs text-slate-300 leading-relaxed font-body">{fac.description}</div>

              <div className="flex items-center justify-between text-[11px] font-mono text-slate-400 border-t border-white/5 pt-2">
                <span>Capacity: <strong className="text-blue-300">{fac.capacity}</strong></span>
                <span>Date: <strong className="text-amber-300">{fac.expectedDate}</strong></span>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* EDIT FACILITY MODAL */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <div className="relative w-full max-w-2xl rounded-3xl border border-white/15 bg-[#0A1F38] text-white p-6 shadow-2xl space-y-4 text-xs font-body">
              <div className="flex items-center justify-between pb-3 border-b border-white/10">
                <h3 className="text-base font-bold font-display text-white">
                  {editingFacility.id ? "Edit Facility" : "Add New Upcoming Facility"}
                </h3>
                <button onClick={() => setIsModalOpen(false)} className="text-slate-400 hover:text-white">
                  <X className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-3">
                <div>
                  <label className="block font-bold text-slate-300 mb-1">Facility Name *</label>
                  <input
                    type="text"
                    value={editingFacility.name || ""}
                    onChange={(e) => setEditingFacility({ ...editingFacility, name: e.target.value })}
                    placeholder="e.g., Chakan Mega Cold Storage & Logistics Hub"
                    className="w-full bg-[#061527] border border-white/10 rounded-xl p-2.5 text-white"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Location</label>
                    <input
                      type="text"
                      value={editingFacility.location || ""}
                      onChange={(e) => setEditingFacility({ ...editingFacility, location: e.target.value })}
                      placeholder="e.g., Chakan MIDC, Pune"
                      className="w-full bg-[#061527] border border-white/10 rounded-xl p-2.5 text-white"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Status</label>
                    <select
                      value={editingFacility.status || "Under Construction"}
                      onChange={(e) => setEditingFacility({ ...editingFacility, status: e.target.value as any })}
                      className="w-full bg-[#061527] border border-white/10 rounded-xl p-2.5 text-white"
                    >
                      <option value="Under Construction">Under Construction</option>
                      <option value="Planning Phase">Planning Phase</option>
                      <option value="Commissioning">Commissioning</option>
                      <option value="Completed">Completed</option>
                    </select>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Capacity / TR Load</label>
                    <input
                      type="text"
                      value={editingFacility.capacity || ""}
                      onChange={(e) => setEditingFacility({ ...editingFacility, capacity: e.target.value })}
                      placeholder="e.g., 10,000 MT / 2,500 TR"
                      className="w-full bg-[#061527] border border-white/10 rounded-xl p-2.5 text-white"
                    />
                  </div>

                  <div>
                    <label className="block font-bold text-slate-300 mb-1">Expected Completion Date</label>
                    <input
                      type="text"
                      value={editingFacility.expectedDate || ""}
                      onChange={(e) => setEditingFacility({ ...editingFacility, expectedDate: e.target.value })}
                      placeholder="e.g., Q3 2026"
                      className="w-full bg-[#061527] border border-white/10 rounded-xl p-2.5 text-white"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">Description</label>
                  <textarea
                    rows={3}
                    value={editingFacility.description || ""}
                    onChange={(e) => setEditingFacility({ ...editingFacility, description: e.target.value })}
                    className="w-full bg-[#061527] border border-white/10 rounded-xl p-2.5 text-white"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">Features (one item per line)</label>
                  <textarea
                    rows={3}
                    value={featuresInput}
                    onChange={(e) => setFeaturesInput(e.target.value)}
                    placeholder="Solar-Powered 500 kW Rooftop Grid&#10;Ammonia-CO2 Cascade Refrigeration"
                    className="w-full bg-[#061527] border border-white/10 rounded-xl p-2.5 text-white font-mono"
                  />
                </div>

                <div>
                  <label className="block font-bold text-slate-300 mb-1">Facility Image URL</label>
                  <input
                    type="text"
                    value={editingFacility.image || ""}
                    onChange={(e) => setEditingFacility({ ...editingFacility, image: e.target.value })}
                    className="w-full bg-[#061527] border border-white/10 rounded-xl p-2.5 text-white font-mono"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  className="px-4 py-2 rounded-xl bg-white/5 text-slate-300"
                >
                  Cancel
                </button>
                <button
                  type="button"
                  onClick={handleSaveFacilityItem}
                  className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold"
                >
                  Save Facility
                </button>
              </div>
            </div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
