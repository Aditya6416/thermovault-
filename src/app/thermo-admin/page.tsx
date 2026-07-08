"use client";
/* eslint-disable @typescript-eslint/no-explicit-any */

import React, { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { 
  Lock, 
  LayoutDashboard, 
  FileText, 
  Settings, 
  Image as ImageIcon, 
  Layers, 
  Plus, 
  Edit, 
  Trash2, 
  Save, 
  Send,
  ChevronRight, 
  CheckCircle, 
  AlertCircle, 
  LogOut,
  Briefcase,
  X,
  FileSpreadsheet,
  MapPin,
  Milestone,
  Clock,
  Phone,
  Award,
  HelpCircle,
  MessageSquare,
  Search,
  BarChart3,
  Link as LinkIcon,
  Star,
  Globe,
  TrendingUp,
  Users,
  ShoppingCart,
  ShieldCheck,
  ChevronDown,
  Menu
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

// Interface definitions
interface Blog {
  slug: string;
  title: string;
  keyword: string;
  type: string;
  category: string;
  readTime: string;
  summary: string;
  intro: string;
  section1Title: string;
  section1Body: string;
  section2Title: string;
  section2Body: string;
  image?: string;
  contentImage?: string;
  status?: "published" | "draft";
  scheduledPublishDate?: string;
  seoMetaTitle?: string;
  seoMetaDescription?: string;
}

interface Service {
  title: string;
  desc: string;
  image: string;
  slug: string;
  icon: string;
  temperatureRange?: string;
  technicalSpecifications?: string[];
  industriesServed?: string[];
}

interface Project {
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

interface Job {
  id: string;
  title: string;
  dept: string;
  location: string;
  type: string;
  experience: string;
  desc: string;
  responsibilities: string[];
  requirements: string[];
}

interface PageData {
  about: {
    hero_title: string;
    hero_subtitle: string;
    hero_description: string;
    founder_name: string;
    founder_title: string;
    founder_quote: string;
    founder_message_1: string;
    founder_message_2: string;
  };
  subsidy: {
    hero_title: string;
    hero_description: string;
    scheme1_title: string;
    scheme1_description: string;
    scheme2_title: string;
    scheme2_description: string;
  };
  careers: {
    hero_title: string;
    hero_description: string;
    jobs: Job[];
  };
}

export default function AdminDashboard() {
  // Mobile responsive layout states
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  // Passcode gate state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [passcode, setPasscode] = useState("");
  const [loginError, setLoginError] = useState("");

  // DB States
  const [blogs, setBlogs] = useState<Blog[]>([]);
  const [services, setServices] = useState<Service[]>([]);
  const [projects, setProjects] = useState<Project[]>([]);
  const [pages, setPages] = useState<PageData | null>(null);
  const [tracker, setTracker] = useState<any[]>([]);
  const [leads, setLeads] = useState<any[]>([]);
  const [faqs, setFaqs] = useState<any[]>([]);
  const [testimonials, setTestimonials] = useState<any[]>([]);
  const [seo, setSeo] = useState<Record<string, any>>({});
  const [selectedTrackerProjectId, setSelectedTrackerProjectId] = useState<string>("");

  const activeTrackerProject = tracker.find((p) => p.id === selectedTrackerProjectId) || tracker[0];
  
  // App states
  const [loading, setLoading] = useState(true);
  const [isSavingTracker, setIsSavingTracker] = useState(false);
  const [activeTab, setActiveTab] = useState<
    "overview" | "leads" | "consultations" | "subsidy" | "blogs" | "services" | "projects" | "faqs" | "testimonials" | "seo" | "internal-links" | "pages" | "tracker" | "client-updates"
  >("overview");
  const [pageSubTab, setPageSubTab] = useState<"about" | "subsidy" | "careers">("about");
  const [clientUpdateMessage, setClientUpdateMessage] = useState("");
  const [isSendingUpdate, setIsSendingUpdate] = useState(false);
  
  // Filtering and Search States for Leads
  const [leadsSearch, setLeadsSearch] = useState("");
  const [leadsSourceFilter, setLeadsSourceFilter] = useState("all");
  const [leadsStatusFilter, setLeadsStatusFilter] = useState("all");
  const [leadsTypeFilter, setLeadsTypeFilter] = useState("all");

  // Local editor notes states
  const [editingNotesId, setEditingNotesId] = useState<string | null>(null);
  const [tempNotesValue, setTempNotesValue] = useState("");

  // Internal Linking Search State
  const [internalLinkSearch, setInternalLinkSearch] = useState("");

  // Notification Toast state
  const [toast, setToast] = useState<{ message: string; type: "success" | "error" } | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  // Edit / Add Modals states
  const [blogModal, setBlogModal] = useState<{ isOpen: boolean; mode: "add" | "edit"; data: Blog; index?: number } | null>(null);
  const [serviceModal, setServiceModal] = useState<{ isOpen: boolean; mode: "add" | "edit"; data: Service; index?: number } | null>(null);
  const [projectModal, setProjectModal] = useState<{ isOpen: boolean; mode: "add" | "edit"; data: Project; index?: number } | null>(null);
  const [jobModal, setJobModal] = useState<{ isOpen: boolean; mode: "add" | "edit"; data: Job; index?: number } | null>(null);
  const [faqModal, setFaqModal] = useState<{ isOpen: boolean; mode: "add" | "edit"; data: { q: string; a: string }; index?: number } | null>(null);
  const [testimonialModal, setTestimonialModal] = useState<{ isOpen: boolean; mode: "add" | "edit"; data: { name: string; company: string; rating: number; testimonial: string; photo: string }; index?: number } | null>(null);

  const showToast = (message: string, type: "success" | "error") => {
    setToast({ message, type });
    setTimeout(() => setToast(null), 3000);
  };

  // Load data from API
  const loadData = async () => {
    setLoading(true);
    try {
      const res = await fetch("/api/thermo-admin");
      const result = await res.json();
      if (result.success) {
        setBlogs(result.data.blogs || []);
        setServices(result.data.services || []);
        setProjects(result.data.projects || []);
        setPages(result.data.pages || null);
        setLeads(result.data.leads || []);
        setFaqs(result.data.faqs || []);
        setTestimonials(result.data.testimonials || []);
        setSeo(result.data.seo || {});
        
        if (result.data.tracker && result.data.tracker.length > 0) {
          const firstItem = result.data.tracker[0];
          if (firstItem.milestones) {
            setTracker(result.data.tracker);
            setSelectedTrackerProjectId(result.data.tracker[0].id);
          } else {
            // Legacy single project conversion
            const legacyProj = [
              {
                id: "legacy-project",
                name: "Active Showcase Project",
                milestones: result.data.tracker
              }
            ];
            setTracker(legacyProj);
            setSelectedTrackerProjectId("legacy-project");
          }
        } else {
          setTracker([]);
          setSelectedTrackerProjectId("");
        }
      } else {
        showToast("Failed to load server data.", "error");
      }
    } catch (e) {
      showToast("Network error loading data.", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    const authSession = localStorage.getItem("admin_authenticated");
    if (authSession === "true") {
      setIsAuthenticated(true);
      loadData();
    } else {
      setLoading(false);
    }
  }, []);

  const handleLogin = (e: React.FormEvent) => {
    e.preventDefault();
    if (passcode === "admin123") {
      setIsAuthenticated(true);
      localStorage.setItem("admin_authenticated", "true");
      setLoginError("");
      loadData();
    } else {
      setLoginError("Invalid passcode. Please try again.");
    }
  };

  const handleLogout = () => {
    setIsAuthenticated(false);
    localStorage.removeItem("admin_authenticated");
  };

  // Generic Save Function
  const saveToDatabase = async (action: string, updatedData: any) => {
    try {
      const res = await fetch("/api/thermo-admin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action, data: updatedData }),
      });
      const result = await res.json();
      if (result.success) {
        showToast("Changes saved successfully!", "success");
        return true;
      } else {
        showToast(result.error || "Failed to save changes.", "error");
        return false;
      }
    } catch (e) {
      showToast("Network error saving changes.", "error");
      return false;
    }
  };

  // --- LEADS MANAGEMENT HANDLERS ---
  const handleUpdateLeadStatus = async (leadId: string, status: string) => {
    const updated = leads.map(l => l.id === leadId ? { ...l, status } : l);
    const success = await saveToDatabase("save_leads", updated);
    if (success) setLeads(updated);
  };

  const handleUpdateLeadSubsidyStatus = async (leadId: string, subsidyStatus: string) => {
    const updated = leads.map(l => l.id === leadId ? { ...l, subsidyStatus } : l);
    const success = await saveToDatabase("save_leads", updated);
    if (success) setLeads(updated);
  };

  const handleUpdateLeadNotes = async (leadId: string, notes: string) => {
    const updated = leads.map(l => l.id === leadId ? { ...l, notes } : l);
    const success = await saveToDatabase("save_leads", updated);
    if (success) {
      setLeads(updated);
      setEditingNotesId(null);
    }
  };

  const handleDeleteLead = async (leadId: string) => {
    if (!confirm("Are you sure you want to delete this lead?")) return;
    const updated = leads.filter(l => l.id !== leadId);
    const success = await saveToDatabase("save_leads", updated);
    if (success) setLeads(updated);
  };

  // --- GLOBAL FAQ HANDLERS ---
  const openAddFaq = () => {
    setFaqModal({ isOpen: true, mode: "add", data: { q: "", a: "" } });
  };
  const openEditFaq = (faq: { q: string; a: string }, idx: number) => {
    setFaqModal({ isOpen: true, mode: "edit", data: { ...faq }, index: idx });
  };
  const handleSaveFaq = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!faqModal) return;
    const updated = [...faqs];
    if (faqModal.mode === "add") {
      updated.push(faqModal.data);
    } else if (faqModal.mode === "edit" && faqModal.index !== undefined) {
      updated[faqModal.index] = faqModal.data;
    }
    const success = await saveToDatabase("save_faqs", updated);
    if (success) {
      setFaqs(updated);
      setFaqModal(null);
    }
  };
  const handleDeleteFaq = async (index: number) => {
    if (!confirm("Are you sure you want to delete this FAQ?")) return;
    const updated = faqs.filter((_, idx) => idx !== index);
    const success = await saveToDatabase("save_faqs", updated);
    if (success) setFaqs(updated);
  };

  // --- TESTIMONIAL HANDLERS ---
  const openAddTestimonial = () => {
    setTestimonialModal({ isOpen: true, mode: "add", data: { name: "", company: "", rating: 5, testimonial: "", photo: "/images/logo.png" } });
  };
  const openEditTestimonial = (test: any, idx: number) => {
    setTestimonialModal({ isOpen: true, mode: "edit", data: { ...test }, index: idx });
  };
  const handleSaveTestimonial = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!testimonialModal) return;
    const updated = [...testimonials];
    if (testimonialModal.mode === "add") {
      updated.push(testimonialModal.data);
    } else if (testimonialModal.mode === "edit" && testimonialModal.index !== undefined) {
      updated[testimonialModal.index] = testimonialModal.data;
    }
    const success = await saveToDatabase("save_testimonials", updated);
    if (success) {
      setTestimonials(updated);
      setTestimonialModal(null);
    }
  };
  const handleDeleteTestimonial = async (index: number) => {
    if (!confirm("Are you sure you want to delete this Testimonial?")) return;
    const updated = testimonials.filter((_, idx) => idx !== index);
    const success = await saveToDatabase("save_testimonials", updated);
    if (success) setTestimonials(updated);
  };

  // --- SEO CENTER HANDLERS ---
  const handleUpdateSeoField = (route: string, field: string, value: string) => {
    setSeo((prev) => ({
      ...prev,
      [route]: {
        ...prev[route],
        [field]: value,
      },
    }));
  };

  const handleSaveSeo = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveToDatabase("save_seo", seo);
  };

  // --- BLOG HANDLERS ---
  const openAddBlog = () => {
    setBlogModal({
      isOpen: true,
      mode: "add",
      data: {
        slug: "",
        title: "",
        keyword: "",
        type: "Technical Guide",
        category: "technical",
        readTime: "5 min read",
        summary: "",
        intro: "",
        section1Title: "",
        section1Body: "",
        section2Title: "",
        section2Body: "",
        image: "/images/cold_room_modular.png",
        contentImage: "/images/cold_room_unit.png",
        status: "published",
        scheduledPublishDate: "",
        seoMetaTitle: "",
        seoMetaDescription: ""
      },
    });
  };

  const openEditBlog = (blog: Blog, idx: number) => {
    setBlogModal({
      isOpen: true,
      mode: "edit",
      data: { 
        status: "published",
        ...blog 
      },
      index: idx,
    });
  };

  const handleSaveBlog = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!blogModal) return;

    const cleanSlug = blogModal.data.slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, "-");
    const formattedData = { ...blogModal.data, slug: cleanSlug };

    const updatedBlogs = [...blogs];
    if (blogModal.mode === "add") {
      if (blogs.some(b => b.slug === cleanSlug)) {
        showToast("A blog with this slug already exists.", "error");
        return;
      }
      updatedBlogs.push(formattedData);
    } else if (blogModal.mode === "edit" && blogModal.index !== undefined) {
      updatedBlogs[blogModal.index] = formattedData;
    }

    const success = await saveToDatabase("save_blogs", updatedBlogs);
    if (success) {
      setBlogs(updatedBlogs);
      setBlogModal(null);
    }
  };

  const handleDeleteBlog = async (idx: number) => {
    if (!confirm("Are you sure you want to delete this blog post?")) return;
    const updatedBlogs = blogs.filter((_, i) => i !== idx);
    const success = await saveToDatabase("save_blogs", updatedBlogs);
    if (success) setBlogs(updatedBlogs);
  };

  // --- SERVICE HANDLERS ---
  const openAddService = () => {
    setServiceModal({
      isOpen: true,
      mode: "add",
      data: {
        title: "",
        desc: "",
        image: "/images/cold_room_modular.png",
        slug: "",
        icon: "Snowflake",
        temperatureRange: "",
        technicalSpecifications: [],
        industriesServed: []
      },
    });
  };

  const openEditService = (service: Service, idx: number) => {
    setServiceModal({
      isOpen: true,
      mode: "edit",
      data: { 
        technicalSpecifications: [],
        industriesServed: [],
        ...service 
      },
      index: idx,
    });
  };

  const handleSaveService = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!serviceModal) return;

    const cleanSlug = serviceModal.data.slug.trim().toLowerCase().replace(/[^a-z0-9-]/g, "-");
    const formattedData = { ...serviceModal.data, slug: cleanSlug };

    const updatedServices = [...services];
    if (serviceModal.mode === "add") {
      if (services.some(s => s.slug === cleanSlug)) {
        showToast("A service with this slug already exists.", "error");
        return;
      }
      updatedServices.push(formattedData);
    } else if (serviceModal.mode === "edit" && serviceModal.index !== undefined) {
      updatedServices[serviceModal.index] = formattedData;
    }

    const success = await saveToDatabase("save_services", updatedServices);
    if (success) {
      setServices(updatedServices);
      setServiceModal(null);
    }
  };

  const handleDeleteService = async (idx: number) => {
    if (!confirm("Are you sure you want to delete this service?")) return;
    const updatedServices = services.filter((_, i) => i !== idx);
    const success = await saveToDatabase("save_services", updatedServices);
    if (success) setServices(updatedServices);
  };

  // --- PROJECT HANDLERS ---
  const openAddProject = () => {
    setProjectModal({
      isOpen: true,
      mode: "add",
      data: {
        title: "",
        location: "",
        category: "interiors",
        size: "",
        image: "/images/dairy_warehouse_storage.png",
        desc: "",
        clientName: "",
        industry: "",
        capacity: "",
        temperatureRange: "",
        completionDate: "",
        projectPhotos: []
      },
    });
  };

  const openEditProject = (project: Project, idx: number) => {
    setProjectModal({
      isOpen: true,
      mode: "edit",
      data: { 
        projectPhotos: [],
        ...project 
      },
      index: idx,
    });
  };

  const handleSaveProject = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!projectModal) return;

    const updatedProjects = [...projects];
    if (projectModal.mode === "add") {
      updatedProjects.push(projectModal.data);
    } else if (projectModal.mode === "edit" && projectModal.index !== undefined) {
      updatedProjects[projectModal.index] = projectModal.data;
    }

    const success = await saveToDatabase("save_projects", updatedProjects);
    if (success) {
      setProjects(updatedProjects);
      setProjectModal(null);
    }
  };

  const handleDeleteProject = async (idx: number) => {
    if (!confirm("Are you sure you want to delete this project?")) return;
    const updatedProjects = projects.filter((_, i) => i !== idx);
    const success = await saveToDatabase("save_projects", updatedProjects);
    if (success) setProjects(updatedProjects);
  };

  // --- PAGE COPY HANDLERS ---
  const handleSavePageContent = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pages) return;
    await saveToDatabase("save_pages", pages);
  };

  // --- PROJECT TRACKER HANDLERS ---
  const handleSaveTracker = async (e: React.FormEvent) => {
    e.preventDefault();
    await saveToDatabase("save_tracker", tracker);
  };

  const handleAddTrackerProject = () => {
    const name = prompt("Enter Project Name:");
    if (!name) return;
    const newProj = {
      id: "project-" + Date.now(),
      name: name,
      clientName: "",
      clientEmail: "",
      milestones: [
        {
          title: "Free Consultation",
          date: "Oct 12, 2025",
          status: "completed" as const,
          description: "Requirements analysis, capacity estimates, and thermal sizing calculation.",
        },
        {
          title: "Site Assessment & Design",
          date: "Nov 05, 2025",
          status: "upcoming" as const,
          description: "CAD layout drafting, civil check, and 120mm PUF panel thickness specifications map.",
        },
        {
          title: "Manufacturing & Installation",
          date: "Est. Dec 05, 2025",
          status: "upcoming" as const,
          description: "Assembly of Copeland Scroll compressor, piping leak checks, and wall panel joints rigging.",
        },
        {
          title: "Testing & Handover",
          date: "Est. Dec 15, 2025",
          status: "upcoming" as const,
          description: "Pull-down test, electric defrost testing, IoT controller calibration, and handover.",
        },
      ],
    };
    const newTracker = [...tracker, newProj];
    setTracker(newTracker);
    setSelectedTrackerProjectId(newProj.id);
    showToast(`Added project "${name}". Remember to click Save to persist.`, "success");
  };

  const handleDeleteTrackerProject = () => {
    if (!selectedTrackerProjectId) return;
    const activeProj = tracker.find((p) => p.id === selectedTrackerProjectId);
    if (!activeProj) return;
    if (!confirm(`Are you sure you want to delete the project "${activeProj.name}"?`)) return;
    const newTracker = tracker.filter((p) => p.id !== selectedTrackerProjectId);
    setTracker(newTracker);
    if (newTracker.length > 0) {
      setSelectedTrackerProjectId(newTracker[0].id);
    } else {
      setSelectedTrackerProjectId("");
    }
    showToast(`Deleted project. Remember to click Save to persist.`, "success");
  };

  // --- JOB HANDLERS (CAREERS) ---
  const openAddJob = () => {
    setJobModal({
      isOpen: true,
      mode: "add",
      data: {
        id: "",
        title: "",
        dept: "Engineering",
        location: "",
        type: "Full-Time",
        experience: "",
        desc: "",
        responsibilities: [""],
        requirements: [""],
      },
    });
  };

  const openEditJob = (job: Job, idx: number) => {
    setJobModal({
      isOpen: true,
      mode: "edit",
      data: {
        ...job,
        responsibilities: job.responsibilities?.length ? [...job.responsibilities] : [""],
        requirements: job.requirements?.length ? [...job.requirements] : [""],
      },
      index: idx,
    });
  };

  const handleSaveJob = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!jobModal || !pages) return;

    const cleanId = jobModal.data.title.trim().toLowerCase().replace(/[^a-z0-9-]/g, "-");
    const formattedData = { 
      ...jobModal.data, 
      id: jobModal.mode === "add" ? cleanId : jobModal.data.id,
      responsibilities: jobModal.data.responsibilities.filter(r => r.trim() !== ""),
      requirements: jobModal.data.requirements.filter(r => r.trim() !== ""),
    };

    const updatedJobs = [...pages.careers.jobs];
    if (jobModal.mode === "add") {
      updatedJobs.push(formattedData);
    } else if (jobModal.mode === "edit" && jobModal.index !== undefined) {
      updatedJobs[jobModal.index] = formattedData;
    }

    const updatedPages = {
      ...pages,
      careers: {
        ...pages.careers,
        jobs: updatedJobs,
      },
    };

    const success = await saveToDatabase("save_pages", updatedPages);
    if (success) {
      setPages(updatedPages);
      setJobModal(null);
    }
  };

  const handleDeleteJob = async (idx: number) => {
    if (!confirm("Are you sure you want to delete this job listing?")) return;
    if (!pages) return;
    const updatedJobs = pages.careers.jobs.filter((_, i) => i !== idx);
    const updatedPages = {
      ...pages,
      careers: {
        ...pages.careers,
        jobs: updatedJobs,
      },
    };
    const success = await saveToDatabase("save_pages", updatedPages);
    if (success) setPages(updatedPages);
  };

  // --- FILTERS & ANALYTICS COMPUTATIONS ---
  const totalLeadsCount = leads.length;
  const newLeadsCount = leads.filter(l => l.status === "New Lead" || !l.status).length;
  
  // Calculate top service interest
  const serviceStats: Record<string, number> = {};
  leads.forEach((l) => {
    if (l.productInterestedIn) {
      serviceStats[l.productInterestedIn] = (serviceStats[l.productInterestedIn] || 0) + 1;
    }
  });
  let topService = "None";
  let maxServiceCount = 0;
  Object.entries(serviceStats).forEach(([name, count]) => {
    if (count > maxServiceCount) {
      maxServiceCount = count;
      topService = name;
    }
  });

  // Calculate top industry focus
  const industryStats: Record<string, number> = {};
  leads.forEach((l) => {
    if (l.businessType) {
      industryStats[l.businessType] = (industryStats[l.businessType] || 0) + 1;
    }
  });
  let topIndustry = "None";
  let maxIndustryCount = 0;
  Object.entries(industryStats).forEach(([name, count]) => {
    if (count > maxIndustryCount) {
      maxIndustryCount = count;
      topIndustry = name;
    }
  });

  // Calculate Won-to-Lost ratio
  const wonCount = leads.filter(l => l.status === "Won").length;
  const closedCount = leads.filter(l => l.status === "Won" || l.status === "Lost").length;
  const conversionRate = closedCount > 0 ? ((wonCount / leads.length) * 100).toFixed(1) + "%" : "0%";

  // Filtered Leads list
  const filteredLeads = leads.filter((l) => {
    const matchesSearch = 
      l.name?.toLowerCase().includes(leadsSearch.toLowerCase()) ||
      l.company?.toLowerCase().includes(leadsSearch.toLowerCase()) ||
      l.email?.toLowerCase().includes(leadsSearch.toLowerCase()) ||
      l.phone?.toLowerCase().includes(leadsSearch.toLowerCase()) ||
      l.notes?.toLowerCase().includes(leadsSearch.toLowerCase());
      
    const matchesSource = leadsSourceFilter === "all" || l.source === leadsSourceFilter;
    const matchesStatus = leadsStatusFilter === "all" || (l.status || "New Lead") === leadsStatusFilter;
    
    let matchesType = true;
    if (leadsTypeFilter !== "all") {
      if (leadsTypeFilter === "inquiry") {
        matchesType = l.type === "inquiry" || !l.type;
      } else {
        matchesType = l.type === leadsTypeFilter;
      }
    }
    
    return matchesSearch && matchesSource && matchesStatus && matchesType;
  });

  // Filtered Consultation Lists
  const consultationsList = leads.filter(l => l.type === "inquiry" || !l.type);
  const subsidyList = leads.filter(l => l.type === "subsidy");

  if (loading) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center bg-[#071628] cyber-grid-dark relative overflow-hidden">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-80 h-80 rounded-full bg-blue-500/10 blur-[110px] pointer-events-none" />
        <div className="relative flex flex-col items-center">
          <div className="h-12 w-12 animate-spin rounded-full border-4 border-blue-500 border-t-transparent shadow-neon-blue" />
          <span className="text-[10px] text-blue-400 font-mono tracking-widest uppercase mt-4 animate-pulse">Initializing System...</span>
        </div>
      </div>
    );
  }

  // --- LOGIN GATE RENDER ---
  if (!isAuthenticated) {
    return (
      <div 
        className="flex min-h-screen items-center justify-center bg-cover bg-center px-4 relative overflow-hidden"
        style={{ backgroundImage: "url('/images/hero_background.png')" }}
      >
        <div className="absolute inset-0 bg-[#0C2340]/90 cyber-grid-dark" />
        <div className="absolute top-1/4 left-1/4 w-80 h-80 rounded-full bg-blue-500/10 blur-[130px] pointer-events-none" />
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="relative w-full max-w-md rounded-3xl p-8 shadow-2xl glass hover:border-white/15 transition-all duration-300"
        >
          <div className="text-center space-y-2 mb-8">
            <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-2xl bg-white shadow-xl shadow-blue-500/20 relative group hover:scale-105 transition-transform duration-300">
              <Image src="/images/logo.png" alt="ThermoVault System Logo" fill className="object-contain p-2" priority />
            </div>
            <h1 className="text-2xl font-extrabold text-white font-display tracking-tight mt-4">
              ThermoVault <span className="text-blue-400">Admin</span>
            </h1>
            <p className="text-xs text-slate-450 font-medium">Console Passcode Gate</p>
          </div>

          <form onSubmit={handleLogin} className="space-y-5">
            <div className="space-y-1">
              <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Access Passcode</label>
              <input
                type="password"
                placeholder="••••••••"
                value={passcode}
                onChange={(e) => setPasscode(e.target.value)}
                className="w-full rounded-xl bg-[#0c2340]/50 border border-white/10 px-4 py-3.5 text-center text-sm font-semibold text-white tracking-widest focus:outline-none focus:border-blue-500/60 focus:bg-[#0c2340]/85 focus:ring-4 focus:ring-blue-500/10 transition-all placeholder:text-slate-600 placeholder:tracking-normal"
                autoFocus
              />
              {loginError && (
                <div className="mt-2 text-xs text-red-400 flex items-center justify-center gap-1.5 bg-red-950/20 border border-red-500/10 py-2 rounded-lg">
                  <AlertCircle className="h-3.5 w-3.5 text-red-400" />
                  <span>{loginError}</span>
                </div>
              )}
            </div>

            <button
              type="submit"
              className="w-full rounded-xl bg-blue-600 hover:bg-blue-500 hover:shadow-neon-blue py-3.5 text-xs font-bold text-white transition-all duration-300 active:scale-[0.98] cursor-pointer flex items-center justify-center gap-2"
            >
              <Lock className="h-4 w-4" />
              <span>Unlock Console</span>
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="flex flex-col md:flex-row min-h-screen bg-[#071628] cyber-grid-dark text-slate-200 selection:bg-blue-600 selection:text-white relative overflow-hidden">
      {/* Toast Notification */}
      <AnimatePresence>
        {toast && (
          <motion.div 
            initial={{ opacity: 0, y: -20, x: "-50%" }}
            animate={{ opacity: 1, y: 0, x: "-50%" }}
            exit={{ opacity: 0, y: -20, x: "-50%" }}
            className={`fixed top-6 left-1/2 -translate-x-1/2 z-50 rounded-xl px-5 py-3 shadow-lg flex items-center gap-2 text-xs font-bold ${
              toast.type === "success" ? "bg-emerald-600 text-white shadow-neon-emerald" : "bg-red-650 text-white"
            }`}
          >
            {toast.type === "success" ? <CheckCircle className="h-4.5 w-4.5" /> : <AlertCircle className="h-4.5 w-4.5" />}
            <span>{toast.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mobile Top Header Bar */}
      <header className="md:hidden flex items-center justify-between px-6 py-4 border-b border-white/10 bg-[#081a2f]/80 backdrop-blur-md z-30 w-full shrink-0">
        <div className="flex items-center gap-3">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-white shadow-md relative">
            <Image src="/images/logo.png" alt="ThermoVault System Logo" fill className="object-contain p-1" />
          </div>
          <div>
            <div className="text-xs font-black text-white leading-none">ThermoVault</div>
            <div className="text-[9px] text-blue-400 font-mono tracking-wider uppercase mt-0.5">Admin Console</div>
          </div>
        </div>
        <button
          onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          className="p-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white cursor-pointer active:scale-95 transition-all"
          aria-label="Toggle Menu"
        >
          {isMobileMenuOpen ? <X className="h-4.5 w-4.5" /> : <Menu className="h-4.5 w-4.5" />}
        </button>
      </header>

      {/* Backdrop overlay for mobile menu */}
      <div 
        className={`fixed inset-0 bg-black/60 backdrop-blur-sm z-30 transition-opacity duration-300 md:hidden ${
          isMobileMenuOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`} 
        onClick={() => setIsMobileMenuOpen(false)} 
      />

      {/* Sidebar Admin Menu */}
      <aside className={`fixed top-0 bottom-0 left-0 z-40 w-72 border-r border-white/10 glass bg-[#081a2f]/95 backdrop-blur-xl p-6 shrink-0 flex flex-col justify-between overflow-y-auto transition-transform duration-300 ease-in-out md:static md:w-64 md:translate-x-0 ${
        isMobileMenuOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
      }`}>
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-white shadow-md relative">
                <Image src="/images/logo.png" alt="ThermoVault System Logo" fill className="object-contain p-1.5" />
              </div>
              <div>
                <div className="text-sm font-extrabold text-white leading-none">ThermoVault</div>
                <div className="text-[10px] text-blue-400 font-mono tracking-wider uppercase mt-1">Admin Console</div>
              </div>
            </div>
            <button 
              onClick={() => setIsMobileMenuOpen(false)}
              className="md:hidden p-1.5 rounded-lg bg-white/5 border border-white/10 hover:bg-white/10 text-slate-400 hover:text-white"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-4">
            {/* Category 1: Telemetry & Inquiries */}
            <div>
              <div className="text-[9px] font-bold text-slate-500 uppercase tracking-wider px-4 mb-2 font-mono">Dashboards & Telemetry</div>
              <nav className="space-y-1">
                {[
                  { id: "overview", label: "Overview & Stats", icon: LayoutDashboard },
                  { id: "leads", label: "Leads Database", icon: FileSpreadsheet },
                  { id: "consultations", label: "Consultations", icon: Phone },
                  { id: "subsidy", label: "Subsidy Tracker", icon: Award },
                  { id: "client-updates", label: "Client Updates", icon: MessageSquare },
                ].map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => { setActiveTab(item.id as any); setIsMobileMenuOpen(false); }}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all relative group cursor-pointer ${
                        isActive 
                          ? "bg-blue-600/20 text-white border-l-2 border-blue-500 shadow-md" 
                          : "text-slate-450 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      <Icon className={`h-4.5 w-4.5 ${isActive ? "text-blue-400" : "text-slate-400"}`} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Category 2: Content Management */}
            <div>
              <div className="text-[9px] font-bold text-slate-500 uppercase tracking-wider px-4 mb-2 font-mono">Web Content System</div>
              <nav className="space-y-1">
                {[
                  { id: "blogs", label: "Manage Blogs", icon: FileText },
                  { id: "services", label: "Manage Services", icon: Layers },
                  { id: "projects", label: "Manage Projects", icon: ImageIcon },
                  { id: "pages", label: "Static Copy & Jobs", icon: Briefcase },
                  { id: "tracker", label: "Public Project Tracker", icon: Milestone },
                ].map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => { setActiveTab(item.id as any); setIsMobileMenuOpen(false); }}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all relative group cursor-pointer ${
                        isActive 
                          ? "bg-blue-600/20 text-white border-l-2 border-blue-500 shadow-md" 
                          : "text-slate-455 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      <Icon className={`h-4.5 w-4.5 ${isActive ? "text-blue-400" : "text-slate-400"}`} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>

            {/* Category 3: System Config */}
            <div>
              <div className="text-[9px] font-bold text-slate-500 uppercase tracking-wider px-4 mb-2 font-mono">Global Configuration</div>
              <nav className="space-y-1">
                {[
                  { id: "faqs", label: "Manage FAQs", icon: HelpCircle },
                  { id: "testimonials", label: "Manage Testimonials", icon: Star },
                  { id: "seo", label: "SEO Route Center", icon: Globe },
                  { id: "internal-links", label: "Linking Assistant", icon: LinkIcon },
                ].map((item) => {
                  const Icon = item.icon;
                  const isActive = activeTab === item.id;
                  return (
                    <button
                      key={item.id}
                      onClick={() => { setActiveTab(item.id as any); setIsMobileMenuOpen(false); }}
                      className={`w-full flex items-center gap-3 px-4 py-2.5 rounded-xl text-xs font-bold transition-all relative group cursor-pointer ${
                        isActive 
                          ? "bg-blue-600/20 text-white border-l-2 border-blue-500 shadow-md" 
                          : "text-slate-450 hover:text-white hover:bg-white/5"
                      }`}
                    >
                      <Icon className={`h-4.5 w-4.5 ${isActive ? "text-blue-400" : "text-slate-400"}`} />
                      <span>{item.label}</span>
                    </button>
                  );
                })}
              </nav>
            </div>
          </div>
        </div>

        {/* Bottom actions */}
        <div className="pt-6 border-t border-white/10 mt-6">
          <Link
            href="/"
            target="_blank"
            className="w-full flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl border border-white/10 hover:border-blue-500/30 hover:bg-blue-650/10 text-xs font-bold text-slate-300 hover:text-white transition-all mb-3"
          >
            <span>View Public Site</span>
            <ChevronRight className="h-3.5 w-3.5" />
          </Link>
          <button
            onClick={handleLogout}
            className="w-full flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-red-950/20 border border-red-500/20 text-red-400 hover:bg-red-655 hover:text-white text-xs font-bold transition-all cursor-pointer"
          >
            <LogOut className="h-3.5 w-3.5" />
            <span>Sign Out</span>
          </button>
        </div>
      </aside>

      {/* Main Admin Content Area */}
      <main className="flex-1 p-6 md:p-10 overflow-y-auto max-h-screen z-10 relative">
        {/* OVERVIEW & ANALYTICS TAB */}
        {activeTab === "overview" && (
          <div className="space-y-8">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-xl font-bold text-white font-display">Console Control Center</h2>
                <p className="text-xs text-slate-400 mt-1">Real-time web analytics, pipeline conversion and telemetry metrics.</p>
              </div>
              <div className="text-[10px] font-mono font-bold text-teal-light bg-teal-accent/15 px-3.5 py-1.5 rounded-full border border-teal-accent/25 flex items-center gap-1.5">
                <span className="h-2 w-2 rounded-full bg-teal-light animate-ping" />
                <span>SYSTEM STATUS: STABLE ONLINE</span>
              </div>
            </div>

            {/* Stats grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                { title: "Total Inquiries", val: totalLeadsCount, desc: `${newLeadsCount} new leads require attention`, icon: FileSpreadsheet, tab: "leads", color: "text-blue-400" },
                { title: "Sizing Consultations", val: consultationsList.length, desc: "Technical pipeline sizing requests", icon: Phone, tab: "consultations", color: "text-cyan-400" },
                { title: "Subsidy Assistance", val: subsidyList.length, desc: "Eligibility files checking", icon: Award, tab: "subsidy", color: "text-emerald-400" },
                { title: "Pipeline Conversion", val: conversionRate, desc: "Ratio of Won leads in pipeline", icon: TrendingUp, tab: "leads", color: "text-amber-400" },
              ].map((stat, idx) => {
                const Icon = stat.icon;
                return (
                  <div 
                    key={idx}
                    className="rounded-2xl p-5 flex flex-col justify-between h-36 relative overflow-hidden group glass shadow-neon-glow hover-lift hover:border-blue-500/30 cursor-pointer"
                    onClick={() => setActiveTab(stat.tab as any)}
                  >
                    <div className="flex justify-between items-start">
                      <div className="space-y-1">
                        <span className="text-[10px] uppercase font-mono tracking-wider text-slate-400">{stat.title}</span>
                        <div className="text-3xl font-extrabold text-white font-mono mt-1">{stat.val}</div>
                      </div>
                      <div className={`h-10 w-10 rounded-xl bg-blue-600/10 border border-white/5 flex items-center justify-center transition-colors ${stat.color}`}>
                        <Icon className="h-5 w-5" />
                      </div>
                    </div>
                    <div className="flex justify-between items-center text-[10px] text-slate-500 border-t border-white/5 pt-2 mt-2">
                      <span>{stat.desc}</span>
                      <span className="text-blue-400 font-bold">Manage →</span>
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Sizing telemetry analytics visualization row */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
              {/* Analytics visual graph charts mock-up */}
              <div className="lg:col-span-8 rounded-2xl p-6 glass border border-white/10 text-left flex flex-col justify-between min-h-[350px]">
                <div className="flex items-center justify-between border-b border-white/5 pb-4 mb-4">
                  <div className="flex items-center gap-2">
                    <BarChart3 className="h-4.5 w-4.5 text-blue-450" />
                    <h3 className="text-xs font-extrabold text-white font-mono uppercase tracking-wider">Pipeline Yield Analytics</h3>
                  </div>
                  <span className="text-[9px] font-mono text-slate-500">Live statistics computed monthly</span>
                </div>
                
                {/* 3D Visualizer Simulation graph mockup using pure CSS */}
                <div className="h-48 flex items-end justify-between gap-4 px-4 pt-6 border-b border-white/5">
                  {[
                    { month: "Jan", val: 12, height: "h-[30%]" },
                    { month: "Feb", val: 18, height: "h-[45%]" },
                    { month: "Mar", val: 26, height: "h-[65%]" },
                    { month: "Apr", val: 32, height: "h-[80%]" },
                    { month: "May", val: 40, height: "h-[100%]" },
                    { month: "Jun", val: leads.length || 15, height: "h-[60%]" }
                  ].map((bar, index) => (
                    <div key={index} className="flex-1 flex flex-col items-center gap-2 group relative">
                      <div className="absolute -top-8 bg-blue-900 border border-blue-500/35 text-white font-mono text-[9px] font-bold px-2 py-0.5 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                        {bar.val} leads
                      </div>
                      <div className={`w-full rounded-t-lg bg-gradient-to-t from-blue-950 via-blue-600 to-cyan-400 group-hover:to-cyan-300 transition-all duration-700 shadow-md ${bar.height}`} />
                      <span className="text-[10px] font-bold font-mono text-slate-500">{bar.month}</span>
                    </div>
                  ))}
                </div>

                <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-6 text-xs text-left">
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-slate-500 uppercase block">Top Interest</span>
                    <span className="text-white font-bold truncate max-w-full block">{topService}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-slate-500 uppercase block">Primary Industry</span>
                    <span className="text-white font-bold truncate max-w-full block">{topIndustry}</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-slate-500 uppercase block">Won Projects</span>
                    <span className="text-emerald-400 font-bold block">{wonCount} Contracts</span>
                  </div>
                  <div className="space-y-1">
                    <span className="text-[9px] font-mono text-slate-500 uppercase block">Closing Cycle</span>
                    <span className="text-cyan-400 font-bold block">12 - 24 Hours</span>
                  </div>
                </div>
              </div>

              {/* Feed Panel of Recent Leads */}
              <div className="lg:col-span-4 rounded-2xl p-6 glass border border-white/10 text-left flex flex-col justify-between max-h-[350px]">
                <div className="border-b border-white/5 pb-4 mb-3">
                  <h3 className="text-xs font-bold text-white uppercase font-mono tracking-wider">Recent Telemetry Inflow</h3>
                </div>

                <div className="flex-1 overflow-y-auto space-y-3 pr-1">
                  {leads.slice(0, 5).map((l, idx) => (
                    <div key={l.id || idx} className="p-3 bg-white/2 hover:bg-white/5 border border-white/5 rounded-xl flex items-center justify-between transition-colors">
                      <div className="space-y-0.5 max-w-[70%]">
                        <h4 className="text-xs font-bold text-white truncate">{l.name}</h4>
                        <span className="text-[9px] text-slate-400 truncate block font-mono">{l.company || "Individual applicant"}</span>
                      </div>
                      <span className={`text-[8px] font-mono font-bold uppercase px-2 py-0.5 rounded ${
                        l.status === "Won" 
                          ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" 
                          : l.status === "Lost"
                          ? "bg-red-500/10 text-red-400 border border-red-500/20"
                          : "bg-blue-500/10 text-blue-400 border border-blue-500/20"
                      }`}>
                        {l.status || "New Lead"}
                      </span>
                    </div>
                  ))}
                  {leads.length === 0 && (
                    <div className="text-center py-12 text-slate-500 font-mono text-[10px]">
                      No telemetry logs in storage.
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* LEADS DATABASE TAB */}
        {activeTab === "leads" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between sm:items-center gap-4">
              <div>
                <h2 className="text-xl font-bold text-white font-display">Inquiry Leads Database</h2>
                <p className="text-xs text-slate-400 mt-1">Review contact cards, career forms, sizing consultations and subsidy audits.</p>
              </div>
            </div>

            {/* Filter controls */}
            <div className="p-4 rounded-xl glass border border-white/10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3 items-center text-xs">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-4 w-4 text-slate-500" />
                <input
                  type="text"
                  placeholder="Search name, notes..."
                  value={leadsSearch}
                  onChange={(e) => setLeadsSearch(e.target.value)}
                  className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 pl-9 pr-3 py-2 text-white focus:outline-none focus:border-blue-500/60"
                />
              </div>

              <select
                value={leadsTypeFilter}
                onChange={(e) => setLeadsTypeFilter(e.target.value)}
                className="rounded-xl bg-[#0c2340]/45 border border-white/10 p-2 text-white focus:outline-none"
              >
                <option value="all" className="bg-[#0c2340]">All Forms / Types</option>
                <option value="inquiry" className="bg-[#0c2340]">Contact Inquiries</option>
                <option value="subsidy" className="bg-[#0c2340]">Subsidy Eligibility Audits</option>
                <option value="career" className="bg-[#0c2340]">Job Applicants</option>
              </select>

              <select
                value={leadsSourceFilter}
                onChange={(e) => setLeadsSourceFilter(e.target.value)}
                className="rounded-xl bg-[#0c2340]/45 border border-white/10 p-2 text-white focus:outline-none"
              >
                <option value="all" className="bg-[#0c2340]">All Sources</option>
                <option value="Website" className="bg-[#0c2340]">Website Forms</option>
                <option value="WhatsApp" className="bg-[#0c2340]">WhatsApp Chat</option>
                <option value="Facebook" className="bg-[#0c2340]">Facebook Ads</option>
                <option value="LinkedIn" className="bg-[#0c2340]">LinkedIn Page</option>
                <option value="IndiaMART" className="bg-[#0c2340]">IndiaMART Leads</option>
              </select>

              <select
                value={leadsStatusFilter}
                onChange={(e) => setLeadsStatusFilter(e.target.value)}
                className="rounded-xl bg-[#0c2340]/45 border border-white/10 p-2 text-white focus:outline-none"
              >
                <option value="all" className="bg-[#0c2340]">All Statuses</option>
                <option value="New Lead" className="bg-[#0c2340]">New Lead</option>
                <option value="Contacted" className="bg-[#0c2340]">Contacted</option>
                <option value="Quotation Sent" className="bg-[#0c2340]">Quotation Sent</option>
                <option value="Negotiation" className="bg-[#0c2340]">Negotiation</option>
                <option value="Won" className="bg-[#0c2340]">Won</option>
                <option value="Lost" className="bg-[#0c2340]">Lost</option>
              </select>

              <button
                onClick={() => {
                  setLeadsSearch("");
                  setLeadsSourceFilter("all");
                  setLeadsStatusFilter("all");
                  setLeadsTypeFilter("all");
                }}
                className="w-full flex items-center justify-center gap-1.5 px-4 py-2 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold transition-all cursor-pointer"
              >
                Clear Filters
              </button>
            </div>

            {/* Leads Table */}
            <div className="rounded-2xl glass border border-white/10 overflow-hidden shadow-neon-glow">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-white/15 bg-white/5 text-slate-350 font-mono text-[9px] uppercase tracking-wider">
                      <th className="p-4 font-semibold">Contact Info</th>
                      <th className="p-4 font-semibold">Pipeline Detail</th>
                      <th className="p-4 font-semibold">Inquiry Notes / Source</th>
                      <th className="p-4 font-semibold">Registration Date</th>
                      <th className="p-4 font-semibold">Sales Pipeline Status</th>
                      <th className="p-4 text-center font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {filteredLeads.map((lead, idx) => (
                      <tr key={lead.id || idx} className="hover:bg-white/5 transition-colors duration-250">
                        <td className="p-4 space-y-1">
                          <div className="font-extrabold text-white text-xs">{lead.name}</div>
                          <div className="text-[10px] text-slate-400 font-mono">{lead.email}</div>
                          <div className="text-[10px] text-slate-400 font-mono">{lead.phone}</div>
                        </td>
                        <td className="p-4 space-y-1">
                          <div className="text-slate-200 font-bold">{lead.company || "Individual Lead"}</div>
                          <div className="text-[10px] text-blue-400 font-mono uppercase tracking-wide bg-blue-650/15 border border-blue-500/20 rounded px-1.5 py-0.5 inline-block">
                            Type: {lead.type || "inquiry"}
                          </div>
                        </td>
                        <td className="p-4 space-y-1.5 max-w-xs">
                          {editingNotesId === lead.id ? (
                            <div className="flex flex-col gap-2">
                              <textarea
                                value={tempNotesValue}
                                onChange={(e) => setTempNotesValue(e.target.value)}
                                className="w-full rounded bg-slate-900 border border-blue-500 p-2 text-xs text-white focus:outline-none"
                              />
                              <div className="flex gap-2">
                                <button
                                  onClick={() => handleUpdateLeadNotes(lead.id, tempNotesValue)}
                                  className="px-2 py-1 bg-blue-600 text-white rounded text-[10px] font-bold"
                                >
                                  Save
                                </button>
                                <button
                                  onClick={() => setEditingNotesId(null)}
                                  className="px-2 py-1 bg-white/10 text-white rounded text-[10px]"
                                >
                                  Cancel
                                </button>
                              </div>
                            </div>
                          ) : (
                            <div 
                              className="text-slate-300 leading-relaxed cursor-pointer hover:text-blue-300"
                              onClick={() => {
                                setEditingNotesId(lead.id);
                                setTempNotesValue(lead.notes || "");
                              }}
                              title="Click to edit notes"
                            >
                              {lead.notes || <em className="text-slate-500">No notes set. Click to add.</em>}
                            </div>
                          )}
                          <div className="flex gap-2 text-[9px] font-mono text-slate-400">
                            <span>Source: <strong className="text-white">{lead.source || "Website"}</strong></span>
                            <span>•</span>
                            <span>Product: <strong className="text-white">{lead.productInterestedIn || "Modular Cold Room"}</strong></span>
                          </div>
                        </td>
                        <td className="p-4 text-slate-400 font-mono text-[10px]">
                          {lead.date ? new Date(lead.date).toLocaleString() : "N/A"}
                        </td>
                        <td className="p-4">
                          <select
                            value={lead.status || "New Lead"}
                            onChange={(e) => handleUpdateLeadStatus(lead.id, e.target.value)}
                            className="rounded bg-[#0c2340] border border-white/10 p-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
                          >
                            <option value="New Lead">New Lead</option>
                            <option value="Contacted">Contacted</option>
                            <option value="Quotation Sent">Quotation Sent</option>
                            <option value="Negotiation">Negotiation</option>
                            <option value="Won">Won</option>
                            <option value="Lost">Lost</option>
                          </select>
                        </td>
                        <td className="p-4 text-center">
                          <button
                            onClick={() => handleDeleteLead(lead.id)}
                            className="p-2 rounded-lg border border-red-500/10 bg-red-950/20 text-red-400 hover:text-white hover:bg-red-600 transition-all cursor-pointer"
                            title="Delete Lead"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                    {filteredLeads.length === 0 && (
                      <tr>
                        <td colSpan={6} className="p-8 text-center text-slate-500">
                          No leads matching your search criteria.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* SIZING CONSULTATIONS TAB */}
        {activeTab === "consultations" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white font-display">Technical Sizing Consultations</h2>
              <p className="text-xs text-slate-400 mt-1">Review applicant business type, requested cold room capacities, and calculations.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {consultationsList.map((lead, idx) => (
                <div key={lead.id || idx} className="rounded-2xl glass p-5 flex flex-col justify-between hover:border-blue-500/30 transition-all shadow-neon-glow text-left">
                  <div className="space-y-3">
                    <div className="flex justify-between items-start">
                      <span className="text-[8px] font-mono font-bold text-blue-400 bg-blue-650/15 border border-blue-500/20 rounded px-1.5 py-0.5 uppercase tracking-wide">
                        {lead.businessType || "Farmer / FPO"}
                      </span>
                      <span className="text-[10px] text-slate-550 font-mono font-bold">{lead.capacity || "Chilling"}</span>
                    </div>
                    <h3 className="text-xs font-bold text-white font-display">{lead.name}</h3>
                    <div className="text-[10px] text-slate-400 font-mono leading-tight space-y-0.5">
                      <div>Company: <strong className="text-white">{lead.company || "N/A"}</strong></div>
                      <div>Phone: <strong className="text-white">{lead.phone}</strong></div>
                      <div>Email: <strong className="text-white">{lead.email}</strong></div>
                    </div>
                    <p className="text-[11px] text-slate-300 bg-[#0c2340]/45 p-3 rounded-lg border border-white/5 leading-relaxed font-body">
                      {lead.notes || <em className="text-slate-500">No notes provided.</em>}
                    </p>
                  </div>

                  <div className="pt-4 border-t border-white/5 mt-4 flex items-center justify-between">
                    <select
                      value={lead.status || "New Lead"}
                      onChange={(e) => handleUpdateLeadStatus(lead.id, e.target.value)}
                      className="rounded bg-[#0c2340] border border-white/10 p-1.5 text-[10px] text-white focus:outline-none focus:border-blue-500"
                    >
                      <option value="New Lead">New Lead</option>
                      <option value="Contacted">Contacted</option>
                      <option value="Quotation Sent">Quotation Sent</option>
                      <option value="Negotiation">Negotiation</option>
                      <option value="Won">Won</option>
                      <option value="Lost">Lost</option>
                    </select>
                    <button
                      onClick={() => handleDeleteLead(lead.id)}
                      className="p-1.5 rounded-lg border border-red-500/10 bg-red-950/20 text-red-400 hover:text-white hover:bg-red-600 transition-all cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
              {consultationsList.length === 0 && (
                <div className="col-span-full py-12 text-center text-slate-500 font-mono text-xs">
                  No technical consultations in storage.
                </div>
              )}
            </div>
          </div>
        )}

        {/* SUBSIDY SIZE TRACKER TAB */}
        {activeTab === "subsidy" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white font-display">Subsidy Assistance Sizing File Tracker</h2>
              <p className="text-xs text-slate-400 mt-1">Audit credit-linked capital back-ended subsidies (NHB / NABARD) for growers and FPOs.</p>
            </div>

            <div className="rounded-2xl glass border border-white/10 overflow-hidden shadow-neon-glow">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                <thead>
                  <tr className="border-b border-white/15 bg-white/5 text-slate-350 font-mono text-[9px] uppercase tracking-wider">
                    <th className="p-4 font-semibold">Applicant Name</th>
                    <th className="p-4 font-semibold">Grower Organization</th>
                    <th className="p-4 font-semibold">State / Region</th>
                    <th className="p-4 font-semibold">Project Cost (INR Lakhs)</th>
                    <th className="p-4 font-semibold">Subsidy File Status</th>
                    <th className="p-4 font-semibold">Pipeline Status</th>
                    <th className="p-4 text-center font-semibold">Actions</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5">
                  {subsidyList.map((lead, idx) => (
                    <tr key={lead.id || idx} className="hover:bg-white/5 transition-colors">
                      <td className="p-4 font-extrabold text-white text-xs">{lead.name}</td>
                      <td className="p-4 text-slate-200">{lead.company || "Individual Farmer"}</td>
                      <td className="p-4 text-slate-300 font-mono">{lead.subsidyState || "Maharashtra"}</td>
                      <td className="p-4 text-slate-300 font-mono font-bold text-teal-light">{lead.subsidyProjectCost || "N/A"}</td>
                      <td className="p-4">
                        <select
                          value={lead.subsidyStatus || "Eligibility Check"}
                          onChange={(e) => handleUpdateLeadSubsidyStatus(lead.id, e.target.value)}
                          className="rounded bg-[#0c2340] border border-white/10 p-1.5 text-xs text-white focus:outline-none focus:border-blue-500"
                        >
                          <option value="Eligibility Check">Eligibility Check</option>
                          <option value="Docs Pending">Docs Pending</option>
                          <option value="Approved">Approved</option>
                          <option value="Rejected">Rejected</option>
                        </select>
                      </td>
                      <td className="p-4">
                        <span className={`px-2.5 py-1 rounded-full text-[9px] font-mono font-bold uppercase ${
                          lead.status === "Won" ? "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20" : "bg-blue-500/10 text-blue-450 border border-blue-500/20"
                        }`}>
                          {lead.status || "New Lead"}
                        </span>
                      </td>
                      <td className="p-4 text-center">
                        <button
                          onClick={() => handleDeleteLead(lead.id)}
                          className="p-2 rounded-lg border border-red-500/10 bg-red-950/20 text-red-400 hover:text-white hover:bg-red-600 transition-all cursor-pointer"
                        >
                          <Trash2 className="h-4 w-4" />
                        </button>
                      </td>
                    </tr>
                  ))}
                  {subsidyList.length === 0 && (
                    <tr>
                      <td colSpan={7} className="p-8 text-center text-slate-500">
                        No subsidy applications in storage.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
              </div>
            </div>
          </div>
        )}

        {/* BLOGS TAB */}
        {activeTab === "blogs" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-white font-display">Manage Blogs & Insights</h2>
                <p className="text-xs text-slate-450 mt-1">Create, edit, or delete articles displayed in the Knowledge Center.</p>
              </div>
              <button
                onClick={openAddBlog}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 hover:shadow-neon-blue text-white text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Add Blog Post</span>
              </button>
            </div>

            <div className="rounded-2xl glass border border-white/10 overflow-hidden shadow-neon-glow">
              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-xs">
                  <thead>
                    <tr className="border-b border-white/15 bg-white/5 text-slate-355 font-mono text-[10px] uppercase tracking-wider">
                      <th className="p-4 font-semibold">Title</th>
                      <th className="p-4 font-semibold">Category</th>
                      <th className="p-4 font-semibold">SEO Keyword</th>
                      <th className="p-4 font-semibold">Publish Date / Status</th>
                      <th className="p-4 text-center font-semibold">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-white/5">
                    {blogs.map((blog, idx) => (
                      <tr key={blog.slug} className="hover:bg-white/5 transition-colors duration-250">
                        <td className="p-4 font-semibold text-white text-xs">{blog.title}</td>
                        <td className="p-4">
                          <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-650/10 text-blue-400 border border-blue-500/20">
                            {blog.category}
                          </span>
                        </td>
                        <td className="p-4 text-slate-400 font-mono select-all text-[11px]">{blog.keyword}</td>
                        <td className="p-4 space-y-1">
                          <span className={`px-2 py-0.5 rounded text-[8px] font-bold uppercase ${
                            blog.status === "draft" ? "bg-amber-500/10 text-amber-450 border border-amber-500/20" : "bg-emerald-500/10 text-emerald-400 border border-emerald-500/20"
                          }`}>
                            {blog.status || "published"}
                          </span>
                          {blog.scheduledPublishDate && (
                            <div className="text-[9px] text-slate-500 font-mono">Scheduled: {blog.scheduledPublishDate}</div>
                          )}
                        </td>
                        <td className="p-4 flex items-center justify-center gap-2.5">
                          <button
                            onClick={() => openEditBlog(blog, idx)}
                            className="p-2 rounded-lg border border-white/10 bg-white/5 text-slate-400 hover:text-white hover:bg-blue-600/20 hover:border-blue-500/30 transition-all cursor-pointer"
                          >
                            <Edit className="h-4 w-4" />
                          </button>
                          <button
                            onClick={() => handleDeleteBlog(idx)}
                            className="p-2 rounded-lg border border-red-500/10 bg-red-950/20 text-red-400 hover:text-white hover:bg-red-650 hover:border-red-500/30 transition-all cursor-pointer"
                          >
                            <Trash2 className="h-4 w-4" />
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </div>
        )}

        {/* SERVICES TAB */}
        {activeTab === "services" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-white font-display">Manage Services</h2>
                <p className="text-xs text-slate-455 mt-1">Configure dynamic cold room specifications, temperature ranges, and FAQs.</p>
              </div>
              <button
                onClick={openAddService}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 hover:shadow-neon-blue text-white text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Add Service</span>
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {services.map((svc, idx) => (
                <div key={svc.slug} className="rounded-2xl glass p-5 flex flex-col justify-between hover-lift hover:border-blue-500/30 transition-all shadow-neon-glow">
                  <div className="flex gap-5">
                    <div className="relative h-20 w-20 rounded-xl overflow-hidden bg-slate-950 shrink-0 border border-white/10">
                      <img src={svc.image} alt={svc.title} className="object-cover h-full w-full" />
                    </div>
                    <div className="space-y-2 flex-1 text-left">
                      <div className="flex items-center gap-2">
                        <span className="text-[9px] font-bold font-mono text-blue-400 bg-blue-650/15 px-2 py-0.5 rounded border border-blue-500/25 uppercase tracking-wider">
                          {svc.icon}
                        </span>
                        <span className="text-[10px] text-slate-500 font-mono">/{svc.slug}</span>
                      </div>
                      <h3 className="text-sm font-extrabold text-white font-display leading-tight">{svc.title}</h3>
                      <p className="text-xs text-slate-400 leading-relaxed line-clamp-2">{svc.desc}</p>
                      {svc.temperatureRange && (
                        <div className="text-[10px] font-mono text-teal-light font-bold">Temp Range: {svc.temperatureRange}</div>
                      )}
                    </div>
                  </div>

                  <div className="flex items-center gap-2 pt-3 border-t border-white/5 mt-4">
                    <button
                      onClick={() => openEditService(svc, idx)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-blue-650/20 hover:border-blue-500/30 text-[10px] font-bold text-slate-300 hover:text-white transition-all cursor-pointer"
                    >
                      <Edit className="h-3 w-3" /> Edit Specifications
                    </button>
                    <button
                      onClick={() => handleDeleteService(idx)}
                      className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-red-950/20 border border-red-500/20 hover:bg-red-600 hover:text-white text-[10px] font-bold text-red-400 transition-all cursor-pointer"
                    >
                      <Trash2 className="h-3 w-3" /> Delete
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* PROJECTS TAB */}
        {activeTab === "projects" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-white font-display">Manage Projects Gallery</h2>
                <p className="text-xs text-slate-450 mt-1">Configure project blueprints, client names, completion dates, and photos.</p>
              </div>
              <button
                onClick={openAddProject}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 hover:shadow-neon-blue text-white text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Add Project</span>
              </button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((proj, idx) => (
                <div key={idx} className="rounded-2xl glass overflow-hidden flex flex-col justify-between hover-lift hover:border-blue-500/30 transition-all shadow-neon-glow">
                  <div className="relative h-44 w-full bg-slate-950 border-b border-white/10">
                    <img src={proj.image} alt={proj.title} className="object-cover h-full w-full" />
                    <div className="absolute top-3 left-3 bg-[#0c2340]/90 text-[9px] font-extrabold text-blue-400 px-2.5 py-1 rounded-full border border-blue-500/20 uppercase tracking-wider">
                      {proj.category}
                    </div>
                  </div>
                  <div className="p-5 space-y-2 text-left flex-1 flex flex-col justify-between">
                    <div className="space-y-2">
                      <h3 className="text-xs font-bold text-white font-display line-clamp-1">{proj.title}</h3>
                      <p className="text-[11px] text-slate-400 leading-relaxed line-clamp-2">{proj.desc}</p>
                      
                      <div className="grid grid-cols-2 gap-x-2 gap-y-1 text-[9px] font-mono text-slate-400">
                        {proj.clientName && <div>Client: <strong className="text-white">{proj.clientName}</strong></div>}
                        {proj.capacity && <div>Capacity: <strong className="text-white">{proj.capacity}</strong></div>}
                        {proj.temperatureRange && <div>Temp: <strong className="text-teal-light">{proj.temperatureRange}</strong></div>}
                        {proj.completionDate && <div>Date: <strong className="text-white">{proj.completionDate}</strong></div>}
                      </div>
                    </div>

                    <div className="flex items-center gap-2 pt-3 border-t border-white/5 mt-4">
                      <button
                        onClick={() => openEditProject(proj, idx)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-white/5 border border-white/10 hover:bg-blue-650/20 hover:border-blue-500/30 text-[10px] font-bold text-slate-300 hover:text-white transition-all cursor-pointer"
                      >
                        <Edit className="h-3 w-3" /> Edit
                      </button>
                      <button
                        onClick={() => handleDeleteProject(idx)}
                        className="flex-1 flex items-center justify-center gap-1.5 py-2 rounded-lg bg-red-950/20 border border-red-500/20 hover:bg-red-600 hover:text-white text-[10px] font-bold text-red-400 transition-all cursor-pointer"
                      >
                        <Trash2 className="h-3 w-3" /> Delete
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* GLOBAL FAQS TAB */}
        {activeTab === "faqs" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-white font-display">Global Frequently Asked Questions</h2>
                <p className="text-xs text-slate-450 mt-1">Configure the global contact FAQ database that pulls directly into public layout pages.</p>
              </div>
              <button
                onClick={openAddFaq}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 hover:shadow-neon-blue text-white text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer"
              >
                <Plus className="h-4 w-4" />
                <span>Add FAQ</span>
              </button>
            </div>

            <div className="space-y-4">
              {faqs.map((faq, idx) => (
                <div key={idx} className="rounded-2xl glass p-5 flex justify-between items-start border border-white/10 hover:border-blue-500/20 transition-all text-left">
                  <div className="space-y-2 flex-1 pr-4">
                    <h4 className="text-xs font-bold text-white flex items-center gap-2 font-display">
                      <span className="text-blue-400 font-mono">Q.</span>
                      {faq.q}
                    </h4>
                    <p className="text-xs text-slate-400 leading-relaxed font-body pl-5">
                      {faq.a}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      onClick={() => openEditFaq(faq, idx)}
                      className="p-2 rounded-lg border border-white/10 bg-white/5 text-slate-400 hover:text-white hover:bg-blue-600/20 transition-all cursor-pointer"
                    >
                      <Edit className="h-3.5 w-3.5" />
                    </button>
                    <button
                      onClick={() => handleDeleteFaq(idx)}
                      className="p-2 rounded-lg border border-red-500/10 bg-red-950/20 text-red-400 hover:text-white hover:bg-red-655 transition-all cursor-pointer"
                    >
                      <Trash2 className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TESTIMONIALS TAB */}
        {activeTab === "testimonials" && (
          <div className="space-y-6">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-xl font-bold text-white font-display">Manage Client Testimonials</h2>
                <p className="text-xs text-slate-400 mt-1">
                  Add, edit, or delete client testimonials — changes reflect live on the public <span className="text-blue-400 font-mono">/projects</span> page.
                </p>
              </div>
              <button
                onClick={openAddTestimonial}
                className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 hover:shadow-neon-blue text-white text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer shrink-0"
              >
                <Plus className="h-4 w-4" />
                <span>Add Testimonial</span>
              </button>
            </div>

            {testimonials.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-20 text-center space-y-3 rounded-2xl border border-white/10 bg-white/5">
                <Star className="h-10 w-10 text-slate-600" />
                <p className="text-sm font-bold text-slate-400">No testimonials yet</p>
                <p className="text-xs text-slate-500 max-w-xs">Click &ldquo;Add Testimonial&rdquo; to create your first client success story.</p>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {testimonials.map((test, idx) => (
                  <div key={idx} className="rounded-2xl glass p-5 flex flex-col justify-between border border-white/10 hover:border-blue-500/30 transition-all text-left group">
                    {/* Stars */}
                    <div className="flex items-center gap-0.5 mb-3">
                      {Array.from({ length: test.rating || 5 }).map((_, i) => (
                        <Star key={i} className="h-3.5 w-3.5 fill-amber-400 text-transparent shrink-0" />
                      ))}
                      <span className="ml-1.5 text-[10px] text-amber-400/70 font-mono">{test.rating || 5}.0</span>
                    </div>

                    {/* Quote */}
                    <div className="relative flex-1 mb-4">
                      <span className="absolute -top-2 -left-1 text-4xl font-serif text-blue-400/15 leading-none select-none">&ldquo;</span>
                      <p className="text-xs text-slate-300 leading-relaxed pl-4 line-clamp-4">
                        {test.testimonial}
                      </p>
                    </div>

                    {/* Author + actions */}
                    <div className="pt-3.5 border-t border-white/8 flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <div className="relative h-8 w-8 rounded-full overflow-hidden bg-slate-900 border border-white/10 shrink-0">
                          <img
                            src={test.photo || "/images/logo.png"}
                            alt={test.name}
                            className="object-cover h-full w-full"
                            onError={(e: any) => { e.target.src = "/images/logo.png"; }}
                          />
                        </div>
                        <div className="leading-tight min-w-0">
                          <h4 className="text-xs font-bold text-white truncate">{test.name}</h4>
                          <span className="text-[9px] text-slate-400 font-mono truncate block">{test.company}</span>
                        </div>
                      </div>

                      <div className="flex gap-1.5 shrink-0">
                        <button
                          onClick={() => openEditTestimonial(test, idx)}
                          title="Edit testimonial"
                          className="p-1.5 rounded-lg border border-white/10 bg-white/5 text-slate-400 hover:text-white hover:bg-blue-600/20 transition-all cursor-pointer"
                        >
                          <Edit className="h-3.5 w-3.5" />
                        </button>
                        <button
                          onClick={() => handleDeleteTestimonial(idx)}
                          title="Delete testimonial"
                          className="p-1.5 rounded-lg border border-red-500/10 bg-red-950/20 text-red-400 hover:text-white hover:bg-red-600 transition-all cursor-pointer"
                        >
                          <Trash2 className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}


        {/* SEO ROUTE CENTER TAB */}
        {activeTab === "seo" && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white font-display">SEO Metadata Management</h2>
              <p className="text-xs text-slate-400 mt-1">Configure metadata, meta titles, descriptions, and keywords for major page routes.</p>
            </div>

            <form onSubmit={handleSaveSeo} className="space-y-8 text-left">
              <div className="space-y-6 divide-y divide-white/10">
                {Object.keys(seo).map((route) => (
                  <div key={route} className="pt-6 first:pt-0 space-y-4">
                    <div className="text-xs font-bold text-blue-400 font-mono uppercase tracking-wider">
                      Page Route: {route === "/" ? "/ (Homepage)" : route}
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] text-slate-400 font-mono block mb-1 uppercase tracking-wider">Meta Title Tag</label>
                        <input
                          type="text"
                          value={seo[route]?.title || ""}
                          onChange={(e) => handleUpdateSeoField(route, "title", e.target.value)}
                          className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60 focus:bg-[#0c2340]/70"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-slate-400 font-mono block mb-1 uppercase tracking-wider">SEO Keywords (comma separated)</label>
                        <input
                          type="text"
                          value={seo[route]?.keywords || ""}
                          onChange={(e) => handleUpdateSeoField(route, "keywords", e.target.value)}
                          className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60 focus:bg-[#0c2340]/70"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] text-slate-400 font-mono block mb-1 uppercase tracking-wider">Canonical URL</label>
                        <input
                          type="text"
                          value={seo[route]?.canonical || ""}
                          onChange={(e) => handleUpdateSeoField(route, "canonical", e.target.value)}
                          className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60 focus:bg-[#0c2340]/70"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-slate-400 font-mono block mb-1 uppercase tracking-wider">OG Image Banner Path</label>
                        <input
                          type="text"
                          value={seo[route]?.ogImage || ""}
                          onChange={(e) => handleUpdateSeoField(route, "ogImage", e.target.value)}
                          className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60 focus:bg-[#0c2340]/70"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="text-[10px] text-slate-400 font-mono block mb-1 uppercase tracking-wider">Meta Description Tag</label>
                      <textarea
                        value={seo[route]?.description || ""}
                        onChange={(e) => handleUpdateSeoField(route, "description", e.target.value)}
                        className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60 focus:bg-[#0c2340]/70 h-16 resize-y"
                      />
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex justify-end pt-6 border-t border-white/10">
                <button
                  type="submit"
                  className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 hover:shadow-neon-blue text-white text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer"
                >
                  <Save className="h-4 w-4" />
                  <span>Save All SEO Configurations</span>
                </button>
              </div>
            </form>
          </div>
        )}

        {/* INTERNAL LINKING ASSISTANT TAB */}
        {activeTab === "internal-links" && (
          <div className="space-y-6 text-left">
            <div>
              <h2 className="text-xl font-bold text-white font-display">Internal Linking Assistant</h2>
              <p className="text-xs text-slate-400 mt-1">Easily search site services, dynamic products, and blogs to copy correct markdown links for articles.</p>
            </div>

            <div className="glass p-6 rounded-2xl border border-white/10 space-y-4 shadow-neon-glow">
              <div className="relative max-w-md">
                <Search className="absolute left-3 top-2.5 h-4.5 w-4.5 text-slate-500" />
                <input
                  type="text"
                  placeholder="Type topic keyword (e.g. ripening, panels)..."
                  value={internalLinkSearch}
                  onChange={(e) => setInternalLinkSearch(e.target.value)}
                  className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 pl-10 pr-3 py-2.5 text-xs text-white focus:outline-none focus:border-blue-500/60"
                />
              </div>

              <div className="space-y-2 max-h-[400px] overflow-y-auto pr-1">
                {[
                  // Static routes
                  { title: "Home Page", path: "/" },
                  { title: "About Company Page", path: "/about" },
                  { title: "Services Directory", path: "/services" },
                  { title: "Capital Subsidy Eligibility", path: "/subsidy" },
                  { title: "Careers Vacancies", path: "/careers" },
                  { title: "Contact Sizing Draftsman", path: "/contact" },
                  
                  // Services list
                  ...services.map(s => ({ title: `Service: ${s.title}`, path: `/services/${s.slug}` })),
                  
                  // Blogs list
                  ...blogs.map(b => ({ title: `Blog: ${b.title}`, path: `/blog/${b.slug}` })),
                ]
                .filter(item => item.title.toLowerCase().includes(internalLinkSearch.toLowerCase()))
                .map((item, idx) => {
                  const mdLink = `[${item.title.split(":").pop()?.trim()}](${item.path})`;
                  return (
                    <div key={idx} className="p-3 bg-white/2 border border-white/5 rounded-xl flex items-center justify-between text-xs hover:bg-white/5 transition-colors">
                      <div className="space-y-0.5">
                        <h4 className="font-bold text-white">{item.title}</h4>
                        <span className="text-[10px] text-slate-405 font-mono">{item.path}</span>
                      </div>
                      
                      <div className="flex items-center gap-2">
                        <code className="bg-slate-900 border border-white/10 px-2 py-1 rounded font-mono text-[10px] text-blue-300 select-all">
                          {mdLink}
                        </code>
                        <button
                          onClick={() => {
                            navigator.clipboard.writeText(mdLink);
                            showToast("Copied Markdown Link!", "success");
                          }}
                          className="px-2.5 py-1 bg-blue-600 text-white rounded font-bold hover:bg-blue-500 transition-colors text-[10px]"
                        >
                          Copy
                        </button>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>
          </div>
        )}

        {/* PAGES TAB (Static editor about/subsidy/careers) */}
        {activeTab === "pages" && pages && (
          <div className="space-y-6">
            <div>
              <h2 className="text-xl font-bold text-white font-display">Edit Static Page Content</h2>
              <p className="text-xs text-slate-400 mt-1">Modify copy, hero headers, founder details, or job vacancies in seconds.</p>
            </div>

            <div className="flex border-b border-white/10 gap-1.5">
              {[
                { id: "about", label: "About Us" },
                { id: "subsidy", label: "Subsidy Assistance" },
                { id: "careers", label: "Careers & Jobs" },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setPageSubTab(tab.id as any)}
                  className={`px-4 py-2.5 border-b-2 text-xs font-bold transition-all -mb-px cursor-pointer ${
                    pageSubTab === tab.id 
                      ? "border-blue-500 text-white font-extrabold" 
                      : "border-transparent text-slate-450 hover:text-white hover:border-white/10"
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* SUBTAB: ABOUT US */}
            {pageSubTab === "about" && (
              <form onSubmit={handleSavePageContent} className="space-y-6 glass p-6 rounded-2xl border border-white/10 text-left shadow-neon-glow">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-blue-400 font-mono border-b border-white/5 pb-2">Hero Header Section</h3>
                    <div>
                      <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Hero Title</label>
                      <input
                        type="text"
                        required
                        value={pages.about.hero_title}
                        onChange={(e) => setPages({
                          ...pages,
                          about: { ...pages.about, hero_title: e.target.value }
                        })}
                        className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Hero Subtitle</label>
                      <input
                        type="text"
                        required
                        value={pages.about.hero_subtitle}
                        onChange={(e) => setPages({
                          ...pages,
                          about: { ...pages.about, hero_subtitle: e.target.value }
                        })}
                        className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Hero Description</label>
                      <textarea
                        required
                        value={pages.about.hero_description}
                        onChange={(e) => setPages({
                          ...pages,
                          about: { ...pages.about, hero_description: e.target.value }
                        })}
                        className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60 h-32 resize-y"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-blue-400 font-mono border-b border-white/5 pb-2">Founder Quote & Message</h3>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Founder Name</label>
                        <input
                          type="text"
                          required
                          value={pages.about.founder_name}
                          onChange={(e) => setPages({
                            ...pages,
                            about: { ...pages.about, founder_name: e.target.value }
                          })}
                          className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60"
                        />
                      </div>
                      <div>
                        <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Founder Title</label>
                        <input
                          type="text"
                          required
                          value={pages.about.founder_title}
                          onChange={(e) => setPages({
                            ...pages,
                            about: { ...pages.about, founder_title: e.target.value }
                          })}
                          className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60"
                        />
                      </div>
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Founder Quote</label>
                      <textarea
                        required
                        value={pages.about.founder_quote}
                        onChange={(e) => setPages({
                          ...pages,
                          about: { ...pages.about, founder_quote: e.target.value }
                        })}
                        className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60 h-16 resize-y"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Message Paragraph 1</label>
                      <textarea
                        required
                        value={pages.about.founder_message_1}
                        onChange={(e) => setPages({
                          ...pages,
                          about: { ...pages.about, founder_message_1: e.target.value }
                        })}
                        className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60 h-20 resize-y"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Message Paragraph 2</label>
                      <textarea
                        required
                        value={pages.about.founder_message_2}
                        onChange={(e) => setPages({
                          ...pages,
                          about: { ...pages.about, founder_message_2: e.target.value }
                        })}
                        className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60 h-20 resize-y"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-4 border-t border-white/10">
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 hover:shadow-neon-blue text-white text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer"
                  >
                    <Save className="h-4 w-4" />
                    <span>Save About Us Page Content</span>
                  </button>
                </div>
              </form>
            )}

            {/* SUBTAB: SUBSIDY ASSISTANCE */}
            {pageSubTab === "subsidy" && (
              <form onSubmit={handleSavePageContent} className="space-y-6 glass p-6 rounded-2xl border border-white/10 text-left shadow-neon-glow">
                <div className="space-y-4 max-w-2xl">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-blue-400 font-mono border-b border-white/5 pb-2">Hero Header & Info</h3>
                  <div>
                    <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Hero Title</label>
                    <input
                      type="text"
                      required
                      value={pages.subsidy.hero_title}
                      onChange={(e) => setPages({
                        ...pages,
                        subsidy: { ...pages.subsidy, hero_title: e.target.value }
                      })}
                      className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60"
                    />
                  </div>
                  <div>
                    <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Hero Description</label>
                    <textarea
                      required
                      value={pages.subsidy.hero_description}
                      onChange={(e) => setPages({
                        ...pages,
                        subsidy: { ...pages.subsidy, hero_description: e.target.value }
                      })}
                      className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60 h-20 resize-y"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-white/10">
                  <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-blue-400 font-mono border-b border-white/5 pb-2">Scheme 1: NHB/MIDH</h3>
                    <div>
                      <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Title</label>
                      <input
                        type="text"
                        required
                        value={pages.subsidy.scheme1_title}
                        onChange={(e) => setPages({
                          ...pages,
                          subsidy: { ...pages.subsidy, scheme1_title: e.target.value }
                        })}
                        className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Description</label>
                      <textarea
                        required
                        value={pages.subsidy.scheme1_description}
                        onChange={(e) => setPages({
                          ...pages,
                          subsidy: { ...pages.subsidy, scheme1_description: e.target.value }
                        })}
                        className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60 h-28 resize-y"
                      />
                    </div>
                  </div>

                  <div className="space-y-4">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-blue-400 font-mono border-b border-white/5 pb-2">Scheme 2: NABARD</h3>
                    <div>
                      <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Title</label>
                      <input
                        type="text"
                        required
                        value={pages.subsidy.scheme2_title}
                        onChange={(e) => setPages({
                          ...pages,
                          subsidy: { ...pages.subsidy, scheme2_title: e.target.value }
                        })}
                        className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Description</label>
                      <textarea
                        required
                        value={pages.subsidy.scheme2_description}
                        onChange={(e) => setPages({
                          ...pages,
                          subsidy: { ...pages.subsidy, scheme2_description: e.target.value }
                        })}
                        className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60 h-28 resize-y"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex justify-end pt-4 border-t border-white/10">
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 hover:shadow-neon-blue text-white text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer"
                  >
                    <Save className="h-4 w-4" />
                    <span>Save Subsidy Page Content</span>
                  </button>
                </div>
              </form>
            )}

            {/* SUBTAB: CAREERS & JOBS */}
            {pageSubTab === "careers" && (
              <div className="space-y-6">
                <form onSubmit={handleSavePageContent} className="space-y-6 glass p-6 rounded-2xl border border-white/10 text-left shadow-neon-glow">
                  <div className="space-y-4 max-w-2xl">
                    <h3 className="text-xs font-bold uppercase tracking-wider text-blue-400 font-mono border-b border-white/5 pb-2">Hero Header & Details</h3>
                    <div>
                      <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Hero Title</label>
                      <input
                        type="text"
                        required
                        value={pages.careers.hero_title}
                        onChange={(e) => setPages({
                          ...pages,
                          careers: { ...pages.careers, hero_title: e.target.value }
                        })}
                        className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Hero Description</label>
                      <textarea
                        required
                        value={pages.careers.hero_description}
                        onChange={(e) => setPages({
                          ...pages,
                          careers: { ...pages.careers, hero_description: e.target.value }
                        })}
                        className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60 h-20 resize-y"
                      />
                    </div>
                  </div>

                  <div className="flex justify-end pt-4 border-t border-white/10">
                    <button
                      type="submit"
                      className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 hover:shadow-neon-blue text-white text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer"
                    >
                      <Save className="h-4 w-4" />
                      <span>Save Careers Banner Content</span>
                    </button>
                  </div>
                </form>

                <div className="space-y-4">
                  <div className="flex items-center justify-between gap-4">
                    <h3 className="text-sm font-bold text-white font-display">Active Job Openings</h3>
                    <button
                      onClick={openAddJob}
                      className="flex items-center gap-1.5 px-4 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 hover:shadow-neon-blue text-white text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer"
                    >
                      <Plus className="h-4 w-4" />
                      <span>Add New Job Position</span>
                    </button>
                  </div>

                  <div className="rounded-2xl glass border border-white/10 overflow-hidden shadow-neon-glow">
                    <div className="overflow-x-auto">
                      <table className="w-full text-left border-collapse text-xs">
                      <thead>
                        <tr className="border-b border-white/15 bg-white/5 text-slate-350 font-mono text-[10px] uppercase tracking-wider">
                          <th className="p-4 font-semibold">Position Title</th>
                          <th className="p-4 font-semibold">Department</th>
                          <th className="p-4 font-semibold">Experience</th>
                          <th className="p-4 font-semibold">Location</th>
                          <th className="p-4 text-center font-semibold">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/5">
                        {pages.careers.jobs.map((job, idx) => (
                          <tr key={job.id} className="hover:bg-white/5 transition-colors duration-250">
                            <td className="p-4 font-semibold text-white">{job.title}</td>
                            <td className="p-4">
                              <span className="px-2.5 py-1 rounded-full text-[10px] font-bold uppercase tracking-wider bg-blue-650/10 text-blue-400 border border-blue-500/20">
                                {job.dept}
                              </span>
                            </td>
                            <td className="p-4 text-slate-400 font-mono">{job.experience}</td>
                            <td className="p-4 text-slate-400 truncate max-w-[200px]">{job.location}</td>
                            <td className="p-4 flex items-center justify-center gap-2.5">
                              <button
                                onClick={() => openEditJob(job, idx)}
                                className="p-2 rounded-lg border border-white/10 bg-white/5 text-slate-400 hover:text-white hover:bg-blue-600/20 hover:border-blue-500/30 transition-all cursor-pointer"
                              >
                                <Edit className="h-4 w-4" />
                              </button>
                              <button
                                onClick={() => handleDeleteJob(idx)}
                                className="p-2 rounded-lg border border-red-500/10 bg-red-950/20 text-red-400 hover:text-white hover:bg-red-650 hover:border-red-500/30 transition-all cursor-pointer"
                              >
                                <Trash2 className="h-4 w-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}

        {/* TRACKER TAB */}
        {activeTab === "tracker" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-4">
              <div>
                <h2 className="text-xl font-bold text-white font-display">Manage Project Tracker Status</h2>
                <p className="text-xs text-slate-455 mt-1">
                  Edit current development milestones, dates, statuses, and details for multiple projects.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={handleAddTrackerProject}
                  className="inline-flex items-center gap-1.5 rounded-xl bg-blue-600 px-4 py-2.5 text-xs font-bold text-white hover:bg-blue-500 hover:shadow-neon-blue active:scale-95 transition-all shadow-md cursor-pointer"
                >
                  <Plus className="h-4 w-4" />
                  <span>Add Project</span>
                </button>

                {tracker.length > 1 && (
                  <button
                    type="button"
                    onClick={handleDeleteTrackerProject}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-red-500/10 border border-red-500/20 px-4 py-2.5 text-xs font-bold text-red-400 hover:bg-red-650 hover:text-white active:scale-95 transition-all shadow-md cursor-pointer"
                  >
                    <Trash2 className="h-4 w-4" />
                    <span>Delete Project</span>
                  </button>
                )}
              </div>
            </div>

            <div className="glass p-6 rounded-2xl border border-white/10 space-y-6 shadow-neon-glow">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pb-6 border-b border-white/10">
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Select Project to Edit</label>
                  <select
                    value={selectedTrackerProjectId}
                    onChange={(e) => setSelectedTrackerProjectId(e.target.value)}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  >
                    {tracker.map((proj) => (
                      <option key={proj.id} value={proj.id} className="bg-[#0c2340] text-white">
                        {proj.name}
                      </option>
                    ))}
                  </select>
                </div>

                {activeTrackerProject && (
                  <>
                    <div>
                      <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Rename Project</label>
                      <input
                        type="text"
                        required
                        value={activeTrackerProject.name}
                        onChange={(e) => {
                          const newTracker = tracker.map((p) => {
                            if (p.id === selectedTrackerProjectId) {
                              return { ...p, name: e.target.value };
                            }
                            return p;
                          });
                          setTracker(newTracker);
                        }}
                        className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Client Name</label>
                      <input
                        type="text"
                        placeholder="e.g. Omkar Naikade"
                        value={activeTrackerProject.clientName || ""}
                        onChange={(e) => {
                          const newTracker = tracker.map((p) => {
                            if (p.id === selectedTrackerProjectId) {
                              return { ...p, clientName: e.target.value };
                            }
                            return p;
                          });
                          setTracker(newTracker);
                        }}
                        className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60"
                      />
                    </div>
                    <div>
                      <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Client Email Address</label>
                      <input
                        type="email"
                        placeholder="client@example.com"
                        value={activeTrackerProject.clientEmail || ""}
                        onChange={(e) => {
                          const newTracker = tracker.map((p) => {
                            if (p.id === selectedTrackerProjectId) {
                              return { ...p, clientEmail: e.target.value };
                            }
                            return p;
                          });
                          setTracker(newTracker);
                        }}
                        className="w-full rounded-xl bg-[#0c2340]/45 border border-white/15 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60"
                      />
                    </div>
                  </>
                )}
              </div>

              {activeTrackerProject ? (
                <form onSubmit={handleSaveTracker} className="space-y-6 text-left">
                  <div className="space-y-6 divide-y divide-white/10">
                    {activeTrackerProject.milestones.map((milestone: any, idx: number) => (
                      <div key={idx} className={`pt-6 ${idx === 0 ? "pt-0" : ""}`}>
                        <div className="flex items-center gap-2 mb-4">
                          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-blue-600/10 text-blue-400 border border-blue-500/20 text-xs font-bold font-mono">
                            {idx + 1}
                          </div>
                          <h3 className="text-xs font-bold text-white uppercase tracking-wider font-mono">
                            Milestone Phase {idx + 1}
                          </h3>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Phase Title</label>
                            <input
                              type="text"
                              required
                              value={milestone.title}
                              onChange={(e) => {
                                const newTracker = tracker.map((p) => {
                                  if (p.id === selectedTrackerProjectId) {
                                    const updatedMilestones = [...p.milestones];
                                    updatedMilestones[idx] = { ...updatedMilestones[idx], title: e.target.value };
                                    return { ...p, milestones: updatedMilestones };
                                  }
                                  return p;
                                });
                                setTracker(newTracker);
                              }}
                              className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60 focus:bg-[#0c2340]/70"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Target Date / Progress Label</label>
                            <input
                              type="text"
                              required
                              value={milestone.date}
                              onChange={(e) => {
                                const newTracker = tracker.map((p) => {
                                  if (p.id === selectedTrackerProjectId) {
                                    const updatedMilestones = [...p.milestones];
                                    updatedMilestones[idx] = { ...updatedMilestones[idx], date: e.target.value };
                                    return { ...p, milestones: updatedMilestones };
                                  }
                                  return p;
                                });
                                setTracker(newTracker);
                              }}
                              className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60 focus:bg-[#0c2340]/70"
                            />
                          </div>
                          <div>
                            <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Current Status</label>
                            <select
                              value={milestone.status}
                              onChange={(e) => {
                                const newTracker = tracker.map((p) => {
                                  if (p.id === selectedTrackerProjectId) {
                                    const updatedMilestones = [...p.milestones];
                                    updatedMilestones[idx] = {
                                      ...updatedMilestones[idx],
                                      status: e.target.value as any,
                                    };
                                    return { ...p, milestones: updatedMilestones };
                                  }
                                  return p;
                                });
                                setTracker(newTracker);
                              }}
                              className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60 focus:bg-[#0c2340]/70"
                            >
                              <option value="completed" className="bg-[#0c2340] text-white">Completed (Green Check)</option>
                              <option value="current" className="bg-[#0c2340] text-white">In Progress / Started (Blue Clock & Ping)</option>
                              <option value="upcoming" className="bg-[#0c2340] text-white">Upcoming (Grey Circle)</option>
                            </select>
                          </div>
                        </div>

                        <div className="mt-4">
                          <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Milestone Description / Work Details</label>
                          <textarea
                            required
                            value={milestone.description}
                            onChange={(e) => {
                              const newTracker = tracker.map((p) => {
                                if (p.id === selectedTrackerProjectId) {
                                  const updatedMilestones = [...p.milestones];
                                  updatedMilestones[idx] = { ...updatedMilestones[idx], description: e.target.value };
                                  return { ...p, milestones: updatedMilestones };
                                }
                                return p;
                              });
                              setTracker(newTracker);
                            }}
                            className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60 focus:bg-[#0c2340]/70 h-20 resize-y"
                          />
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="flex justify-end pt-4 border-t border-white/10">
                    <button
                      type="submit"
                      className="flex items-center gap-2 px-6 py-3.5 rounded-xl bg-blue-600 hover:bg-blue-500 hover:shadow-neon-blue text-white text-xs font-bold transition-all shadow-md active:scale-95 cursor-pointer"
                    >
                      <Save className="h-4 w-4" />
                      <span>Save Project Tracker Progress</span>
                    </button>
                  </div>
                </form>
              ) : (
                <div className="text-center py-12 text-slate-500 font-mono text-xs">
                  No tracker files in storage.
                </div>
              )}
            </div>
          </div>
        )}

        {/* CLIENT UPDATES DISPATCHER TAB */}
        {activeTab === "client-updates" && (
          <div className="space-y-6">
            <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
              <div>
                <h2 className="text-xl font-bold text-white font-display">Client Progress Dispatcher</h2>
                <p className="text-xs text-slate-400 mt-1">Draft custom status updates and manually email official milestone reports to client inboxes.</p>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 text-left">
              {/* Composition Panel */}
              <div className="lg:col-span-5 space-y-6">
                <div className="glass p-6 rounded-2xl border border-white/10 space-y-5 shadow-neon-glow">
                  <h3 className="text-xs font-bold uppercase tracking-wider text-blue-400 font-mono border-b border-white/5 pb-2">1. Select Project & Client</h3>
                  
                  <div>
                    <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Target Project</label>
                    <select
                      value={selectedTrackerProjectId}
                      onChange={(e) => setSelectedTrackerProjectId(e.target.value)}
                      className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                    >
                      <option value="" className="bg-[#0c2340]">-- Select a Project --</option>
                      {tracker.map((proj) => (
                        <option key={proj.id} value={proj.id} className="bg-[#0c2340] text-white">
                          {proj.name}
                        </option>
                      ))}
                    </select>
                  </div>

                  {activeTrackerProject ? (
                    <>
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <div>
                          <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Client Name</label>
                          <input
                            type="text"
                            placeholder="e.g. Omkar Naikade"
                            value={activeTrackerProject.clientName || ""}
                            onChange={(e) => {
                              const newTracker = tracker.map((p) => {
                                if (p.id === selectedTrackerProjectId) {
                                  return { ...p, clientName: e.target.value };
                                }
                                return p;
                              });
                              setTracker(newTracker);
                            }}
                            className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/65"
                          />
                        </div>
                        <div>
                          <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Client Email Address</label>
                          <input
                            type="email"
                            placeholder="client@example.com"
                            value={activeTrackerProject.clientEmail || ""}
                            onChange={(e) => {
                              const newTracker = tracker.map((p) => {
                                if (p.id === selectedTrackerProjectId) {
                                  return { ...p, clientEmail: e.target.value };
                                }
                                return p;
                              });
                              setTracker(newTracker);
                            }}
                            className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/65"
                          />
                        </div>
                      </div>

                      <div className="space-y-4 pt-4 border-t border-white/5">
                        <div className="flex items-center justify-between">
                          <h3 className="text-xs font-bold uppercase tracking-wider text-blue-400 font-mono">2. Edit Project Milestones</h3>
                          <span className="text-[10px] text-slate-500 font-mono">Live Sync</span>
                        </div>
                        
                        <div className="space-y-4 max-h-[320px] overflow-y-auto pr-1 custom-scrollbar">
                          {activeTrackerProject.milestones.map((m: any, idx: number) => (
                            <div key={idx} className="p-3.5 rounded-xl bg-[#0c2340]/25 border border-white/5 space-y-3">
                              <div className="flex items-center justify-between border-b border-white/5 pb-2">
                                <span className="text-[10px] font-mono text-slate-400 font-bold uppercase">Phase {idx + 1}</span>
                                <select
                                  value={m.status}
                                  onChange={(e) => {
                                    const updated = tracker.map(p => {
                                      if (p.id === selectedTrackerProjectId) {
                                        const updatedMilestones = p.milestones.map((mil: any, midx: number) => {
                                          if (midx === idx) {
                                            return { ...mil, status: e.target.value };
                                          }
                                          return mil;
                                        });
                                        return { ...p, milestones: updatedMilestones };
                                      }
                                      return p;
                                    });
                                    setTracker(updated);
                                  }}
                                  className="rounded bg-[#0c2340] border border-white/10 text-[10px] font-bold text-white px-2 py-0.5"
                                >
                                  <option value="completed">Completed</option>
                                  <option value="current">In Progress</option>
                                  <option value="upcoming">Upcoming</option>
                                </select>
                              </div>

                              <div className="grid grid-cols-2 gap-2">
                                <div>
                                  <label className="text-[9px] text-slate-400 font-mono uppercase">Title</label>
                                  <input
                                    type="text"
                                    value={m.title || ""}
                                    onChange={(e) => {
                                      const updated = tracker.map(p => {
                                        if (p.id === selectedTrackerProjectId) {
                                          const updatedMilestones = p.milestones.map((mil: any, midx: number) => {
                                            if (midx === idx) {
                                              return { ...mil, title: e.target.value };
                                            }
                                            return mil;
                                          });
                                          return { ...p, milestones: updatedMilestones };
                                        }
                                        return p;
                                      });
                                      setTracker(updated);
                                    }}
                                    className="w-full rounded bg-[#0c2340]/50 border border-white/10 p-2 text-[11px] text-white focus:outline-none"
                                  />
                                </div>
                                <div>
                                  <label className="text-[9px] text-slate-400 font-mono uppercase">Target Date</label>
                                  <input
                                    type="text"
                                    value={m.date || ""}
                                    onChange={(e) => {
                                      const updated = tracker.map(p => {
                                        if (p.id === selectedTrackerProjectId) {
                                          const updatedMilestones = p.milestones.map((mil: any, midx: number) => {
                                            if (midx === idx) {
                                              return { ...mil, date: e.target.value };
                                            }
                                            return mil;
                                          });
                                          return { ...p, milestones: updatedMilestones };
                                        }
                                        return p;
                                      });
                                      setTracker(updated);
                                    }}
                                    className="w-full rounded bg-[#0c2340]/50 border border-white/10 p-2 text-[11px] text-white focus:outline-none"
                                  />
                                </div>
                              </div>

                              <div>
                                <label className="text-[9px] text-slate-400 font-mono uppercase block mb-0.5">Description</label>
                                <textarea
                                  value={m.description || ""}
                                  onChange={(e) => {
                                    const updated = tracker.map(p => {
                                      if (p.id === selectedTrackerProjectId) {
                                        const updatedMilestones = p.milestones.map((mil: any, midx: number) => {
                                          if (midx === idx) {
                                            return { ...mil, description: e.target.value };
                                          }
                                          return mil;
                                        });
                                        return { ...p, milestones: updatedMilestones };
                                      }
                                      return p;
                                    });
                                    setTracker(updated);
                                  }}
                                  className="w-full rounded bg-[#0c2340]/50 border border-white/10 p-2 text-[11px] text-white focus:outline-none h-12 resize-none"
                                />
                              </div>
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="pt-2">
                        <button
                          type="button"
                          onClick={async () => {
                            setIsSavingTracker(true);
                            const success = await saveToDatabase("save_tracker", tracker);
                            if (success) {
                              showToast("Project details & milestones updated successfully!", "success");
                            } else {
                              showToast("Failed to save tracker changes.", "error");
                            }
                            setIsSavingTracker(false);
                          }}
                          disabled={isSavingTracker}
                          className="w-full flex items-center justify-center gap-2 rounded-xl bg-slate-800 hover:bg-slate-700 hover:text-white border border-white/10 py-3 text-xs font-bold text-white transition-all active:scale-95 cursor-pointer disabled:opacity-50"
                        >
                          <Save className="h-4 w-4" />
                          <span>{isSavingTracker ? "Saving to Database..." : "Save Project & Milestones"}</span>
                        </button>
                      </div>

                      <div className="space-y-4 pt-4 border-t border-white/5">
                        <h3 className="text-xs font-bold uppercase tracking-wider text-blue-400 font-mono">3. Compose Custom Message</h3>
                        <div>
                          <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Advisors' Remarks (Optional)</label>
                          <textarea
                            value={clientUpdateMessage}
                            onChange={(e) => setClientUpdateMessage(e.target.value)}
                            placeholder="e.g. We have finished installing the Copeland Scroll compressor. Testing will begin tomorrow morning."
                            className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60 h-28 resize-y font-body"
                          />
                        </div>
                      </div>

                      <button
                        onClick={async () => {
                          if (!activeTrackerProject.clientEmail) {
                            showToast("Please assign a Client Email to this project first.", "error");
                            return;
                          }
                          setIsSendingUpdate(true);
                          try {
                            const res = await fetch("/api/thermo-admin", {
                              method: "POST",
                              headers: { "Content-Type": "application/json" },
                              body: JSON.stringify({
                                action: "send_client_update",
                                data: {
                                  project: activeTrackerProject,
                                  customMessage: clientUpdateMessage
                                }
                              }),
                            });
                            const result = await res.json();
                            if (result.success) {
                              showToast("Progress report emailed successfully!", "success");
                              setClientUpdateMessage("");
                            } else {
                              showToast(result.error || "Failed to send email.", "error");
                            }
                          } catch (err) {
                            showToast("Network error dispatching email.", "error");
                          } finally {
                            setIsSendingUpdate(false);
                          }
                        }}
                        disabled={isSendingUpdate || !activeTrackerProject.clientEmail}
                        className="w-full flex items-center justify-center gap-2 rounded-xl bg-blue-600 hover:bg-blue-500 hover:shadow-neon-blue py-3.5 text-xs font-bold text-white transition-all disabled:opacity-50 disabled:cursor-not-allowed active:scale-95 cursor-pointer"
                      >
                        <Send className="h-4 w-4" />
                        <span>{isSendingUpdate ? "Dispatching Report..." : "Dispatch Progress Report"}</span>
                      </button>
                    </>
                  ) : (
                    <div className="text-center py-6 text-slate-500 font-mono text-xs">
                      Select an active project to compose updates.
                    </div>
                  )}
                </div>
              </div>

              {/* Preview Panel */}
              <div className="lg:col-span-7 space-y-4">
                <div className="text-slate-400 font-mono text-[10px] uppercase tracking-wider flex items-center gap-2">
                  <span className="h-2 w-2 rounded-full bg-blue-500 animate-pulse" />
                  <span>Real-time Email Layout Preview</span>
                </div>
                
                {activeTrackerProject ? (
                  <div className="rounded-2xl border border-white/10 bg-white p-6 md:p-8 shadow-2xl text-slate-800 space-y-6 max-h-[600px] overflow-y-auto">
                    {/* Mock Email Header */}
                    <div className="text-center border-b-2 border-blue-500 pb-4">
                      <h2 className="text-[#0c2340] font-extrabold text-lg font-display">THERMOVAULT SYSTEMS</h2>
                      <p className="text-slate-500 text-[10px] font-mono mt-0.5">Project Progress Report Dispatch</p>
                    </div>

                    <div className="text-xs space-y-4">
                      <p>Dear {activeTrackerProject.clientName || "Client"},</p>
                      <p>Please find attached the official project progress report and detailed milestone breakdown for your project: <strong className="text-[#0c2340]">{activeTrackerProject.name}</strong>.</p>
                      
                      {clientUpdateMessage.trim() && (
                        <div className="p-4 border-l-4 border-blue-500 bg-slate-50 text-xs text-slate-700 leading-relaxed font-body">
                          <strong className="text-[#0c2340] block mb-1">Advisors' Status Remarks:</strong>
                          {clientUpdateMessage.split("\n").map((line, i) => (
                            <React.Fragment key={i}>
                              {line}
                              <br />
                            </React.Fragment>
                          ))}
                        </div>
                      )}

                      <div className="space-y-3 pt-2">
                        <h4 className="font-extrabold text-[#0c2340] uppercase tracking-wider text-[10px] font-mono border-b border-slate-100 pb-1.5">Milestone Status Table</h4>
                        <div className="border border-slate-200 rounded-xl overflow-hidden shadow-sm">
                          <div className="overflow-x-auto">
                            <table className="w-full border-collapse text-left text-[11px]">
                            <thead>
                              <tr className="bg-[#0c2340] text-white text-[10px]">
                                <th className="p-3 text-center w-1/6">Phase</th>
                                <th className="p-3 w-1/2">Milestone Details</th>
                                <th className="p-3 w-1/5">Target Date</th>
                                <th className="p-3 text-center w-1/6">Status</th>
                              </tr>
                            </thead>
                            <tbody className="divide-y divide-slate-150">
                              {activeTrackerProject.milestones.map((m: any, idx: number) => {
                                let rowClass = "";
                                let badgeClass = "";
                                if (m.status === "completed") {
                                  rowClass = "bg-emerald-50/20";
                                  badgeClass = "bg-emerald-100 text-emerald-800 border-emerald-250";
                                } else if (m.status === "current") {
                                  rowClass = "bg-blue-50/20 font-bold";
                                  badgeClass = "bg-blue-100 text-blue-800 border-blue-250";
                                } else {
                                  rowClass = "text-slate-400 bg-white";
                                  badgeClass = "bg-slate-100 text-slate-600 border-slate-200";
                                }
                                return (
                                  <tr key={idx} className={rowClass}>
                                    <td className="p-3 text-center font-mono">Phase {idx + 1}</td>
                                    <td className="p-3">
                                      <div className="text-slate-900 font-bold">{m.title}</div>
                                      <div className="text-slate-500 font-normal text-[10px] mt-0.5 leading-relaxed">{m.description}</div>
                                    </td>
                                    <td className="p-3 font-mono text-slate-600">{m.date}</td>
                                    <td className="p-3 text-center">
                                      <span className={`px-2 py-0.5 rounded border text-[9px] font-bold uppercase ${badgeClass}`}>
                                        {m.status === "current" ? "In Progress" : m.status}
                                      </span>
                                    </td>
                                  </tr>
                                );
                              })}
                            </tbody>
                          </table>
                          </div>
                        </div>
                      </div>

                      <div className="p-3 bg-slate-50 border border-slate-200 rounded-xl text-[10px] text-slate-500 leading-relaxed">
                        <strong>Attachment:</strong> We have attached the official PDF progress report matching NABARD/NHB capital guidelines to this email for your compliance archives.
                      </div>
                    </div>

                    {/* Mock Email Footer */}
                    <div className="border-t border-slate-200 pt-4 text-center text-[9px] text-slate-400 space-y-1">
                      <p className="font-bold text-slate-500">ThermoVault Systems Private Limited</p>
                      <p>Gate No. 1051, Shop No. 05, Shikrapur, Pune - 412208</p>
                    </div>
                  </div>
                ) : (
                  <div className="border border-white/10 rounded-2xl p-12 text-center text-slate-500 font-mono text-xs glass">
                    Select a project to preview the layout.
                  </div>
                )}
              </div>
            </div>
          </div>
        )}
      </main>

      {/* --- EDIT BLOG MODAL --- */}
      {blogModal?.isOpen && (
        <div className="fixed inset-0 z-50 bg-slate-955/70 backdrop-blur-md flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-4xl glass bg-[#081a2f]/95 border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
          >
            <div className="px-6 py-4 bg-white/5 border-b border-white/10 flex items-center justify-between">
              <h3 className="text-sm font-bold text-white uppercase font-mono tracking-wider">
                {blogModal.mode === "add" ? "Add New Blog Post" : "Edit Blog Post"}
              </h3>
              <button onClick={() => setBlogModal(null)} className="text-slate-400 hover:text-white cursor-pointer"><X className="h-5 w-5" /></button>
            </div>

            <form onSubmit={handleSaveBlog} className="flex-1 overflow-y-auto p-6 space-y-5 text-left text-xs">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Post Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Cold Room Thermodynamics Guide"
                    value={blogModal.data.title}
                    onChange={(e) => setBlogModal({
                      ...blogModal,
                      data: { ...blogModal.data, title: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">URL Slug (lowercase & hyphens only)</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. cold-room-thermodynamics-guide"
                    value={blogModal.data.slug}
                    onChange={(e) => setBlogModal({
                      ...blogModal,
                      data: { ...blogModal.data, slug: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none focus:border-blue-500/60"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">SEO Keyword</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. cold room design"
                    value={blogModal.data.keyword}
                    onChange={(e) => setBlogModal({
                      ...blogModal,
                      data: { ...blogModal.data, keyword: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Type Tag</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Technical Guide"
                    value={blogModal.data.type}
                    onChange={(e) => setBlogModal({
                      ...blogModal,
                      data: { ...blogModal.data, type: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Category</label>
                  <select
                    value={blogModal.data.category}
                    onChange={(e) => setBlogModal({
                      ...blogModal,
                      data: { ...blogModal.data, category: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  >
                    <option value="technical">Technical</option>
                    <option value="how-to">How-to</option>
                    <option value="government">Government</option>
                    <option value="beginner">Beginner</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Read Time</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 5 min read"
                    value={blogModal.data.readTime}
                    onChange={(e) => setBlogModal({
                      ...blogModal,
                      data: { ...blogModal.data, readTime: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              {/* NEW: Blog metadata fields (Status, scheduled publish, SEO tags) */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 border-t border-white/10 pt-4">
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Publication Status</label>
                  <select
                    value={blogModal.data.status || "published"}
                    onChange={(e) => setBlogModal({
                      ...blogModal,
                      data: { ...blogModal.data, status: e.target.value as any }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  >
                    <option value="published">Published</option>
                    <option value="draft">Draft (Hidden from Live Index)</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Scheduled Publish Date</label>
                  <input
                    type="date"
                    value={blogModal.data.scheduledPublishDate || ""}
                    onChange={(e) => setBlogModal({
                      ...blogModal,
                      data: { ...blogModal.data, scheduledPublishDate: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">SEO Custom Meta Title</label>
                  <input
                    type="text"
                    placeholder="Leave empty to use Post Title"
                    value={blogModal.data.seoMetaTitle || ""}
                    onChange={(e) => setBlogModal({
                      ...blogModal,
                      data: { ...blogModal.data, seoMetaTitle: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">SEO Custom Meta Description</label>
                <textarea
                  placeholder="Provide an SEO-friendly summary..."
                  value={blogModal.data.seoMetaDescription || ""}
                  onChange={(e) => setBlogModal({
                    ...blogModal,
                    data: { ...blogModal.data, seoMetaDescription: e.target.value }
                  })}
                  className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none h-16 resize-y"
                />
              </div>

              <div>
                <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Summary (Short preview text for index cards)</label>
                <textarea
                  required
                  placeholder="A brief 1-2 sentence summary..."
                  value={blogModal.data.summary}
                  onChange={(e) => setBlogModal({
                    ...blogModal,
                    data: { ...blogModal.data, summary: e.target.value }
                  })}
                  className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none h-16 resize-y"
                />
              </div>

              <div>
                <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Introduction Paragraph</label>
                <textarea
                  required
                  placeholder="Introduce your article here..."
                  value={blogModal.data.intro}
                  onChange={(e) => setBlogModal({
                    ...blogModal,
                    data: { ...blogModal.data, intro: e.target.value }
                  })}
                  className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none h-24 resize-y"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-white/10 pt-4">
                {/* Banner Image upload */}
                <div className="space-y-2">
                  <label className="text-[10px] text-slate-400 font-mono block uppercase tracking-wider">Featured Image (Banner)</label>
                  <div className="flex items-center gap-4">
                    {blogModal.data.image && (
                      <div className="relative h-16 w-24 rounded-lg overflow-hidden border border-white/10 bg-slate-950 shrink-0">
                        <img src={blogModal.data.image} alt="Banner Preview" className="object-cover h-full w-full" />
                      </div>
                    )}
                    <div className="flex-1 space-y-2">
                      <input
                        type="text"
                        placeholder="/images/cold_room_modular.png"
                        value={blogModal.data.image || ""}
                        onChange={(e) => setBlogModal({
                          ...blogModal,
                          data: { ...blogModal.data, image: e.target.value }
                        })}
                        className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-2.5 text-xs text-white focus:outline-none"
                      />
                      <div className="flex items-center gap-2">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            setIsUploading(true);
                            const formData = new FormData();
                            formData.append("file", file);
                            try {
                              const res = await fetch("/api/thermo-admin/upload", {
                                method: "POST",
                                body: formData,
                              });
                              const result = await res.json();
                              if (result.success) {
                                setBlogModal({
                                  ...blogModal,
                                  data: { ...blogModal.data, image: result.url }
                                });
                                showToast("Banner image uploaded!", "success");
                              } else {
                                showToast(result.error || "Failed to upload image.", "error");
                              }
                            } catch (err) {
                              showToast("Error uploading file.", "error");
                            } finally {
                              setIsUploading(false);
                            }
                          }}
                          className="hidden"
                          id="blog-banner-image-upload"
                        />
                        <label
                          htmlFor="blog-banner-image-upload"
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-650/15 border border-blue-500/20 text-blue-450 hover:bg-blue-600 hover:text-white cursor-pointer select-none font-bold"
                        >
                          <span>Upload Banner</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Content Image upload */}
                <div className="space-y-2">
                  <label className="text-[10px] text-slate-400 font-mono block uppercase tracking-wider">Blog Inline Content Image</label>
                  <div className="flex items-center gap-4">
                    {blogModal.data.contentImage && (
                      <div className="relative h-16 w-24 rounded-lg overflow-hidden border border-white/10 bg-slate-950 shrink-0">
                        <img src={blogModal.data.contentImage} alt="Content Preview" className="object-cover h-full w-full" />
                      </div>
                    )}
                    <div className="flex-1 space-y-2">
                      <input
                        type="text"
                        placeholder="/images/cold_room_unit.png"
                        value={blogModal.data.contentImage || ""}
                        onChange={(e) => setBlogModal({
                          ...blogModal,
                          data: { ...blogModal.data, contentImage: e.target.value }
                        })}
                        className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-2.5 text-xs text-white focus:outline-none"
                      />
                      <div className="flex items-center gap-2">
                        <input
                          type="file"
                          accept="image/*"
                          onChange={async (e) => {
                            const file = e.target.files?.[0];
                            if (!file) return;
                            setIsUploading(true);
                            const formData = new FormData();
                            formData.append("file", file);
                            try {
                              const res = await fetch("/api/thermo-admin/upload", {
                                method: "POST",
                                body: formData,
                              });
                              const result = await res.json();
                              if (result.success) {
                                setBlogModal({
                                  ...blogModal,
                                  data: { ...blogModal.data, contentImage: result.url }
                                });
                                showToast("Content image uploaded!", "success");
                              } else {
                                showToast(result.error || "Failed to upload image.", "error");
                              }
                            } catch (err) {
                              showToast("Error uploading file.", "error");
                            } finally {
                              setIsUploading(false);
                            }
                          }}
                          className="hidden"
                          id="blog-content-image-upload"
                        />
                        <label
                          htmlFor="blog-content-image-upload"
                          className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-650/15 border border-blue-500/20 text-blue-400 hover:bg-blue-600 hover:text-white cursor-pointer select-none font-bold"
                        >
                          <span>Upload Inline Image</span>
                        </label>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 border-t border-white/10 pt-4">
                <div className="space-y-3">
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-blue-400 font-mono">Section 1</h4>
                  <div>
                    <label className="text-[9px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Section 1 Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Main Mechanical Cycles"
                      value={blogModal.data.section1Title}
                      onChange={(e) => setBlogModal({
                        ...blogModal,
                        data: { ...blogModal.data, section1Title: e.target.value }
                      })}
                      className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Section 1 Content Body</label>
                    <textarea
                      required
                      placeholder="Write first section text..."
                      value={blogModal.data.section1Body}
                      onChange={(e) => setBlogModal({
                        ...blogModal,
                        data: { ...blogModal.data, section1Body: e.target.value }
                      })}
                      className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none h-44 resize-y"
                    />
                  </div>
                </div>

                <div className="space-y-3">
                  <h4 className="text-[10px] font-bold uppercase tracking-wider text-blue-400 font-mono">Section 2</h4>
                  <div>
                    <label className="text-[9px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Section 2 Title</label>
                    <input
                      type="text"
                      required
                      placeholder="e.g. Sizing Parameters"
                      value={blogModal.data.section2Title}
                      onChange={(e) => setBlogModal({
                        ...blogModal,
                        data: { ...blogModal.data, section2Title: e.target.value }
                      })}
                      className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                    />
                  </div>
                  <div>
                    <label className="text-[9px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Section 2 Content Body</label>
                    <textarea
                      required
                      placeholder="Write second section text..."
                      value={blogModal.data.section2Body}
                      onChange={(e) => setBlogModal({
                        ...blogModal,
                        data: { ...blogModal.data, section2Body: e.target.value }
                      })}
                      className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none h-44 resize-y"
                    />
                  </div>
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setBlogModal(null)}
                  className="rounded-xl border border-white/10 px-5 py-2.5 font-bold text-slate-300 hover:text-white cursor-pointer transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 hover:shadow-neon-blue text-white font-bold transition-all shadow-md cursor-pointer"
                >
                  <Save className="h-4 w-4" /> Save Post
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* --- EDIT SERVICE MODAL --- */}
      {serviceModal?.isOpen && (
        <div className="fixed inset-0 z-50 bg-[#071628]/80 backdrop-blur-md flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-2xl glass bg-[#081a2f]/95 border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
          >
            <div className="px-6 py-4 bg-white/5 border-b border-white/10 flex items-center justify-between">
              <h3 className="text-sm font-bold text-white uppercase font-mono tracking-wider">
                {serviceModal.mode === "add" ? "Add New Service" : "Edit Service Details"}
              </h3>
              <button onClick={() => setServiceModal(null)} className="text-slate-400 hover:text-white cursor-pointer"><X className="h-5 w-5" /></button>
            </div>

            <form onSubmit={handleSaveService} className="p-6 space-y-4 text-left text-xs overflow-y-auto flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Service Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Modular Cold Rooms"
                    value={serviceModal.data.title}
                    onChange={(e) => setServiceModal({
                      ...serviceModal,
                      data: { ...serviceModal.data, title: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">URL Slug</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. modular-cold-rooms"
                    value={serviceModal.data.slug}
                    onChange={(e) => setServiceModal({
                      ...serviceModal,
                      data: { ...serviceModal.data, slug: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Lucide Icon Name</label>
                  <select
                    value={serviceModal.data.icon}
                    onChange={(e) => setServiceModal({
                      ...serviceModal,
                      data: { ...serviceModal.data, icon: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  >
                    {["Snowflake", "Settings", "Sprout", "ShieldCheck", "Calendar", "Wind", "Ruler", "Wrench"].map(icon => (
                      <option key={icon} value={icon}>{icon}</option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Temperature Range Target</label>
                  <input
                    type="text"
                    placeholder="e.g. -25°C to +15°C"
                    value={serviceModal.data.temperatureRange || ""}
                    onChange={(e) => setServiceModal({
                      ...serviceModal,
                      data: { ...serviceModal.data, temperatureRange: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] text-slate-400 font-mono block uppercase tracking-wider">Service Image</label>
                <div className="flex items-center gap-4">
                  {serviceModal.data.image && (
                    <div className="relative h-16 w-24 rounded-lg overflow-hidden border border-white/10 bg-slate-950 shrink-0">
                      <img src={serviceModal.data.image} alt="Preview" className="object-cover h-full w-full" />
                    </div>
                  )}
                  <div className="flex-1 space-y-2">
                    <input
                      type="text"
                      required
                      placeholder="/images/cold_room_modular.png"
                      value={serviceModal.data.image}
                      onChange={(e) => setServiceModal({
                        ...serviceModal,
                        data: { ...serviceModal.data, image: e.target.value }
                      })}
                      className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-2.5 text-xs text-white focus:outline-none"
                    />
                    <div className="flex items-center gap-2">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          setIsUploading(true);
                          const formData = new FormData();
                          formData.append("file", file);
                          try {
                            const res = await fetch("/api/thermo-admin/upload", {
                              method: "POST",
                              body: formData,
                            });
                            const result = await res.json();
                            if (result.success) {
                              setServiceModal({
                                ...serviceModal,
                                data: { ...serviceModal.data, image: result.url }
                              });
                              showToast("Image uploaded successfully!", "success");
                            } else {
                              showToast(result.error || "Failed to upload image.", "error");
                            }
                          } catch (err) {
                            showToast("Error uploading file.", "error");
                          } finally {
                            setIsUploading(false);
                          }
                        }}
                        className="hidden"
                        id="service-image-upload"
                      />
                      <label
                        htmlFor="service-image-upload"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-650/15 border border-blue-500/20 text-blue-400 hover:bg-blue-600 hover:text-white cursor-pointer select-none font-bold"
                      >
                        <span>Upload Service Image</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Service Detailed Description</label>
                <textarea
                  required
                  placeholder="Provide a detailed description of this service..."
                  value={serviceModal.data.desc}
                  onChange={(e) => setServiceModal({
                    ...serviceModal,
                    data: { ...serviceModal.data, desc: e.target.value }
                  })}
                  className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none h-24 resize-y"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 border-t border-white/10 pt-4">
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Technical Specs (one per line, e.g. Thickness: 60mm)</label>
                  <textarea
                    placeholder="Thickness: 60mm&#10;Density: 40 kg/m³"
                    value={serviceModal.data.technicalSpecifications?.join("\n") || ""}
                    onChange={(e) => setServiceModal({
                      ...serviceModal,
                      data: { ...serviceModal.data, technicalSpecifications: e.target.value.split("\n") }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none h-28 resize-y"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Industries Served (one per line)</label>
                  <textarea
                    placeholder="Dairy Cooperatives&#10;Pharma Warehouses"
                    value={serviceModal.data.industriesServed?.join("\n") || ""}
                    onChange={(e) => setServiceModal({
                      ...serviceModal,
                      data: { ...serviceModal.data, industriesServed: e.target.value.split("\n") }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none h-28 resize-y"
                  />
                </div>
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setServiceModal(null)}
                  className="rounded-xl border border-white/10 px-5 py-2.5 font-bold text-slate-300 hover:text-white cursor-pointer transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 hover:shadow-neon-blue text-white font-bold transition-all shadow-md cursor-pointer"
                >
                  <Save className="h-4 w-4" /> Save Service
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* --- EDIT PROJECT MODAL --- */}
      {projectModal?.isOpen && (
        <div className="fixed inset-0 z-50 bg-[#071628]/80 backdrop-blur-md flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-2xl glass bg-[#081a2f]/95 border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
          >
            <div className="px-6 py-4 bg-white/5 border-b border-white/10 flex items-center justify-between">
              <h3 className="text-sm font-bold text-white uppercase font-mono tracking-wider">
                {projectModal.mode === "add" ? "Add New Project Design" : "Edit Project Design"}
              </h3>
              <button onClick={() => setProjectModal(null)} className="text-slate-400 hover:text-white cursor-pointer"><X className="h-5 w-5" /></button>
            </div>

            <form onSubmit={handleSaveProject} className="p-6 space-y-4 text-left text-xs overflow-y-auto flex-1">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Project Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Large-Scale Dairy Cold Storage"
                    value={projectModal.data.title}
                    onChange={(e) => setProjectModal({
                      ...projectModal,
                      data: { ...projectModal.data, title: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Location Details</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Pune, Maharashtra"
                    value={projectModal.data.location}
                    onChange={(e) => setProjectModal({
                      ...projectModal,
                      data: { ...projectModal.data, location: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Category</label>
                  <select
                    value={projectModal.data.category}
                    onChange={(e) => setProjectModal({
                      ...projectModal,
                      data: { ...projectModal.data, category: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  >
                    <option value="interiors">Interior Concepts</option>
                    <option value="machinery">Machinery Systems</option>
                    <option value="execution">Proposed Deployments</option>
                  </select>
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">General Sizing label</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 10 MT Chiller / 500 MT Capacity"
                    value={projectModal.data.size}
                    onChange={(e) => setProjectModal({
                      ...projectModal,
                      data: { ...projectModal.data, size: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Client Name</label>
                  <input
                    type="text"
                    placeholder="e.g. Rahul Deshmukh Farms"
                    value={projectModal.data.clientName || ""}
                    onChange={(e) => setProjectModal({
                      ...projectModal,
                      data: { ...projectModal.data, clientName: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              {/* NEW: Project Phase 1 specific metadata fields */}
              <div className="grid grid-cols-1 sm:grid-cols-4 gap-4 border-t border-white/10 pt-4">
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Industry</label>
                  <input
                    type="text"
                    placeholder="e.g. Dairy / Horticulture"
                    value={projectModal.data.industry || ""}
                    onChange={(e) => setProjectModal({
                      ...projectModal,
                      data: { ...projectModal.data, industry: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Volume Capacity</label>
                  <input
                    type="text"
                    placeholder="e.g. 50 Metric Tons"
                    value={projectModal.data.capacity || ""}
                    onChange={(e) => setProjectModal({
                      ...projectModal,
                      data: { ...projectModal.data, capacity: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Temperature Range</label>
                  <input
                    type="text"
                    placeholder="e.g. 0°C to +4°C"
                    value={projectModal.data.temperatureRange || ""}
                    onChange={(e) => setProjectModal({
                      ...projectModal,
                      data: { ...projectModal.data, temperatureRange: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Completion Date</label>
                  <input
                    type="text"
                    placeholder="e.g. March 2026"
                    value={projectModal.data.completionDate || ""}
                    onChange={(e) => setProjectModal({
                      ...projectModal,
                      data: { ...projectModal.data, completionDate: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] text-slate-400 font-mono block uppercase tracking-wider">Primary Display Image</label>
                <div className="flex items-center gap-4">
                  {projectModal.data.image && (
                    <div className="relative h-16 w-24 rounded-lg overflow-hidden border border-white/10 bg-slate-950 shrink-0">
                      <img src={projectModal.data.image} alt="Preview" className="object-cover h-full w-full" />
                    </div>
                  )}
                  <div className="flex-1 space-y-2">
                    <input
                      type="text"
                      required
                      placeholder="/images/dairy_warehouse_storage.png"
                      value={projectModal.data.image}
                      onChange={(e) => setProjectModal({
                        ...projectModal,
                        data: { ...projectModal.data, image: e.target.value }
                      })}
                      className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-2.5 text-xs text-white focus:outline-none"
                    />
                    <div className="flex items-center gap-2">
                      <input
                        type="file"
                        accept="image/*"
                        onChange={async (e) => {
                          const file = e.target.files?.[0];
                          if (!file) return;
                          setIsUploading(true);
                          const formData = new FormData();
                          formData.append("file", file);
                          try {
                            const res = await fetch("/api/thermo-admin/upload", {
                              method: "POST",
                              body: formData,
                            });
                            const result = await res.json();
                            if (result.success) {
                              setProjectModal({
                                ...projectModal,
                                data: { ...projectModal.data, image: result.url }
                              });
                              showToast("Image uploaded successfully!", "success");
                            } else {
                              showToast(result.error || "Failed to upload image.", "error");
                            }
                          } catch (err) {
                            showToast("Error uploading file.", "error");
                          } finally {
                            setIsUploading(false);
                          }
                        }}
                        className="hidden"
                        id="project-image-upload"
                      />
                      <label
                        htmlFor="project-image-upload"
                        className="inline-flex items-center gap-1.5 px-3 py-2 rounded-lg bg-blue-650/15 border border-blue-500/20 text-blue-400 hover:bg-blue-600 hover:text-white cursor-pointer select-none font-bold"
                      >
                        <span>Upload Display Image</span>
                      </label>
                    </div>
                  </div>
                </div>
              </div>

              <div>
                <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Project Photos List (comma-separated URL paths)</label>
                <textarea
                  placeholder="/images/insulation_materials.png, /images/technician.png"
                  value={projectModal.data.projectPhotos?.join(", ") || ""}
                  onChange={(e) => setProjectModal({
                    ...projectModal,
                    data: { ...projectModal.data, projectPhotos: e.target.value.split(",").map(url => url.trim()).filter(url => url !== "") }
                  })}
                  className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none h-16 resize-y"
                />
              </div>

              <div>
                <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Description</label>
                <textarea
                  required
                  placeholder="Explain structural design details, panel types, compressor configuration..."
                  value={projectModal.data.desc}
                  onChange={(e) => setProjectModal({
                    ...projectModal,
                    data: { ...projectModal.data, desc: e.target.value }
                  })}
                  className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none h-24 resize-y"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setProjectModal(null)}
                  className="rounded-xl border border-white/10 px-5 py-2.5 font-bold text-slate-300 hover:text-white cursor-pointer transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 hover:shadow-neon-blue text-white font-bold transition-all shadow-md cursor-pointer"
                >
                  <Save className="h-4 w-4" /> Save Project
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* --- EDIT JOB MODAL --- */}
      {jobModal?.isOpen && (
        <div className="fixed inset-0 z-50 bg-[#071628]/80 backdrop-blur-md flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-2xl glass bg-[#081a2f]/95 border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col max-h-[90vh]"
          >
            <div className="px-6 py-4 bg-white/5 border-b border-white/10 flex items-center justify-between">
              <h3 className="text-sm font-bold text-white uppercase font-mono tracking-wider">
                {jobModal.mode === "add" ? "Create New Job Opening" : "Edit Job Opening"}
              </h3>
              <button onClick={() => setJobModal(null)} className="text-slate-400 hover:text-white cursor-pointer"><X className="h-5 w-5" /></button>
            </div>

            <form onSubmit={handleSaveJob} className="p-6 space-y-4 text-left text-xs overflow-y-auto flex-1">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Job Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Thermal Sizing Engineer (HVAC/R)"
                    value={jobModal.data.title}
                    onChange={(e) => setJobModal({
                      ...jobModal,
                      data: { ...jobModal.data, title: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Department</label>
                  <select
                    value={jobModal.data.dept}
                    onChange={(e) => setJobModal({
                      ...jobModal,
                      data: { ...jobModal.data, dept: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  >
                    <option value="Engineering">Engineering</option>
                    <option value="Sales">Sales</option>
                    <option value="Operations">Operations</option>
                  </select>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Experience Required</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 2 - 4 Years"
                    value={jobModal.data.experience}
                    onChange={(e) => setJobModal({
                      ...jobModal,
                      data: { ...jobModal.data, experience: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Job Type</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Full-Time / Internship"
                    value={jobModal.data.type}
                    onChange={(e) => setJobModal({
                      ...jobModal,
                      data: { ...jobModal.data, type: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Location</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rajgurunagar, Pune"
                    value={jobModal.data.location}
                    onChange={(e) => setJobModal({
                      ...jobModal,
                      data: { ...jobModal.data, location: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Role Description Summary</label>
                <textarea
                  required
                  placeholder="Outline the core purpose of this role..."
                  value={jobModal.data.desc}
                  onChange={(e) => setJobModal({
                    ...jobModal,
                    data: { ...jobModal.data, desc: e.target.value }
                  })}
                  className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none h-20 resize-y"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] text-slate-400 font-mono block uppercase tracking-wider">Key Responsibilities (One per line)</label>
                <textarea
                  placeholder="Calculate heat loads&#10;Coordinate with AutoCAD team..."
                  value={jobModal.data.responsibilities?.join("\n") || ""}
                  onChange={(e) => setJobModal({
                    ...jobModal,
                    data: { ...jobModal.data, responsibilities: e.target.value.split("\n") }
                  })}
                  className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none h-28 resize-y"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] text-slate-400 font-mono block uppercase tracking-wider">Qualifications & Requirements (One per line)</label>
                <textarea
                  placeholder="B.E. in Mechanical Engineering&#10;Familiarity with R404A/Copeland compressors..."
                  value={jobModal.data.requirements?.join("\n") || ""}
                  onChange={(e) => setJobModal({
                    ...jobModal,
                    data: { ...jobModal.data, requirements: e.target.value.split("\n") }
                  })}
                  className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none h-28 resize-y"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setJobModal(null)}
                  className="rounded-xl border border-white/10 px-5 py-2.5 font-bold text-slate-300 hover:text-white cursor-pointer transition-all"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 hover:shadow-neon-blue text-white font-bold transition-all shadow-md cursor-pointer"
                >
                  <Save className="h-4 w-4" /> Save Job Opening
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* --- EDIT FAQ MODAL --- */}
      {faqModal?.isOpen && (
        <div className="fixed inset-0 z-50 bg-[#071628]/80 backdrop-blur-md flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-lg glass bg-[#081a2f]/95 border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col"
          >
            <div className="px-6 py-4 bg-white/5 border-b border-white/10 flex items-center justify-between">
              <h3 className="text-sm font-bold text-white uppercase font-mono tracking-wider">
                {faqModal.mode === "add" ? "Create New FAQ" : "Edit FAQ"}
              </h3>
              <button onClick={() => setFaqModal(null)} className="text-slate-400 hover:text-white cursor-pointer"><X className="h-5 w-5" /></button>
            </div>

            <form onSubmit={handleSaveFaq} className="p-6 space-y-4 text-left text-xs">
              <div>
                <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Question Text</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. What is the minimum cold room size?"
                  value={faqModal.data.q}
                  onChange={(e) => setFaqModal({
                    ...faqModal,
                    data: { ...faqModal.data, q: e.target.value }
                  })}
                  className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                />
              </div>
              <div>
                <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Answer Text</label>
                <textarea
                  required
                  placeholder="Provide a clear, engineering-accurate response..."
                  value={faqModal.data.a}
                  onChange={(e) => setFaqModal({
                    ...faqModal,
                    data: { ...faqModal.data, a: e.target.value }
                  })}
                  className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none h-28 resize-y"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setFaqModal(null)}
                  className="rounded-xl border border-white/10 px-5 py-2.5 font-bold text-slate-300 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 hover:shadow-neon-blue text-white font-bold transition-all shadow-md cursor-pointer"
                >
                  <Save className="h-4 w-4" /> Save FAQ
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}

      {/* --- EDIT TESTIMONIAL MODAL --- */}
      {testimonialModal?.isOpen && (
        <div className="fixed inset-0 z-50 bg-[#071628]/80 backdrop-blur-md flex items-center justify-center p-4">
          <motion.div 
            initial={{ scale: 0.95, opacity: 0 }} 
            animate={{ scale: 1, opacity: 1 }}
            className="w-full max-w-lg glass bg-[#081a2f]/95 border border-white/15 rounded-3xl overflow-hidden shadow-2xl flex flex-col"
          >
            <div className="px-6 py-4 bg-white/5 border-b border-white/10 flex items-center justify-between">
              <h3 className="text-sm font-bold text-white uppercase font-mono tracking-wider">
                {testimonialModal.mode === "add" ? "Add Testimonial" : "Edit Testimonial"}
              </h3>
              <button onClick={() => setTestimonialModal(null)} className="text-slate-400 hover:text-white cursor-pointer"><X className="h-5 w-5" /></button>
            </div>

            <form onSubmit={handleSaveTestimonial} className="p-6 space-y-4 text-left text-xs">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Client Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Rahul Deshmukh"
                    value={testimonialModal.data.name}
                    onChange={(e) => setTestimonialModal({
                      ...testimonialModal,
                      data: { ...testimonialModal.data, name: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Company / Title</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dairy Farm Owner, Pune"
                    value={testimonialModal.data.company}
                    onChange={(e) => setTestimonialModal({
                      ...testimonialModal,
                      data: { ...testimonialModal.data, company: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Star Rating (1-5)</label>
                  <input
                    type="number"
                    min="1"
                    max="5"
                    required
                    value={testimonialModal.data.rating}
                    onChange={(e) => setTestimonialModal({
                      ...testimonialModal,
                      data: { ...testimonialModal.data, rating: parseInt(e.target.value) || 5 }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Photo Path</label>
                  <input
                    type="text"
                    required
                    value={testimonialModal.data.photo}
                    onChange={(e) => setTestimonialModal({
                      ...testimonialModal,
                      data: { ...testimonialModal.data, photo: e.target.value }
                    })}
                    className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none"
                  />
                </div>
              </div>

              <div>
                <label className="text-[10px] text-slate-400 font-mono block mb-1.5 uppercase tracking-wider">Testimonial Quote</label>
                <textarea
                  required
                  placeholder="Describe client feedback..."
                  value={testimonialModal.data.testimonial}
                  onChange={(e) => setTestimonialModal({
                    ...testimonialModal,
                    data: { ...testimonialModal.data, testimonial: e.target.value }
                  })}
                  className="w-full rounded-xl bg-[#0c2340]/45 border border-white/10 p-3 text-xs text-white focus:outline-none h-24 resize-y"
                />
              </div>

              <div className="flex justify-end gap-3 pt-4 border-t border-white/10">
                <button
                  type="button"
                  onClick={() => setTestimonialModal(null)}
                  className="rounded-xl border border-white/10 px-5 py-2.5 font-bold text-slate-300 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="flex items-center gap-1.5 px-6 py-2.5 rounded-xl bg-blue-600 hover:bg-blue-500 hover:shadow-neon-blue text-white font-bold transition-all shadow-md cursor-pointer"
                >
                  <Save className="h-4 w-4" /> Save
                </button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
}
