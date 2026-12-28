"use client";

import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  AlertTriangle,
  ArrowDown,
  ArrowUp,
  Briefcase,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FileText,
  FolderKanban,
  Globe,
  HelpCircle,
  Inbox,
  KeyRound,
  Layers,
  Loader2,
  LogOut,
  Mail,
  Palette,
  Pencil,
  Phone,
  Plus,
  RefreshCw,
  Save,
  Search,
  ShieldCheck,
  Sparkles,
  Trash2,
  Upload,
  UserPlus,
  X,
} from "lucide-react";
import type {
  AdminUserRecord,
  BrandSettings,
  ContactSettings,
  EnquiryItem,
  EnquiryStatus,
  FaqItem,
  FullSiteBackup,
  PageContent,
  PageSeoOverride,
  PastelSurface,
  PortfolioItem,
  ProcessStep,
  SeoSettings,
  ServiceItem,
  SiteContentBundle,
  SocialLinkItem,
} from "@/types/cms";
import { MANDATORY_DEMO_BADGE } from "@/lib/cms/default-seed";

export interface OwnerControlPanelProps {
  initialContent: SiteContentBundle;
  initialEnquiries: EnquiryItem[];
  sessionEmail: string;
  storageMode: "supabase" | "local-sandbox";
}

type AdminTabId =
  | "brand"
  | "pages"
  | "services"
  | "portfolio"
  | "process_faq"
  | "contact"
  | "enquiries"
  | "seo_system";

interface ToastMessage {
  id: number;
  type: "success" | "error";
  text: string;
}

const PASTEL_OPTIONS: { value: PastelSurface; label: string }[] = [
  { value: "#FFE27A", label: "Warm Yellow" },
  { value: "#CFE3FF", label: "Sky Blue" },
  { value: "#FFD0E4", label: "Blush Pink" },
  { value: "#CDEFD9", label: "Fresh Mint" },
];

const PORTFOLIO_CATEGORIES: PortfolioItem["category"][] = [
  "Business Website",
  "Landing Page & Funnel",
  "E-Commerce Concept",
  "Redesign & UX",
];

const SERVICE_THEMES: ServiceItem["visualTheme"][] = [
  "websites",
  "funnels",
  "ecommerce",
  "redesign",
  "custom",
];

const SEO_OVERRIDE_KEYS: {
  key: keyof SeoSettings["pageOverrides"];
  label: string;
  route: string;
}[] = [
  { key: "about", label: "About Page", route: "/about" },
  { key: "services", label: "Services Page", route: "/services" },
  { key: "portfolio", label: "Portfolio Concepts Page", route: "/portfolio" },
  { key: "process", label: "Process & FAQ Page", route: "/process" },
  { key: "contact", label: "Contact & Enquiry Page", route: "/contact" },
  { key: "privacy", label: "Demo Privacy Notice Page", route: "/privacy" },
];

function slugify(value: string): string {
  return (
    value
      .toLowerCase()
      .trim()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-+|-+$/g, "") || `item-${Date.now()}`
  );
}

function splitCommaList(raw: string): string[] {
  return raw
    .split(",")
    .map((entry) => entry.trim())
    .filter(Boolean);
}

function joinCommaList(items: string[] | undefined): string {
  return Array.isArray(items) ? items.join(", ") : "";
}

function normalizeOrder<T extends { orderIndex: number }>(items: T[]): T[] {
  return items.map((item, idx) => ({
    ...item,
    orderIndex: idx + 1,
  }));
}

function formatDateTime(iso: string | undefined): string {
  if (!iso) return "Just now";
  const parsed = new Date(iso);
  if (Number.isNaN(parsed.getTime())) return iso;
  return parsed.toLocaleString("en-US", {
    month: "short",
    day: "numeric",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

/* -------------------------------------------------------------------------- */
/* Reusable Sub-Controls                                                      */
/* -------------------------------------------------------------------------- */

function PastelPicker({
  idPrefix,
  value,
  onChange,
  label = "Card Pastel Surface",
}: {
  idPrefix: string;
  value: PastelSurface;
  onChange: (next: PastelSurface) => void;
  label?: string;
}) {
  return (
    <div>
      <span
        id={`${idPrefix}-pastel-label`}
        className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-2"
      >
        {label}
      </span>
      <div
        role="radiogroup"
        aria-labelledby={`${idPrefix}-pastel-label`}
        className="flex flex-wrap gap-2"
      >
        {PASTEL_OPTIONS.map((opt) => {
          const active = value === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              role="radio"
              aria-checked={active}
              onClick={() => onChange(opt.value)}
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold text-[#141414] transition-all border ${
                active
                  ? "border-[#141414] ring-2 ring-[#141414]/20 shadow-sm"
                  : "border-[#141414]/15 opacity-80 hover:opacity-100"
              }`}
              style={{ backgroundColor: opt.value }}
            >
              <span
                className="h-2.5 w-2.5 rounded-full border border-[#141414]/30 bg-white/70"
                aria-hidden="true"
              />
              <span>{opt.label}</span>
              <span className="font-mono text-[10px] opacity-75">
                {opt.value}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function AssetUploadField({
  id,
  label,
  helperText,
  value,
  onChange,
  onNotify,
  placeholder = "https://... or /uploads/...",
}: {
  id: string;
  label: string;
  helperText?: string;
  value: string;
  onChange: (url: string) => void;
  onNotify: (type: "success" | "error", text: string) => void;
  placeholder?: string;
}) {
  const fileInputRef = useRef<HTMLInputElement | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  async function handleFileSelect(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);
    try {
      const formData = new FormData();
      formData.append("file", file);

      const res = await fetch("/api/admin/upload", {
        method: "POST",
        body: formData,
      });
      const payload = (await res.json().catch(() => ({}))) as {
        ok?: boolean;
        url?: string;
        error?: string;
      };

      if (!res.ok || !payload.ok || !payload.url) {
        onNotify(
          "error",
          payload.error || "File upload failed. Check image format and size."
        );
      } else {
        onChange(payload.url);
        onNotify(
          "success",
          "Image uploaded cleanly. Remember to save this section to publish."
        );
      }
    } catch {
      onNotify("error", "Network error while uploading image.");
    } finally {
      setIsUploading(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = "";
      }
    }
  }

  return (
    <div className="space-y-2">
      <label htmlFor={id} className="block text-sm font-bold text-[#141414]">
        {label}
      </label>
      {helperText && (
        <p className="text-xs text-[#4A4640] leading-relaxed">{helperText}</p>
      )}
      <div className="flex flex-col sm:flex-row gap-2.5">
        <input
          id={id}
          type="text"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="flex-1 rounded-2xl border border-[#141414]/15 bg-[#FAF8F4] px-4 py-2.5 text-sm text-[#141414] placeholder:text-[#8C877E] focus:border-[#FF5A36] focus:bg-white focus:outline-none"
        />
        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*,.svg,.ico"
            onChange={handleFileSelect}
            className="sr-only"
            aria-label={`Upload file for ${label}`}
          />
          <button
            type="button"
            disabled={isUploading}
            onClick={() => fileInputRef.current?.click()}
            className="inline-flex items-center gap-2 rounded-full border border-[#141414]/15 bg-white px-4 py-2.5 text-xs font-bold text-[#141414] shadow-sm transition-colors hover:border-[#FF5A36] hover:text-[#FF5A36] disabled:opacity-60"
          >
            {isUploading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{isUploading ? "Uploading…" : "Upload File"}</span>
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="inline-flex items-center gap-1 rounded-full border border-[#141414]/10 bg-[#FAF8F4] px-3 py-2.5 text-xs font-semibold text-[#4A4640] hover:text-[#141414]"
              aria-label={`Clear ${label}`}
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Clear</span>
            </button>
          )}
        </div>
      </div>

      {value && (
        <div className="inline-flex items-center gap-3 rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] px-3.5 py-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={value}
            alt={`${label} preview`}
            className="h-9 w-9 rounded-xl border border-[#141414]/10 bg-white object-contain p-1"
          />
          <span className="max-w-xs truncate font-mono text-xs text-[#4A4640]">
            {value}
          </span>
        </div>
      )}
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Draft Interfaces for Smooth Comma-Separated Editing                        */
/* -------------------------------------------------------------------------- */

interface ServiceDraft extends Omit<ServiceItem, "deliverables" | "tags"> {
  deliverablesText: string;
  tagsText: string;
}

interface PortfolioDraft extends Omit<PortfolioItem, "deliverables"> {
  deliverablesText: string;
}

interface ProcessStepDraft
  extends Omit<ProcessStep, "checklist" | "stageHighlights"> {
  checklistText: string;
  stageHighlightsText: string;
}

/* -------------------------------------------------------------------------- */
/* Main OwnerControlPanel Component                                           */
/* -------------------------------------------------------------------------- */

export function OwnerControlPanel({
  initialContent,
  initialEnquiries,
  sessionEmail,
  storageMode,
}: OwnerControlPanelProps) {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<AdminTabId>("brand");
  const [lastUpdatedAt, setLastUpdatedAt] = useState<string>(
    initialContent.updatedAt
  );

  // CMS Section States
  const [brand, setBrand] = useState<BrandSettings>(initialContent.brand);
  const [pages, setPages] = useState<PageContent>(initialContent.pages);
  const [services, setServices] = useState<ServiceItem[]>(() =>
    [...initialContent.services].sort((a, b) => a.orderIndex - b.orderIndex)
  );
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(() =>
    [...initialContent.portfolio].sort((a, b) => a.orderIndex - b.orderIndex)
  );
  const [processSteps, setProcessSteps] = useState<ProcessStep[]>(() =>
    [...initialContent.processSteps].sort((a, b) => a.orderIndex - b.orderIndex)
  );
  const [faqs, setFaqs] = useState<FaqItem[]>(() =>
    [...initialContent.faqs].sort((a, b) => a.orderIndex - b.orderIndex)
  );
  const [contact, setContact] = useState<ContactSettings>(
    initialContent.contact
  );
  const [seo, setSeo] = useState<SeoSettings>(initialContent.seo);

  // Enquiries State
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>(initialEnquiries);
  const [enquiryFilter, setEnquiryFilter] = useState<"all" | EnquiryStatus>(
    "all"
  );
  const [enquirySearch, setEnquirySearch] = useState("");
  const [isRefreshingEnquiries, setIsRefreshingEnquiries] = useState(false);
  const [busyEnquiryId, setBusyEnquiryId] = useState<string | null>(null);
  const [confirmDeleteEnquiryId, setConfirmDeleteEnquiryId] = useState<
    string | null
  >(null);

  // Process & FAQ sub-tab
  const [processFaqMode, setProcessFaqMode] = useState<"process" | "faq">(
    "process"
  );

  // Item Editors & Inline Delete Confirmations
  const [serviceDraft, setServiceDraft] = useState<ServiceDraft | null>(null);
  const [serviceIsNew, setServiceIsNew] = useState(false);
  const [servicesDirty, setServicesDirty] = useState(false);
  const [confirmDeleteServiceId, setConfirmDeleteServiceId] = useState<
    string | null
  >(null);

  const [portfolioDraft, setPortfolioDraft] = useState<PortfolioDraft | null>(
    null
  );
  const [portfolioIsNew, setPortfolioIsNew] = useState(false);
  const [portfolioDirty, setPortfolioDirty] = useState(false);
  const [confirmDeletePortfolioId, setConfirmDeletePortfolioId] = useState<
    string | null
  >(null);

  const [processDraft, setProcessDraft] = useState<ProcessStepDraft | null>(
    null
  );
  const [processIsNew, setProcessIsNew] = useState(false);
  const [processDirty, setProcessDirty] = useState(false);
  const [confirmDeleteProcessId, setConfirmDeleteProcessId] = useState<
    string | null
  >(null);

  const [faqDraft, setFaqDraft] = useState<FaqItem | null>(null);
  const [faqIsNew, setFaqIsNew] = useState(false);
  const [faqsDirty, setFaqsDirty] = useState(false);
  const [confirmDeleteFaqId, setConfirmDeleteFaqId] = useState<string | null>(
    null
  );

  // Saving & Auth State
  const [savingSection, setSavingSection] = useState<string | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  // Backup & Restore State
  const restoreInputRef = useRef<HTMLInputElement | null>(null);
  const [isRestoringBackup, setIsRestoringBackup] = useState(false);

  // Password & Additional Admins State
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  const [admins, setAdmins] = useState<AdminUserRecord[]>([]);
  const [isLoadingAdmins, setIsLoadingAdmins] = useState(false);
  const [newAdminEmail, setNewAdminEmail] = useState("");
  const [newAdminRole, setNewAdminRole] = useState<"admin" | "owner">("admin");
  const [isAddingAdmin, setIsAddingAdmin] = useState(false);
  const [confirmDeleteAdminId, setConfirmDeleteAdminId] = useState<
    string | null
  >(null);

  const notify = useCallback((type: "success" | "error", text: string) => {
    const id = Date.now();
    setToast({ id, type, text });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      setToast((current) => (current?.id === toast.id ? null : current));
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  const applyBundleToState = useCallback((bundle: SiteContentBundle) => {
    setBrand(bundle.brand);
    setPages(bundle.pages);
    setServices(
      [...bundle.services].sort((a, b) => a.orderIndex - b.orderIndex)
    );
    setPortfolio(
      [...bundle.portfolio].sort((a, b) => a.orderIndex - b.orderIndex)
    );
    setProcessSteps(
      [...bundle.processSteps].sort((a, b) => a.orderIndex - b.orderIndex)
    );
    setFaqs([...bundle.faqs].sort((a, b) => a.orderIndex - b.orderIndex));
    setContact(bundle.contact);
    setSeo(bundle.seo);
    setLastUpdatedAt(bundle.updatedAt);
  }, []);

  async function saveCmsSection<
    K extends
      | "brand"
      | "pages"
      | "services"
      | "portfolio"
      | "processSteps"
      | "faqs"
      | "contact"
      | "seo"
  >(section: K, data: SiteContentBundle[K], successLabel: string) {
    setSavingSection(section);
    try {
      const response = await fetch("/api/admin/cms", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ section, data }),
      });

      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        content?: SiteContentBundle;
        error?: string;
      };

      if (!response.ok || !payload.ok) {
        notify(
          "error",
          payload.error || `Could not save ${successLabel}. Please retry.`
        );
        return false;
      }

      if (payload.content) {
        applyBundleToState(payload.content);
        if (payload.content.brand?.accentColor) {
          document.documentElement.style.setProperty(
            "--brand-accent",
            payload.content.brand.accentColor
          );
        }
      } else {
        setLastUpdatedAt(new Date().toISOString());
      }

      notify("success", `${successLabel} saved and published to live site.`);
      router.refresh();
      return true;
    } catch {
      notify("error", `Network error while saving ${successLabel}.`);
      return false;
    } finally {
      setSavingSection(null);
    }
  }

  async function handleLogout() {
    setIsLoggingOut(true);
    try {
      await fetch("/api/admin/logout", { method: "POST" });
    } finally {
      router.push("/admin/login");
      router.refresh();
    }
  }

  /* ------------------------------------------------------------------------ */
  /* Enquiries Helpers                                                        */
  /* ------------------------------------------------------------------------ */

  const newEnquiriesCount = useMemo(
    () => enquiries.filter((item) => item.status === "new").length,
    [enquiries]
  );

  const filteredEnquiries = useMemo(() => {
    const query = enquirySearch.trim().toLowerCase();
    return enquiries.filter((item) => {
      if (enquiryFilter !== "all" && item.status !== enquiryFilter) {
        return false;
      }
      if (!query) return true;
      return (
        item.fullName.toLowerCase().includes(query) ||
        item.email.toLowerCase().includes(query) ||
        item.serviceInterest.toLowerCase().includes(query) ||
        item.message.toLowerCase().includes(query)
      );
    });
  }, [enquiries, enquiryFilter, enquirySearch]);

  const refreshEnquiries = useCallback(async () => {
    setIsRefreshingEnquiries(true);
    try {
      const response = await fetch("/api/admin/enquiries", {
        method: "GET",
        cache: "no-store",
      });
      const payload = (await response.json().catch(() => ({}))) as
        | EnquiryItem[]
        | {
            ok?: boolean;
            enquiries?: EnquiryItem[];
            items?: EnquiryItem[];
            data?: EnquiryItem[];
          };

      if (response.ok) {
        const list = Array.isArray(payload)
          ? payload
          : payload.enquiries || payload.items || payload.data;
        if (Array.isArray(list)) {
          setEnquiries(list);
        }
      }
    } finally {
      setIsRefreshingEnquiries(false);
    }
  }, []);

  async function updateEnquiryStatus(id: string, status: EnquiryStatus) {
    setBusyEnquiryId(id);
    try {
      const response = await fetch("/api/admin/enquiries", {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ id, status }),
      });
      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (!response.ok || payload.ok === false) {
        notify("error", payload.error || "Unable to update enquiry status.");
        return;
      }
      setEnquiries((prev) =>
        prev.map((item) => (item.id === id ? { ...item, status } : item))
      );
      const label =
        status === "new"
          ? "New"
          : status === "in_progress"
          ? "In Progress"
          : "Closed";
      notify("success", `Enquiry marked as ${label}.`);
      router.refresh();
    } catch {
      notify("error", "Network error while updating enquiry status.");
    } finally {
      setBusyEnquiryId(null);
    }
  }

  async function deleteEnquiry(id: string) {
    setBusyEnquiryId(id);
    try {
      const response = await fetch(
        `/api/admin/enquiries?id=${encodeURIComponent(id)}`,
        {
          method: "DELETE",
        }
      );
      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (!response.ok || payload.ok === false) {
        notify("error", payload.error || "Unable to delete enquiry.");
        return;
      }
      setEnquiries((prev) => prev.filter((item) => item.id !== id));
      setConfirmDeleteEnquiryId(null);
      notify("success", "Enquiry deleted permanently.");
      router.refresh();
    } catch {
      notify("error", "Network error while deleting enquiry.");
    } finally {
      setBusyEnquiryId(null);
    }
  }

  /* ------------------------------------------------------------------------ */
  /* Admin Users & Security Helpers                                           */
  /* ------------------------------------------------------------------------ */

  const loadAdmins = useCallback(async () => {
    setIsLoadingAdmins(true);
    try {
      const response = await fetch("/api/admin/admins", {
        method: "GET",
        cache: "no-store",
      });
      const payload = (await response.json().catch(() => ({}))) as
        | AdminUserRecord[]
        | {
            ok?: boolean;
            admins?: AdminUserRecord[];
            users?: AdminUserRecord[];
            data?: AdminUserRecord[];
          };
      if (response.ok) {
        const list = Array.isArray(payload)
          ? payload
          : payload.admins || payload.users || payload.data;
        if (Array.isArray(list)) {
          setAdmins(list);
        }
      }
    } finally {
      setIsLoadingAdmins(false);
    }
  }, []);

  useEffect(() => {
    if (activeTab === "seo_system") {
      loadAdmins();
    }
  }, [activeTab, loadAdmins]);

  async function handlePasswordChange(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (newPassword.length < 8) {
      notify("error", "New password must be at least 8 characters long.");
      return;
    }
    if (newPassword !== confirmPassword) {
      notify("error", "Password confirmation does not match.");
      return;
    }

    setIsUpdatingPassword(true);
    try {
      const response = await fetch("/api/admin/password", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ newPassword }),
      });
      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
        message?: string;
      };

      if (!response.ok || payload.ok === false) {
        notify("error", payload.error || "Could not update owner password.");
        return;
      }

      setNewPassword("");
      setConfirmPassword("");
      notify(
        "success",
        payload.message || "Owner password updated cleanly."
      );
    } catch {
      notify("error", "Network error while updating password.");
    } finally {
      setIsUpdatingPassword(false);
    }
  }

  async function handleAddAdmin(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const email = newAdminEmail.trim().toLowerCase();
    if (!email || !email.includes("@")) {
      notify("error", "Please enter a valid email address for the admin user.");
      return;
    }

    setIsAddingAdmin(true);
    try {
      const response = await fetch("/api/admin/admins", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ email, role: newAdminRole }),
      });
      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        admin?: AdminUserRecord;
        admins?: AdminUserRecord[];
        error?: string;
      };

      if (!response.ok || payload.ok === false) {
        notify("error", payload.error || "Could not add administrator.");
        return;
      }

      setNewAdminEmail("");
      if (Array.isArray(payload.admins)) {
        setAdmins(payload.admins);
      } else if (payload.admin) {
        setAdmins((prev) => [...prev, payload.admin!]);
      } else {
        await loadAdmins();
      }
      notify("success", `Added ${email} (${newAdminRole}) to admin access.`);
    } catch {
      notify("error", "Network error while adding administrator.");
    } finally {
      setIsAddingAdmin(false);
    }
  }

  async function handleDeleteAdmin(id: string) {
    try {
      const response = await fetch(
        `/api/admin/admins?id=${encodeURIComponent(id)}`,
        {
          method: "DELETE",
        }
      );
      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        error?: string;
      };
      if (!response.ok || payload.ok === false) {
        notify("error", payload.error || "Could not remove administrator.");
        return;
      }
      setAdmins((prev) => prev.filter((item) => item.id !== id));
      setConfirmDeleteAdminId(null);
      notify("success", "Administrator access entry removed.");
    } catch {
      notify("error", "Network error while removing administrator.");
    }
  }

  /* ------------------------------------------------------------------------ */
  /* JSON Backup Restore                                                      */
  /* ------------------------------------------------------------------------ */

  async function handleRestoreFile(event: React.ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsRestoringBackup(true);
    try {
      const text = await file.text();
      const parsed = JSON.parse(text) as FullSiteBackup;

      if (!parsed || typeof parsed !== "object" || !parsed.brand || !parsed.pages) {
        notify(
          "error",
          "Invalid backup file. Please select a valid Webnova FullSiteBackup JSON export."
        );
        return;
      }

      const response = await fetch("/api/admin/backup", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(parsed),
      });
      const payload = (await response.json().catch(() => ({}))) as {
        ok?: boolean;
        content?: SiteContentBundle;
        error?: string;
      };

      if (!response.ok || payload.ok === false) {
        notify("error", payload.error || "Backup restore failed.");
        return;
      }

      applyBundleToState(payload.content || parsed);
      if (Array.isArray(parsed.enquiries)) {
        setEnquiries(parsed.enquiries);
      } else {
        await refreshEnquiries();
      }
      setServicesDirty(false);
      setPortfolioDirty(false);
      setProcessDirty(false);
      setFaqsDirty(false);
      notify("success", "Full site backup restored cleanly!");
      router.refresh();
    } catch {
      notify(
        "error",
        "Could not parse or restore JSON backup file. Ensure the JSON file is unmodified."
      );
    } finally {
      setIsRestoringBackup(false);
      if (restoreInputRef.current) {
        restoreInputRef.current.value = "";
      }
    }
  }

  /* ------------------------------------------------------------------------ */
  /* Services List Operations                                                 */
  /* ------------------------------------------------------------------------ */

  function openNewServiceEditor() {
    setServiceIsNew(true);
    setServiceDraft({
      id: `srv-${Date.now()}`,
      slug: "",
      orderIndex: services.length + 1,
      isVisible: true,
      title: "",
      shortSummary: "",
      fullDescription: "",
      pastelBg: PASTEL_OPTIONS[services.length % PASTEL_OPTIONS.length].value,
      stickerText: "Core Capability",
      deliverablesText:
        "Custom responsive layout, Owner CMS editing, Technical SEO setup",
      tagsText: "Responsive UI, Editable CMS",
      imageUrl: "",
      visualTheme: "custom",
    });
  }

  function openEditServiceEditor(item: ServiceItem) {
    setServiceIsNew(false);
    setServiceDraft({
      ...item,
      deliverablesText: joinCommaList(item.deliverables),
      tagsText: joinCommaList(item.tags),
    });
  }

  async function commitServiceDraft(saveImmediately: boolean) {
    if (!serviceDraft) return;
    if (!serviceDraft.title.trim()) {
      notify("error", "Please enter a Service Title.");
      return;
    }

    const built: ServiceItem = {
      id: serviceDraft.id,
      slug: serviceDraft.slug.trim() || slugify(serviceDraft.title),
      orderIndex: serviceDraft.orderIndex,
      isVisible: serviceDraft.isVisible,
      title: serviceDraft.title.trim(),
      shortSummary: serviceDraft.shortSummary.trim(),
      fullDescription: serviceDraft.fullDescription.trim(),
      pastelBg: serviceDraft.pastelBg,
      stickerText: serviceDraft.stickerText.trim() || "Service",
      deliverables: splitCommaList(serviceDraft.deliverablesText),
      tags: splitCommaList(serviceDraft.tagsText),
      imageUrl: serviceDraft.imageUrl.trim(),
      visualTheme: serviceDraft.visualTheme,
    };

    const nextList = normalizeOrder(
      serviceIsNew
        ? [...services, built]
        : services.map((s) => (s.id === built.id ? built : s))
    );

    setServices(nextList);
    setServiceDraft(null);
    setServiceIsNew(false);

    if (saveImmediately) {
      const ok = await saveCmsSection("services", nextList, "Services");
      if (ok) setServicesDirty(false);
    } else {
      setServicesDirty(true);
    }
  }

  function moveService(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= services.length) return;
    const copy = [...services];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    setServices(normalizeOrder(copy));
    setServicesDirty(true);
  }

  function toggleServiceVisibility(id: string) {
    setServices((prev) =>
      prev.map((s) => (s.id === id ? { ...s, isVisible: !s.isVisible } : s))
    );
    setServicesDirty(true);
  }

  function removeService(id: string) {
    setServices((prev) => normalizeOrder(prev.filter((s) => s.id !== id)));
    setConfirmDeleteServiceId(null);
    if (serviceDraft?.id === id) setServiceDraft(null);
    setServicesDirty(true);
  }

  /* ------------------------------------------------------------------------ */
  /* Portfolio Concepts Operations                                            */
  /* ------------------------------------------------------------------------ */

  function openNewPortfolioEditor() {
    setPortfolioIsNew(true);
    setPortfolioDraft({
      id: `port-${Date.now()}`,
      slug: "",
      orderIndex: portfolio.length + 1,
      isVisible: true,
      title: "",
      category: "Business Website",
      demoBadge: MANDATORY_DEMO_BADGE,
      pastelBg: PASTEL_OPTIONS[portfolio.length % PASTEL_OPTIONS.length].value,
      summary: "",
      challenge: "",
      solution: "",
      deliverablesText:
        "Responsive Layout Concept, Structured Enquiry Flow, Semantic SEO Architecture",
      architectureNote:
        "Fictional studio demonstration concept — no real client affiliation.",
      imageUrl: "",
    });
  }

  function openEditPortfolioEditor(item: PortfolioItem) {
    setPortfolioIsNew(false);
    setPortfolioDraft({
      ...item,
      demoBadge: item.demoBadge || MANDATORY_DEMO_BADGE,
      deliverablesText: joinCommaList(item.deliverables),
    });
  }

  async function commitPortfolioDraft(saveImmediately: boolean) {
    if (!portfolioDraft) return;
    if (!portfolioDraft.title.trim()) {
      notify("error", "Please enter a Concept Title.");
      return;
    }

    const built: PortfolioItem = {
      id: portfolioDraft.id,
      slug: portfolioDraft.slug.trim() || slugify(portfolioDraft.title),
      orderIndex: portfolioDraft.orderIndex,
      isVisible: portfolioDraft.isVisible,
      title: portfolioDraft.title.trim(),
      category: portfolioDraft.category,
      demoBadge: portfolioDraft.demoBadge.trim() || MANDATORY_DEMO_BADGE,
      pastelBg: portfolioDraft.pastelBg,
      summary: portfolioDraft.summary.trim(),
      challenge: portfolioDraft.challenge.trim(),
      solution: portfolioDraft.solution.trim(),
      deliverables: splitCommaList(portfolioDraft.deliverablesText),
      architectureNote:
        portfolioDraft.architectureNote.trim() ||
        "Fictional studio concept created for portfolio demonstration.",
      imageUrl: portfolioDraft.imageUrl.trim(),
    };

    const nextList = normalizeOrder(
      portfolioIsNew
        ? [...portfolio, built]
        : portfolio.map((p) => (p.id === built.id ? built : p))
    );

    setPortfolio(nextList);
    setPortfolioDraft(null);
    setPortfolioIsNew(false);

    if (saveImmediately) {
      const ok = await saveCmsSection(
        "portfolio",
        nextList,
        "Portfolio Concepts"
      );
      if (ok) setPortfolioDirty(false);
    } else {
      setPortfolioDirty(true);
    }
  }

  function movePortfolio(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= portfolio.length) return;
    const copy = [...portfolio];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    setPortfolio(normalizeOrder(copy));
    setPortfolioDirty(true);
  }

  function togglePortfolioVisibility(id: string) {
    setPortfolio((prev) =>
      prev.map((p) => (p.id === id ? { ...p, isVisible: !p.isVisible } : p))
    );
    setPortfolioDirty(true);
  }

  function removePortfolio(id: string) {
    setPortfolio((prev) => normalizeOrder(prev.filter((p) => p.id !== id)));
    setConfirmDeletePortfolioId(null);
    if (portfolioDraft?.id === id) setPortfolioDraft(null);
    setPortfolioDirty(true);
  }

  /* ------------------------------------------------------------------------ */
  /* Process Steps & FAQ Operations                                           */
  /* ------------------------------------------------------------------------ */

  function openNewProcessEditor() {
    const nextNum = String(processSteps.length + 1).padStart(2, "0");
    setProcessIsNew(true);
    setProcessDraft({
      id: `proc-${Date.now()}`,
      stepNumber: nextNum,
      phasePill: `Stage ${processSteps.length + 1} · Milestone`,
      pastelBg:
        PASTEL_OPTIONS[processSteps.length % PASTEL_OPTIONS.length].value,
      orderIndex: processSteps.length + 1,
      isVisible: true,
      title: "",
      description: "",
      checklistText: "Structured deliverable review, Owner verification check",
      stageHeadline: "Milestone Architecture",
      stageMetricLabel: "Verified Step",
      stageHighlightsText: "Responsive Grid, Clean Handover",
    });
  }

  function openEditProcessEditor(item: ProcessStep) {
    setProcessIsNew(false);
    setProcessDraft({
      ...item,
      checklistText: joinCommaList(item.checklist),
      stageHighlightsText: joinCommaList(item.stageHighlights),
    });
  }

  async function commitProcessDraft(saveImmediately: boolean) {
    if (!processDraft) return;
    if (!processDraft.title.trim()) {
      notify("error", "Please enter a Process Step Title.");
      return;
    }

    const built: ProcessStep = {
      id: processDraft.id,
      stepNumber:
        processDraft.stepNumber.trim() ||
        String(processDraft.orderIndex).padStart(2, "0"),
      phasePill: processDraft.phasePill.trim() || "Process Stage",
      pastelBg: processDraft.pastelBg,
      orderIndex: processDraft.orderIndex,
      isVisible: processDraft.isVisible,
      title: processDraft.title.trim(),
      description: processDraft.description.trim(),
      checklist: splitCommaList(processDraft.checklistText),
      stageHeadline:
        processDraft.stageHeadline.trim() || processDraft.title.trim(),
      stageMetricLabel:
        processDraft.stageMetricLabel.trim() || "Structured Delivery",
      stageHighlights: splitCommaList(processDraft.stageHighlightsText),
    };

    const nextList = normalizeOrder(
      processIsNew
        ? [...processSteps, built]
        : processSteps.map((step) => (step.id === built.id ? built : step))
    );

    setProcessSteps(nextList);
    setProcessDraft(null);
    setProcessIsNew(false);

    if (saveImmediately) {
      const ok = await saveCmsSection(
        "processSteps",
        nextList,
        "Process Steps"
      );
      if (ok) setProcessDirty(false);
    } else {
      setProcessDirty(true);
    }
  }

  function moveProcessStep(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= processSteps.length) return;
    const copy = [...processSteps];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    setProcessSteps(normalizeOrder(copy));
    setProcessDirty(true);
  }

  function toggleProcessVisibility(id: string) {
    setProcessSteps((prev) =>
      prev.map((step) =>
        step.id === id ? { ...step, isVisible: !step.isVisible } : step
      )
    );
    setProcessDirty(true);
  }

  function removeProcessStep(id: string) {
    setProcessSteps((prev) =>
      normalizeOrder(prev.filter((step) => step.id !== id))
    );
    setConfirmDeleteProcessId(null);
    if (processDraft?.id === id) setProcessDraft(null);
    setProcessDirty(true);
  }

  function openNewFaqEditor() {
    setFaqIsNew(true);
    setFaqDraft({
      id: `faq-${Date.now()}`,
      orderIndex: faqs.length + 1,
      isVisible: true,
      category: "General",
      question: "",
      answer: "",
    });
  }

  function openEditFaqEditor(item: FaqItem) {
    setFaqIsNew(false);
    setFaqDraft({ ...item });
  }

  async function commitFaqDraft(saveImmediately: boolean) {
    if (!faqDraft) return;
    if (!faqDraft.question.trim() || !faqDraft.answer.trim()) {
      notify("error", "Please enter both the FAQ question and answer.");
      return;
    }

    const built: FaqItem = {
      ...faqDraft,
      category: faqDraft.category.trim() || "General",
      question: faqDraft.question.trim(),
      answer: faqDraft.answer.trim(),
    };

    const nextList = normalizeOrder(
      faqIsNew
        ? [...faqs, built]
        : faqs.map((item) => (item.id === built.id ? built : item))
    );

    setFaqs(nextList);
    setFaqDraft(null);
    setFaqIsNew(false);

    if (saveImmediately) {
      const ok = await saveCmsSection("faqs", nextList, "FAQ Entries");
      if (ok) setFaqsDirty(false);
    } else {
      setFaqsDirty(true);
    }
  }

  function moveFaq(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= faqs.length) return;
    const copy = [...faqs];
    const [moved] = copy.splice(index, 1);
    copy.splice(target, 0, moved);
    setFaqs(normalizeOrder(copy));
    setFaqsDirty(true);
  }

  function toggleFaqVisibility(id: string) {
    setFaqs((prev) =>
      prev.map((item) =>
        item.id === id ? { ...item, isVisible: !item.isVisible } : item
      )
    );
    setFaqsDirty(true);
  }

  function removeFaq(id: string) {
    setFaqs((prev) => normalizeOrder(prev.filter((item) => item.id !== id)));
    setConfirmDeleteFaqId(null);
    if (faqDraft?.id === id) setFaqDraft(null);
    setFaqsDirty(true);
  }

  /* ------------------------------------------------------------------------ */
  /* SEO Override Updater                                                     */
  /* ------------------------------------------------------------------------ */

  function updateSeoOverride(
    pageKey: keyof SeoSettings["pageOverrides"],
    field: keyof PageSeoOverride,
    val: string
  ) {
    setSeo((prev) => {
      const existing = prev.pageOverrides[pageKey] || {
        title: "",
        description: "",
      };
      return {
        ...prev,
        pageOverrides: {
          ...prev.pageOverrides,
          [pageKey]: {
            ...existing,
            [field]: val,
          },
        },
      };
    });
  }

  /* ------------------------------------------------------------------------ */
  /* Navigation Tabs Definition                                               */
  /* ------------------------------------------------------------------------ */

  const navTabs: {
    id: AdminTabId;
    label: string;
    shortDesc: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string | number;
    badgeHighlight?: boolean;
  }[] = [
    {
      id: "brand",
      label: "Brand Identity",
      shortDesc: "Name, logo, coral accent",
      icon: Palette,
    },
    {
      id: "pages",
      label: "Page Content",
      shortDesc: "Hero, About, CTA & Privacy",
      icon: FileText,
    },
    {
      id: "services",
      label: "Services Manager",
      shortDesc: "Cards, deliverables & order",
      icon: Briefcase,
      badge: services.length,
    },
    {
      id: "portfolio",
      label: "Portfolio Concepts",
      shortDesc: "Demo showcase & badges",
      icon: FolderKanban,
      badge: portfolio.length,
    },
    {
      id: "process_faq",
      label: "Process & FAQ",
      shortDesc: "4 stages & common Q&A",
      icon: Layers,
    },
    {
      id: "contact",
      label: "Contact Details",
      shortDesc: "Channels & demo notices",
      icon: Phone,
    },
    {
      id: "enquiries",
      label: "Enquiries Inbox",
      shortDesc: "Leads, statuses & CSV",
      icon: Inbox,
      badge: newEnquiriesCount > 0 ? `${newEnquiriesCount} new` : enquiries.length,
      badgeHighlight: newEnquiriesCount > 0,
    },
    {
      id: "seo_system",
      label: "SEO, Backups & Admin",
      shortDesc: "Metadata, JSON & access",
      icon: Globe,
    },
  ];

  const inputClass =
    "w-full rounded-2xl border border-[#141414]/15 bg-[#FAF8F4] px-4 py-2.5 text-sm text-[#141414] placeholder:text-[#8C877E] transition-colors focus:border-[#FF5A36] focus:bg-white focus:outline-none";
  const textareaClass =
    "w-full rounded-2xl border border-[#141414]/15 bg-[#FAF8F4] px-4 py-3 text-sm text-[#141414] placeholder:text-[#8C877E] leading-relaxed transition-colors focus:border-[#FF5A36] focus:bg-white focus:outline-none";

  return (
    <div className="min-h-screen bg-[#FAF8F4] text-[#141414]">
      {/* Sticky Top Header */}
      <header className="sticky top-0 z-40 border-b border-[#141414]/10 bg-[#FAF8F4]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-3.5 py-1.5 text-sm font-display font-extrabold tracking-tight text-[#FAF8F4]">
              <span
                className="h-2.5 w-2.5 rounded-full bg-[#FF5A36]"
                aria-hidden="true"
              />
              <span>{brand.officialName || "Webnova Aura Enterprises"}</span>
            </span>

            <span className="inline-flex items-center rounded-full bg-[#FFE27A] px-3 py-1 text-xs font-bold text-[#141414]">
              Owner Control Panel
            </span>

            <span
              className={`hidden sm:inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold text-[#141414] ${
                storageMode === "supabase" ? "bg-[#CDEFD9]" : "bg-[#CFE3FF]"
              }`}
            >
              {storageMode === "supabase" ? (
                <>
                  <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Supabase Cloud + RLS</span>
                </>
              ) : (
                <>
                  <KeyRound className="h-3.5 w-3.5" aria-hidden="true" />
                  <span>Local Sandbox DB</span>
                </>
              )}
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#141414]/15 bg-white px-4 py-2 text-xs sm:text-sm font-bold text-[#141414] shadow-sm transition-colors hover:border-[#FF5A36] hover:text-[#FF5A36]"
            >
              <span>View Live Site ↗</span>
              <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            </a>

            <span
              title={sessionEmail}
              className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-[#141414]/10 bg-white/80 px-3.5 py-2 text-xs font-semibold text-[#4A4640] max-w-[230px] truncate"
            >
              <span
                className="h-2 w-2 rounded-full bg-[#22A06B] shrink-0"
                aria-hidden="true"
              />
              <span className="truncate">{sessionEmail}</span>
            </span>

            <button
              type="button"
              onClick={handleLogout}
              disabled={isLoggingOut}
              className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-4 py-2 text-xs sm:text-sm font-bold text-[#FAF8F4] transition-colors hover:bg-[#FF5A36] hover:text-white disabled:opacity-60"
            >
              {isLoggingOut ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
              ) : (
                <LogOut className="h-3.5 w-3.5" aria-hidden="true" />
              )}
              <span>Log Out</span>
            </button>
          </div>
        </div>

        {/* Instant Save Toast Banner */}
        {toast && (
          <div className="mx-auto max-w-7xl px-4 pb-3 sm:px-6 lg:px-8">
            <div
              role={toast.type === "error" ? "alert" : "status"}
              aria-live="polite"
              className={`flex items-center justify-between gap-3 rounded-2xl border px-4 py-3 text-sm font-semibold shadow-sm ${
                toast.type === "success"
                  ? "border-[#141414]/15 bg-[#CDEFD9] text-[#141414]"
                  : "border-[#FF5A36]/40 bg-[#FFF2EE] text-[#8F2009]"
              }`}
            >
              <div className="flex items-center gap-2.5">
                {toast.type === "success" ? (
                  <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                ) : (
                  <AlertCircle
                    className="h-4 w-4 shrink-0 text-[#FF5A36]"
                    aria-hidden="true"
                  />
                )}
                <span>{toast.text}</span>
              </div>
              <button
                type="button"
                onClick={() => setToast(null)}
                aria-label="Dismiss notification"
                className="rounded-lg p-1 hover:bg-[#141414]/10"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        )}
      </header>

      {/* Main Responsive Workspace */}
      <main
        id="main-content"
        className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[270px_minmax(0,1fr)] lg:items-start">
          {/* Left Desktop Pill Sidebar / Mobile Scrollable Top Nav */}
          <aside className="lg:sticky lg:top-24">
            {/* Mobile Horizontal Pill Bar */}
            <nav
              aria-label="Owner Control Panel Sections"
              className="flex gap-2 overflow-x-auto pb-2 lg:hidden"
            >
              {navTabs.map((tab) => {
                const Icon = tab.icon;
                const isActive = activeTab === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveTab(tab.id)}
                    aria-current={isActive ? "page" : undefined}
                    className={`inline-flex shrink-0 items-center gap-2 rounded-full px-4 py-2.5 text-xs font-bold transition-all border ${
                      isActive
                        ? "border-[#141414] bg-[#141414] text-[#FAF8F4] shadow-badge"
                        : "border-[#141414]/10 bg-white text-[#141414] hover:border-[#FF5A36]"
                    }`}
                  >
                    <Icon className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>{tab.label}</span>
                    {tab.badge !== undefined && (
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${
                          tab.badgeHighlight
                            ? "bg-[#FF5A36] text-white"
                            : isActive
                            ? "bg-white/20 text-white"
                            : "bg-[#FAF8F4] text-[#141414]"
                        }`}
                      >
                        {tab.badge}
                      </span>
                    )}
                  </button>
                );
              })}
            </nav>

            {/* Desktop Card Navigation */}
            <div className="hidden lg:block rounded-[28px] border border-[#141414]/10 bg-white p-3.5 shadow-card">
              <div className="px-3 py-2 mb-1">
                <p className="text-[11px] font-bold uppercase tracking-wider text-[#8C877E]">
                  Site Controls · 8 Sections
                </p>
                <p className="mt-0.5 text-xs text-[#4A4640] truncate">
                  Signed in: <strong className="text-[#141414]">{sessionEmail}</strong>
                </p>
              </div>

              <nav
                aria-label="Owner Control Panel Desktop Navigation"
                className="space-y-1"
              >
                {navTabs.map((tab) => {
                  const Icon = tab.icon;
                  const isActive = activeTab === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => setActiveTab(tab.id)}
                      aria-current={isActive ? "page" : undefined}
                      className={`w-full flex items-center justify-between gap-2.5 rounded-2xl px-3.5 py-2.5 text-left transition-all ${
                        isActive
                          ? "bg-[#141414] text-[#FAF8F4] shadow-sm"
                          : "text-[#141414] hover:bg-[#FAF8F4]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-xl ${
                            isActive
                              ? "bg-[#FF5A36] text-white"
                              : "bg-[#FAF8F4] text-[#141414]"
                          }`}
                        >
                          <Icon className="h-4 w-4" aria-hidden="true" />
                        </span>
                        <div className="min-w-0">
                          <div className="text-sm font-bold truncate">
                            {tab.label}
                          </div>
                          <div
                            className={`text-[11px] truncate ${
                              isActive ? "text-[#FAF8F4]/75" : "text-[#8C877E]"
                            }`}
                          >
                            {tab.shortDesc}
                          </div>
                        </div>
                      </div>

                      {tab.badge !== undefined && (
                        <span
                          className={`shrink-0 rounded-full px-2.5 py-0.5 text-[11px] font-extrabold ${
                            tab.badgeHighlight
                              ? "bg-[#FF5A36] text-white"
                              : isActive
                              ? "bg-white/15 text-[#FAF8F4]"
                              : "bg-[#FAF8F4] text-[#4A4640]"
                          }`}
                        >
                          {tab.badge}
                        </span>
                      )}
                    </button>
                  );
                })}
              </nav>

              <div className="mt-4 rounded-2xl bg-[#FAF8F4] p-3 text-xs text-[#4A4640]">
                <div className="font-bold text-[#141414]">Last Published</div>
                <div className="mt-0.5">{formatDateTime(lastUpdatedAt)}</div>
              </div>
            </div>
          </aside>

          {/* Right Content Stage */}
          <div className="min-w-0 space-y-6">
            {/* ============================================================== */}
            {/* TAB 1: BRAND IDENTITY                                          */}
            {/* ============================================================== */}
            {activeTab === "brand" && (
              <section
                aria-labelledby="tab-heading-brand"
                className="space-y-6"
              >
                <div className="rounded-[28px] border border-[#141414]/10 bg-white p-6 sm:p-8 shadow-card">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#141414]/10 pb-6">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE27A] px-3 py-1 text-xs font-bold text-[#141414]">
                        <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
                        1 · Brand Identity
                      </span>
                      <h1
                        id="tab-heading-brand"
                        className="mt-2.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141414]"
                      >
                        Studio Name, Accent Palette & Logos
                      </h1>
                      <p className="mt-1 text-sm text-[#4A4640]">
                        Update your official business name, hero wordmark, primary
                        coral accent color, logo, favicon, and footer copyright.
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={savingSection === "brand"}
                      onClick={() =>
                        saveCmsSection("brand", brand, "Brand Identity")
                      }
                      className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-6 py-3 text-sm font-bold text-white shadow-badge transition-colors hover:bg-[#141414] disabled:opacity-60"
                    >
                      {savingSection === "brand" ? (
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                      ) : (
                        <Save className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span>Save Brand Identity</span>
                    </button>
                  </div>

                  <div className="mt-6 grid grid-cols-1 gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="brand-official-name"
                        className="block text-sm font-bold text-[#141414] mb-1.5"
                      >
                        Official Business Name
                      </label>
                      <input
                        id="brand-official-name"
                        type="text"
                        value={brand.officialName}
                        onChange={(e) =>
                          setBrand({ ...brand, officialName: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="brand-hero-wordmark"
                        className="block text-sm font-bold text-[#141414] mb-1.5"
                      >
                        Hero Display Wordmark
                      </label>
                      <input
                        id="brand-hero-wordmark"
                        type="text"
                        value={brand.heroWordmark}
                        onChange={(e) =>
                          setBrand({ ...brand, heroWordmark: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="brand-tagline"
                        className="block text-sm font-bold text-[#141414] mb-1.5"
                      >
                        Brand Tagline
                      </label>
                      <textarea
                        id="brand-tagline"
                        rows={2}
                        value={brand.tagline}
                        onChange={(e) =>
                          setBrand({ ...brand, tagline: e.target.value })
                        }
                        className={textareaClass}
                      />
                    </div>

                    {/* Primary Accent Color Picker + Hex Input */}
                    <div>
                      <label
                        htmlFor="brand-accent-hex"
                        className="block text-sm font-bold text-[#141414] mb-1.5"
                      >
                        Primary Accent Color
                      </label>
                      <div className="flex items-center gap-2.5">
                        <input
                          id="brand-accent-picker"
                          aria-label="Pick primary accent color"
                          type="color"
                          value={
                            /^#[0-9A-Fa-f]{6}$/.test(brand.accentColor)
                              ? brand.accentColor
                              : "#FF5A36"
                          }
                          onChange={(e) =>
                            setBrand({
                              ...brand,
                              accentColor: e.target.value.toUpperCase(),
                            })
                          }
                          className="h-11 w-14 cursor-pointer rounded-xl border border-[#141414]/15 bg-white p-1"
                        />
                        <input
                          id="brand-accent-hex"
                          type="text"
                          value={brand.accentColor}
                          onChange={(e) =>
                            setBrand({ ...brand, accentColor: e.target.value })
                          }
                          placeholder="#FF5A36"
                          className={`${inputClass} font-mono`}
                        />
                      </div>
                      <div className="mt-2 flex flex-wrap items-center gap-1.5">
                        <span className="text-[11px] font-semibold text-[#8C877E]">
                          Presets:
                        </span>
                        {["#FF5A36", "#E04826", "#141414", "#1D4ED8", "#0F766E"].map(
                          (preset) => (
                            <button
                              key={preset}
                              type="button"
                              onClick={() =>
                                setBrand({ ...brand, accentColor: preset })
                              }
                              className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-2.5 py-0.5 text-[11px] font-mono font-semibold hover:border-[#141414]"
                            >
                              <span
                                className="h-2.5 w-2.5 rounded-full"
                                style={{ backgroundColor: preset }}
                              />
                              {preset}
                            </button>
                          )
                        )}
                      </div>
                    </div>

                    <div>
                      <label
                        htmlFor="brand-nav-cta"
                        className="block text-sm font-bold text-[#141414] mb-1.5"
                      >
                        Top Navigation CTA Button Label
                      </label>
                      <input
                        id="brand-nav-cta"
                        type="text"
                        value={brand.navCtaLabel}
                        onChange={(e) =>
                          setBrand({ ...brand, navCtaLabel: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="brand-copyright"
                        className="block text-sm font-bold text-[#141414] mb-1.5"
                      >
                        Footer Copyright & Demonstration Line
                      </label>
                      <input
                        id="brand-copyright"
                        type="text"
                        value={brand.copyrightText}
                        onChange={(e) =>
                          setBrand({ ...brand, copyrightText: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div className="sm:col-span-2 border-t border-[#141414]/10 pt-5">
                      <AssetUploadField
                        id="brand-logo-url"
                        label="Brand Logo (Optional Image or SVG)"
                        helperText="Paste a direct URL or upload a PNG/SVG/WebP logo file. Leave empty to display the clean typographic brand mark."
                        value={brand.logoUrl}
                        onChange={(logoUrl) => setBrand({ ...brand, logoUrl })}
                        onNotify={notify}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <AssetUploadField
                        id="brand-favicon-url"
                        label="Browser Favicon URL"
                        helperText="Paste a direct URL or upload an SVG/ICO/PNG icon. Defaults to /favicon.svg when empty."
                        value={brand.faviconUrl}
                        onChange={(faviconUrl) =>
                          setBrand({ ...brand, faviconUrl })
                        }
                        onNotify={notify}
                      />
                    </div>
                  </div>

                  {/* Live Brand Strip Preview */}
                  <div className="mt-7 rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] p-4 sm:p-5">
                    <div className="text-xs font-bold uppercase tracking-wider text-[#8C877E] mb-3">
                      Live Header Preview
                    </div>
                    <div className="flex flex-wrap items-center justify-between gap-3 rounded-full border border-[#141414]/10 bg-white px-5 py-3 shadow-sm">
                      <div className="flex items-center gap-2.5">
                        {brand.logoUrl ? (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img
                            src={brand.logoUrl}
                            alt={brand.officialName}
                            className="h-7 w-auto object-contain"
                          />
                        ) : (
                          <span
                            className="h-3 w-3 rounded-full"
                            style={{
                              backgroundColor: brand.accentColor || "#FF5A36",
                            }}
                          />
                        )}
                        <span className="font-display font-extrabold text-base text-[#141414]">
                          {brand.officialName || "Webnova Aura Enterprises"}
                        </span>
                      </div>
                      <span
                        className="rounded-full px-4 py-1.5 text-xs font-bold text-white"
                        style={{
                          backgroundColor: brand.accentColor || "#FF5A36",
                        }}
                      >
                        {brand.navCtaLabel || "Start a Project"}
                      </span>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* ============================================================== */}
            {/* TAB 2: PAGE CONTENT                                            */}
            {/* ============================================================== */}
            {activeTab === "pages" && (
              <section
                aria-labelledby="tab-heading-pages"
                className="space-y-6"
              >
                {/* Header Card */}
                <div className="rounded-[28px] border border-[#141414]/10 bg-white p-6 sm:p-8 shadow-card">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CFE3FF] px-3 py-1 text-xs font-bold text-[#141414]">
                        <FileText className="h-3.5 w-3.5" aria-hidden="true" />
                        2 · Page Content
                      </span>
                      <h1
                        id="tab-heading-pages"
                        className="mt-2.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141414]"
                      >
                        Headings, Copy Blocks, CTA & Privacy Notice
                      </h1>
                      <p className="mt-1 text-sm text-[#4A4640]">
                        Edit every public page section in grouped, plain-English
                        cards—no HTML or code required.
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={savingSection === "pages"}
                      onClick={() =>
                        saveCmsSection("pages", pages, "Page Content")
                      }
                      className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-6 py-3 text-sm font-bold text-white shadow-badge transition-colors hover:bg-[#141414] disabled:opacity-60"
                    >
                      {savingSection === "pages" ? (
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                      ) : (
                        <Save className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span>Save Page Content</span>
                    </button>
                  </div>
                </div>

                {/* Group 1: Hero Section */}
                <div className="rounded-[28px] border border-[#141414]/10 bg-white p-6 sm:p-7 shadow-card space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#FFE27A] px-3 py-0.5 text-xs font-bold">
                      Hero Banner
                    </span>
                    <h2 className="font-display text-lg font-extrabold">
                      Homepage Hero Copy & Buttons
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="pages-hero-eyebrow"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Hero Eyebrow Pill
                      </label>
                      <input
                        id="pages-hero-eyebrow"
                        type="text"
                        value={pages.heroEyebrow}
                        onChange={(e) =>
                          setPages({ ...pages, heroEyebrow: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="pages-hero-intro"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Hero Intro Paragraph
                      </label>
                      <textarea
                        id="pages-hero-intro"
                        rows={3}
                        value={pages.heroIntro}
                        onChange={(e) =>
                          setPages({ ...pages, heroIntro: e.target.value })
                        }
                        className={textareaClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="pages-hero-primary-cta"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Primary Hero Button Label
                      </label>
                      <input
                        id="pages-hero-primary-cta"
                        type="text"
                        value={pages.heroPrimaryCtaLabel}
                        onChange={(e) =>
                          setPages({
                            ...pages,
                            heroPrimaryCtaLabel: e.target.value,
                          })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="pages-hero-secondary-cta"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Secondary Hero Button Label
                      </label>
                      <input
                        id="pages-hero-secondary-cta"
                        type="text"
                        value={pages.heroSecondaryCtaLabel}
                        onChange={(e) =>
                          setPages({
                            ...pages,
                            heroSecondaryCtaLabel: e.target.value,
                          })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="pages-hero-drag-hint"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Interactive Ribbon Hint
                      </label>
                      <input
                        id="pages-hero-drag-hint"
                        type="text"
                        value={pages.heroDragHint}
                        onChange={(e) =>
                          setPages({ ...pages, heroDragHint: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="pages-hero-scroll-label"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Scroll Cue Label
                      </label>
                      <input
                        id="pages-hero-scroll-label"
                        type="text"
                        value={pages.heroScrollLabel}
                        onChange={(e) =>
                          setPages({ ...pages, heroScrollLabel: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                  </div>
                </div>

                {/* Group 2: About Section */}
                <div className="rounded-[28px] border border-[#141414]/10 bg-white p-6 sm:p-7 shadow-card space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#CFE3FF] px-3 py-0.5 text-xs font-bold">
                      About Studio
                    </span>
                    <h2 className="font-display text-lg font-extrabold">
                      About Heading, Narrative Paragraphs & Principles
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="pages-about-badge"
                        className="block text-sm font-bold mb-1.5"
                      >
                        About Badge Pill
                      </label>
                      <input
                        id="pages-about-badge"
                        type="text"
                        value={pages.aboutBadge}
                        onChange={(e) =>
                          setPages({ ...pages, aboutBadge: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="pages-about-heading"
                        className="block text-sm font-bold mb-1.5"
                      >
                        About Main Heading
                      </label>
                      <input
                        id="pages-about-heading"
                        type="text"
                        value={pages.aboutHeading}
                        onChange={(e) =>
                          setPages({ ...pages, aboutHeading: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="pages-about-lead"
                        className="block text-sm font-bold mb-1.5"
                      >
                        About Lead Summary
                      </label>
                      <textarea
                        id="pages-about-lead"
                        rows={2}
                        value={pages.aboutLead}
                        onChange={(e) =>
                          setPages({ ...pages, aboutLead: e.target.value })
                        }
                        className={textareaClass}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="pages-about-p1"
                        className="block text-sm font-bold mb-1.5"
                      >
                        About Body Paragraph 1
                      </label>
                      <textarea
                        id="pages-about-p1"
                        rows={3}
                        value={pages.aboutParagraph1}
                        onChange={(e) =>
                          setPages({
                            ...pages,
                            aboutParagraph1: e.target.value,
                          })
                        }
                        className={textareaClass}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="pages-about-p2"
                        className="block text-sm font-bold mb-1.5"
                      >
                        About Body Paragraph 2
                      </label>
                      <textarea
                        id="pages-about-p2"
                        rows={3}
                        value={pages.aboutParagraph2}
                        onChange={(e) =>
                          setPages({
                            ...pages,
                            aboutParagraph2: e.target.value,
                          })
                        }
                        className={textareaClass}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="pages-about-disclaimer"
                        className="block text-sm font-bold mb-1.5"
                      >
                        About Demonstration Disclaimer
                      </label>
                      <textarea
                        id="pages-about-disclaimer"
                        rows={2}
                        value={pages.aboutDemoDisclaimer}
                        onChange={(e) =>
                          setPages({
                            ...pages,
                            aboutDemoDisclaimer: e.target.value,
                          })
                        }
                        className={textareaClass}
                      />
                    </div>
                  </div>

                  {/* Operating Principles Grid */}
                  <div className="border-t border-[#141414]/10 pt-4">
                    <div className="text-sm font-bold mb-3">
                      Studio Operating Principles
                    </div>
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                      {pages.aboutPrinciples.map((principle, idx) => (
                        <div
                          key={idx}
                          className="rounded-2xl border border-[#141414]/10 p-4 space-y-2.5"
                          style={{ backgroundColor: `${principle.pastelBg}45` }}
                        >
                          <label
                            htmlFor={`principle-title-${idx}`}
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640]"
                          >
                            Principle #{idx + 1} Title
                          </label>
                          <input
                            id={`principle-title-${idx}`}
                            type="text"
                            value={principle.title}
                            onChange={(e) => {
                              const next = [...pages.aboutPrinciples];
                              next[idx] = {
                                ...next[idx],
                                title: e.target.value,
                              };
                              setPages({ ...pages, aboutPrinciples: next });
                            }}
                            className="w-full rounded-xl border border-[#141414]/15 bg-white px-3 py-2 text-sm font-bold"
                          />
                          <label
                            htmlFor={`principle-desc-${idx}`}
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640]"
                          >
                            Description
                          </label>
                          <textarea
                            id={`principle-desc-${idx}`}
                            rows={2}
                            value={principle.description}
                            onChange={(e) => {
                              const next = [...pages.aboutPrinciples];
                              next[idx] = {
                                ...next[idx],
                                description: e.target.value,
                              };
                              setPages({ ...pages, aboutPrinciples: next });
                            }}
                            className="w-full rounded-xl border border-[#141414]/15 bg-white px-3 py-2 text-xs leading-relaxed"
                          />
                        </div>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Group 3: Section Headers (Services, Portfolio, Process, FAQ, Contact) */}
                <div className="rounded-[28px] border border-[#141414]/10 bg-white p-6 sm:p-7 shadow-card space-y-6">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#FFD0E4] px-3 py-0.5 text-xs font-bold">
                      Section Headers
                    </span>
                    <h2 className="font-display text-lg font-extrabold">
                      Services, Portfolio, Process, FAQ & Contact Introductions
                    </h2>
                  </div>

                  {/* Services Header */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 border-b border-[#141414]/10 pb-5">
                    <div>
                      <label
                        htmlFor="pages-services-badge"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Services Badge
                      </label>
                      <input
                        id="pages-services-badge"
                        type="text"
                        value={pages.servicesBadge}
                        onChange={(e) =>
                          setPages({ ...pages, servicesBadge: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="pages-services-heading"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Services Heading
                      </label>
                      <input
                        id="pages-services-heading"
                        type="text"
                        value={pages.servicesHeading}
                        onChange={(e) =>
                          setPages({ ...pages, servicesHeading: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label
                        htmlFor="pages-services-subtitle"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Services Subtitle
                      </label>
                      <textarea
                        id="pages-services-subtitle"
                        rows={2}
                        value={pages.servicesSubtitle}
                        onChange={(e) =>
                          setPages({
                            ...pages,
                            servicesSubtitle: e.target.value,
                          })
                        }
                        className={textareaClass}
                      />
                    </div>
                  </div>

                  {/* Portfolio Header */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 border-b border-[#141414]/10 pb-5">
                    <div>
                      <label
                        htmlFor="pages-portfolio-badge"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Portfolio Badge
                      </label>
                      <input
                        id="pages-portfolio-badge"
                        type="text"
                        value={pages.portfolioBadge}
                        onChange={(e) =>
                          setPages({ ...pages, portfolioBadge: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="pages-portfolio-heading"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Portfolio Heading
                      </label>
                      <input
                        id="pages-portfolio-heading"
                        type="text"
                        value={pages.portfolioHeading}
                        onChange={(e) =>
                          setPages({
                            ...pages,
                            portfolioHeading: e.target.value,
                          })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label
                        htmlFor="pages-portfolio-subtitle"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Portfolio Subtitle
                      </label>
                      <textarea
                        id="pages-portfolio-subtitle"
                        rows={2}
                        value={pages.portfolioSubtitle}
                        onChange={(e) =>
                          setPages({
                            ...pages,
                            portfolioSubtitle: e.target.value,
                          })
                        }
                        className={textareaClass}
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label
                        htmlFor="pages-portfolio-disclaimer"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Portfolio Demo Disclaimer Banner
                      </label>
                      <textarea
                        id="pages-portfolio-disclaimer"
                        rows={2}
                        value={pages.portfolioDisclaimer}
                        onChange={(e) =>
                          setPages({
                            ...pages,
                            portfolioDisclaimer: e.target.value,
                          })
                        }
                        className={textareaClass}
                      />
                    </div>
                  </div>

                  {/* Process Header */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 border-b border-[#141414]/10 pb-5">
                    <div>
                      <label
                        htmlFor="pages-process-badge"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Process Badge
                      </label>
                      <input
                        id="pages-process-badge"
                        type="text"
                        value={pages.processBadge}
                        onChange={(e) =>
                          setPages({ ...pages, processBadge: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="pages-process-heading"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Process Heading
                      </label>
                      <input
                        id="pages-process-heading"
                        type="text"
                        value={pages.processHeading}
                        onChange={(e) =>
                          setPages({ ...pages, processHeading: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label
                        htmlFor="pages-process-subtitle"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Process Subtitle
                      </label>
                      <textarea
                        id="pages-process-subtitle"
                        rows={2}
                        value={pages.processSubtitle}
                        onChange={(e) =>
                          setPages({
                            ...pages,
                            processSubtitle: e.target.value,
                          })
                        }
                        className={textareaClass}
                      />
                    </div>
                  </div>

                  {/* FAQ Header */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3 border-b border-[#141414]/10 pb-5">
                    <div>
                      <label
                        htmlFor="pages-faq-badge"
                        className="block text-sm font-bold mb-1.5"
                      >
                        FAQ Badge
                      </label>
                      <input
                        id="pages-faq-badge"
                        type="text"
                        value={pages.faqBadge}
                        onChange={(e) =>
                          setPages({ ...pages, faqBadge: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="pages-faq-heading"
                        className="block text-sm font-bold mb-1.5"
                      >
                        FAQ Heading
                      </label>
                      <input
                        id="pages-faq-heading"
                        type="text"
                        value={pages.faqHeading}
                        onChange={(e) =>
                          setPages({ ...pages, faqHeading: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label
                        htmlFor="pages-faq-subtitle"
                        className="block text-sm font-bold mb-1.5"
                      >
                        FAQ Subtitle
                      </label>
                      <textarea
                        id="pages-faq-subtitle"
                        rows={2}
                        value={pages.faqSubtitle}
                        onChange={(e) =>
                          setPages({ ...pages, faqSubtitle: e.target.value })
                        }
                        className={textareaClass}
                      />
                    </div>
                  </div>

                  {/* Contact Section Header */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                    <div>
                      <label
                        htmlFor="pages-contact-badge"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Contact Badge
                      </label>
                      <input
                        id="pages-contact-badge"
                        type="text"
                        value={pages.contactBadge}
                        onChange={(e) =>
                          setPages({ ...pages, contactBadge: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="pages-contact-heading"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Contact Heading
                      </label>
                      <input
                        id="pages-contact-heading"
                        type="text"
                        value={pages.contactHeading}
                        onChange={(e) =>
                          setPages({ ...pages, contactHeading: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label
                        htmlFor="pages-contact-subtitle"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Contact Subtitle
                      </label>
                      <textarea
                        id="pages-contact-subtitle"
                        rows={2}
                        value={pages.contactSubtitle}
                        onChange={(e) =>
                          setPages({
                            ...pages,
                            contactSubtitle: e.target.value,
                          })
                        }
                        className={textareaClass}
                      />
                    </div>
                    <div className="sm:col-span-3">
                      <label
                        htmlFor="pages-contact-demo-notice"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Contact Placeholder Notice Banner
                      </label>
                      <textarea
                        id="pages-contact-demo-notice"
                        rows={3}
                        value={pages.contactDemoNotice}
                        onChange={(e) =>
                          setPages({
                            ...pages,
                            contactDemoNotice: e.target.value,
                          })
                        }
                        className={textareaClass}
                      />
                    </div>
                  </div>
                </div>

                {/* Group 4: Final Coral CTA & Footer */}
                <div className="rounded-[28px] border border-[#141414]/10 bg-white p-6 sm:p-7 shadow-card space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#FF5A36] px-3 py-0.5 text-xs font-bold text-white">
                      Final Coral CTA
                    </span>
                    <h2 className="font-display text-lg font-extrabold">
                      Closing Call-to-Action Banner & Footer Tagline
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="pages-cta-badge"
                        className="block text-sm font-bold mb-1.5"
                      >
                        CTA Eyebrow Pill
                      </label>
                      <input
                        id="pages-cta-badge"
                        type="text"
                        value={pages.ctaBadge}
                        onChange={(e) =>
                          setPages({ ...pages, ctaBadge: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="pages-cta-btn"
                        className="block text-sm font-bold mb-1.5"
                      >
                        CTA Button Label
                      </label>
                      <input
                        id="pages-cta-btn"
                        type="text"
                        value={pages.ctaButtonLabel}
                        onChange={(e) =>
                          setPages({ ...pages, ctaButtonLabel: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="pages-cta-heading"
                        className="block text-sm font-bold mb-1.5"
                      >
                        CTA Main Heading
                      </label>
                      <input
                        id="pages-cta-heading"
                        type="text"
                        value={pages.ctaHeading}
                        onChange={(e) =>
                          setPages({ ...pages, ctaHeading: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="pages-cta-subtitle"
                        className="block text-sm font-bold mb-1.5"
                      >
                        CTA Supporting Subtitle
                      </label>
                      <textarea
                        id="pages-cta-subtitle"
                        rows={2}
                        value={pages.ctaSubtitle}
                        onChange={(e) =>
                          setPages({ ...pages, ctaSubtitle: e.target.value })
                        }
                        className={textareaClass}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="pages-footer-tagline"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Footer Summary Tagline
                      </label>
                      <textarea
                        id="pages-footer-tagline"
                        rows={2}
                        value={pages.footerTagline}
                        onChange={(e) =>
                          setPages({ ...pages, footerTagline: e.target.value })
                        }
                        className={textareaClass}
                      />
                    </div>
                  </div>
                </div>

                {/* Group 5: Demo Privacy Notice */}
                <div className="rounded-[28px] border border-[#141414]/10 bg-white p-6 sm:p-7 shadow-card space-y-4">
                  <div className="flex items-center gap-2">
                    <span className="rounded-full bg-[#CDEFD9] px-3 py-0.5 text-xs font-bold">
                      Privacy & Data Notice
                    </span>
                    <h2 className="font-display text-lg font-extrabold">
                      Demo Privacy Notice Copy
                    </h2>
                  </div>

                  <div className="space-y-4">
                    <div>
                      <label
                        htmlFor="pages-privacy-title"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Privacy Notice Page Heading
                      </label>
                      <input
                        id="pages-privacy-title"
                        type="text"
                        value={pages.privacyNoticeTitle}
                        onChange={(e) =>
                          setPages({
                            ...pages,
                            privacyNoticeTitle: e.target.value,
                          })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="pages-privacy-body"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Privacy Notice Body Copy
                      </label>
                      <textarea
                        id="pages-privacy-body"
                        rows={4}
                        value={pages.privacyNoticeBody}
                        onChange={(e) =>
                          setPages({
                            ...pages,
                            privacyNoticeBody: e.target.value,
                          })
                        }
                        className={textareaClass}
                      />
                    </div>
                  </div>

                  <div className="pt-2 flex justify-end">
                    <button
                      type="button"
                      disabled={savingSection === "pages"}
                      onClick={() =>
                        saveCmsSection("pages", pages, "Page Content")
                      }
                      className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-6 py-3 text-sm font-bold text-white shadow-badge transition-colors hover:bg-[#141414] disabled:opacity-60"
                    >
                      {savingSection === "pages" ? (
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                      ) : (
                        <Save className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span>Save Page Content</span>
                    </button>
                  </div>
                </div>
              </section>
            )}

            {/* ============================================================== */}
            {/* TAB 3: SERVICES MANAGER                                        */}
            {/* ============================================================== */}
            {activeTab === "services" && (
              <section
                aria-labelledby="tab-heading-services"
                className="space-y-6"
              >
                <div className="rounded-[28px] border border-[#141414]/10 bg-white p-6 sm:p-8 shadow-card">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE27A] px-3 py-1 text-xs font-bold text-[#141414]">
                        <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                        3 · Services Manager
                      </span>
                      <h1
                        id="tab-heading-services"
                        className="mt-2.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141414]"
                      >
                        Service Offerings ({services.length})
                      </h1>
                      <p className="mt-1 text-sm text-[#4A4640]">
                        Add, edit, reorder, hide/show, or remove service cards.
                        Click <strong>Save Services</strong> to publish order or
                        visibility changes.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={openNewServiceEditor}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-4 py-2.5 text-sm font-bold text-[#141414] transition-colors hover:border-[#FF5A36] hover:bg-white"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        <span>Add New Service</span>
                      </button>

                      <button
                        type="button"
                        disabled={savingSection === "services"}
                        onClick={async () => {
                          const ok = await saveCmsSection(
                            "services",
                            normalizeOrder(services),
                            "Services"
                          );
                          if (ok) setServicesDirty(false);
                        }}
                        className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-6 py-2.5 text-sm font-bold text-white shadow-badge transition-colors hover:bg-[#141414] disabled:opacity-60"
                      >
                        {savingSection === "services" ? (
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            aria-hidden="true"
                          />
                        ) : (
                          <Save className="h-4 w-4" aria-hidden="true" />
                        )}
                        <span>Save Services</span>
                        {servicesDirty && (
                          <span className="rounded-full bg-white/25 px-2 py-0.5 text-[11px]">
                            Unsaved
                          </span>
                        )}
                      </button>
                    </div>
                  </div>
                </div>

                {/* Add/Edit Service Form Card */}
                {serviceDraft && (
                  <div className="rounded-[28px] border-2 border-[#141414] bg-white p-6 sm:p-7 shadow-card space-y-5">
                    <div className="flex items-center justify-between gap-3 border-b border-[#141414]/10 pb-4">
                      <h2 className="font-display text-xl font-extrabold">
                        {serviceIsNew
                          ? "Add New Service"
                          : `Editing: ${serviceDraft.title || "Service"}`}
                      </h2>
                      <button
                        type="button"
                        onClick={() => setServiceDraft(null)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 px-3.5 py-1.5 text-xs font-bold hover:bg-[#FAF8F4]"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Cancel</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="srv-title"
                          className="block text-sm font-bold mb-1.5"
                        >
                          Service Title *
                        </label>
                        <input
                          id="srv-title"
                          type="text"
                          value={serviceDraft.title}
                          onChange={(e) =>
                            setServiceDraft({
                              ...serviceDraft,
                              title: e.target.value,
                            })
                          }
                          placeholder="e.g. Conversion-Focused Business Websites"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="srv-sticker"
                          className="block text-sm font-bold mb-1.5"
                        >
                          Badge / Sticker Label
                        </label>
                        <input
                          id="srv-sticker"
                          type="text"
                          value={serviceDraft.stickerText}
                          onChange={(e) =>
                            setServiceDraft({
                              ...serviceDraft,
                              stickerText: e.target.value,
                            })
                          }
                          placeholder="e.g. Multi-Page + CMS"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="srv-slug"
                          className="block text-sm font-bold mb-1.5"
                        >
                          URL Slug (auto-generated if blank)
                        </label>
                        <input
                          id="srv-slug"
                          type="text"
                          value={serviceDraft.slug}
                          onChange={(e) =>
                            setServiceDraft({
                              ...serviceDraft,
                              slug: e.target.value,
                            })
                          }
                          placeholder="business-websites"
                          className={`${inputClass} font-mono`}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="srv-theme"
                          className="block text-sm font-bold mb-1.5"
                        >
                          Visual Illustration Theme
                        </label>
                        <select
                          id="srv-theme"
                          value={serviceDraft.visualTheme}
                          onChange={(e) =>
                            setServiceDraft({
                              ...serviceDraft,
                              visualTheme:
                                e.target.value as ServiceItem["visualTheme"],
                            })
                          }
                          className={inputClass}
                        >
                          {SERVICE_THEMES.map((theme) => (
                            <option key={theme} value={theme}>
                              {theme}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <PastelPicker
                          idPrefix="srv"
                          value={serviceDraft.pastelBg}
                          onChange={(pastelBg) =>
                            setServiceDraft({ ...serviceDraft, pastelBg })
                          }
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="srv-short-summary"
                          className="block text-sm font-bold mb-1.5"
                        >
                          Short Card Summary
                        </label>
                        <textarea
                          id="srv-short-summary"
                          rows={2}
                          value={serviceDraft.shortSummary}
                          onChange={(e) =>
                            setServiceDraft({
                              ...serviceDraft,
                              shortSummary: e.target.value,
                            })
                          }
                          className={textareaClass}
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="srv-full-desc"
                          className="block text-sm font-bold mb-1.5"
                        >
                          Full Service Description
                        </label>
                        <textarea
                          id="srv-full-desc"
                          rows={3}
                          value={serviceDraft.fullDescription}
                          onChange={(e) =>
                            setServiceDraft({
                              ...serviceDraft,
                              fullDescription: e.target.value,
                            })
                          }
                          className={textareaClass}
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="srv-deliverables"
                          className="block text-sm font-bold mb-1.5"
                        >
                          Deliverables (comma-separated)
                        </label>
                        <textarea
                          id="srv-deliverables"
                          rows={2}
                          value={serviceDraft.deliverablesText}
                          onChange={(e) =>
                            setServiceDraft({
                              ...serviceDraft,
                              deliverablesText: e.target.value,
                            })
                          }
                          placeholder="Responsive templates, Editable CMS, Validated enquiry form"
                          className={textareaClass}
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="srv-tags"
                          className="block text-sm font-bold mb-1.5"
                        >
                          Tags (comma-separated)
                        </label>
                        <input
                          id="srv-tags"
                          type="text"
                          value={serviceDraft.tagsText}
                          onChange={(e) =>
                            setServiceDraft({
                              ...serviceDraft,
                              tagsText: e.target.value,
                            })
                          }
                          placeholder="Responsive UI, Editable CMS, Technical SEO"
                          className={inputClass}
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <AssetUploadField
                          id="srv-image-url"
                          label="Service Preview Image (Optional URL or Upload)"
                          value={serviceDraft.imageUrl}
                          onChange={(imageUrl) =>
                            setServiceDraft({ ...serviceDraft, imageUrl })
                          }
                          onNotify={notify}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#141414]/10 pt-4">
                      <button
                        type="button"
                        onClick={() => setServiceDraft(null)}
                        className="rounded-full border border-[#141414]/15 px-5 py-2.5 text-xs font-bold hover:bg-[#FAF8F4]"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => commitServiceDraft(true)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-6 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#FF5A36]"
                      >
                        <Save className="h-4 w-4" aria-hidden="true" />
                        <span>Apply & Save Services</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Visual Service Cards List */}
                <div className="grid grid-cols-1 gap-4">
                  {services.map((srv, idx) => (
                    <article
                      key={srv.id}
                      className={`rounded-[24px] border bg-white p-5 sm:p-6 shadow-card transition-opacity ${
                        srv.isVisible
                          ? "border-[#141414]/10"
                          : "border-dashed border-[#141414]/25 opacity-75"
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-2 max-w-2xl">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className="inline-flex items-center rounded-full px-3 py-1 text-xs font-extrabold text-[#141414]"
                              style={{ backgroundColor: srv.pastelBg }}
                            >
                              #{String(idx + 1).padStart(2, "0")} ·{" "}
                              {srv.stickerText}
                            </span>

                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-bold ${
                                srv.isVisible
                                  ? "bg-[#CDEFD9] text-[#141414]"
                                  : "bg-[#EFEDE8] text-[#4A4640]"
                              }`}
                            >
                              {srv.isVisible ? (
                                <>
                                  <Eye
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                  <span>Visible on Live Site</span>
                                </>
                              ) : (
                                <>
                                  <EyeOff
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                  <span>Hidden</span>
                                </>
                              )}
                            </span>
                          </div>

                          <h3 className="font-display text-xl font-extrabold text-[#141414]">
                            {srv.title}
                          </h3>
                          <p className="text-sm text-[#4A4640] leading-relaxed">
                            {srv.shortSummary}
                          </p>

                          {srv.tags.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {srv.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-full bg-[#FAF8F4] border border-[#141414]/10 px-2.5 py-0.5 text-xs font-semibold text-[#4A4640]"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        {/* Card Actions */}
                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => moveService(idx, -1)}
                            disabled={idx === 0}
                            aria-label={`Move ${srv.title} up`}
                            className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-3 py-1.5 text-xs font-bold hover:bg-white disabled:opacity-40"
                          >
                            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Up</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => moveService(idx, 1)}
                            disabled={idx === services.length - 1}
                            aria-label={`Move ${srv.title} down`}
                            className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-3 py-1.5 text-xs font-bold hover:bg-white disabled:opacity-40"
                          >
                            <ArrowDown
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            <span>Down</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => toggleServiceVisibility(srv.id)}
                            className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-3 py-1.5 text-xs font-bold hover:bg-white"
                          >
                            {srv.isVisible ? (
                              <>
                                <EyeOff
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                <span>Hide</span>
                              </>
                            ) : (
                              <>
                                <Eye
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                <span>Show</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => openEditServiceEditor(srv)}
                            className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-white px-3.5 py-1.5 text-xs font-bold hover:border-[#FF5A36] hover:text-[#FF5A36]"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Edit</span>
                          </button>

                          {confirmDeleteServiceId === srv.id ? (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => removeService(srv.id)}
                                className="rounded-full bg-[#FF5A36] px-3 py-1.5 text-xs font-bold text-white"
                              >
                                Confirm Delete
                              </button>
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteServiceId(null)}
                                className="rounded-full border border-[#141414]/15 px-2.5 py-1.5 text-xs font-semibold"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() => setConfirmDeleteServiceId(srv.id)}
                              className="inline-flex items-center gap-1 rounded-full border border-[#FF5A36]/30 bg-[#FFF2EE] px-3 py-1.5 text-xs font-bold text-[#9E2810] hover:bg-[#FF5A36] hover:text-white"
                            >
                              <Trash2
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              <span>Delete</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* ============================================================== */}
            {/* TAB 4: PORTFOLIO CONCEPTS                                      */}
            {/* ============================================================== */}
            {activeTab === "portfolio" && (
              <section
                aria-labelledby="tab-heading-portfolio"
                className="space-y-6"
              >
                <div className="rounded-[28px] border border-[#141414]/10 bg-white p-6 sm:p-8 shadow-card space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD0E4] px-3 py-1 text-xs font-bold text-[#141414]">
                        <FolderKanban
                          className="h-3.5 w-3.5"
                          aria-hidden="true"
                        />
                        4 · Portfolio Concepts
                      </span>
                      <h1
                        id="tab-heading-portfolio"
                        className="mt-2.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141414]"
                      >
                        Demonstration Concepts ({portfolio.length})
                      </h1>
                      <p className="mt-1 text-sm text-[#4A4640]">
                        Manage sample builds, architecture studies, ordering, and
                        visibility.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={openNewPortfolioEditor}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-4 py-2.5 text-sm font-bold text-[#141414] hover:border-[#FF5A36] hover:bg-white"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        <span>Add Concept</span>
                      </button>

                      <button
                        type="button"
                        disabled={savingSection === "portfolio"}
                        onClick={async () => {
                          const ok = await saveCmsSection(
                            "portfolio",
                            normalizeOrder(portfolio),
                            "Portfolio Concepts"
                          );
                          if (ok) setPortfolioDirty(false);
                        }}
                        className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-6 py-2.5 text-sm font-bold text-white shadow-badge transition-colors hover:bg-[#141414] disabled:opacity-60"
                      >
                        {savingSection === "portfolio" ? (
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            aria-hidden="true"
                          />
                        ) : (
                          <Save className="h-4 w-4" aria-hidden="true" />
                        )}
                        <span>Save Concepts</span>
                        {portfolioDirty && (
                          <span className="rounded-full bg-white/25 px-2 py-0.5 text-[11px]">
                            Unsaved
                          </span>
                        )}
                      </button>
                    </div>
                  </div>

                  {/* Mandatory Demo Concept Compliance Reminder */}
                  <div className="flex items-start gap-3 rounded-2xl border border-[#141414]/15 bg-[#FFE27A]/50 p-4 text-xs sm:text-sm text-[#141414]">
                    <ShieldCheck
                      className="h-5 w-5 shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div>
                      <strong>Truthfulness & Demo Compliance Guardrail:</strong>{" "}
                      Every fictional demonstration item should display the badge{" "}
                      <code className="rounded bg-white/80 px-1.5 py-0.5 font-mono text-xs font-bold">
                        {MANDATORY_DEMO_BADGE}
                      </code>{" "}
                      until replaced with verified, permissioned client projects.
                    </div>
                  </div>
                </div>

                {/* Add/Edit Concept Editor */}
                {portfolioDraft && (
                  <div className="rounded-[28px] border-2 border-[#141414] bg-white p-6 sm:p-7 shadow-card space-y-5">
                    <div className="flex items-center justify-between gap-3 border-b border-[#141414]/10 pb-4">
                      <h2 className="font-display text-xl font-extrabold">
                        {portfolioIsNew
                          ? "Add New Demo Concept"
                          : `Editing: ${portfolioDraft.title || "Concept"}`}
                      </h2>
                      <button
                        type="button"
                        onClick={() => setPortfolioDraft(null)}
                        className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 px-3.5 py-1.5 text-xs font-bold hover:bg-[#FAF8F4]"
                      >
                        <X className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Cancel</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="port-title"
                          className="block text-sm font-bold mb-1.5"
                        >
                          Concept Title *
                        </label>
                        <input
                          id="port-title"
                          type="text"
                          value={portfolioDraft.title}
                          onChange={(e) =>
                            setPortfolioDraft({
                              ...portfolioDraft,
                              title: e.target.value,
                            })
                          }
                          placeholder="e.g. AuraClinic — Appointment Concept"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="port-category"
                          className="block text-sm font-bold mb-1.5"
                        >
                          Category
                        </label>
                        <select
                          id="port-category"
                          value={portfolioDraft.category}
                          onChange={(e) =>
                            setPortfolioDraft({
                              ...portfolioDraft,
                              category:
                                e.target.value as PortfolioItem["category"],
                            })
                          }
                          className={inputClass}
                        >
                          {PORTFOLIO_CATEGORIES.map((cat) => (
                            <option key={cat} value={cat}>
                              {cat}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="sm:col-span-2">
                        <div className="flex flex-wrap items-center justify-between gap-2 mb-1.5">
                          <label
                            htmlFor="port-demo-badge"
                            className="block text-sm font-bold"
                          >
                            Disclosure Badge Text (Pre-filled for Demo Compliance)
                          </label>
                          <button
                            type="button"
                            onClick={() =>
                              setPortfolioDraft({
                                ...portfolioDraft,
                                demoBadge: MANDATORY_DEMO_BADGE,
                              })
                            }
                            className="text-xs font-bold text-[#FF5A36] hover:underline"
                          >
                            Reset to &ldquo;{MANDATORY_DEMO_BADGE}&rdquo;
                          </button>
                        </div>
                        <input
                          id="port-demo-badge"
                          type="text"
                          value={portfolioDraft.demoBadge}
                          onChange={(e) =>
                            setPortfolioDraft({
                              ...portfolioDraft,
                              demoBadge: e.target.value,
                            })
                          }
                          className={inputClass}
                        />
                        <p className="mt-1 text-xs text-[#4A4640]">
                          Keep &ldquo;{MANDATORY_DEMO_BADGE}&rdquo; on all
                          non-client demonstration builds so visitors are never
                          misled.
                        </p>
                      </div>

                      <div className="sm:col-span-2">
                        <PastelPicker
                          idPrefix="port"
                          value={portfolioDraft.pastelBg}
                          onChange={(pastelBg) =>
                            setPortfolioDraft({ ...portfolioDraft, pastelBg })
                          }
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="port-summary"
                          className="block text-sm font-bold mb-1.5"
                        >
                          Overview Summary
                        </label>
                        <textarea
                          id="port-summary"
                          rows={2}
                          value={portfolioDraft.summary}
                          onChange={(e) =>
                            setPortfolioDraft({
                              ...portfolioDraft,
                              summary: e.target.value,
                            })
                          }
                          className={textareaClass}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="port-challenge"
                          className="block text-sm font-bold mb-1.5"
                        >
                          Conceptual Challenge
                        </label>
                        <textarea
                          id="port-challenge"
                          rows={3}
                          value={portfolioDraft.challenge}
                          onChange={(e) =>
                            setPortfolioDraft({
                              ...portfolioDraft,
                              challenge: e.target.value,
                            })
                          }
                          className={textareaClass}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="port-solution"
                          className="block text-sm font-bold mb-1.5"
                        >
                          Engineered Solution
                        </label>
                        <textarea
                          id="port-solution"
                          rows={3}
                          value={portfolioDraft.solution}
                          onChange={(e) =>
                            setPortfolioDraft({
                              ...portfolioDraft,
                              solution: e.target.value,
                            })
                          }
                          className={textareaClass}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="port-deliverables"
                          className="block text-sm font-bold mb-1.5"
                        >
                          Deliverables (comma-separated)
                        </label>
                        <input
                          id="port-deliverables"
                          type="text"
                          value={portfolioDraft.deliverablesText}
                          onChange={(e) =>
                            setPortfolioDraft({
                              ...portfolioDraft,
                              deliverablesText: e.target.value,
                            })
                          }
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="port-arch-note"
                          className="block text-sm font-bold mb-1.5"
                        >
                          Footnote / Architecture Note
                        </label>
                        <input
                          id="port-arch-note"
                          type="text"
                          value={portfolioDraft.architectureNote}
                          onChange={(e) =>
                            setPortfolioDraft({
                              ...portfolioDraft,
                              architectureNote: e.target.value,
                            })
                          }
                          className={inputClass}
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <AssetUploadField
                          id="port-image-url"
                          label="Concept Preview Screenshot (Optional URL or Upload)"
                          value={portfolioDraft.imageUrl}
                          onChange={(imageUrl) =>
                            setPortfolioDraft({ ...portfolioDraft, imageUrl })
                          }
                          onNotify={notify}
                        />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-end gap-3 border-t border-[#141414]/10 pt-4">
                      <button
                        type="button"
                        onClick={() => setPortfolioDraft(null)}
                        className="rounded-full border border-[#141414]/15 px-5 py-2.5 text-xs font-bold hover:bg-[#FAF8F4]"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        onClick={() => commitPortfolioDraft(true)}
                        className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-6 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#FF5A36]"
                      >
                        <Save className="h-4 w-4" aria-hidden="true" />
                        <span>Apply & Save Concept</span>
                      </button>
                    </div>
                  </div>
                )}

                {/* Visual Portfolio Concept Cards */}
                <div className="grid grid-cols-1 gap-4">
                  {portfolio.map((item, idx) => (
                    <article
                      key={item.id}
                      className={`rounded-[24px] border bg-white p-5 sm:p-6 shadow-card ${
                        item.isVisible
                          ? "border-[#141414]/10"
                          : "border-dashed border-[#141414]/25 opacity-75"
                      }`}
                    >
                      <div className="flex flex-wrap items-start justify-between gap-3">
                        <div className="space-y-2 max-w-2xl">
                          <div className="flex flex-wrap items-center gap-2">
                            <span
                              className="rounded-full px-3 py-1 text-xs font-extrabold text-[#141414]"
                              style={{ backgroundColor: item.pastelBg }}
                            >
                              #{String(idx + 1).padStart(2, "0")} ·{" "}
                              {item.category}
                            </span>

                            <span className="rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-3 py-1 text-xs font-bold text-[#141414]">
                              {item.demoBadge}
                            </span>

                            <span
                              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-1 text-xs font-bold ${
                                item.isVisible
                                  ? "bg-[#CDEFD9] text-[#141414]"
                                  : "bg-[#EFEDE8] text-[#4A4640]"
                              }`}
                            >
                              {item.isVisible ? "Visible" : "Hidden"}
                            </span>
                          </div>

                          <h3 className="font-display text-xl font-extrabold text-[#141414]">
                            {item.title}
                          </h3>
                          <p className="text-sm text-[#4A4640] leading-relaxed">
                            {item.summary}
                          </p>

                          {item.deliverables.length > 0 && (
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {item.deliverables.map((del) => (
                                <span
                                  key={del}
                                  className="rounded-full bg-[#FAF8F4] border border-[#141414]/10 px-2.5 py-0.5 text-xs font-semibold text-[#4A4640]"
                                >
                                  {del}
                                </span>
                              ))}
                            </div>
                          )}
                        </div>

                        <div className="flex flex-wrap items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => movePortfolio(idx, -1)}
                            disabled={idx === 0}
                            aria-label={`Move ${item.title} up`}
                            className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-3 py-1.5 text-xs font-bold hover:bg-white disabled:opacity-40"
                          >
                            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Up</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => movePortfolio(idx, 1)}
                            disabled={idx === portfolio.length - 1}
                            aria-label={`Move ${item.title} down`}
                            className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-3 py-1.5 text-xs font-bold hover:bg-white disabled:opacity-40"
                          >
                            <ArrowDown
                              className="h-3.5 w-3.5"
                              aria-hidden="true"
                            />
                            <span>Down</span>
                          </button>

                          <button
                            type="button"
                            onClick={() => togglePortfolioVisibility(item.id)}
                            className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-3 py-1.5 text-xs font-bold hover:bg-white"
                          >
                            {item.isVisible ? (
                              <>
                                <EyeOff
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                <span>Hide</span>
                              </>
                            ) : (
                              <>
                                <Eye
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                <span>Show</span>
                              </>
                            )}
                          </button>

                          <button
                            type="button"
                            onClick={() => openEditPortfolioEditor(item)}
                            className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-white px-3.5 py-1.5 text-xs font-bold hover:border-[#FF5A36] hover:text-[#FF5A36]"
                          >
                            <Pencil className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Edit</span>
                          </button>

                          {confirmDeletePortfolioId === item.id ? (
                            <div className="inline-flex items-center gap-1">
                              <button
                                type="button"
                                onClick={() => removePortfolio(item.id)}
                                className="rounded-full bg-[#FF5A36] px-3 py-1.5 text-xs font-bold text-white"
                              >
                                Confirm Delete
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setConfirmDeletePortfolioId(null)
                                }
                                className="rounded-full border border-[#141414]/15 px-2.5 py-1.5 text-xs font-semibold"
                              >
                                Cancel
                              </button>
                            </div>
                          ) : (
                            <button
                              type="button"
                              onClick={() =>
                                setConfirmDeletePortfolioId(item.id)
                              }
                              className="inline-flex items-center gap-1 rounded-full border border-[#FF5A36]/30 bg-[#FFF2EE] px-3 py-1.5 text-xs font-bold text-[#9E2810] hover:bg-[#FF5A36] hover:text-white"
                            >
                              <Trash2
                                className="h-3.5 w-3.5"
                                aria-hidden="true"
                              />
                              <span>Delete</span>
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* ============================================================== */}
            {/* TAB 5: PROCESS & FAQ                                           */}
            {/* ============================================================== */}
            {activeTab === "process_faq" && (
              <section
                aria-labelledby="tab-heading-process-faq"
                className="space-y-6"
              >
                {/* Header + Sub-toggle */}
                <div className="rounded-[28px] border border-[#141414]/10 bg-white p-6 sm:p-8 shadow-card space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CDEFD9] px-3 py-1 text-xs font-bold text-[#141414]">
                        <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                        5 · Process & FAQ
                      </span>
                      <h1
                        id="tab-heading-process-faq"
                        className="mt-2.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141414]"
                      >
                        Delivery Workflow Stages & Common Questions
                      </h1>
                    </div>

                    {/* Sub-toggle pills */}
                    <div
                      role="tablist"
                      aria-label="Switch between Process Steps and FAQ Entries"
                      className="inline-flex rounded-full border border-[#141414]/10 bg-[#FAF8F4] p-1"
                    >
                      <button
                        type="button"
                        role="tab"
                        aria-selected={processFaqMode === "process"}
                        onClick={() => setProcessFaqMode("process")}
                        className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all ${
                          processFaqMode === "process"
                            ? "bg-[#141414] text-[#FAF8F4] shadow-sm"
                            : "text-[#4A4640] hover:text-[#141414]"
                        }`}
                      >
                        Process Steps ({processSteps.length})
                      </button>
                      <button
                        type="button"
                        role="tab"
                        aria-selected={processFaqMode === "faq"}
                        onClick={() => setProcessFaqMode("faq")}
                        className={`rounded-full px-4 py-2 text-xs sm:text-sm font-bold transition-all ${
                          processFaqMode === "faq"
                            ? "bg-[#141414] text-[#FAF8F4] shadow-sm"
                            : "text-[#4A4640] hover:text-[#141414]"
                        }`}
                      >
                        FAQ Entries ({faqs.length})
                      </button>
                    </div>
                  </div>

                  {/* Context Toolbar */}
                  {processFaqMode === "process" ? (
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#141414]/10 pt-4">
                      <p className="text-sm text-[#4A4640]">
                        Manage your step-by-step project stages and deliverables
                        checklists.
                      </p>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={openNewProcessEditor}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-4 py-2 text-xs sm:text-sm font-bold hover:border-[#FF5A36] hover:bg-white"
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                          <span>Add Process Step</span>
                        </button>
                        <button
                          type="button"
                          disabled={savingSection === "processSteps"}
                          onClick={async () => {
                            const ok = await saveCmsSection(
                              "processSteps",
                              normalizeOrder(processSteps),
                              "Process Steps"
                            );
                            if (ok) setProcessDirty(false);
                          }}
                          className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-5 py-2 text-xs sm:text-sm font-bold text-white shadow-badge hover:bg-[#141414] disabled:opacity-60"
                        >
                          {savingSection === "processSteps" ? (
                            <Loader2
                              className="h-4 w-4 animate-spin"
                              aria-hidden="true"
                            />
                          ) : (
                            <Save className="h-4 w-4" aria-hidden="true" />
                          )}
                          <span>Save Process Steps</span>
                          {processDirty && (
                            <span className="rounded-full bg-white/25 px-2 py-0.5 text-[11px]">
                              Unsaved
                            </span>
                          )}
                        </button>
                      </div>
                    </div>
                  ) : (
                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#141414]/10 pt-4">
                      <p className="text-sm text-[#4A4640]">
                        Manage frequently asked questions on timelines,
                        revisions, SEO, and handover.
                      </p>
                      <div className="flex flex-wrap items-center gap-2.5">
                        <button
                          type="button"
                          onClick={openNewFaqEditor}
                          className="inline-flex items-center gap-1.5 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-4 py-2 text-xs sm:text-sm font-bold hover:border-[#FF5A36] hover:bg-white"
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                          <span>Add FAQ Entry</span>
                        </button>
                        <button
                          type="button"
                          disabled={savingSection === "faqs"}
                          onClick={async () => {
                            const ok = await saveCmsSection(
                              "faqs",
                              normalizeOrder(faqs),
                              "FAQ Entries"
                            );
                            if (ok) setFaqsDirty(false);
                          }}
                          className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-5 py-2 text-xs sm:text-sm font-bold text-white shadow-badge hover:bg-[#141414] disabled:opacity-60"
                        >
                          {savingSection === "faqs" ? (
                            <Loader2
                              className="h-4 w-4 animate-spin"
                              aria-hidden="true"
                            />
                          ) : (
                            <Save className="h-4 w-4" aria-hidden="true" />
                          )}
                          <span>Save FAQs</span>
                          {faqsDirty && (
                            <span className="rounded-full bg-white/25 px-2 py-0.5 text-[11px]">
                              Unsaved
                            </span>
                          )}
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* PROCESS SUB-VIEW */}
                {processFaqMode === "process" && (
                  <>
                    {processDraft && (
                      <div className="rounded-[28px] border-2 border-[#141414] bg-white p-6 sm:p-7 shadow-card space-y-5">
                        <div className="flex items-center justify-between border-b border-[#141414]/10 pb-4">
                          <h2 className="font-display text-xl font-extrabold">
                            {processIsNew
                              ? "Add Process Step"
                              : `Editing Step ${processDraft.stepNumber}`}
                          </h2>
                          <button
                            type="button"
                            onClick={() => setProcessDraft(null)}
                            className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 px-3.5 py-1.5 text-xs font-bold"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Cancel</span>
                          </button>
                        </div>

                        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                          <div>
                            <label
                              htmlFor="proc-step-num"
                              className="block text-sm font-bold mb-1.5"
                            >
                              Step Number
                            </label>
                            <input
                              id="proc-step-num"
                              type="text"
                              value={processDraft.stepNumber}
                              onChange={(e) =>
                                setProcessDraft({
                                  ...processDraft,
                                  stepNumber: e.target.value,
                                })
                              }
                              placeholder="01"
                              className={inputClass}
                            />
                          </div>

                          <div className="sm:col-span-2">
                            <label
                              htmlFor="proc-phase-pill"
                              className="block text-sm font-bold mb-1.5"
                            >
                              Phase Pill Label
                            </label>
                            <input
                              id="proc-phase-pill"
                              type="text"
                              value={processDraft.phasePill}
                              onChange={(e) =>
                                setProcessDraft({
                                  ...processDraft,
                                  phasePill: e.target.value,
                                })
                              }
                              placeholder="Stage 1 · Scope & Audit"
                              className={inputClass}
                            />
                          </div>

                          <div className="sm:col-span-3">
                            <PastelPicker
                              idPrefix="proc"
                              value={processDraft.pastelBg}
                              onChange={(pastelBg) =>
                                setProcessDraft({ ...processDraft, pastelBg })
                              }
                            />
                          </div>

                          <div className="sm:col-span-3">
                            <label
                              htmlFor="proc-title"
                              className="block text-sm font-bold mb-1.5"
                            >
                              Stage Title *
                            </label>
                            <input
                              id="proc-title"
                              type="text"
                              value={processDraft.title}
                              onChange={(e) =>
                                setProcessDraft({
                                  ...processDraft,
                                  title: e.target.value,
                                })
                              }
                              className={inputClass}
                            />
                          </div>

                          <div className="sm:col-span-3">
                            <label
                              htmlFor="proc-desc"
                              className="block text-sm font-bold mb-1.5"
                            >
                              Stage Description
                            </label>
                            <textarea
                              id="proc-desc"
                              rows={3}
                              value={processDraft.description}
                              onChange={(e) =>
                                setProcessDraft({
                                  ...processDraft,
                                  description: e.target.value,
                                })
                              }
                              className={textareaClass}
                            />
                          </div>

                          <div className="sm:col-span-3">
                            <label
                              htmlFor="proc-checklist"
                              className="block text-sm font-bold mb-1.5"
                            >
                              Checklist Items (comma-separated)
                            </label>
                            <textarea
                              id="proc-checklist"
                              rows={2}
                              value={processDraft.checklistText}
                              onChange={(e) =>
                                setProcessDraft({
                                  ...processDraft,
                                  checklistText: e.target.value,
                                })
                              }
                              className={textareaClass}
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="proc-stage-headline"
                              className="block text-sm font-bold mb-1.5"
                            >
                              Visual Card Headline
                            </label>
                            <input
                              id="proc-stage-headline"
                              type="text"
                              value={processDraft.stageHeadline}
                              onChange={(e) =>
                                setProcessDraft({
                                  ...processDraft,
                                  stageHeadline: e.target.value,
                                })
                              }
                              className={inputClass}
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="proc-stage-metric"
                              className="block text-sm font-bold mb-1.5"
                            >
                              Visual Card Badge
                            </label>
                            <input
                              id="proc-stage-metric"
                              type="text"
                              value={processDraft.stageMetricLabel}
                              onChange={(e) =>
                                setProcessDraft({
                                  ...processDraft,
                                  stageMetricLabel: e.target.value,
                                })
                              }
                              className={inputClass}
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="proc-stage-highlights"
                              className="block text-sm font-bold mb-1.5"
                            >
                              Visual Highlights (comma-separated)
                            </label>
                            <input
                              id="proc-stage-highlights"
                              type="text"
                              value={processDraft.stageHighlightsText}
                              onChange={(e) =>
                                setProcessDraft({
                                  ...processDraft,
                                  stageHighlightsText: e.target.value,
                                })
                              }
                              className={inputClass}
                            />
                          </div>
                        </div>

                        <div className="flex justify-end gap-3 border-t border-[#141414]/10 pt-4">
                          <button
                            type="button"
                            onClick={() => setProcessDraft(null)}
                            className="rounded-full border border-[#141414]/15 px-5 py-2 text-xs font-bold"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => commitProcessDraft(true)}
                            className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-6 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#FF5A36]"
                          >
                            <Save className="h-4 w-4" aria-hidden="true" />
                            <span>Apply & Save Process Steps</span>
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-4">
                      {processSteps.map((step, idx) => (
                        <article
                          key={step.id}
                          className={`rounded-[24px] border bg-white p-5 sm:p-6 shadow-card ${
                            step.isVisible
                              ? "border-[#141414]/10"
                              : "border-dashed border-[#141414]/25 opacity-75"
                          }`}
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="space-y-2 max-w-2xl">
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className="rounded-full px-3 py-1 text-xs font-extrabold text-[#141414]"
                                  style={{ backgroundColor: step.pastelBg }}
                                >
                                  {step.stepNumber} · {step.phasePill}
                                </span>
                                <span
                                  className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                                    step.isVisible
                                      ? "bg-[#CDEFD9] text-[#141414]"
                                      : "bg-[#EFEDE8] text-[#4A4640]"
                                  }`}
                                >
                                  {step.isVisible ? "Visible" : "Hidden"}
                                </span>
                              </div>
                              <h3 className="font-display text-lg font-extrabold">
                                {step.title}
                              </h3>
                              <p className="text-sm text-[#4A4640] leading-relaxed">
                                {step.description}
                              </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => moveProcessStep(idx, -1)}
                                disabled={idx === 0}
                                aria-label={`Move ${step.title} up`}
                                className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-3 py-1.5 text-xs font-bold disabled:opacity-40"
                              >
                                <ArrowUp
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                <span>Up</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => moveProcessStep(idx, 1)}
                                disabled={idx === processSteps.length - 1}
                                aria-label={`Move ${step.title} down`}
                                className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-3 py-1.5 text-xs font-bold disabled:opacity-40"
                              >
                                <ArrowDown
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                <span>Down</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => toggleProcessVisibility(step.id)}
                                className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-3 py-1.5 text-xs font-bold"
                              >
                                {step.isVisible ? "Hide" : "Show"}
                              </button>
                              <button
                                type="button"
                                onClick={() => openEditProcessEditor(step)}
                                className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-white px-3.5 py-1.5 text-xs font-bold hover:border-[#FF5A36] hover:text-[#FF5A36]"
                              >
                                <Pencil
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                <span>Edit</span>
                              </button>
                              {confirmDeleteProcessId === step.id ? (
                                <div className="inline-flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => removeProcessStep(step.id)}
                                    className="rounded-full bg-[#FF5A36] px-3 py-1.5 text-xs font-bold text-white"
                                  >
                                    Confirm Delete
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setConfirmDeleteProcessId(null)
                                    }
                                    className="rounded-full border border-[#141414]/15 px-2.5 py-1.5 text-xs font-semibold"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() =>
                                    setConfirmDeleteProcessId(step.id)
                                  }
                                  className="inline-flex items-center gap-1 rounded-full border border-[#FF5A36]/30 bg-[#FFF2EE] px-3 py-1.5 text-xs font-bold text-[#9E2810]"
                                >
                                  <Trash2
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                  <span>Delete</span>
                                </button>
                              )}
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  </>
                )}

                {/* FAQ SUB-VIEW */}
                {processFaqMode === "faq" && (
                  <>
                    {faqDraft && (
                      <div className="rounded-[28px] border-2 border-[#141414] bg-white p-6 sm:p-7 shadow-card space-y-4">
                        <div className="flex items-center justify-between border-b border-[#141414]/10 pb-4">
                          <h2 className="font-display text-xl font-extrabold">
                            {faqIsNew ? "Add New FAQ" : "Edit FAQ Entry"}
                          </h2>
                          <button
                            type="button"
                            onClick={() => setFaqDraft(null)}
                            className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 px-3.5 py-1.5 text-xs font-bold"
                          >
                            <X className="h-3.5 w-3.5" aria-hidden="true" />
                            <span>Cancel</span>
                          </button>
                        </div>

                        <div className="space-y-4">
                          <div>
                            <label
                              htmlFor="faq-category"
                              className="block text-sm font-bold mb-1.5"
                            >
                              Topic Category
                            </label>
                            <input
                              id="faq-category"
                              type="text"
                              value={faqDraft.category}
                              onChange={(e) =>
                                setFaqDraft({
                                  ...faqDraft,
                                  category: e.target.value,
                                })
                              }
                              placeholder="e.g. Timelines, Revisions, SEO & Google"
                              className={inputClass}
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="faq-question"
                              className="block text-sm font-bold mb-1.5"
                            >
                              Question *
                            </label>
                            <input
                              id="faq-question"
                              type="text"
                              value={faqDraft.question}
                              onChange={(e) =>
                                setFaqDraft({
                                  ...faqDraft,
                                  question: e.target.value,
                                })
                              }
                              className={inputClass}
                            />
                          </div>

                          <div>
                            <label
                              htmlFor="faq-answer"
                              className="block text-sm font-bold mb-1.5"
                            >
                              Answer *
                            </label>
                            <textarea
                              id="faq-answer"
                              rows={4}
                              value={faqDraft.answer}
                              onChange={(e) =>
                                setFaqDraft({
                                  ...faqDraft,
                                  answer: e.target.value,
                                })
                              }
                              className={textareaClass}
                            />
                          </div>
                        </div>

                        <div className="flex justify-end gap-3 border-t border-[#141414]/10 pt-4">
                          <button
                            type="button"
                            onClick={() => setFaqDraft(null)}
                            className="rounded-full border border-[#141414]/15 px-5 py-2 text-xs font-bold"
                          >
                            Cancel
                          </button>
                          <button
                            type="button"
                            onClick={() => commitFaqDraft(true)}
                            className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-6 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#FF5A36]"
                          >
                            <Save className="h-4 w-4" aria-hidden="true" />
                            <span>Apply & Save FAQs</span>
                          </button>
                        </div>
                      </div>
                    )}

                    <div className="grid grid-cols-1 gap-4">
                      {faqs.map((item, idx) => (
                        <article
                          key={item.id}
                          className={`rounded-[24px] border bg-white p-5 sm:p-6 shadow-card ${
                            item.isVisible
                              ? "border-[#141414]/10"
                              : "border-dashed border-[#141414]/25 opacity-75"
                          }`}
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div className="space-y-2 max-w-2xl">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="inline-flex items-center gap-1 rounded-full bg-[#CFE3FF] px-3 py-1 text-xs font-extrabold text-[#141414]">
                                  <HelpCircle
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                  <span>{item.category}</span>
                                </span>
                                <span
                                  className={`rounded-full px-2.5 py-1 text-xs font-bold ${
                                    item.isVisible
                                      ? "bg-[#CDEFD9] text-[#141414]"
                                      : "bg-[#EFEDE8] text-[#4A4640]"
                                  }`}
                                >
                                  {item.isVisible ? "Visible" : "Hidden"}
                                </span>
                              </div>
                              <h3 className="font-display text-lg font-extrabold">
                                {item.question}
                              </h3>
                              <p className="text-sm text-[#4A4640] leading-relaxed">
                                {item.answer}
                              </p>
                            </div>

                            <div className="flex flex-wrap items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => moveFaq(idx, -1)}
                                disabled={idx === 0}
                                aria-label={`Move FAQ ${idx + 1} up`}
                                className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-3 py-1.5 text-xs font-bold disabled:opacity-40"
                              >
                                <ArrowUp
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                <span>Up</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => moveFaq(idx, 1)}
                                disabled={idx === faqs.length - 1}
                                aria-label={`Move FAQ ${idx + 1} down`}
                                className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-3 py-1.5 text-xs font-bold disabled:opacity-40"
                              >
                                <ArrowDown
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                <span>Down</span>
                              </button>
                              <button
                                type="button"
                                onClick={() => toggleFaqVisibility(item.id)}
                                className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-3 py-1.5 text-xs font-bold"
                              >
                                {item.isVisible ? "Hide" : "Show"}
                              </button>
                              <button
                                type="button"
                                onClick={() => openEditFaqEditor(item)}
                                className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-white px-3.5 py-1.5 text-xs font-bold hover:border-[#FF5A36] hover:text-[#FF5A36]"
                              >
                                <Pencil
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                <span>Edit</span>
                              </button>
                              {confirmDeleteFaqId === item.id ? (
                                <div className="inline-flex items-center gap-1">
                                  <button
                                    type="button"
                                    onClick={() => removeFaq(item.id)}
                                    className="rounded-full bg-[#FF5A36] px-3 py-1.5 text-xs font-bold text-white"
                                  >
                                    Confirm Delete
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() => setConfirmDeleteFaqId(null)}
                                    className="rounded-full border border-[#141414]/15 px-2.5 py-1.5 text-xs font-semibold"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteFaqId(item.id)}
                                  className="inline-flex items-center gap-1 rounded-full border border-[#FF5A36]/30 bg-[#FFF2EE] px-3 py-1.5 text-xs font-bold text-[#9E2810]"
                                >
                                  <Trash2
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                  <span>Delete</span>
                                </button>
                              )}
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  </>
                )}
              </section>
            )}

            {/* ============================================================== */}
            {/* TAB 6: CONTACT DETAILS                                         */}
            {/* ============================================================== */}
            {activeTab === "contact" && (
              <section
                aria-labelledby="tab-heading-contact"
                className="space-y-6"
              >
                {/* Amber Zero-Budget Email Transparency Banner */}
                {!contact.emailNotificationsConfigured && (
                  <div
                    role="note"
                    className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 rounded-[24px] border border-[#D49B16] bg-[#FFF4CC] p-5 text-sm text-[#141414] shadow-sm"
                  >
                    <div className="flex items-start gap-3">
                      <AlertTriangle
                        className="h-5 w-5 shrink-0 text-[#B07B00] mt-0.5"
                        aria-hidden="true"
                      />
                      <div>
                        <p className="font-display font-extrabold text-base text-[#141414]">
                          Zero-Budget Demo Mode — Outbound Email Alerts Not
                          Configured
                        </p>
                        <p className="mt-1 text-xs sm:text-sm text-[#4A4640] leading-relaxed">
                          Paid SMTP or transactional email services are
                          intentionally disabled in PKR 0 evaluation mode. Every
                          contact form submission is genuinely validated and
                          saved directly in your database under the{" "}
                          <strong>Enquiries Inbox</strong> tab.
                        </p>
                      </div>
                    </div>

                    <button
                      type="button"
                      onClick={() => setActiveTab("enquiries")}
                      className="shrink-0 rounded-full bg-[#141414] px-4 py-2 text-xs font-bold text-[#FAF8F4] hover:bg-[#FF5A36]"
                    >
                      Open Enquiries Inbox →
                    </button>
                  </div>
                )}

                <div className="rounded-[28px] border border-[#141414]/10 bg-white p-6 sm:p-8 shadow-card space-y-6">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#141414]/10 pb-6">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CFE3FF] px-3 py-1 text-xs font-bold text-[#141414]">
                        <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                        6 · Contact Details
                      </span>
                      <h1
                        id="tab-heading-contact"
                        className="mt-2.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141414]"
                      >
                        Public Contact Channels & Social Profiles
                      </h1>
                      <p className="mt-1 text-sm text-[#4A4640]">
                        Edit public email, phone, WhatsApp, location, working
                        hours, social links, and demo placeholder flags.
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={savingSection === "contact"}
                      onClick={() =>
                        saveCmsSection("contact", contact, "Contact Details")
                      }
                      className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-6 py-3 text-sm font-bold text-white shadow-badge transition-colors hover:bg-[#141414] disabled:opacity-60"
                    >
                      {savingSection === "contact" ? (
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                      ) : (
                        <Save className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span>Save Contact Details</span>
                    </button>
                  </div>

                  {/* Demo Placeholder Mode Toggle */}
                  <div className="rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] p-4 flex items-start gap-3">
                    <input
                      id="contact-demo-mode"
                      type="checkbox"
                      checked={contact.isDemoPlaceholderMode}
                      onChange={(e) =>
                        setContact({
                          ...contact,
                          isDemoPlaceholderMode: e.target.checked,
                        })
                      }
                      className="mt-1 h-4 w-4 rounded border-[#141414]/30 accent-[#FF5A36]"
                    />
                    <label
                      htmlFor="contact-demo-mode"
                      className="text-sm cursor-pointer"
                    >
                      <span className="font-bold text-[#141414] block">
                        Display &ldquo;Sample Demo Placeholder&rdquo; Notice on
                        Public Contact Page
                      </span>
                      <span className="text-xs text-[#4A4640]">
                        Keep enabled while sample credentials (such as{" "}
                        <code>demo@example.com</code> or{" "}
                        <code>+92 300 0000000 DEMO</code>) are shown publicly.
                        Uncheck once you replace them with verified business
                        contact channels.
                      </span>
                    </label>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Public Contact Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        value={contact.publicEmail}
                        onChange={(e) =>
                          setContact({
                            ...contact,
                            publicEmail: e.target.value,
                          })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-phone"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Public Phone Display
                      </label>
                      <input
                        id="contact-phone"
                        type="text"
                        value={contact.publicPhone}
                        onChange={(e) =>
                          setContact({
                            ...contact,
                            publicPhone: e.target.value,
                          })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-wa-display"
                        className="block text-sm font-bold mb-1.5"
                      >
                        WhatsApp Display Label
                      </label>
                      <input
                        id="contact-wa-display"
                        type="text"
                        value={contact.whatsappDisplay}
                        onChange={(e) =>
                          setContact({
                            ...contact,
                            whatsappDisplay: e.target.value,
                          })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-wa-url"
                        className="block text-sm font-bold mb-1.5"
                      >
                        WhatsApp Action URL
                      </label>
                      <input
                        id="contact-wa-url"
                        type="text"
                        value={contact.whatsappUrl}
                        onChange={(e) =>
                          setContact({
                            ...contact,
                            whatsappUrl: e.target.value,
                          })
                        }
                        placeholder="https://wa.me/... or #contact"
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-location"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Location Text
                      </label>
                      <input
                        id="contact-location"
                        type="text"
                        value={contact.locationText}
                        onChange={(e) =>
                          setContact({
                            ...contact,
                            locationText: e.target.value,
                          })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-hours"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Working Hours Note
                      </label>
                      <input
                        id="contact-hours"
                        type="text"
                        value={contact.workingHoursNote}
                        onChange={(e) =>
                          setContact({
                            ...contact,
                            workingHoursNote: e.target.value,
                          })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="contact-email-status-note"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Enquiry Storage & Email Status Explanation
                      </label>
                      <textarea
                        id="contact-email-status-note"
                        rows={2}
                        value={contact.emailStatusExplanation}
                        onChange={(e) =>
                          setContact({
                            ...contact,
                            emailStatusExplanation: e.target.value,
                          })
                        }
                        className={textareaClass}
                      />
                    </div>
                  </div>

                  {/* Social Links Editor */}
                  <div className="border-t border-[#141414]/10 pt-5 space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h2 className="font-display text-lg font-extrabold">
                          Social Profile Links
                        </h2>
                        <p className="text-xs text-[#4A4640]">
                          Add or edit footer and contact page social links. Mark
                          unverified demo links as placeholders.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={() => {
                          const newSocial: SocialLinkItem = {
                            id: `soc-${Date.now()}`,
                            platform: "Website",
                            label: "Profile Link (Demo Placeholder)",
                            url: "#demo-social-placeholder",
                            isPlaceholder: true,
                          };
                          setContact({
                            ...contact,
                            socialLinks: [...contact.socialLinks, newSocial],
                          });
                        }}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-3.5 py-1.5 text-xs font-bold hover:bg-white"
                      >
                        <Plus className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Add Social Link</span>
                      </button>
                    </div>

                    <div className="space-y-3">
                      {contact.socialLinks.map((soc, idx) => (
                        <div
                          key={soc.id}
                          className="grid grid-cols-1 gap-3 rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] p-4 sm:grid-cols-12 sm:items-end"
                        >
                          <div className="sm:col-span-3">
                            <label
                              htmlFor={`soc-platform-${soc.id}`}
                              className="block text-xs font-bold mb-1"
                            >
                              Platform
                            </label>
                            <input
                              id={`soc-platform-${soc.id}`}
                              type="text"
                              value={soc.platform}
                              onChange={(e) => {
                                const next = [...contact.socialLinks];
                                next[idx] = {
                                  ...next[idx],
                                  platform: e.target.value,
                                };
                                setContact({ ...contact, socialLinks: next });
                              }}
                              className="w-full rounded-xl border border-[#141414]/15 bg-white px-3 py-2 text-xs font-semibold"
                            />
                          </div>

                          <div className="sm:col-span-4">
                            <label
                              htmlFor={`soc-label-${soc.id}`}
                              className="block text-xs font-bold mb-1"
                            >
                              Display Label
                            </label>
                            <input
                              id={`soc-label-${soc.id}`}
                              type="text"
                              value={soc.label}
                              onChange={(e) => {
                                const next = [...contact.socialLinks];
                                next[idx] = {
                                  ...next[idx],
                                  label: e.target.value,
                                };
                                setContact({ ...contact, socialLinks: next });
                              }}
                              className="w-full rounded-xl border border-[#141414]/15 bg-white px-3 py-2 text-xs"
                            />
                          </div>

                          <div className="sm:col-span-3">
                            <label
                              htmlFor={`soc-url-${soc.id}`}
                              className="block text-xs font-bold mb-1"
                            >
                              URL
                            </label>
                            <input
                              id={`soc-url-${soc.id}`}
                              type="text"
                              value={soc.url}
                              onChange={(e) => {
                                const next = [...contact.socialLinks];
                                next[idx] = {
                                  ...next[idx],
                                  url: e.target.value,
                                };
                                setContact({ ...contact, socialLinks: next });
                              }}
                              className="w-full rounded-xl border border-[#141414]/15 bg-white px-3 py-2 text-xs font-mono"
                            />
                          </div>

                          <div className="sm:col-span-2 flex items-center justify-between sm:justify-end gap-2">
                            <label
                              htmlFor={`soc-ph-${soc.id}`}
                              className="inline-flex items-center gap-1.5 text-xs font-semibold cursor-pointer"
                            >
                              <input
                                id={`soc-ph-${soc.id}`}
                                type="checkbox"
                                checked={soc.isPlaceholder}
                                onChange={(e) => {
                                  const next = [...contact.socialLinks];
                                  next[idx] = {
                                    ...next[idx],
                                    isPlaceholder: e.target.checked,
                                  };
                                  setContact({ ...contact, socialLinks: next });
                                }}
                                className="h-3.5 w-3.5 accent-[#FF5A36]"
                              />
                              <span>Demo</span>
                            </label>

                            <button
                              type="button"
                              onClick={() =>
                                setContact({
                                  ...contact,
                                  socialLinks: contact.socialLinks.filter(
                                    (item) => item.id !== soc.id
                                  ),
                                })
                              }
                              aria-label={`Remove ${soc.platform}`}
                              className="rounded-xl border border-[#FF5A36]/30 bg-[#FFF2EE] p-2 text-[#9E2810] hover:bg-[#FF5A36] hover:text-white"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* ============================================================== */}
            {/* TAB 7: ENQUIRIES INBOX                                         */}
            {/* ============================================================== */}
            {activeTab === "enquiries" && (
              <section
                aria-labelledby="tab-heading-enquiries"
                className="space-y-6"
              >
                <div className="rounded-[28px] border border-[#141414]/10 bg-white p-6 sm:p-8 shadow-card space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE27A] px-3 py-1 text-xs font-bold text-[#141414]">
                          <Inbox className="h-3.5 w-3.5" aria-hidden="true" />
                          7 · Enquiries Inbox
                        </span>
                        {newEnquiriesCount > 0 && (
                          <span className="inline-flex items-center rounded-full bg-[#FF5A36] px-3 py-1 text-xs font-extrabold text-white">
                            {newEnquiriesCount} Unread New
                          </span>
                        )}
                      </div>
                      <h1
                        id="tab-heading-enquiries"
                        className="mt-2.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141414]"
                      >
                        Submitted Website Enquiries ({enquiries.length})
                      </h1>
                      <p className="mt-1 text-sm text-[#4A4640]">
                        Review project enquiries saved from the public contact
                        form, update lead status, or export a CSV spreadsheet.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2.5">
                      <button
                        type="button"
                        onClick={refreshEnquiries}
                        disabled={isRefreshingEnquiries}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-4 py-2.5 text-xs sm:text-sm font-bold hover:bg-white disabled:opacity-60"
                      >
                        <RefreshCw
                          className={`h-3.5 w-3.5 ${
                            isRefreshingEnquiries ? "animate-spin" : ""
                          }`}
                          aria-hidden="true"
                        />
                        <span>Refresh</span>
                      </button>

                      <a
                        href="/api/admin/backup?format=csv"
                        download
                        className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#FAF8F4] shadow-badge transition-colors hover:bg-[#FF5A36] hover:text-white"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>Export CSV</span>
                      </a>
                    </div>
                  </div>

                  {/* Filter Pills & Search */}
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-t border-[#141414]/10 pt-5">
                    <div
                      role="group"
                      aria-label="Filter enquiries by status"
                      className="flex flex-wrap gap-2"
                    >
                      {(
                        [
                          {
                            id: "all",
                            label: "All",
                            count: enquiries.length,
                          },
                          {
                            id: "new",
                            label: "New",
                            count: enquiries.filter((e) => e.status === "new")
                              .length,
                          },
                          {
                            id: "in_progress",
                            label: "In Progress",
                            count: enquiries.filter(
                              (e) => e.status === "in_progress"
                            ).length,
                          },
                          {
                            id: "closed",
                            label: "Closed",
                            count: enquiries.filter(
                              (e) => e.status === "closed"
                            ).length,
                          },
                        ] as const
                      ).map((pill) => {
                        const active = enquiryFilter === pill.id;
                        return (
                          <button
                            key={pill.id}
                            type="button"
                            onClick={() => setEnquiryFilter(pill.id)}
                            aria-pressed={active}
                            className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-bold transition-all border ${
                              active
                                ? "border-[#141414] bg-[#141414] text-[#FAF8F4]"
                                : "border-[#141414]/15 bg-[#FAF8F4] text-[#141414] hover:bg-white"
                            }`}
                          >
                            <span>{pill.label}</span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[11px] ${
                                active
                                  ? "bg-white/20 text-white"
                                  : "bg-white text-[#4A4640]"
                              }`}
                            >
                              {pill.count}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="relative w-full sm:w-64">
                      <label htmlFor="enquiry-search" className="sr-only">
                        Search enquiries
                      </label>
                      <Search
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8C877E]"
                        aria-hidden="true"
                      />
                      <input
                        id="enquiry-search"
                        type="search"
                        value={enquirySearch}
                        onChange={(e) => setEnquirySearch(e.target.value)}
                        placeholder="Search name, email, service…"
                        className="w-full rounded-full border border-[#141414]/15 bg-[#FAF8F4] pl-9 pr-4 py-2 text-xs text-[#141414] placeholder:text-[#8C877E] focus:border-[#FF5A36] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Enquiries List */}
                {filteredEnquiries.length === 0 ? (
                  <div className="rounded-[28px] border border-[#141414]/10 bg-white p-10 text-center shadow-card">
                    <Inbox
                      className="mx-auto h-10 w-10 text-[#8C877E]"
                      aria-hidden="true"
                    />
                    <h2 className="mt-3 font-display text-xl font-extrabold">
                      No matching enquiries yet
                    </h2>
                    <p className="mt-1 text-sm text-[#4A4640]">
                      Submit a test enquiry on the public{" "}
                      <a
                        href="/contact"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="font-bold text-[#FF5A36] underline"
                      >
                        /contact
                      </a>{" "}
                      page to inspect real-time persistence here.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {filteredEnquiries.map((enq) => {
                      const isBusy = busyEnquiryId === enq.id;
                      const statusBadge =
                        enq.status === "new"
                          ? {
                              bg: "#FFE27A",
                              label: "New",
                            }
                          : enq.status === "in_progress"
                          ? {
                              bg: "#CFE3FF",
                              label: "In Progress",
                            }
                          : {
                              bg: "#CDEFD9",
                              label: "Closed",
                            };

                      return (
                        <article
                          key={enq.id}
                          className="rounded-[24px] border border-[#141414]/10 bg-white p-5 sm:p-6 shadow-card space-y-4"
                        >
                          <div className="flex flex-wrap items-start justify-between gap-3">
                            <div>
                              <div className="flex flex-wrap items-center gap-2">
                                <span
                                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold text-[#141414]"
                                  style={{ backgroundColor: statusBadge.bg }}
                                >
                                  {enq.status === "new" && (
                                    <span
                                      className="h-2 w-2 rounded-full bg-[#FF5A36]"
                                      aria-hidden="true"
                                    />
                                  )}
                                  <span>{statusBadge.label}</span>
                                </span>

                                {enq.serviceInterest && (
                                  <span className="rounded-full bg-[#FFD0E4] px-3 py-1 text-xs font-bold text-[#141414]">
                                    {enq.serviceInterest}
                                  </span>
                                )}

                                {enq.timeline && (
                                  <span className="rounded-full border border-[#141414]/10 bg-[#FAF8F4] px-3 py-1 text-xs font-semibold text-[#4A4640]">
                                    Timeline: {enq.timeline}
                                  </span>
                                )}

                                <span className="text-xs text-[#8C877E]">
                                  {formatDateTime(enq.createdAt)}
                                </span>
                              </div>

                              <h3 className="mt-2 font-display text-xl font-extrabold text-[#141414]">
                                {enq.fullName}
                              </h3>

                              <div className="mt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs sm:text-sm text-[#4A4640]">
                                <a
                                  href={`mailto:${enq.email}`}
                                  className="inline-flex items-center gap-1.5 font-semibold text-[#141414] hover:text-[#FF5A36]"
                                >
                                  <Mail
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                  <span>{enq.email}</span>
                                </a>
                                {enq.phone && (
                                  <span>Phone: {enq.phone}</span>
                                )}
                                <span>
                                  Demo Consent:{" "}
                                  <strong>
                                    {enq.consentAccepted ? "Accepted" : "No"}
                                  </strong>
                                </span>
                              </div>
                            </div>

                            {/* 1-Click Status & Delete Controls */}
                            <div className="flex flex-wrap items-center gap-1.5">
                              <button
                                type="button"
                                disabled={isBusy || enq.status === "new"}
                                onClick={() =>
                                  updateEnquiryStatus(enq.id, "new")
                                }
                                className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                                  enq.status === "new"
                                    ? "border-[#141414] bg-[#FFE27A] text-[#141414]"
                                    : "border-[#141414]/15 bg-[#FAF8F4] hover:bg-[#FFE27A]/60"
                                } disabled:opacity-60`}
                              >
                                Mark New
                              </button>

                              <button
                                type="button"
                                disabled={
                                  isBusy || enq.status === "in_progress"
                                }
                                onClick={() =>
                                  updateEnquiryStatus(enq.id, "in_progress")
                                }
                                className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                                  enq.status === "in_progress"
                                    ? "border-[#141414] bg-[#CFE3FF] text-[#141414]"
                                    : "border-[#141414]/15 bg-[#FAF8F4] hover:bg-[#CFE3FF]/60"
                                } disabled:opacity-60`}
                              >
                                Mark In Progress
                              </button>

                              <button
                                type="button"
                                disabled={isBusy || enq.status === "closed"}
                                onClick={() =>
                                  updateEnquiryStatus(enq.id, "closed")
                                }
                                className={`rounded-full border px-3 py-1.5 text-xs font-bold transition-colors ${
                                  enq.status === "closed"
                                    ? "border-[#141414] bg-[#CDEFD9] text-[#141414]"
                                    : "border-[#141414]/15 bg-[#FAF8F4] hover:bg-[#CDEFD9]/60"
                                } disabled:opacity-60`}
                              >
                                Mark Closed
                              </button>

                              {confirmDeleteEnquiryId === enq.id ? (
                                <div className="inline-flex items-center gap-1">
                                  <button
                                    type="button"
                                    disabled={isBusy}
                                    onClick={() => deleteEnquiry(enq.id)}
                                    className="rounded-full bg-[#FF5A36] px-3 py-1.5 text-xs font-bold text-white"
                                  >
                                    Confirm Delete
                                  </button>
                                  <button
                                    type="button"
                                    onClick={() =>
                                      setConfirmDeleteEnquiryId(null)
                                    }
                                    className="rounded-full border border-[#141414]/15 px-2.5 py-1.5 text-xs font-semibold"
                                  >
                                    Cancel
                                  </button>
                                </div>
                              ) : (
                                <button
                                  type="button"
                                  disabled={isBusy}
                                  onClick={() =>
                                    setConfirmDeleteEnquiryId(enq.id)
                                  }
                                  className="inline-flex items-center gap-1 rounded-full border border-[#FF5A36]/30 bg-[#FFF2EE] px-3 py-1.5 text-xs font-bold text-[#9E2810] hover:bg-[#FF5A36] hover:text-white"
                                >
                                  <Trash2
                                    className="h-3.5 w-3.5"
                                    aria-hidden="true"
                                  />
                                  <span>Delete</span>
                                </button>
                              )}
                            </div>
                          </div>

                          {/* Full Message Container */}
                          <div className="rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] p-4 text-sm text-[#141414] whitespace-pre-wrap leading-relaxed">
                            {enq.message}
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>
            )}

            {/* ============================================================== */}
            {/* TAB 8: SEO, BACKUPS & ADMIN ACCESS                             */}
            {/* ============================================================== */}
            {activeTab === "seo_system" && (
              <section
                aria-labelledby="tab-heading-seo-system"
                className="space-y-6"
              >
                {/* CARD 1: SEO SETTINGS */}
                <div className="rounded-[28px] border border-[#141414]/10 bg-white p-6 sm:p-8 shadow-card space-y-6">
                  <div className="flex flex-wrap items-start justify-between gap-4 border-b border-[#141414]/10 pb-6">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CDEFD9] px-3 py-1 text-xs font-bold text-[#141414]">
                        <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                        8A · Live Technical SEO Settings
                      </span>
                      <h1
                        id="tab-heading-seo-system"
                        className="mt-2.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141414]"
                      >
                        SEO Metadata, Backups & Admin Security
                      </h1>
                      <p className="mt-1 text-sm text-[#4A4640]">
                        Control global titles, descriptions, Open Graph social
                        cards, indexing rules, and per-page metadata overrides.
                      </p>
                    </div>

                    <button
                      type="button"
                      disabled={savingSection === "seo"}
                      onClick={() =>
                        saveCmsSection("seo", seo, "SEO Metadata Settings")
                      }
                      className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-6 py-3 text-sm font-bold text-white shadow-badge transition-colors hover:bg-[#141414] disabled:opacity-60"
                    >
                      {savingSection === "seo" ? (
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                      ) : (
                        <Save className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span>Save SEO Settings</span>
                    </button>
                  </div>

                  {/* Live SSR HTML Source Confirmation Note */}
                  <div className="rounded-2xl border border-[#141414]/15 bg-[#CFE3FF]/45 p-4 text-xs sm:text-sm text-[#141414] leading-relaxed">
                    <strong>Live HTML Page Source Verification:</strong> Every
                    page title, meta description, Open Graph tag, canonical
                    base, and robots directive saved below is server-rendered
                    directly in the live HTML document response (verifiable via{" "}
                    <code>View Page Source</code> or <code>curl</code>—not
                    client-only JavaScript).
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="sm:col-span-2">
                      <label
                        htmlFor="seo-site-title"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Default Site Title (Homepage{" "}
                        <code>&lt;title&gt;</code>)
                      </label>
                      <input
                        id="seo-site-title"
                        type="text"
                        value={seo.siteTitle}
                        onChange={(e) =>
                          setSeo({ ...seo, siteTitle: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="seo-meta-desc"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Default Meta Description
                      </label>
                      <textarea
                        id="seo-meta-desc"
                        rows={2}
                        value={seo.metaDescription}
                        onChange={(e) =>
                          setSeo({ ...seo, metaDescription: e.target.value })
                        }
                        className={textareaClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="seo-og-title"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Open Graph Social Title
                      </label>
                      <input
                        id="seo-og-title"
                        type="text"
                        value={seo.ogTitle}
                        onChange={(e) =>
                          setSeo({ ...seo, ogTitle: e.target.value })
                        }
                        className={inputClass}
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="seo-canonical-base"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Canonical Base URL
                      </label>
                      <input
                        id="seo-canonical-base"
                        type="text"
                        value={seo.canonicalBase}
                        onChange={(e) =>
                          setSeo({ ...seo, canonicalBase: e.target.value })
                        }
                        placeholder="https://your-domain.com"
                        className={`${inputClass} font-mono`}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <label
                        htmlFor="seo-og-desc"
                        className="block text-sm font-bold mb-1.5"
                      >
                        Open Graph Social Description
                      </label>
                      <textarea
                        id="seo-og-desc"
                        rows={2}
                        value={seo.ogDescription}
                        onChange={(e) =>
                          setSeo({ ...seo, ogDescription: e.target.value })
                        }
                        className={textareaClass}
                      />
                    </div>

                    <div className="sm:col-span-2">
                      <AssetUploadField
                        id="seo-og-image"
                        label="Open Graph Social Share Image (og:image)"
                        value={seo.ogImageUrl}
                        onChange={(ogImageUrl) =>
                          setSeo({ ...seo, ogImageUrl })
                        }
                        onNotify={notify}
                      />
                    </div>

                    {/* Indexing Checkbox */}
                    <div className="sm:col-span-2 rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] p-4 flex items-start gap-3">
                      <input
                        id="seo-allow-indexing"
                        type="checkbox"
                        checked={seo.allowIndexing}
                        onChange={(e) =>
                          setSeo({ ...seo, allowIndexing: e.target.checked })
                        }
                        className="mt-1 h-4 w-4 accent-[#FF5A36]"
                      />
                      <label
                        htmlFor="seo-allow-indexing"
                        className="text-sm cursor-pointer"
                      >
                        <span className="font-bold text-[#141414] block">
                          Allow Search Engine Indexing (
                          <code>
                            {seo.allowIndexing
                              ? "index, follow"
                              : "noindex, nofollow"}
                          </code>
                          )
                        </span>
                        <span className="text-xs text-[#4A4640]">
                          When checked, public pages output{" "}
                          <code>&lt;meta name=&quot;robots&quot; content=&quot;index, follow&quot;&gt;</code>{" "}
                          and allow crawling in <code>/robots.txt</code>. Uncheck
                          to switch the site to <code>noindex, nofollow</code>{" "}
                          during private staging.
                        </span>
                      </label>
                    </div>
                  </div>

                  {/* Per-Page SEO Overrides */}
                  <div className="border-t border-[#141414]/10 pt-5 space-y-4">
                    <div>
                      <h2 className="font-display text-lg font-extrabold">
                        Per-Page Title & Description Overrides
                      </h2>
                      <p className="text-xs text-[#4A4640]">
                        Customize individual page titles and meta descriptions
                        for sub-routes.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {SEO_OVERRIDE_KEYS.map(({ key, label, route }) => {
                        const current = seo.pageOverrides[key] || {
                          title: "",
                          description: "",
                        };
                        return (
                          <div
                            key={key}
                            className="rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] p-4 space-y-3"
                          >
                            <div className="flex items-center justify-between">
                              <span className="font-display font-bold text-sm">
                                {label}
                              </span>
                              <code className="rounded-full bg-white px-2.5 py-0.5 text-xs font-mono text-[#4A4640]">
                                {route}
                              </code>
                            </div>

                            <div>
                              <label
                                htmlFor={`seo-${key}-title`}
                                className="block text-xs font-bold mb-1"
                              >
                                Page Title
                              </label>
                              <input
                                id={`seo-${key}-title`}
                                type="text"
                                value={current.title}
                                onChange={(e) =>
                                  updateSeoOverride(
                                    key,
                                    "title",
                                    e.target.value
                                  )
                                }
                                className="w-full rounded-xl border border-[#141414]/15 bg-white px-3 py-2 text-xs sm:text-sm"
                              />
                            </div>

                            <div>
                              <label
                                htmlFor={`seo-${key}-desc`}
                                className="block text-xs font-bold mb-1"
                              >
                                Meta Description
                              </label>
                              <textarea
                                id={`seo-${key}-desc`}
                                rows={2}
                                value={current.description}
                                onChange={(e) =>
                                  updateSeoOverride(
                                    key,
                                    "description",
                                    e.target.value
                                  )
                                }
                                className="w-full rounded-xl border border-[#141414]/15 bg-white px-3 py-2 text-xs leading-relaxed"
                              />
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </div>

                {/* CARD 2: BACKUP & RESTORE */}
                <div className="rounded-[28px] border border-[#141414]/10 bg-white p-6 sm:p-8 shadow-card space-y-5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE27A] px-3 py-1 text-xs font-bold text-[#141414]">
                      <Download className="h-3.5 w-3.5" aria-hidden="true" />
                      8B · Backup & Restore
                    </span>
                    <h2 className="mt-2.5 font-display text-2xl font-extrabold text-[#141414]">
                      1-Click Site Snapshot & JSON Restore
                    </h2>
                    <p className="mt-1 text-sm text-[#4A4640]">
                      Download a portable JSON snapshot of all site content and
                      enquiries at any time, or restore from a saved JSON backup
                      file.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                    <div className="rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] p-5 flex flex-col justify-between gap-4">
                      <div>
                        <h3 className="font-display text-base font-extrabold">
                          Export Complete JSON Backup
                        </h3>
                        <p className="mt-1 text-xs text-[#4A4640] leading-relaxed">
                          Includes brand settings, page copy, services,
                          portfolio concepts, process steps, FAQs, contact
                          settings, SEO overrides, and enquiry records.
                        </p>
                      </div>
                      <a
                        href="/api/admin/backup?format=json"
                        download
                        className="inline-flex items-center justify-center gap-2 rounded-full bg-[#141414] px-5 py-3 text-xs sm:text-sm font-bold text-[#FAF8F4] transition-colors hover:bg-[#FF5A36] hover:text-white"
                      >
                        <Download className="h-4 w-4" aria-hidden="true" />
                        <span>Download Full JSON Backup</span>
                      </a>
                    </div>

                    <div className="rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] p-5 flex flex-col justify-between gap-4">
                      <div>
                        <h3 className="font-display text-base font-extrabold">
                          Restore from JSON Backup File
                        </h3>
                        <p className="mt-1 text-xs text-[#4A4640] leading-relaxed">
                          Upload a previously exported{" "}
                          <code>FullSiteBackup</code> JSON file to restore all
                          sections immediately.
                        </p>
                      </div>
                      <div>
                        <input
                          ref={restoreInputRef}
                          id="restore-json-input"
                          type="file"
                          accept="application/json,.json"
                          onChange={handleRestoreFile}
                          className="sr-only"
                        />
                        <button
                          type="button"
                          disabled={isRestoringBackup}
                          onClick={() => restoreInputRef.current?.click()}
                          className="w-full inline-flex items-center justify-center gap-2 rounded-full border border-[#141414]/20 bg-white px-5 py-3 text-xs sm:text-sm font-bold text-[#141414] transition-colors hover:border-[#FF5A36] hover:text-[#FF5A36] disabled:opacity-60"
                        >
                          {isRestoringBackup ? (
                            <Loader2
                              className="h-4 w-4 animate-spin"
                              aria-hidden="true"
                            />
                          ) : (
                            <Upload className="h-4 w-4" aria-hidden="true" />
                          )}
                          <span>
                            {isRestoringBackup
                              ? "Restoring Snapshot…"
                              : "Restore from JSON File"}
                          </span>
                        </button>
                      </div>
                    </div>
                  </div>
                </div>

                {/* CARD 3: ADMIN SECURITY & ACCESS */}
                <div className="rounded-[28px] border border-[#141414]/10 bg-white p-6 sm:p-8 shadow-card space-y-8">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD0E4] px-3 py-1 text-xs font-bold text-[#141414]">
                      <ShieldCheck
                        className="h-3.5 w-3.5"
                        aria-hidden="true"
                      />
                      8C · Admin Security & Access
                    </span>
                    <h2 className="mt-2.5 font-display text-2xl font-extrabold text-[#141414]">
                      Change Password & Authorized Admin Allowlist
                    </h2>
                  </div>

                  {/* Change Password Form */}
                  <form
                    onSubmit={handlePasswordChange}
                    className="rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] p-5 space-y-4"
                  >
                    <h3 className="font-display text-lg font-extrabold">
                      Change Owner Password
                    </h3>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="admin-new-password"
                          className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1.5"
                        >
                          New Password (min. 8 characters)
                        </label>
                        <div className="relative">
                          <input
                            id="admin-new-password"
                            type={showNewPassword ? "text" : "password"}
                            autoComplete="new-password"
                            value={newPassword}
                            onChange={(e) => setNewPassword(e.target.value)}
                            placeholder="Enter new password"
                            className="w-full rounded-xl border border-[#141414]/15 bg-white pl-3.5 pr-10 py-2.5 text-sm"
                          />
                          <button
                            type="button"
                            onClick={() => setShowNewPassword((p) => !p)}
                            aria-label={
                              showNewPassword
                                ? "Hide new password"
                                : "Show new password"
                            }
                            className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#4A4640] hover:text-[#141414]"
                          >
                            {showNewPassword ? (
                              <EyeOff className="h-4 w-4" aria-hidden="true" />
                            ) : (
                              <Eye className="h-4 w-4" aria-hidden="true" />
                            )}
                          </button>
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="admin-confirm-password"
                          className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1.5"
                        >
                          Confirm New Password
                        </label>
                        <input
                          id="admin-confirm-password"
                          type={showNewPassword ? "text" : "password"}
                          autoComplete="new-password"
                          value={confirmPassword}
                          onChange={(e) => setConfirmPassword(e.target.value)}
                          placeholder="Repeat new password"
                          className="w-full rounded-xl border border-[#141414]/15 bg-white px-3.5 py-2.5 text-sm"
                        />
                      </div>
                    </div>

                    <button
                      type="submit"
                      disabled={isUpdatingPassword}
                      className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#FAF8F4] hover:bg-[#FF5A36] hover:text-white disabled:opacity-60"
                    >
                      {isUpdatingPassword ? (
                        <Loader2
                          className="h-4 w-4 animate-spin"
                          aria-hidden="true"
                        />
                      ) : (
                        <KeyRound className="h-4 w-4" aria-hidden="true" />
                      )}
                      <span>Update Password</span>
                    </button>
                  </form>

                  {/* Additional Admin Users Allowlist Manager */}
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div>
                        <h3 className="font-display text-lg font-extrabold">
                          Additional Admin Users
                        </h3>
                        <p className="text-xs text-[#4A4640]">
                          Grant or revoke control panel access for team members.
                        </p>
                      </div>
                      <button
                        type="button"
                        onClick={loadAdmins}
                        disabled={isLoadingAdmins}
                        className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-3 py-1.5 text-xs font-bold"
                      >
                        <RefreshCw
                          className={`h-3.5 w-3.5 ${
                            isLoadingAdmins ? "animate-spin" : ""
                          }`}
                          aria-hidden="true"
                        />
                        <span>Refresh List</span>
                      </button>
                    </div>

                    <form
                      onSubmit={handleAddAdmin}
                      className="flex flex-col sm:flex-row gap-2.5"
                    >
                      <div className="flex-1">
                        <label htmlFor="new-admin-email" className="sr-only">
                          New admin email address
                        </label>
                        <input
                          id="new-admin-email"
                          type="email"
                          value={newAdminEmail}
                          onChange={(e) => setNewAdminEmail(e.target.value)}
                          placeholder="teammate@company.com"
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label htmlFor="new-admin-role" className="sr-only">
                          Admin role
                        </label>
                        <select
                          id="new-admin-role"
                          value={newAdminRole}
                          onChange={(e) =>
                            setNewAdminRole(
                              e.target.value as "admin" | "owner"
                            )
                          }
                          className={inputClass}
                        >
                          <option value="admin">Role: Admin</option>
                          <option value="owner">Role: Owner</option>
                        </select>
                      </div>

                      <button
                        type="submit"
                        disabled={isAddingAdmin}
                        className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#FF5A36] px-5 py-2.5 text-xs sm:text-sm font-bold text-white hover:bg-[#141414] disabled:opacity-60"
                      >
                        {isAddingAdmin ? (
                          <Loader2
                            className="h-4 w-4 animate-spin"
                            aria-hidden="true"
                          />
                        ) : (
                          <UserPlus className="h-4 w-4" aria-hidden="true" />
                        )}
                        <span>Add Admin</span>
                      </button>
                    </form>

                    <div className="space-y-2.5">
                      {admins.length === 0 ? (
                        <div className="rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] p-4 text-xs text-[#4A4640]">
                          Primary signed-in session:{" "}
                          <strong className="text-[#141414]">
                            {sessionEmail}
                          </strong>
                          . Add team emails above to authorize additional
                          administrators.
                        </div>
                      ) : (
                        admins.map((adm) => (
                          <div
                            key={adm.id}
                            className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] px-4 py-3"
                          >
                            <div className="flex flex-wrap items-center gap-2.5">
                              <span className="font-bold text-sm text-[#141414]">
                                {adm.email}
                              </span>
                              <span
                                className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
                                  adm.role === "owner"
                                    ? "bg-[#FFE27A] text-[#141414]"
                                    : "bg-[#CFE3FF] text-[#141414]"
                                }`}
                              >
                                {adm.role}
                              </span>
                              {adm.addedAt && (
                                <span className="text-xs text-[#8C877E]">
                                  Added {formatDateTime(adm.addedAt)}
                                </span>
                              )}
                            </div>

                            {confirmDeleteAdminId === adm.id ? (
                              <div className="inline-flex items-center gap-1.5">
                                <button
                                  type="button"
                                  onClick={() => handleDeleteAdmin(adm.id)}
                                  className="rounded-full bg-[#FF5A36] px-3 py-1 text-xs font-bold text-white"
                                >
                                  Confirm Remove
                                </button>
                                <button
                                  type="button"
                                  onClick={() => setConfirmDeleteAdminId(null)}
                                  className="rounded-full border border-[#141414]/15 bg-white px-2.5 py-1 text-xs font-semibold"
                                >
                                  Cancel
                                </button>
                              </div>
                            ) : (
                              <button
                                type="button"
                                onClick={() => setConfirmDeleteAdminId(adm.id)}
                                className="inline-flex items-center gap-1 rounded-full border border-[#FF5A36]/30 bg-[#FFF2EE] px-3 py-1 text-xs font-bold text-[#9E2810] hover:bg-[#FF5A36] hover:text-white"
                              >
                                <Trash2
                                  className="h-3.5 w-3.5"
                                  aria-hidden="true"
                                />
                                <span>Remove</span>
                              </button>
                            )}
                          </div>
                        ))
                      )}
                    </div>
                  </div>
                </div>
              </section>
            )}
          </div>
        </div>
      </main>
    </div>
  );
}

export default OwnerControlPanel;
