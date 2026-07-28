"use client";

import React, { useState, useEffect, useMemo } from "react";
import {
  HelpCircle,
  Plus,
  Search,
  Filter,
  Edit,
  Trash2,
  Copy,
  Eye,
  CheckCircle,
  AlertCircle,
  ArrowUpDown,
  Upload,
  Download,
  RotateCcw,
  RefreshCw,
  Sparkles,
  Layers,
  Calendar,
  Clock,
  Tag,
  ShieldAlert,
  ChevronLeft,
  ChevronRight,
  X,
  Save,
  Send,
  Lock,
  UserCheck,
  FileSpreadsheet,
  CheckSquare,
  Square,
  Sun,
  Moon,
  ChevronDown,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { FaqEntity, FaqStatus, UserRole, FaqRevision } from "@/types/faq";

const SERVICES_LIST = [
  { slug: "mushroom-saffron-cultivation", title: "Mushroom & Saffron Cultivation" },
  { slug: "cold-storage", title: "Cold Storage / Modular Cold Rooms" },
  { slug: "ripening-chambers", title: "Fruits Ripening Chambers" },
  { slug: "dairy-refrigeration", title: "Dairy Refrigeration" },
  { slug: "industrial-refrigeration", title: "Industrial Refrigeration" },
  { slug: "warehouse-cooling", title: "Warehouse Cooling" },
  { slug: "blast-freezer", title: "Blast Freezer / Shock Freezers" },
  { slug: "clean-room", title: "Clean Room & Sterile Chambers" },
  { slug: "hvac", title: "Commercial HVAC Systems" },
  { slug: "amc-maintenance", title: "AMC & Preventive Maintenance" },
  { slug: "refrigeration-consultancy", title: "Refrigeration Consultancy & DPR" },
  { slug: "custom-engineering", title: "Custom Refrigeration Engineering" },
];

export default function FaqManagementModule() {
  // State management
  const [faqs, setFaqs] = useState<FaqEntity[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [userRole, setUserRole] = useState<UserRole>("super_admin");

  // Filters & Controls
  const [searchQuery, setSearchQuery] = useState("");
  const [serviceFilter, setServiceFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState<"all" | "published" | "draft" | "trash">("all");
  const [sortOption, setSortOption] = useState<"displayOrder" | "latest" | "question">("displayOrder");
  const [currentPage, setCurrentPage] = useState(1);
  const [itemsPerPage, setItemsPerPage] = useState(10);
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Toast / Alert Feedback
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);

  // Modal states
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [modalMode, setModalMode] = useState<"add" | "edit" | "preview">("add");
  const [activeModalTab, setActiveModalTab] = useState<"editor" | "preview" | "revisions">("editor");

  // Form State
  const [editingFaq, setEditingFaq] = useState<Partial<FaqEntity>>({
    serviceSlug: "mushroom-saffron-cultivation",
    question: "",
    answer: "",
    displayOrder: 1,
    status: "draft",
    isFeatured: false,
    seoKeywords: [],
    scheduledAt: null,
  });
  const [keywordInput, setKeywordInput] = useState("");
  const [autoSaveStatus, setAutoSaveStatus] = useState<string>("");

  // Delete Confirmation Modal
  const [deleteModalId, setDeleteModalId] = useState<string | null>(null);
  const [deleteModalBulk, setDeleteModalBulk] = useState(false);

  // Live preview theme inside modal
  const [previewTheme, setPreviewTheme] = useState<"dark" | "light">("dark");

  const showToast = (message: string, type: "success" | "error" = "success") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3500);
  };

  // Fetch admin FAQs from API
  const fetchAdminFaqs = async () => {
    setIsLoading(true);
    try {
      const isTrash = statusFilter === "trash";
      const params = new URLSearchParams({
        search: searchQuery,
        serviceSlug: serviceFilter,
        status: isTrash ? "all" : statusFilter,
        sort: sortOption,
        page: String(currentPage),
        limit: String(itemsPerPage),
        includeDeleted: String(isTrash),
      });

      const res = await fetch(`/api/admin/faqs?${params.toString()}`);
      const json = await res.json();

      if (json.success) {
        setFaqs(json.data || []);
      } else {
        showToast(json.error || "Failed to load FAQs", "error");
      }
    } catch (err: any) {
      showToast("Error connecting to FAQ API server", "error");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchAdminFaqs();
  }, [searchQuery, serviceFilter, statusFilter, sortOption, currentPage, itemsPerPage]);

  // Duplicate Question Check within same service
  const duplicateWarning = useMemo(() => {
    if (!editingFaq.question || !editingFaq.question.trim()) return null;
    const targetService = editingFaq.serviceSlug || "cold-storage";
    const qTrim = editingFaq.question.trim().toLowerCase();

    const exists = faqs.some(
      (f) =>
        f.id !== editingFaq.id &&
        !f.isDeleted &&
        (f.serviceSlug || "").toLowerCase() === targetService.toLowerCase() &&
        f.question.trim().toLowerCase() === qTrim
    );

    return exists
      ? `Warning: A question with this exact wording already exists in "${targetService}".`
      : null;
  }, [editingFaq.question, editingFaq.serviceSlug, editingFaq.id, faqs]);

  // Open Add Modal
  const openAddModal = () => {
    if (userRole === "viewer") {
      showToast("Read Only: Viewer role cannot create FAQs", "error");
      return;
    }
    const defaultService = serviceFilter !== "all" ? serviceFilter : "mushroom-saffron-cultivation";
    const serviceItems = faqs.filter((f) => f.serviceSlug === defaultService);
    setEditingFaq({
      serviceSlug: defaultService,
      serviceId: defaultService,
      question: "",
      answer: "",
      displayOrder: serviceItems.length + 1,
      status: "draft",
      isFeatured: false,
      seoKeywords: [],
      scheduledAt: null,
    });
    setKeywordInput("");
    setModalMode("add");
    setActiveModalTab("editor");
    setIsModalOpen(true);
  };

  // Open Edit Modal
  const openEditModal = (faq: FaqEntity) => {
    setEditingFaq({ ...faq });
    setKeywordInput((faq.seoKeywords || []).join(", "));
    setModalMode("edit");
    setActiveModalTab("editor");
    setIsModalOpen(true);
  };

  // Open Preview Modal
  const openPreviewModal = (faq: FaqEntity) => {
    setEditingFaq({ ...faq });
    setModalMode("preview");
    setActiveModalTab("preview");
    setIsModalOpen(true);
  };

  // Save / Submit FAQ Handler
  const handleSaveFaq = async (targetStatus?: FaqStatus) => {
    if (userRole === "viewer") {
      showToast("Read Only: Viewer role cannot edit FAQs", "error");
      return;
    }

    if (!editingFaq.question || !editingFaq.question.trim()) {
      showToast("Validation Error: Question is required", "error");
      return;
    }

    if (editingFaq.question.trim().length > 200) {
      showToast("Validation Error: Question cannot exceed 200 characters", "error");
      return;
    }

    if (!editingFaq.answer || !editingFaq.answer.trim()) {
      showToast("Validation Error: Answer is required", "error");
      return;
    }

    const payload = {
      ...editingFaq,
      status: targetStatus || editingFaq.status || "draft",
      seoKeywords: keywordInput
        ? keywordInput
            .split(",")
            .map((k) => k.trim())
            .filter(Boolean)
        : editingFaq.seoKeywords || [],
      userRole,
      updatedBy: userRole === "super_admin" ? "Super Admin" : "Editor",
    };

    try {
      const isEdit = Boolean(editingFaq.id);
      const url = "/api/admin/faqs";
      const method = isEdit ? "PUT" : "POST";

      const res = await fetch(url, {
        method,
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const json = await res.json();

      if (json.success) {
        showToast(
          isEdit
            ? `FAQ updated successfully (${payload.status})`
            : `New FAQ created (${payload.status})`
        );
        setIsModalOpen(false);
        fetchAdminFaqs();
      } else {
        showToast(json.error || "Failed to save FAQ", "error");
      }
    } catch (err: any) {
      showToast("Failed to save FAQ to server", "error");
    }
  };

  // Duplicate FAQ Handler
  const handleDuplicateFaq = async (id: string) => {
    if (userRole === "viewer") {
      showToast("Read Only: Viewer role cannot duplicate FAQs", "error");
      return;
    }

    try {
      const res = await fetch("/api/admin/faqs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "duplicate", id, userRole }),
      });
      const json = await res.json();
      if (json.success) {
        showToast("FAQ duplicated successfully as Draft");
        fetchAdminFaqs();
      } else {
        showToast(json.error || "Failed to duplicate FAQ", "error");
      }
    } catch {
      showToast("Error duplicating FAQ", "error");
    }
  };

  // Delete FAQ Handler
  const handleConfirmDelete = async () => {
    if (userRole === "viewer") {
      showToast("Read Only: Viewer role cannot delete FAQs", "error");
      setDeleteModalId(null);
      return;
    }

    try {
      if (deleteModalBulk) {
        const res = await fetch("/api/admin/faqs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            action: "bulk_status",
            ids: selectedIds,
            targetStatus: "delete",
            userRole,
          }),
        });
        const json = await res.json();
        if (json.success) {
          showToast(`Bulk deleted ${selectedIds.length} FAQs`);
          setSelectedIds([]);
          fetchAdminFaqs();
        }
      } else if (deleteModalId) {
        const res = await fetch(`/api/admin/faqs?id=${deleteModalId}&userRole=${userRole}`, {
          method: "DELETE",
        });
        const json = await res.json();
        if (json.success) {
          showToast("FAQ moved to trash");
          fetchAdminFaqs();
        } else {
          showToast(json.error || "Failed to delete FAQ", "error");
        }
      }
    } catch {
      showToast("Error deleting FAQ", "error");
    } finally {
      setDeleteModalId(null);
      setDeleteModalBulk(false);
    }
  };

  // Reorder Item Handler (Move up / down)
  const handleReorder = async (faqId: string, direction: "up" | "down") => {
    if (userRole === "viewer") {
      showToast("Read Only: Viewer role cannot reorder FAQs", "error");
      return;
    }

    const index = faqs.findIndex((f) => f.id === faqId);
    if (index === -1) return;

    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= faqs.length) return;

    const currentItem = faqs[index];
    const targetItem = faqs[targetIndex];

    const updatedOrders = [
      { id: currentItem.id, displayOrder: targetItem.displayOrder },
      { id: targetItem.id, displayOrder: currentItem.displayOrder },
    ];

    try {
      const res = await fetch("/api/admin/faqs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "reorder", orders: updatedOrders, userRole }),
      });
      const json = await res.json();
      if (json.success) {
        showToast("Display order updated");
        fetchAdminFaqs();
      }
    } catch {
      showToast("Error updating order", "error");
    }
  };

  // Bulk Actions Handler
  const handleBulkAction = async (targetStatus: "published" | "draft" | "delete" | "restore") => {
    if (userRole === "viewer") {
      showToast("Read Only: Viewer role cannot perform bulk actions", "error");
      return;
    }

    if (selectedIds.length === 0) {
      showToast("Please select at least one FAQ", "error");
      return;
    }

    if (targetStatus === "delete") {
      setDeleteModalBulk(true);
      return;
    }

    try {
      const res = await fetch("/api/admin/faqs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "bulk_status",
          ids: selectedIds,
          targetStatus,
          userRole,
        }),
      });
      const json = await res.json();
      if (json.success) {
        showToast(`Bulk action "${targetStatus}" applied to ${selectedIds.length} FAQs`);
        setSelectedIds([]);
        fetchAdminFaqs();
      } else {
        showToast(json.error || "Bulk action failed", "error");
      }
    } catch {
      showToast("Error executing bulk action", "error");
    }
  };

  // CSV Export Handler
  const handleExportCSV = () => {
    window.location.href = `/api/admin/faqs?export=csv`;
    showToast("CSV export initiated");
  };

  // CSV Import Handler
  const handleImportCSV = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (userRole === "viewer") {
      showToast("Read Only: Viewer role cannot import FAQs", "error");
      return;
    }

    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const csvText = event.target?.result as string;
        const lines = csvText.split("\n").filter((l) => l.trim());
        const importedItems: any[] = [];

        // Parse basic CSV lines
        for (let i = 1; i < lines.length; i++) {
          const parts = lines[i].match(/(".*?"|[^",\s]+)(?=\s*,|\s*$)/g);
          if (parts && parts.length >= 3) {
            const serviceSlug = parts[1]?.replace(/"/g, "").trim() || "cold-storage";
            const question = parts[2]?.replace(/"/g, "").trim();
            const answer = parts[3]?.replace(/"/g, "").trim() || question;
            if (question) {
              importedItems.push({
                serviceSlug,
                question,
                answer,
                status: "draft",
                displayOrder: i,
              });
            }
          }
        }

        if (importedItems.length === 0) {
          showToast("No valid FAQ rows found in CSV", "error");
          return;
        }

        const res = await fetch("/api/admin/faqs", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ action: "import", items: importedItems, userRole }),
        });
        const json = await res.json();
        if (json.success) {
          showToast(`Successfully imported ${json.importedCount} FAQs`);
          fetchAdminFaqs();
        }
      } catch {
        showToast("Failed to parse CSV file", "error");
      }
    };
    reader.readAsText(file);
  };

  // Restore Revision Handler
  const handleRestoreRevision = async (revisionId: string) => {
    if (userRole === "viewer") {
      showToast("Read Only: Viewer role cannot restore revisions", "error");
      return;
    }

    if (!editingFaq.id) return;

    try {
      const res = await fetch("/api/admin/faqs", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          action: "restore_revision",
          id: editingFaq.id,
          revisionId,
          userRole,
        }),
      });
      const json = await res.json();
      if (json.success) {
        setEditingFaq(json.data);
        showToast("Restored revision snapshot");
      } else {
        showToast(json.error || "Failed to restore revision", "error");
      }
    } catch {
      showToast("Error restoring revision", "error");
    }
  };

  // Checkbox Selection Helpers
  const toggleSelectAll = () => {
    if (selectedIds.length === faqs.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(faqs.map((f) => f.id));
    }
  };

  const toggleSelectId = (id: string) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  return (
    <div className="space-y-6 text-left">
      {/* Toast Feedback Alert */}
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

      {/* Header & Role Selector */}
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pb-6 border-b border-white/10">
        <div>
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-500/10 border border-blue-500/20 text-blue-400 text-xs font-mono font-bold uppercase tracking-wider mb-2">
            <Sparkles className="h-3.5 w-3.5" />
            Content Management System
          </div>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-white font-display tracking-tight flex items-center gap-3">
            <HelpCircle className="h-7 w-7 text-blue-400" />
            FAQ Management Module
          </h1>
          <p className="text-xs sm:text-sm text-slate-400 font-body mt-1">
            Create, edit, reorder, preview, and publish service FAQs dynamically without code updates.
          </p>
        </div>

        {/* Role Switcher & Actions */}
        <div className="flex items-center gap-3">
          <div className="flex items-center gap-2 bg-[#0C2340]/60 border border-white/10 rounded-xl px-3 py-1.5 text-xs font-mono">
            <UserCheck className="h-4 w-4 text-blue-400" />
            <span className="text-slate-400">Role:</span>
            <select
              value={userRole}
              onChange={(e) => setUserRole(e.target.value as UserRole)}
              className="bg-transparent text-white font-bold focus:outline-none cursor-pointer"
            >
              <option value="super_admin" className="bg-slate-900 text-white">Super Admin (Full Access)</option>
              <option value="editor" className="bg-slate-900 text-white">Editor (Create/Edit)</option>
              <option value="viewer" className="bg-slate-900 text-white">Viewer (Read Only)</option>
            </select>
          </div>

          <button
            onClick={openAddModal}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold text-xs shadow-lg shadow-blue-600/20 active:scale-95 transition-all cursor-pointer"
          >
            <Plus className="h-4 w-4" />
            <span>Add FAQ</span>
          </button>
        </div>
      </div>

      {/* Control & Filter Toolbar */}
      <div className="p-4 rounded-2xl bg-[#0C2340]/40 border border-white/10 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
          {/* Search Input */}
          <div className="relative lg:col-span-2">
            <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search question or answer..."
              className="w-full bg-[#0C2340]/80 border border-white/10 rounded-xl pl-10 pr-3 py-2 text-xs text-white placeholder-slate-400 focus:outline-none focus:border-blue-500 font-body"
            />
          </div>

          {/* Service Filter */}
          <div>
            <select
              value={serviceFilter}
              onChange={(e) => setServiceFilter(e.target.value)}
              className="w-full bg-[#0C2340]/80 border border-white/10 rounded-xl px-3 py-2 text-xs text-white font-body focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option value="all" className="bg-slate-900">All Services ({SERVICES_LIST.length})</option>
              {SERVICES_LIST.map((s) => (
                <option key={s.slug} value={s.slug} className="bg-slate-900">
                  {s.title}
                </option>
              ))}
            </select>
          </div>

          {/* Status Filter */}
          <div>
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value as any)}
              className="w-full bg-[#0C2340]/80 border border-white/10 rounded-xl px-3 py-2 text-xs text-white font-body focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option value="all" className="bg-slate-900">All Statuses</option>
              <option value="published" className="bg-slate-900">Published Only</option>
              <option value="draft" className="bg-slate-900">Drafts Only</option>
              <option value="trash" className="bg-slate-900">Trash / Soft Deleted</option>
            </select>
          </div>

          {/* Sort Option */}
          <div>
            <select
              value={sortOption}
              onChange={(e) => setSortOption(e.target.value as any)}
              className="w-full bg-[#0C2340]/80 border border-white/10 rounded-xl px-3 py-2 text-xs text-white font-body focus:outline-none focus:border-blue-500 cursor-pointer"
            >
              <option value="displayOrder" className="bg-slate-900">Sort: Display Order</option>
              <option value="latest" className="bg-slate-900">Sort: Latest Updated</option>
              <option value="question" className="bg-slate-900">Sort: Question A-Z</option>
            </select>
          </div>
        </div>

        {/* Toolbar Actions Bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 pt-3 border-t border-white/5 text-xs font-mono">
          <div className="flex items-center gap-3">
            <span className="text-slate-400">
              Selected: <strong className="text-white">{selectedIds.length}</strong> / {faqs.length}
            </span>

            {selectedIds.length > 0 && (
              <div className="flex items-center gap-2">
                <button
                  onClick={() => handleBulkAction("published")}
                  className="px-2.5 py-1 rounded-lg bg-emerald-600/20 border border-emerald-500/30 text-emerald-300 hover:bg-emerald-600/40 transition-all"
                >
                  Bulk Publish
                </button>
                <button
                  onClick={() => handleBulkAction("draft")}
                  className="px-2.5 py-1 rounded-lg bg-amber-600/20 border border-amber-500/30 text-amber-300 hover:bg-amber-600/40 transition-all"
                >
                  Bulk Unpublish
                </button>
                <button
                  onClick={() => handleBulkAction("delete")}
                  className="px-2.5 py-1 rounded-lg bg-rose-600/20 border border-rose-500/30 text-rose-300 hover:bg-rose-600/40 transition-all"
                >
                  Bulk Delete
                </button>
              </div>
            )}
          </div>

          <div className="flex items-center gap-2">
            <label className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 cursor-pointer transition-all">
              <Upload className="h-3.5 w-3.5" />
              <span>Import CSV</span>
              <input type="file" accept=".csv" onChange={handleImportCSV} className="hidden" />
            </label>

            <button
              onClick={handleExportCSV}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 text-slate-300 transition-all"
            >
              <Download className="h-3.5 w-3.5" />
              <span>Export CSV</span>
            </button>
          </div>
        </div>
      </div>

      {/* Main FAQ Data Table */}
      <div className="rounded-2xl border border-white/10 bg-[#0C2340]/40 overflow-hidden shadow-xl">
        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs font-body">
            <thead className="bg-[#061527] border-b border-white/10 text-[11px] font-mono text-slate-400 uppercase tracking-wider">
              <tr>
                <th className="p-4 w-10 text-center">
                  <button onClick={toggleSelectAll} className="focus:outline-none">
                    {selectedIds.length > 0 && selectedIds.length === faqs.length ? (
                      <CheckSquare className="h-4 w-4 text-blue-400" />
                    ) : (
                      <Square className="h-4 w-4 text-slate-500" />
                    )}
                  </button>
                </th>
                <th className="p-4 w-44">Service</th>
                <th className="p-4">Question</th>
                <th className="p-4 w-28 text-center">Status</th>
                <th className="p-4 w-28 text-center">Order</th>
                <th className="p-4 w-32">Updated</th>
                <th className="p-4 w-36 text-center">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5 text-slate-300">
              {isLoading ? (
                <tr>
                  <td colSpan={7} className="p-8 text-center text-slate-400">
                    <div className="inline-flex items-center gap-2">
                      <RefreshCw className="h-4 w-4 animate-spin text-blue-400" />
                      <span>Loading FAQ dataset...</span>
                    </div>
                  </td>
                </tr>
              ) : faqs.length === 0 ? (
                <tr>
                  <td colSpan={7} className="p-12 text-center text-slate-400">
                    <HelpCircle className="h-8 w-8 text-slate-500 mx-auto mb-2" />
                    <p className="font-bold text-slate-300">No FAQs found matching filters.</p>
                    <button
                      onClick={openAddModal}
                      className="mt-3 inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-blue-600 text-white text-xs font-bold"
                    >
                      <Plus className="h-3.5 w-3.5" />
                      Create First FAQ
                    </button>
                  </td>
                </tr>
              ) : (
                faqs.map((faq, idx) => {
                  const isSelected = selectedIds.includes(faq.id);
                  return (
                    <tr
                      key={faq.id}
                      className={`hover:bg-white/5 transition-colors ${
                        isSelected ? "bg-blue-600/10" : ""
                      }`}
                    >
                      <td className="p-4 text-center">
                        <button onClick={() => toggleSelectId(faq.id)} className="focus:outline-none">
                          {isSelected ? (
                            <CheckSquare className="h-4 w-4 text-blue-400" />
                          ) : (
                            <Square className="h-4 w-4 text-slate-600" />
                          )}
                        </button>
                      </td>

                      <td className="p-4">
                        <span className="inline-block px-2.5 py-1 rounded-lg bg-blue-500/10 border border-blue-500/20 text-blue-300 font-mono text-[10px] font-bold truncate max-w-[160px]">
                          {faq.serviceSlug || faq.serviceId}
                        </span>
                      </td>

                      <td className="p-4 space-y-1">
                        <div className="font-bold text-white font-display text-xs leading-snug">
                          {faq.question}
                        </div>
                        <div className="flex items-center gap-2 text-[10px] text-slate-400 font-mono">
                          {faq.isFeatured && (
                            <span className="px-1.5 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/30">
                              ★ Featured
                            </span>
                          )}
                          {faq.seoKeywords && faq.seoKeywords.length > 0 && (
                            <span>{faq.seoKeywords.length} Keywords</span>
                          )}
                          {faq.revisions && faq.revisions.length > 0 && (
                            <span>{faq.revisions.length} Revisions</span>
                          )}
                          {faq.scheduledAt && (
                            <span className="text-blue-400">Scheduled</span>
                          )}
                        </div>
                      </td>

                      <td className="p-4 text-center">
                        <span
                          className={`inline-block px-2.5 py-1 rounded-full text-[10px] font-mono font-bold uppercase ${
                            faq.status === "published"
                              ? "bg-emerald-500/10 border border-emerald-500/30 text-emerald-400"
                              : "bg-amber-500/10 border border-amber-500/30 text-amber-400"
                          }`}
                        >
                          {faq.status}
                        </span>
                      </td>

                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-1">
                          <span className="font-mono text-xs font-bold text-slate-200">
                            #{faq.displayOrder}
                          </span>
                          <div className="flex flex-col">
                            <button
                              onClick={() => handleReorder(faq.id, "up")}
                              title="Move Up"
                              className="text-slate-500 hover:text-blue-400 text-[10px] leading-none"
                            >
                              ▲
                            </button>
                            <button
                              onClick={() => handleReorder(faq.id, "down")}
                              title="Move Down"
                              className="text-slate-500 hover:text-blue-400 text-[10px] leading-none"
                            >
                              ▼
                            </button>
                          </div>
                        </div>
                      </td>

                      <td className="p-4 font-mono text-[11px] text-slate-400">
                        {faq.updatedAt
                          ? new Date(faq.updatedAt).toLocaleDateString("en-GB", {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            })
                          : "N/A"}
                      </td>

                      <td className="p-4 text-center">
                        <div className="flex items-center justify-center gap-1.5">
                          <button
                            onClick={() => openEditModal(faq)}
                            title="Edit FAQ"
                            className="p-1.5 rounded-lg border border-white/10 bg-white/5 hover:bg-blue-600/20 text-slate-300 hover:text-white transition-all cursor-pointer"
                          >
                            <Edit className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => handleDuplicateFaq(faq.id)}
                            title="Duplicate FAQ"
                            className="p-1.5 rounded-lg border border-white/10 bg-white/5 hover:bg-blue-600/20 text-slate-300 hover:text-white transition-all cursor-pointer"
                          >
                            <Copy className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => openPreviewModal(faq)}
                            title="Preview Accordion"
                            className="p-1.5 rounded-lg border border-white/10 bg-white/5 hover:bg-blue-600/20 text-slate-300 hover:text-white transition-all cursor-pointer"
                          >
                            <Eye className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => setDeleteModalId(faq.id)}
                            title="Delete FAQ"
                            className="p-1.5 rounded-lg border border-rose-500/20 bg-rose-950/20 hover:bg-rose-600/30 text-rose-400 transition-all cursor-pointer"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>

        {/* Server-side / Client Pagination Controls */}
        <div className="p-4 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs font-mono text-slate-400 bg-[#061527]">
          <div>
            Showing <strong className="text-white">{faqs.length}</strong> items (Page {currentPage})
          </div>

          <div className="flex items-center gap-2">
            <button
              disabled={currentPage <= 1}
              onClick={() => setCurrentPage((p) => Math.max(1, p - 1))}
              className="px-3 py-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              Previous
            </button>
            <span className="px-2 py-1 text-white font-bold">Page {currentPage}</span>
            <button
              disabled={faqs.length < itemsPerPage}
              onClick={() => setCurrentPage((p) => p + 1)}
              className="px-3 py-1.5 rounded-xl border border-white/10 bg-white/5 hover:bg-white/10 disabled:opacity-40 disabled:cursor-not-allowed transition-all"
            >
              Next
            </button>
          </div>
        </div>
      </div>

      {/* ADD / EDIT / PREVIEW MODAL */}
      <AnimatePresence>
        {isModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md overflow-y-auto">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-3xl rounded-3xl border border-white/15 bg-[#0A1F38] text-white p-6 sm:p-8 shadow-2xl space-y-6 my-8 overflow-hidden"
            >
              {/* Modal Top Bar */}
              <div className="flex items-center justify-between pb-4 border-b border-white/10">
                <div className="flex items-center gap-3">
                  <div className="p-2 rounded-xl bg-blue-600/20 border border-blue-500/30 text-blue-400">
                    {modalMode === "add" ? <Plus className="h-5 w-5" /> : <Edit className="h-5 w-5" />}
                  </div>
                  <div>
                    <h3 className="text-lg font-bold font-display">
                      {modalMode === "add"
                        ? "Create New FAQ"
                        : modalMode === "preview"
                        ? "Live Preview FAQ Accordion"
                        : "Edit Service FAQ"}
                    </h3>
                    <p className="text-xs text-slate-400 font-body">
                      Service: <strong className="text-blue-300">{editingFaq.serviceSlug}</strong>
                    </p>
                  </div>
                </div>

                <button
                  onClick={() => setIsModalOpen(false)}
                  className="p-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-400 hover:text-white transition-all"
                >
                  <X className="h-5 w-5" />
                </button>
              </div>

              {/* Modal Tabs */}
              <div className="flex items-center gap-2 border-b border-white/10 pb-3 font-mono text-xs">
                <button
                  onClick={() => setActiveModalTab("editor")}
                  className={`px-4 py-1.5 rounded-xl transition-all ${
                    activeModalTab === "editor"
                      ? "bg-blue-600 text-white font-bold"
                      : "bg-white/5 text-slate-400 hover:text-white"
                  }`}
                >
                  Form &amp; Editor
                </button>
                <button
                  onClick={() => setActiveModalTab("preview")}
                  className={`px-4 py-1.5 rounded-xl transition-all ${
                    activeModalTab === "preview"
                      ? "bg-blue-600 text-white font-bold"
                      : "bg-white/5 text-slate-400 hover:text-white"
                  }`}
                >
                  Live Preview Mode
                </button>
                {modalMode === "edit" && editingFaq.revisions && editingFaq.revisions.length > 0 && (
                  <button
                    onClick={() => setActiveModalTab("revisions")}
                    className={`px-4 py-1.5 rounded-xl transition-all ${
                      activeModalTab === "revisions"
                        ? "bg-blue-600 text-white font-bold"
                        : "bg-white/5 text-slate-400 hover:text-white"
                    }`}
                  >
                    Revision History ({editingFaq.revisions.length})
                  </button>
                )}
              </div>

              {/* Duplicate Warning Indicator */}
              {duplicateWarning && (
                <div className="p-3 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-300 text-xs font-mono flex items-center gap-2">
                  <AlertCircle className="h-4 w-4 text-amber-400 shrink-0" />
                  <span>{duplicateWarning}</span>
                </div>
              )}

              {/* TAB 1: EDITOR */}
              {activeModalTab === "editor" && (
                <div className="space-y-5 text-left font-body text-xs">
                  {/* Service Dropdown */}
                  <div>
                    <label className="block text-slate-300 font-bold mb-1.5">
                      Target Service Domain *
                    </label>
                    <select
                      value={editingFaq.serviceSlug}
                      onChange={(e) =>
                        setEditingFaq({
                          ...editingFaq,
                          serviceSlug: e.target.value,
                          serviceId: e.target.value,
                        })
                      }
                      className="w-full bg-[#0C2340] border border-white/15 rounded-xl px-3.5 py-2.5 text-white font-body focus:outline-none focus:border-blue-500"
                    >
                      {SERVICES_LIST.map((s) => (
                        <option key={s.slug} value={s.slug} className="bg-slate-900">
                          {s.title} ({s.slug})
                        </option>
                      ))}
                    </select>
                  </div>

                  {/* Question with Character Counter */}
                  <div>
                    <div className="flex justify-between items-center mb-1.5">
                      <label className="block text-slate-300 font-bold">Question *</label>
                      <span
                        className={`font-mono text-[11px] ${
                          (editingFaq.question?.length || 0) > 200
                            ? "text-rose-400 font-bold"
                            : "text-slate-400"
                        }`}
                      >
                        {editingFaq.question?.length || 0} / 200 max
                      </span>
                    </div>
                    <input
                      type="text"
                      maxLength={200}
                      value={editingFaq.question || ""}
                      onChange={(e) =>
                        setEditingFaq({ ...editingFaq, question: e.target.value })
                      }
                      placeholder="Enter customer question (e.g. What is the power consumption of a 50 MT cold store?)..."
                      className="w-full bg-[#0C2340] border border-white/15 rounded-xl px-3.5 py-2.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-body text-xs"
                    />
                  </div>

                  {/* Rich Text Answer Editor */}
                  <div>
                    <label className="block text-slate-300 font-bold mb-1.5">
                      Detailed Answer * (HTML / Rich Text format allowed)
                    </label>
                    <textarea
                      rows={5}
                      value={editingFaq.answer || ""}
                      onChange={(e) =>
                        setEditingFaq({ ...editingFaq, answer: e.target.value })
                      }
                      placeholder="Enter technical and business solution answer (between 60–120 words recommended)..."
                      className="w-full bg-[#0C2340] border border-white/15 rounded-xl p-3.5 text-white placeholder-slate-500 focus:outline-none focus:border-blue-500 font-body text-xs leading-relaxed"
                    />
                  </div>

                  {/* Display Order, Status, Featured */}
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                    <div>
                      <label className="block text-slate-300 font-bold mb-1.5">Display Order</label>
                      <input
                        type="number"
                        min={1}
                        value={editingFaq.displayOrder || 1}
                        onChange={(e) =>
                          setEditingFaq({
                            ...editingFaq,
                            displayOrder: parseInt(e.target.value, 10) || 1,
                          })
                        }
                        className="w-full bg-[#0C2340] border border-white/15 rounded-xl px-3.5 py-2 text-white font-mono text-xs"
                      />
                    </div>

                    <div>
                      <label className="block text-slate-300 font-bold mb-1.5">Publish Status</label>
                      <select
                        value={editingFaq.status || "draft"}
                        onChange={(e) =>
                          setEditingFaq({
                            ...editingFaq,
                            status: e.target.value as FaqStatus,
                          })
                        }
                        className="w-full bg-[#0C2340] border border-white/15 rounded-xl px-3.5 py-2 text-white font-body text-xs focus:outline-none focus:border-blue-500"
                      >
                        <option value="draft" className="bg-slate-900">Draft (Hidden)</option>
                        <option value="published" className="bg-slate-900">Published (Public)</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-slate-300 font-bold mb-1.5">Featured Item</label>
                      <button
                        type="button"
                        onClick={() =>
                          setEditingFaq({
                            ...editingFaq,
                            isFeatured: !editingFaq.isFeatured,
                          })
                        }
                        className={`w-full py-2 px-3 rounded-xl border text-xs font-bold transition-all ${
                          editingFaq.isFeatured
                            ? "bg-amber-500/20 border-amber-500/40 text-amber-300"
                            : "bg-white/5 border-white/10 text-slate-400"
                        }`}
                      >
                        {editingFaq.isFeatured ? "★ Featured FAQ" : "Standard FAQ"}
                      </button>
                    </div>
                  </div>

                  {/* SEO Keywords Input */}
                  <div>
                    <label className="block text-slate-300 font-bold mb-1.5">
                      SEO Keywords (comma separated)
                    </label>
                    <input
                      type="text"
                      value={keywordInput}
                      onChange={(e) => setKeywordInput(e.target.value)}
                      placeholder="e.g. cold storage cost, PUF panel warranty, NHB subsidy..."
                      className="w-full bg-[#0C2340] border border-white/15 rounded-xl px-3.5 py-2 text-white placeholder-slate-500 text-xs font-body"
                    />
                  </div>
                </div>
              )}

              {/* TAB 2: LIVE PREVIEW */}
              {activeModalTab === "preview" && (
                <div className="space-y-4">
                  <div className="flex items-center justify-between pb-2 border-b border-white/10 text-xs font-mono">
                    <span className="text-slate-400">Public Site Preview:</span>
                    <button
                      onClick={() =>
                        setPreviewTheme(previewTheme === "dark" ? "light" : "dark")
                      }
                      className="px-3 py-1 rounded-lg bg-white/10 text-white flex items-center gap-1.5"
                    >
                      {previewTheme === "dark" ? <Sun className="h-3.5 w-3.5" /> : <Moon className="h-3.5 w-3.5" />}
                      <span>{previewTheme === "dark" ? "Switch to Light Mode" : "Switch to Dark Mode"}</span>
                    </button>
                  </div>

                  {/* Simulated Public Accordion */}
                  <div
                    className={`p-6 rounded-2xl border transition-colors ${
                      previewTheme === "dark"
                        ? "bg-[#0A1F38] border-blue-500/40 text-white"
                        : "bg-white border-slate-300 text-slate-900"
                    }`}
                  >
                    <div className="space-y-3">
                      <div className="flex items-start justify-between gap-3">
                        <div className="flex items-start gap-3">
                          <span className="h-6 w-6 rounded bg-blue-600 text-white font-mono text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                            Q
                          </span>
                          <h4 className="text-sm font-bold font-display">
                            {editingFaq.question || "Your question title will appear here..."}
                          </h4>
                        </div>
                        <ChevronDown className="h-4 w-4 text-blue-400 shrink-0" />
                      </div>

                      <div
                        className="p-4 rounded-xl bg-white/5 border border-white/10 text-xs leading-relaxed font-body"
                        dangerouslySetInnerHTML={{
                          __html: editingFaq.answer || "Your detailed answer content will appear here...",
                        }}
                      />
                    </div>
                  </div>
                </div>
              )}

              {/* TAB 3: REVISION HISTORY */}
              {activeModalTab === "revisions" && (
                <div className="space-y-3 max-h-72 overflow-y-auto">
                  {(editingFaq.revisions || []).map((rev, idx) => (
                    <div
                      key={rev.revisionId || idx}
                      className="p-4 rounded-xl border border-white/10 bg-[#0C2340]/60 space-y-2 text-left"
                    >
                      <div className="flex items-center justify-between text-xs font-mono">
                        <span className="text-blue-400 font-bold">
                          Revision #{editingFaq.revisions!.length - idx}
                        </span>
                        <span className="text-slate-400">
                          {new Date(rev.updatedAt).toLocaleString("en-GB")} by {rev.updatedBy}
                        </span>
                      </div>
                      <p className="text-xs font-bold text-white">{rev.question}</p>
                      <p className="text-xs text-slate-300 line-clamp-2">{rev.answer}</p>
                      <button
                        onClick={() => handleRestoreRevision(rev.revisionId)}
                        className="px-3 py-1 rounded-lg bg-blue-600 hover:bg-blue-500 text-white text-[11px] font-mono font-bold transition-all"
                      >
                        Restore This Version
                      </button>
                    </div>
                  ))}
                </div>
              )}

              {/* Modal Footer Actions */}
              <div className="flex items-center justify-between pt-4 border-t border-white/10 font-mono text-xs">
                <span className="text-slate-400">{autoSaveStatus}</span>

                <div className="flex items-center gap-3">
                  <button
                    onClick={() => setIsModalOpen(false)}
                    className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 text-slate-300 transition-all"
                  >
                    Cancel
                  </button>

                  <button
                    onClick={() => handleSaveFaq("draft")}
                    className="px-4 py-2 rounded-xl bg-amber-600/20 border border-amber-500/30 text-amber-300 hover:bg-amber-600/40 transition-all font-bold"
                  >
                    Save Draft
                  </button>

                  <button
                    onClick={() => handleSaveFaq("published")}
                    className="px-5 py-2 rounded-xl bg-blue-600 hover:bg-blue-500 text-white font-bold shadow-lg shadow-blue-600/20 transition-all"
                  >
                    Publish FAQ
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* CONFIRMATION DELETE MODAL */}
      <AnimatePresence>
        {(deleteModalId || deleteModalBulk) && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/80 backdrop-blur-md">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="w-full max-w-md rounded-3xl border border-rose-500/30 bg-[#0A1F38] text-white p-6 shadow-2xl space-y-4 text-center"
            >
              <div className="h-12 w-12 rounded-full bg-rose-500/20 text-rose-400 mx-auto flex items-center justify-center border border-rose-500/30">
                <Trash2 className="h-6 w-6" />
              </div>

              <h3 className="text-lg font-bold font-display">Confirm FAQ Deletion</h3>
              <p className="text-xs text-slate-300 font-body">
                {deleteModalBulk
                  ? `Are you sure you want to delete ${selectedIds.length} selected FAQs?`
                  : "Are you sure you want to delete this FAQ? It will be moved to soft-deleted trash."}
              </p>

              <div className="flex items-center justify-center gap-3 pt-2 font-mono text-xs">
                <button
                  onClick={() => {
                    setDeleteModalId(null);
                    setDeleteModalBulk(false);
                  }}
                  className="px-4 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white transition-all"
                >
                  Cancel
                </button>
                <button
                  onClick={handleConfirmDelete}
                  className="px-5 py-2 rounded-xl bg-rose-600 hover:bg-rose-500 text-white font-bold transition-all shadow-lg shadow-rose-600/20"
                >
                  Confirm Delete
                </button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
}
