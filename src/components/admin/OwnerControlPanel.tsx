"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  AlertTriangle,
  ArrowDown,
  ArrowLeft,
  ArrowRight,
  ArrowUp,
  BookOpen,
  Briefcase,
  Check,
  CheckCircle2,
  ChevronDown,
  Download,
  ExternalLink,
  Eye,
  EyeOff,
  FolderKanban,
  Globe,
  Image as ImageIcon,
  Inbox,
  KeyRound,
  LayoutDashboard,
  Layers,
  Loader2,
  Lock,
  LogOut,
  Mail,
  MessageSquareQuote,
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
  BlogPostItem,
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
  ServiceArchitectureLayer,
  ServiceFaqEntry,
  ServiceItem,
  ServiceTimelinePhase,
  SiteContentBundle,
  SocialLinkItem,
  TestimonialItem,
} from "@/types/cms";
import {
  MANDATORY_DEMO_BADGE,
  MANDATORY_SAMPLE_TESTIMONIAL_BADGE,
  STUDIO_MEDIA_GALLERY,
} from "@/lib/cms/default-seed";
import { BlogPublisherTab } from "@/components/admin/BlogPublisherTab";

export interface OwnerControlPanelProps {
  initialContent: SiteContentBundle;
  initialEnquiries: EnquiryItem[];
  sessionEmail: string;
  storageMode: "supabase" | "local-sandbox";
}

type AdminTabId =
  | "overview"
  | "blog"
  | "services"
  | "portfolio"
  | "testimonials_workflow"
  | "brand_copy"
  | "enquiries"
  | "seo_security";

type WorkflowSubTab = "testimonials" | "process" | "faq";
type BrandCopyAccordionId =
  | "brand"
  | "hero_sections"
  | "about_footer"
  | "contact";
type SeoSecurityAccordionId = "seo" | "backups" | "password" | "admins";
type WizardStep = 1 | 2 | 3;

interface ToastMessage {
  id: number;
  type: "success" | "error";
  text: string;
}

interface DeleteModalState {
  kind: "service" | "portfolio" | "testimonial" | "process" | "faq" | "enquiry" | "admin";
  id: string;
  title: string;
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

const SERVICE_THEMES: { value: ServiceItem["visualTheme"]; label: string }[] = [
  { value: "websites", label: "Business Websites" },
  { value: "funnels", label: "Landing Pages & Funnels" },
  { value: "ecommerce", label: "E-Commerce Storefront" },
  { value: "redesign", label: "Redesign & SEO" },
  { value: "custom", label: "Custom System" },
];

const AVATAR_PRESETS = [
  { label: "Sample Persona 01", url: "/images/avatars/persona-01.webp" },
  { label: "Sample Persona 02", url: "/images/avatars/persona-02.webp" },
  { label: "Sample Persona 03", url: "/images/avatars/persona-03.webp" },
];

const SEO_OVERRIDE_KEYS: {
  key: keyof SeoSettings["pageOverrides"];
  label: string;
  route: string;
}[] = [
  { key: "about", label: "About Page", route: "/about" },
  { key: "services", label: "Services & Blueprints", route: "/services" },
  { key: "portfolio", label: "Demo Concept Portfolio", route: "/portfolio" },
  { key: "blog", label: "Editorial Blog Hub", route: "/blog" },
  { key: "process", label: "Process & FAQ Page", route: "/process" },
  { key: "contact", label: "Contact & Enquiry Page", route: "/contact" },
  { key: "privacy", label: "Demo Privacy Notice", route: "/privacy" },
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

function createDefaultArchitectureLayers(): ServiceArchitectureLayer[] {
  return [
    {
      layerCode: "LAYER 01",
      title: "Responsive Editorial Interface",
      description:
        "Fluid mobile-to-desktop grids, expressive typography, accessible contrast, and clean visitor hierarchy.",
      deliverables: ["Semantic H1–H3 Landmarks", "Mobile-First Grids"],
      accentBg: "#FFE27A",
    },
    {
      layerCode: "LAYER 02",
      title: "Owner Content & Visual CMS",
      description:
        "Guided card-and-drawer dashboard enabling non-technical updates without developer tickets.",
      deliverables: ["Visual Card Manager", "3-Step Guided Drawers"],
      accentBg: "#CFE3FF",
    },
    {
      layerCode: "LAYER 03",
      title: "Validated Intake & Database Security",
      description:
        "Schema-validated enquiry workflows protected by session authentication and Row Level Security.",
      deliverables: ["Server Validation", "Protected Inbox & CSV"],
      accentBg: "#FFD0E4",
    },
    {
      layerCode: "LAYER 04",
      title: "Server-Rendered SEO & Handover",
      description:
        "Live SSR metadata, automatic XML sitemaps, 1-click JSON backups, and sovereign account ownership.",
      deliverables: ["SSR HTML Metadata", "1-Click JSON Backup"],
      accentBg: "#CDEFD9",
    },
  ];
}

function createDefaultTimelinePhases(): ServiceTimelinePhase[] {
  return [
    {
      phase: "Phase 1",
      title: "Architecture & Content Scope",
      outcome: "Approved sitemap, visitor action flow, and deliverable checklist.",
    },
    {
      phase: "Phase 2",
      title: "Responsive Design & Engineering",
      outcome: "Mobile-to-desktop pages built with accessible markup and compressed WebP media.",
    },
    {
      phase: "Phase 3",
      title: "Owner CMS, QA & Sovereign Handover",
      outcome: "Connected dashboard, live SEO verification, and written owner manual.",
    },
  ];
}

/* -------------------------------------------------------------------------- */
/* Reusable Sub-Controls                                                      */
/* -------------------------------------------------------------------------- */

function PastelPicker({
  label = "Card Pastel Theme",
  value,
  onChange,
}: {
  label?: string;
  value: PastelSurface;
  onChange: (next: PastelSurface) => void;
}) {
  return (
    <div>
      <span className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-2">
        {label}
      </span>
      <div className="flex flex-wrap gap-2">
        {PASTEL_OPTIONS.map((opt) => {
          const active = value === opt.value;
          return (
            <button
              key={opt.value}
              type="button"
              onClick={() => onChange(opt.value)}
              style={{ backgroundColor: opt.value }}
              className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs font-bold text-[#141414] border transition-all ${
                active
                  ? "border-[#141414] ring-2 ring-[#141414]/20 shadow-xs"
                  : "border-[#141414]/15 opacity-80 hover:opacity-100"
              }`}
            >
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

function StudioMediaPicker({
  label,
  value,
  pastelBg = "#FAF8F4",
  onChange,
  onUploadImage,
  extraPresets,
}: {
  label: string;
  value: string;
  pastelBg?: string;
  onChange: (url: string) => void;
  onUploadImage: (file: File) => Promise<string | null>;
  extraPresets?: { label: string; url: string }[];
}) {
  const fileRef = useRef<HTMLInputElement | null>(null);
  const [isUploading, setIsUploading] = useState(false);

  async function handleFile(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0];
    if (!file) return;
    setIsUploading(true);
    try {
      const url = await onUploadImage(file);
      if (url) onChange(url);
    } finally {
      setIsUploading(false);
      if (fileRef.current) fileRef.current.value = "";
    }
  }

  const galleryItems = extraPresets
    ? [...extraPresets, ...STUDIO_MEDIA_GALLERY]
    : STUDIO_MEDIA_GALLERY;

  return (
    <div className="rounded-[22px] border border-[#141414]/12 bg-white p-4 space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <span className="block text-sm font-extrabold text-[#141414]">
            {label}
          </span>
          <span className="text-xs text-[#4A4640]">
            Click any studio visual below, upload your own file, or paste a URL.
          </span>
        </div>

        <div className="flex items-center gap-1.5">
          <input
            ref={fileRef}
            type="file"
            accept="image/*,.svg,.ico"
            onChange={handleFile}
            className="sr-only"
          />
          <button
            type="button"
            disabled={isUploading}
            onClick={() => fileRef.current?.click()}
            className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#FF5A36] disabled:opacity-60"
          >
            {isUploading ? (
              <Loader2 className="h-3.5 w-3.5 animate-spin" aria-hidden="true" />
            ) : (
              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
            )}
            <span>{isUploading ? "Uploading…" : "Upload Image"}</span>
          </button>
          {value && (
            <button
              type="button"
              onClick={() => onChange("")}
              className="rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-3 py-1.5 text-xs font-bold text-[#4A4640] hover:text-[#141414]"
            >
              Clear
            </button>
          )}
        </div>
      </div>

      {/* Live Preview */}
      <div
        className="relative h-36 w-full overflow-hidden rounded-2xl border border-[#141414]/12 flex items-end p-2.5"
        style={{ backgroundColor: pastelBg }}
      >
        {value ? (
          /* eslint-disable-next-line @next/next/no-img-element */
          <img
            src={value}
            alt="Selected visual preview"
            className="absolute inset-0 h-full w-full object-cover"
          />
        ) : (
          <div className="absolute inset-0 flex items-center justify-center text-[#141414]/35">
            <ImageIcon className="h-9 w-9" aria-hidden="true" />
          </div>
        )}
        <span className="relative z-10 rounded-full bg-white/90 px-2.5 py-0.5 font-mono text-[11px] font-bold text-[#141414] truncate max-w-full">
          {value || "No image selected"}
        </span>
      </div>

      <input
        type="text"
        aria-label={`${label} URL`}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        placeholder="/images/... or https://..."
        className="w-full rounded-xl border border-[#141414]/15 bg-[#FAF8F4] px-3.5 py-2 font-mono text-xs text-[#141414] focus:border-[#FF5A36] focus:bg-white focus:outline-none"
      />

      <div className="grid grid-cols-3 sm:grid-cols-5 gap-2 max-h-48 overflow-y-auto pr-1">
        {galleryItems.map((media) => {
          const active = value === media.url;
          return (
            <button
              key={media.url}
              type="button"
              onClick={() => onChange(media.url)}
              className={`overflow-hidden rounded-xl border-2 text-left transition-all ${
                active
                  ? "border-[#FF5A36] ring-2 ring-[#FF5A36]/25"
                  : "border-[#141414]/10 hover:border-[#141414]"
              }`}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={media.url}
                alt={media.label}
                className="h-14 w-full object-cover bg-[#FAF8F4]"
              />
              <div className="bg-white px-1.5 py-0.5 text-[10px] font-bold text-[#141414] truncate">
                {media.label}
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}

function BulletListEditor({
  label,
  helper,
  items,
  onChange,
  placeholder = "Add bullet item…",
}: {
  label: string;
  helper?: string;
  items: string[];
  onChange: (next: string[]) => void;
  placeholder?: string;
}) {
  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <div>
          <span className="block text-xs font-extrabold uppercase tracking-wider text-[#141414]">
            {label}
          </span>
          {helper && <span className="text-xs text-[#4A4640]">{helper}</span>}
        </div>
        <button
          type="button"
          onClick={() => onChange([...items, ""])}
          className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-3 py-1 text-xs font-bold text-[#141414] hover:border-[#FF5A36]"
        >
          <Plus className="h-3 w-3" aria-hidden="true" />
          <span>Add Item</span>
        </button>
      </div>

      <div className="space-y-2">
        {items.map((item, idx) => (
          <div key={idx} className="flex items-center gap-2">
            <span className="inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#FFE27A] text-[11px] font-extrabold text-[#141414]">
              {idx + 1}
            </span>
            <input
              type="text"
              aria-label={`${label} item ${idx + 1}`}
              value={item}
              onChange={(e) => {
                const next = [...items];
                next[idx] = e.target.value;
                onChange(next);
              }}
              placeholder={placeholder}
              className="flex-1 rounded-xl border border-[#141414]/15 bg-[#FAF8F4] px-3.5 py-2 text-sm text-[#141414] focus:border-[#FF5A36] focus:bg-white focus:outline-none"
            />
            <button
              type="button"
              onClick={() => onChange(items.filter((_, i) => i !== idx))}
              aria-label={`Remove ${label} item ${idx + 1}`}
              className="rounded-full p-1.5 text-[#8C877E] hover:bg-[#FFF2EE] hover:text-[#9E2810]"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        ))}
      </div>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/* Main OwnerControlPanel Studio Component                                    */
/* -------------------------------------------------------------------------- */

export function OwnerControlPanel({
  initialContent,
  initialEnquiries,
  sessionEmail,
  storageMode,
}: OwnerControlPanelProps) {
  const router = useRouter();

  const [activeTab, setActiveTab] = useState<AdminTabId>("overview");
  const [workflowSubTab, setWorkflowSubTab] =
    useState<WorkflowSubTab>("testimonials");
  const [openBrandAccordion, setOpenBrandAccordion] =
    useState<BrandCopyAccordionId | null>("brand");
  const [openSeoAccordion, setOpenSeoAccordion] =
    useState<SeoSecurityAccordionId | null>("seo");
  const [blogAutoOpenTrigger, setBlogAutoOpenTrigger] = useState(0);

  const [lastUpdatedAt, setLastUpdatedAt] = useState<string>(
    initialContent.updatedAt
  );

  // All 10 CMS Sections
  const [brand, setBrand] = useState<BrandSettings>(initialContent.brand);
  const [pages, setPages] = useState<PageContent>(initialContent.pages);
  const [services, setServices] = useState<ServiceItem[]>(() =>
    [...initialContent.services].sort((a, b) => a.orderIndex - b.orderIndex)
  );
  const [portfolio, setPortfolio] = useState<PortfolioItem[]>(() =>
    [...initialContent.portfolio].sort((a, b) => a.orderIndex - b.orderIndex)
  );
  const [blogPosts, setBlogPosts] = useState<BlogPostItem[]>(() =>
    [...(initialContent.blogPosts || [])].sort(
      (a, b) => a.orderIndex - b.orderIndex
    )
  );
  const [testimonials, setTestimonials] = useState<TestimonialItem[]>(() =>
    [...(initialContent.testimonials || [])].sort(
      (a, b) => a.orderIndex - b.orderIndex
    )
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

  // Enquiries State + Detail Inspector Drawer
  const [enquiries, setEnquiries] = useState<EnquiryItem[]>(initialEnquiries);
  const [enquiryFilter, setEnquiryFilter] = useState<"all" | EnquiryStatus>(
    "all"
  );
  const [enquirySearch, setEnquirySearch] = useState("");
  const [isRefreshingEnquiries, setIsRefreshingEnquiries] = useState(false);
  const [busyEnquiryId, setBusyEnquiryId] = useState<string | null>(null);
  const [inspectedEnquiryId, setInspectedEnquiryId] = useState<string | null>(
    null
  );

  // 3-Step Service Wizard Drawer State
  const [serviceDraft, setServiceDraft] = useState<ServiceItem | null>(null);
  const [serviceTagsText, setServiceTagsText] = useState("");
  const [serviceStep, setServiceStep] = useState<WizardStep>(1);
  const [serviceIsNew, setServiceIsNew] = useState(false);
  const [serviceSlugTouched, setServiceSlugTouched] = useState(false);

  // 3-Step Portfolio Concept Wizard Drawer State
  const [portfolioDraft, setPortfolioDraft] = useState<PortfolioItem | null>(
    null
  );
  const [portfolioStep, setPortfolioStep] = useState<WizardStep>(1);
  const [portfolioIsNew, setPortfolioIsNew] = useState(false);
  const [portfolioSlugTouched, setPortfolioSlugTouched] = useState(false);

  // Focused Modal Editors for Testimonials, Process Steps & FAQs
  const [testimonialDraft, setTestimonialDraft] =
    useState<TestimonialItem | null>(null);
  const [testimonialIsNew, setTestimonialIsNew] = useState(false);

  const [processDraft, setProcessDraft] = useState<ProcessStep | null>(null);
  const [processIsNew, setProcessIsNew] = useState(false);
  const [processHighlightsText, setProcessHighlightsText] = useState("");

  const [faqDraft, setFaqDraft] = useState<FaqItem | null>(null);
  const [faqIsNew, setFaqIsNew] = useState(false);

  // Unified Delete Confirmation Modal
  const [deleteModal, setDeleteModal] = useState<DeleteModalState | null>(null);

  // Saving, Upload, Backup, Password & Admins State
  const [savingSection, setSavingSection] = useState<string | null>(null);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const [toast, setToast] = useState<ToastMessage | null>(null);

  const restoreInputRef = useRef<HTMLInputElement | null>(null);
  const [isRestoringBackup, setIsRestoringBackup] = useState(false);

  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [isUpdatingPassword, setIsUpdatingPassword] = useState(false);

  const [admins, setAdmins] = useState<AdminUserRecord[]>([]);
  const [isLoadingAdmins, setIsLoadingAdmins] = useState(false);
  const [newAdminEmail, setNewAdminEmail] = useState("");
  const [newAdminRole, setNewAdminRole] = useState<"admin" | "owner">("admin");
  const [isAddingAdmin, setIsAddingAdmin] = useState(false);

  const notify = useCallback((type: "success" | "error", text: string) => {
    setToast({ id: Date.now(), type, text });
  }, []);

  useEffect(() => {
    if (!toast) return;
    const timer = window.setTimeout(() => {
      setToast((current) => (current?.id === toast.id ? null : current));
    }, 5000);
    return () => window.clearTimeout(timer);
  }, [toast]);

  // Global Escape listener for drawers & modals
  useEffect(() => {
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key !== "Escape" || savingSection) return;
      if (deleteModal) {
        setDeleteModal(null);
      } else if (serviceDraft) {
        setServiceDraft(null);
      } else if (portfolioDraft) {
        setPortfolioDraft(null);
      } else if (testimonialDraft) {
        setTestimonialDraft(null);
      } else if (processDraft) {
        setProcessDraft(null);
      } else if (faqDraft) {
        setFaqDraft(null);
      } else if (inspectedEnquiryId) {
        setInspectedEnquiryId(null);
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [
    deleteModal,
    serviceDraft,
    portfolioDraft,
    testimonialDraft,
    processDraft,
    faqDraft,
    inspectedEnquiryId,
    savingSection,
  ]);

  const applyBundleToState = useCallback((bundle: SiteContentBundle) => {
    setBrand(bundle.brand);
    setPages(bundle.pages);
    setServices(
      [...bundle.services].sort((a, b) => a.orderIndex - b.orderIndex)
    );
    setPortfolio(
      [...bundle.portfolio].sort((a, b) => a.orderIndex - b.orderIndex)
    );
    if (Array.isArray(bundle.blogPosts)) {
      setBlogPosts(
        [...bundle.blogPosts].sort((a, b) => a.orderIndex - b.orderIndex)
      );
    }
    if (Array.isArray(bundle.testimonials)) {
      setTestimonials(
        [...bundle.testimonials].sort((a, b) => a.orderIndex - b.orderIndex)
      );
    }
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
      | "blogPosts"
      | "testimonials"
      | "processSteps"
      | "faqs"
      | "contact"
      | "seo"
  >(section: K, data: SiteContentBundle[K], successLabel: string) {
    setSavingSection(section);
    try {
      const response = await fetch("/api/admin/cms", {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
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

      notify("success", `✓ Saved & Published Live — ${successLabel}`);
      router.refresh();
      return true;
    } catch {
      notify("error", `Network error while saving ${successLabel}.`);
      return false;
    } finally {
      setSavingSection(null);
    }
  }

  const uploadImageFile = useCallback(
    async (file: File): Promise<string | null> => {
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
          notify(
            "error",
            payload.error || "Image upload failed. Check format and 2MB limit."
          );
          return null;
        }
        notify("success", "✓ Image uploaded cleanly to media storage.");
        return payload.url;
      } catch {
        notify("error", "Network error while uploading image.");
        return null;
      }
    },
    [notify]
  );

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
  /* Blog Posts Save Handler                                                  */
  /* ------------------------------------------------------------------------ */

  async function handleSaveBlogPosts(nextPosts: BlogPostItem[]) {
    setBlogPosts(nextPosts);
    await saveCmsSection("blogPosts", nextPosts, "Blog Publishing Studio");
  }

  /* ------------------------------------------------------------------------ */
  /* Services 3-Step Wizard Operations                                        */
  /* ------------------------------------------------------------------------ */

  function openNewServiceWizard() {
    const fresh: ServiceItem = {
      id: `srv-${Date.now()}`,
      slug: "",
      orderIndex: services.length + 1,
      isVisible: true,
      title: "",
      shortSummary: "",
      fullDescription: "",
      pastelBg: PASTEL_OPTIONS[services.length % PASTEL_OPTIONS.length]!.value,
      stickerText: "Core Capability",
      deliverables: [
        "Custom responsive layout engineered for mobile & desktop",
        "Visual Owner CMS controls for routine text & media updates",
        "Server-rendered SEO metadata, XML sitemap & JSON-LD",
      ],
      tags: ["Responsive UI", "Editable CMS", "Technical SEO"],
      imageUrl: STUDIO_MEDIA_GALLERY[0]!.url,
      visualTheme: "websites",
      heroTagline: "Structured web engineering your team owns outright.",
      problemStatement:
        "Growing businesses frequently outgrow rigid templates where simple copy updates require developer tickets.",
      architectureLayers: createDefaultArchitectureLayers(),
      idealFor: [
        "Organizations needing crystal-clear service positioning",
        "Teams wanting fast mobile performance and owner-editable pages",
      ],
      timelinePhases: createDefaultTimelinePhases(),
      serviceFaqs: [
        {
          question: "Can our team update copy and visuals after launch?",
          answer:
            "Yes. Every headline, deliverable, blog article, and metadata field is editable directly inside `/admin`.",
        },
      ],
    };
    setServiceDraft(fresh);
    setServiceTagsText(joinCommaList(fresh.tags));
    setServiceIsNew(true);
    setServiceSlugTouched(false);
    setServiceStep(1);
  }

  function openEditServiceWizard(item: ServiceItem) {
    const cloned: ServiceItem = {
      ...item,
      deliverables:
        item.deliverables.length > 0 ? [...item.deliverables] : [""],
      tags: [...item.tags],
      idealFor:
        item.idealFor && item.idealFor.length > 0 ? [...item.idealFor] : [""],
      architectureLayers:
        item.architectureLayers && item.architectureLayers.length === 4
          ? item.architectureLayers.map((l) => ({
              ...l,
              deliverables: [...l.deliverables],
            }))
          : createDefaultArchitectureLayers(),
      timelinePhases:
        item.timelinePhases && item.timelinePhases.length > 0
          ? item.timelinePhases.map((p) => ({ ...p }))
          : createDefaultTimelinePhases(),
      serviceFaqs:
        item.serviceFaqs && item.serviceFaqs.length > 0
          ? item.serviceFaqs.map((f) => ({ ...f }))
          : [],
    };
    setServiceDraft(cloned);
    setServiceTagsText(joinCommaList(cloned.tags));
    setServiceIsNew(false);
    setServiceSlugTouched(true);
    setServiceStep(1);
  }

  async function saveServiceWizard() {
    if (!serviceDraft) return;
    if (!serviceDraft.title.trim()) {
      setServiceStep(1);
      notify("error", "Please enter a Service Title in Step 1.");
      return;
    }

    const built: ServiceItem = {
      ...serviceDraft,
      title: serviceDraft.title.trim(),
      slug: slugify(serviceDraft.slug.trim() || serviceDraft.title),
      shortSummary:
        serviceDraft.shortSummary.trim() || serviceDraft.title.trim(),
      fullDescription:
        serviceDraft.fullDescription.trim() ||
        serviceDraft.shortSummary.trim(),
      stickerText: serviceDraft.stickerText.trim() || "Service Blueprint",
      imageUrl:
        serviceDraft.imageUrl.trim() || STUDIO_MEDIA_GALLERY[0]!.url,
      deliverables: serviceDraft.deliverables
        .map((d) => d.trim())
        .filter(Boolean),
      tags: splitCommaList(serviceTagsText),
      heroTagline: serviceDraft.heroTagline?.trim() || "",
      problemStatement: serviceDraft.problemStatement?.trim() || "",
      idealFor: (serviceDraft.idealFor || [])
        .map((i) => i.trim())
        .filter(Boolean),
      timelinePhases: (serviceDraft.timelinePhases || []).filter(
        (p) => p.title.trim() || p.outcome.trim()
      ),
      serviceFaqs: (serviceDraft.serviceFaqs || []).filter(
        (f) => f.question.trim() && f.answer.trim()
      ),
      architectureLayers: (
        serviceDraft.architectureLayers || createDefaultArchitectureLayers()
      ).map((layer, idx) => ({
        ...layer,
        layerCode: layer.layerCode.trim() || `LAYER 0${idx + 1}`,
        title: layer.title.trim() || `Architecture Layer ${idx + 1}`,
        description: layer.description.trim(),
        deliverables: layer.deliverables.map((d) => d.trim()).filter(Boolean),
      })),
    };

    const nextList = normalizeOrder(
      serviceIsNew
        ? [...services, built]
        : services.map((s) => (s.id === built.id ? built : s))
    );
    setServices(nextList);
    setServiceDraft(null);
    await saveCmsSection("services", nextList, `Service "${built.title}"`);
  }

  async function moveServiceCard(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= services.length) return;
    const copy = [...services];
    const [moved] = copy.splice(index, 1);
    if (!moved) return;
    copy.splice(target, 0, moved);
    const nextList = normalizeOrder(copy);
    setServices(nextList);
    await saveCmsSection("services", nextList, "Services Order");
  }

  async function toggleServiceVisible(id: string) {
    const nextList = services.map((s) =>
      s.id === id ? { ...s, isVisible: !s.isVisible } : s
    );
    setServices(nextList);
    await saveCmsSection("services", nextList, "Service Visibility");
  }

  /* ------------------------------------------------------------------------ */
  /* Portfolio Concepts 3-Step Wizard Operations                              */
  /* ------------------------------------------------------------------------ */

  function openNewPortfolioWizard() {
    const fresh: PortfolioItem = {
      id: `port-${Date.now()}`,
      slug: "",
      orderIndex: portfolio.length + 1,
      isVisible: true,
      title: "",
      category: "Business Website",
      demoBadge: MANDATORY_DEMO_BADGE,
      pastelBg: PASTEL_OPTIONS[portfolio.length % PASTEL_OPTIONS.length]!.value,
      summary: "",
      challenge: "",
      solution: "",
      deliverables: [
        "Responsive Interface Architecture",
        "Validated Enquiry Intake Flow",
        "Server-Rendered SEO Metadata",
      ],
      architectureNote:
        "Fictional studio demonstration concept — no real client affiliation.",
      imageUrl: STUDIO_MEDIA_GALLERY[4]!.url,
    };
    setPortfolioDraft(fresh);
    setPortfolioIsNew(true);
    setPortfolioSlugTouched(false);
    setPortfolioStep(1);
  }

  function openEditPortfolioWizard(item: PortfolioItem) {
    setPortfolioDraft({
      ...item,
      demoBadge: MANDATORY_DEMO_BADGE,
      deliverables:
        item.deliverables.length > 0 ? [...item.deliverables] : [""],
    });
    setPortfolioIsNew(false);
    setPortfolioSlugTouched(true);
    setPortfolioStep(1);
  }

  async function savePortfolioWizard() {
    if (!portfolioDraft) return;
    if (!portfolioDraft.title.trim()) {
      setPortfolioStep(1);
      notify("error", "Please enter a Concept Title in Step 1.");
      return;
    }

    const built: PortfolioItem = {
      ...portfolioDraft,
      title: portfolioDraft.title.trim(),
      slug: slugify(portfolioDraft.slug.trim() || portfolioDraft.title),
      demoBadge: MANDATORY_DEMO_BADGE, // Strictly enforced
      summary:
        portfolioDraft.summary.trim() || portfolioDraft.title.trim(),
      challenge: portfolioDraft.challenge.trim(),
      solution: portfolioDraft.solution.trim(),
      deliverables: portfolioDraft.deliverables
        .map((d) => d.trim())
        .filter(Boolean),
      architectureNote:
        portfolioDraft.architectureNote.trim() ||
        "Fictional studio demonstration concept — no real client affiliation.",
      imageUrl:
        portfolioDraft.imageUrl.trim() || STUDIO_MEDIA_GALLERY[4]!.url,
    };

    const nextList = normalizeOrder(
      portfolioIsNew
        ? [...portfolio, built]
        : portfolio.map((p) => (p.id === built.id ? built : p))
    );
    setPortfolio(nextList);
    setPortfolioDraft(null);
    await saveCmsSection(
      "portfolio",
      nextList,
      `Demo Concept "${built.title}"`
    );
  }

  async function movePortfolioCard(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= portfolio.length) return;
    const copy = [...portfolio];
    const [moved] = copy.splice(index, 1);
    if (!moved) return;
    copy.splice(target, 0, moved);
    const nextList = normalizeOrder(copy);
    setPortfolio(nextList);
    await saveCmsSection("portfolio", nextList, "Portfolio Concepts Order");
  }

  async function togglePortfolioVisible(id: string) {
    const nextList = portfolio.map((p) =>
      p.id === id ? { ...p, isVisible: !p.isVisible } : p
    );
    setPortfolio(nextList);
    await saveCmsSection("portfolio", nextList, "Concept Visibility");
  }

  /* ------------------------------------------------------------------------ */
  /* Testimonials, Process Steps & FAQ Modal Operations                       */
  /* ------------------------------------------------------------------------ */

  async function toggleMasterTestimonialsSection() {
    const nextPages: PageContent = {
      ...pages,
      showTestimonialsSection: !pages.showTestimonialsSection,
    };
    setPages(nextPages);
    await saveCmsSection(
      "pages",
      nextPages,
      nextPages.showTestimonialsSection
        ? "Sample Testimonials Section Enabled"
        : "Sample Testimonials Section Hidden"
    );
  }

  function openNewTestimonialModal() {
    setTestimonialIsNew(true);
    setTestimonialDraft({
      id: `test-sample-${Date.now()}`,
      orderIndex: testimonials.length + 1,
      isVisible: true,
      quote: "",
      authorName: `Sample Persona 0${testimonials.length + 1} (Fictional)`,
      authorRole: "Operations Lead — Demo Concept Layout",
      conceptContext: "Illustrating Business Website Handover Feedback",
      avatarUrl: AVATAR_PRESETS[testimonials.length % AVATAR_PRESETS.length]!.url,
      pastelBg:
        PASTEL_OPTIONS[testimonials.length % PASTEL_OPTIONS.length]!.value,
      sampleBadge: MANDATORY_SAMPLE_TESTIMONIAL_BADGE,
    });
  }

  async function saveTestimonialModal() {
    if (!testimonialDraft) return;
    if (!testimonialDraft.quote.trim()) {
      notify("error", "Please enter sample layout preview quote text.");
      return;
    }

    const built: TestimonialItem = {
      ...testimonialDraft,
      quote: testimonialDraft.quote.trim(),
      authorName:
        testimonialDraft.authorName.trim() || "Sample Persona (Fictional)",
      authorRole:
        testimonialDraft.authorRole.trim() || "Demo Concept Layout Role",
      conceptContext:
        testimonialDraft.conceptContext.trim() || "Sample Layout Preview",
      avatarUrl:
        testimonialDraft.avatarUrl.trim() || AVATAR_PRESETS[0]!.url,
      sampleBadge: MANDATORY_SAMPLE_TESTIMONIAL_BADGE, // Strictly enforced
    };

    const nextList = normalizeOrder(
      testimonialIsNew
        ? [...testimonials, built]
        : testimonials.map((t) => (t.id === built.id ? built : t))
    );
    setTestimonials(nextList);
    setTestimonialDraft(null);
    await saveCmsSection(
      "testimonials",
      nextList,
      "Sample Testimonials Preview"
    );
  }

  async function toggleTestimonialVisible(id: string) {
    const nextList = testimonials.map((t) =>
      t.id === id ? { ...t, isVisible: !t.isVisible } : t
    );
    setTestimonials(nextList);
    await saveCmsSection("testimonials", nextList, "Sample Card Visibility");
  }

  async function moveTestimonialCard(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= testimonials.length) return;
    const copy = [...testimonials];
    const [moved] = copy.splice(index, 1);
    if (!moved) return;
    copy.splice(target, 0, moved);
    const nextList = normalizeOrder(copy);
    setTestimonials(nextList);
    await saveCmsSection("testimonials", nextList, "Sample Testimonials Order");
  }

  function openNewProcessModal() {
    const num = String(processSteps.length + 1).padStart(2, "0");
    const fresh: ProcessStep = {
      id: `proc-${Date.now()}`,
      stepNumber: num,
      phasePill: `Stage ${processSteps.length + 1} · Milestone`,
      pastelBg:
        PASTEL_OPTIONS[processSteps.length % PASTEL_OPTIONS.length]!.value,
      orderIndex: processSteps.length + 1,
      isVisible: true,
      title: "",
      description: "",
      checklist: ["Structured deliverable review", "Owner verification check"],
      stageHeadline: "Milestone Architecture",
      stageMetricLabel: "Verified Step",
      stageHighlights: ["Responsive Grid", "Clean Handover"],
    };
    setProcessIsNew(true);
    setProcessDraft(fresh);
    setProcessHighlightsText(joinCommaList(fresh.stageHighlights));
  }

  function openEditProcessModal(step: ProcessStep) {
    setProcessIsNew(false);
    setProcessDraft({
      ...step,
      checklist: step.checklist.length > 0 ? [...step.checklist] : [""],
    });
    setProcessHighlightsText(joinCommaList(step.stageHighlights));
  }

  async function saveProcessModal() {
    if (!processDraft) return;
    if (!processDraft.title.trim()) {
      notify("error", "Please enter a Process Step Title.");
      return;
    }

    const built: ProcessStep = {
      ...processDraft,
      stepNumber:
        processDraft.stepNumber.trim() ||
        String(processDraft.orderIndex).padStart(2, "0"),
      phasePill: processDraft.phasePill.trim() || "Process Stage",
      title: processDraft.title.trim(),
      description: processDraft.description.trim(),
      checklist: processDraft.checklist.map((c) => c.trim()).filter(Boolean),
      stageHeadline:
        processDraft.stageHeadline.trim() || processDraft.title.trim(),
      stageMetricLabel:
        processDraft.stageMetricLabel.trim() || "Verified Stage",
      stageHighlights: splitCommaList(processHighlightsText),
    };

    const nextList = normalizeOrder(
      processIsNew
        ? [...processSteps, built]
        : processSteps.map((s) => (s.id === built.id ? built : s))
    );
    setProcessSteps(nextList);
    setProcessDraft(null);
    await saveCmsSection("processSteps", nextList, "Process Steps");
  }

  async function moveProcessCard(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= processSteps.length) return;
    const copy = [...processSteps];
    const [moved] = copy.splice(index, 1);
    if (!moved) return;
    copy.splice(target, 0, moved);
    const nextList = normalizeOrder(copy);
    setProcessSteps(nextList);
    await saveCmsSection("processSteps", nextList, "Process Order");
  }

  async function toggleProcessVisible(id: string) {
    const nextList = processSteps.map((s) =>
      s.id === id ? { ...s, isVisible: !s.isVisible } : s
    );
    setProcessSteps(nextList);
    await saveCmsSection("processSteps", nextList, "Process Step Visibility");
  }

  function openNewFaqModal() {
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

  async function saveFaqModal() {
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
        : faqs.map((f) => (f.id === built.id ? built : f))
    );
    setFaqs(nextList);
    setFaqDraft(null);
    await saveCmsSection("faqs", nextList, "FAQ Entries");
  }

  async function moveFaqRow(index: number, direction: -1 | 1) {
    const target = index + direction;
    if (target < 0 || target >= faqs.length) return;
    const copy = [...faqs];
    const [moved] = copy.splice(index, 1);
    if (!moved) return;
    copy.splice(target, 0, moved);
    const nextList = normalizeOrder(copy);
    setFaqs(nextList);
    await saveCmsSection("faqs", nextList, "FAQ Order");
  }

  async function toggleFaqVisible(id: string) {
    const nextList = faqs.map((f) =>
      f.id === id ? { ...f, isVisible: !f.isVisible } : f
    );
    setFaqs(nextList);
    await saveCmsSection("faqs", nextList, "FAQ Visibility");
  }

  /* ------------------------------------------------------------------------ */
  /* Enquiries Operations                                                     */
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

  const inspectedEnquiry = useMemo(
    () => enquiries.find((item) => item.id === inspectedEnquiryId) || null,
    [enquiries, inspectedEnquiryId]
  );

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
      notify("success", `✓ Saved & Published Live — Enquiry marked ${label}`);
      router.refresh();
    } catch {
      notify("error", "Network error while updating enquiry status.");
    } finally {
      setBusyEnquiryId(null);
    }
  }

  /* ------------------------------------------------------------------------ */
  /* Admin Users, Password & Backup Restore                                   */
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
    if (activeTab === "seo_security") {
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
        `✓ Saved & Published Live — ${
          payload.message || "Admin password rotated securely"
        }`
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
      notify("error", "Please enter a valid administrator email address.");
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
      notify(
        "success",
        `✓ Saved & Published Live — Added ${email} (${newAdminRole})`
      );
    } catch {
      notify("error", "Network error while adding administrator.");
    } finally {
      setIsAddingAdmin(false);
    }
  }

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
      notify(
        "success",
        "✓ Saved & Published Live — Full JSON site snapshot restored!"
      );
      router.refresh();
    } catch {
      notify(
        "error",
        "Could not parse or restore JSON backup file. Ensure the JSON file is valid."
      );
    } finally {
      setIsRestoringBackup(false);
      if (restoreInputRef.current) {
        restoreInputRef.current.value = "";
      }
    }
  }

  /* ------------------------------------------------------------------------ */
  /* Unified Delete Confirmation Handler                                      */
  /* ------------------------------------------------------------------------ */

  async function executeConfirmedDelete() {
    if (!deleteModal) return;
    const target = deleteModal;
    setDeleteModal(null);

    if (target.kind === "service") {
      const nextList = normalizeOrder(
        services.filter((s) => s.id !== target.id)
      );
      setServices(nextList);
      await saveCmsSection("services", nextList, "Service Deleted");
      return;
    }

    if (target.kind === "portfolio") {
      const nextList = normalizeOrder(
        portfolio.filter((p) => p.id !== target.id)
      );
      setPortfolio(nextList);
      await saveCmsSection("portfolio", nextList, "Demo Concept Deleted");
      return;
    }

    if (target.kind === "testimonial") {
      const nextList = normalizeOrder(
        testimonials.filter((t) => t.id !== target.id)
      );
      setTestimonials(nextList);
      await saveCmsSection(
        "testimonials",
        nextList,
        "Sample Testimonial Deleted"
      );
      return;
    }

    if (target.kind === "process") {
      const nextList = normalizeOrder(
        processSteps.filter((s) => s.id !== target.id)
      );
      setProcessSteps(nextList);
      await saveCmsSection("processSteps", nextList, "Process Step Deleted");
      return;
    }

    if (target.kind === "faq") {
      const nextList = normalizeOrder(faqs.filter((f) => f.id !== target.id));
      setFaqs(nextList);
      await saveCmsSection("faqs", nextList, "FAQ Deleted");
      return;
    }

    if (target.kind === "enquiry") {
      setBusyEnquiryId(target.id);
      try {
        const response = await fetch(
          `/api/admin/enquiries?id=${encodeURIComponent(target.id)}`,
          { method: "DELETE" }
        );
        const payload = (await response.json().catch(() => ({}))) as {
          ok?: boolean;
          error?: string;
        };
        if (!response.ok || payload.ok === false) {
          notify("error", payload.error || "Unable to delete enquiry.");
          return;
        }
        setEnquiries((prev) => prev.filter((e) => e.id !== target.id));
        if (inspectedEnquiryId === target.id) setInspectedEnquiryId(null);
        notify("success", "✓ Saved & Published Live — Enquiry deleted");
        router.refresh();
      } catch {
        notify("error", "Network error while deleting enquiry.");
      } finally {
        setBusyEnquiryId(null);
      }
      return;
    }

    if (target.kind === "admin") {
      try {
        const response = await fetch(
          `/api/admin/admins?id=${encodeURIComponent(target.id)}`,
          { method: "DELETE" }
        );
        const payload = (await response.json().catch(() => ({}))) as {
          ok?: boolean;
          error?: string;
        };
        if (!response.ok || payload.ok === false) {
          notify("error", payload.error || "Could not remove administrator.");
          return;
        }
        setAdmins((prev) => prev.filter((a) => a.id !== target.id));
        notify("success", "✓ Saved & Published Live — Admin access removed");
      } catch {
        notify("error", "Network error while removing administrator.");
      }
    }
  }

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
  /* Derived Counts & Navigation Rail                                         */
  /* ------------------------------------------------------------------------ */

  const publishedBlogsCount = useMemo(
    () => blogPosts.filter((b) => b.status === "published").length,
    [blogPosts]
  );
  const draftBlogsCount = useMemo(
    () => blogPosts.filter((b) => b.status === "draft").length,
    [blogPosts]
  );

  const navTabs: {
    id: AdminTabId;
    label: string;
    shortDesc: string;
    icon: React.ComponentType<{ className?: string }>;
    badge?: string | number;
    badgeHighlight?: boolean;
  }[] = [
    {
      id: "overview",
      label: "Overview",
      shortDesc: "Visual home & quick actions",
      icon: LayoutDashboard,
    },
    {
      id: "blog",
      label: "Blog Studio",
      shortDesc: "Articles, drafts & SEO",
      icon: BookOpen,
      badge: `${publishedBlogsCount}/${blogPosts.length}`,
    },
    {
      id: "services",
      label: "Services & Inner Pages",
      shortDesc: "Cards & 4-layer blueprints",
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
      id: "testimonials_workflow",
      label: "Testimonials & Process/FAQ",
      shortDesc: "Samples, 4 stages & Q&A",
      icon: Layers,
    },
    {
      id: "brand_copy",
      label: "Brand, Copy & Contact",
      shortDesc: "Focused copy accordions",
      icon: Palette,
    },
    {
      id: "enquiries",
      label: "Enquiries Inbox",
      shortDesc: "Leads, statuses & CSV",
      icon: Inbox,
      badge:
        newEnquiriesCount > 0 ? `${newEnquiriesCount} new` : enquiries.length,
      badgeHighlight: newEnquiriesCount > 0,
    },
    {
      id: "seo_security",
      label: "SEO, Backups & Security",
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
      {/* ==================================================================== */}
      {/* PERSISTENT TOP HEADER                                                */}
      {/* ==================================================================== */}
      <header className="sticky top-0 z-40 border-b border-[#141414]/10 bg-[#FAF8F4]/95 backdrop-blur-md">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-3 px-4 py-3.5 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-2.5">
            <button
              type="button"
              onClick={() => setActiveTab("overview")}
              className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-3.5 py-1.5 text-sm font-display font-extrabold tracking-tight text-[#FAF8F4] transition-colors hover:bg-[#FF5A36]"
            >
              <span
                className="h-2.5 w-2.5 rounded-full bg-[#FF5A36]"
                aria-hidden="true"
              />
              <span>{brand.officialName || "Webnova Aura Enterprises"}</span>
            </button>

            <span className="inline-flex items-center rounded-full bg-[#FFE27A] px-3 py-1 text-xs font-extrabold text-[#141414]">
              Visual Studio CMS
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

          <div className="flex flex-wrap items-center gap-2">
            <a
              href="/"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#141414]/15 bg-white px-3.5 py-2 text-xs sm:text-sm font-bold text-[#141414] shadow-xs transition-colors hover:border-[#FF5A36] hover:text-[#FF5A36]"
            >
              <span>View Live Site ↗</span>
            </a>

            <a
              href="/blog"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 rounded-full border border-[#141414]/15 bg-white px-3.5 py-2 text-xs sm:text-sm font-bold text-[#141414] shadow-xs transition-colors hover:border-[#FF5A36] hover:text-[#FF5A36]"
            >
              <span>View Blog ↗</span>
            </a>

            <span
              title={sessionEmail}
              className="hidden md:inline-flex items-center gap-1.5 rounded-full border border-[#141414]/10 bg-white px-3.5 py-2 text-xs font-semibold text-[#4A4640] max-w-[220px] truncate"
            >
              <span
                className="h-2 w-2 rounded-full bg-[#157347] shrink-0"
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

        {/* Prominent Animated Save / Status Toast Banner */}
        {toast && (
          <div className="mx-auto max-w-7xl px-4 pb-3 sm:px-6 lg:px-8">
            <div
              role={toast.type === "error" ? "alert" : "status"}
              aria-live="polite"
              className={`flex items-center justify-between gap-3 rounded-2xl border-2 px-4 py-3 text-sm font-extrabold shadow-md transition-all ${
                toast.type === "success"
                  ? "border-[#157347] bg-[#CDEFD9] text-[#141414]"
                  : "border-[#FF5A36] bg-[#FFF2EE] text-[#8F2009]"
              }`}
            >
              <div className="flex items-center gap-2.5">
                {toast.type === "success" ? (
                  <CheckCircle2
                    className="h-5 w-5 shrink-0 text-[#157347]"
                    aria-hidden="true"
                  />
                ) : (
                  <AlertCircle
                    className="h-5 w-5 shrink-0 text-[#FF5A36]"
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

      {/* ==================================================================== */}
      {/* MAIN RESPONSIVE STUDIO SHELL                                         */}
      {/* ==================================================================== */}
      <main
        id="main-content"
        className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8"
      >
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[272px_minmax(0,1fr)] lg:items-start">
          {/* Sidebar / Mobile Horizontal Pill Rail */}
          <aside className="lg:sticky lg:top-24">
            <nav
              aria-label="Owner Control Panel Mobile Sections"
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

            {/* Desktop Sidebar Card */}
            <div className="hidden lg:block rounded-[28px] border border-[#141414]/10 bg-white p-3.5 shadow-card">
              <div className="px-3 py-2 mb-1">
                <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#8C877E]">
                  Visual Studio · 8 Workspaces
                </p>
                <p className="mt-0.5 text-xs text-[#4A4640] truncate">
                  Last saved: {formatDateTime(lastUpdatedAt)}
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
                          ? "bg-[#141414] text-[#FAF8F4] shadow-xs"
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
                          className={`shrink-0 rounded-full px-2 py-0.5 text-[11px] font-extrabold ${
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
            </div>
          </aside>

          {/* Active Section Canvas */}
          <div className="min-w-0 space-y-6">
            {/* ============================================================== */}
            {/* 1) OVERVIEW (VISUAL HOME)                                      */}
            {/* ============================================================== */}
            {activeTab === "overview" && (
              <section
                aria-labelledby="overview-heading"
                className="space-y-6"
              >
                <div className="rounded-[28px] border border-[#141414]/10 bg-white p-6 sm:p-8 shadow-card space-y-6">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE27A] px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#141414]">
                        <Sparkles
                          className="h-3.5 w-3.5 text-[#FF5A36]"
                          aria-hidden="true"
                        />
                        Welcome Back · Owner Studio
                      </span>
                      <h1
                        id="overview-heading"
                        className="mt-2.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141414]"
                      >
                        {brand.officialName} — Visual Command Center
                      </h1>
                      <p className="mt-1.5 text-sm text-[#4A4640] max-w-2xl leading-relaxed">
                        Everything on your live website is organized into calm
                        visual cards and 3-step guided drawers—zero code edits
                        and zero overwhelming walls of inputs.
                      </p>
                    </div>
                  </div>

                  {/* 1-Click Action Launchers */}
                  <div className="flex flex-wrap items-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab("blog");
                        setBlogAutoOpenTrigger((n) => n + 1);
                      }}
                      className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-badge transition-colors hover:bg-[#141414]"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>+ Write Blog Post</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab("services");
                        openNewServiceWizard();
                      }}
                      className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#FAF8F4] transition-colors hover:bg-[#FF5A36] hover:text-white"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>+ Add Service</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab("portfolio");
                        openNewPortfolioWizard();
                      }}
                      className="inline-flex items-center gap-2 rounded-full border border-[#141414]/20 bg-[#FAF8F4] px-5 py-2.5 text-xs sm:text-sm font-bold text-[#141414] transition-colors hover:border-[#FF5A36]"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>+ Add Demo Concept</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab("brand_copy");
                        setOpenBrandAccordion("brand");
                      }}
                      className="inline-flex items-center gap-2 rounded-full border border-[#141414]/20 bg-white px-5 py-2.5 text-xs sm:text-sm font-bold text-[#141414] transition-colors hover:border-[#FF5A36]"
                    >
                      <Palette className="h-4 w-4 text-[#FF5A36]" aria-hidden="true" />
                      <span>Edit Brand &amp; Colors</span>
                    </button>
                  </div>

                  {/* 5 Pastel Visual Summary Cards */}
                  <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-5">
                    <button
                      type="button"
                      onClick={() => setActiveTab("services")}
                      className="rounded-[24px] border border-[#141414]/12 bg-[#FFE27A] p-5 text-left transition-transform hover:-translate-y-0.5"
                    >
                      <Briefcase className="h-5 w-5 text-[#141414]" aria-hidden="true" />
                      <div className="mt-3 font-display text-3xl font-extrabold text-[#141414]">
                        {services.length}
                      </div>
                      <div className="mt-0.5 text-sm font-extrabold text-[#141414]">
                        Services
                      </div>
                      <div className="mt-1 text-xs font-semibold text-[#141414]/75">
                        {services.filter((s) => s.isVisible).length} visible ·
                        4-layer pages
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab("portfolio")}
                      className="rounded-[24px] border border-[#141414]/12 bg-[#CFE3FF] p-5 text-left transition-transform hover:-translate-y-0.5"
                    >
                      <FolderKanban className="h-5 w-5 text-[#141414]" aria-hidden="true" />
                      <div className="mt-3 font-display text-3xl font-extrabold text-[#141414]">
                        {portfolio.length}
                      </div>
                      <div className="mt-0.5 text-sm font-extrabold text-[#141414]">
                        Demo Concepts
                      </div>
                      <div className="mt-1 text-xs font-semibold text-[#141414]/75">
                        Truthfully badged concepts
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab("blog")}
                      className="rounded-[24px] border border-[#141414]/12 bg-[#FFD0E4] p-5 text-left transition-transform hover:-translate-y-0.5"
                    >
                      <BookOpen className="h-5 w-5 text-[#141414]" aria-hidden="true" />
                      <div className="mt-3 font-display text-3xl font-extrabold text-[#141414]">
                        {publishedBlogsCount}{" "}
                        <span className="text-base font-bold opacity-75">
                          / {draftBlogsCount} draft
                        </span>
                      </div>
                      <div className="mt-0.5 text-sm font-extrabold text-[#141414]">
                        Blog Posts
                      </div>
                      <div className="mt-1 text-xs font-semibold text-[#141414]/75">
                        Published Live / Drafts
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => {
                        setActiveTab("testimonials_workflow");
                        setWorkflowSubTab("testimonials");
                      }}
                      className="rounded-[24px] border border-[#141414]/12 bg-[#CDEFD9] p-5 text-left transition-transform hover:-translate-y-0.5"
                    >
                      <MessageSquareQuote
                        className="h-5 w-5 text-[#141414]"
                        aria-hidden="true"
                      />
                      <div className="mt-3 font-display text-3xl font-extrabold text-[#141414]">
                        {testimonials.length}
                      </div>
                      <div className="mt-0.5 text-sm font-extrabold text-[#141414]">
                        Sample Testimonials
                      </div>
                      <div className="mt-1 text-xs font-semibold text-[#141414]/75">
                        Section:{" "}
                        {pages.showTestimonialsSection ? "Shown Live" : "Hidden"}
                      </div>
                    </button>

                    <button
                      type="button"
                      onClick={() => setActiveTab("enquiries")}
                      className="rounded-[24px] border border-[#141414]/12 bg-[#FAF8F4] p-5 text-left transition-transform hover:-translate-y-0.5"
                    >
                      <Inbox className="h-5 w-5 text-[#FF5A36]" aria-hidden="true" />
                      <div className="mt-3 font-display text-3xl font-extrabold text-[#141414]">
                        {enquiries.length}
                      </div>
                      <div className="mt-0.5 text-sm font-extrabold text-[#141414]">
                        Enquiries
                      </div>
                      <div className="mt-1 text-xs font-bold text-[#FF5A36]">
                        {newEnquiriesCount} new awaiting review
                      </div>
                    </button>
                  </div>
                </div>

                {/* Friendly 3-Step Quick Owner Guide Card */}
                <div className="rounded-[28px] border border-[#141414]/10 bg-white p-6 sm:p-8 shadow-card space-y-5">
                  <div>
                    <span className="inline-flex items-center rounded-full bg-[#CFE3FF] px-3 py-1 text-xs font-extrabold text-[#141414]">
                      3-Step Quick Owner Guide
                    </span>
                    <h2 className="mt-2 font-display text-xl font-extrabold text-[#141414]">
                      How to update your website in under two minutes
                    </h2>
                  </div>

                  <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                    <div className="rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] p-5 space-y-2">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#141414] text-xs font-extrabold text-white">
                        1
                      </span>
                      <h3 className="font-display text-base font-extrabold">
                        Browse Visual Cards
                      </h3>
                      <p className="text-xs text-[#4A4640] leading-relaxed">
                        Open <strong>Blog Studio</strong>,{" "}
                        <strong>Services</strong>, or{" "}
                        <strong>Portfolio Concepts</strong> to see clean photo
                        cards and toggle visibility or draft status in 1 click.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] p-5 space-y-2">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#FF5A36] text-xs font-extrabold text-white">
                        2
                      </span>
                      <h3 className="font-display text-base font-extrabold">
                        Edit in 3-Step Wizards
                      </h3>
                      <p className="text-xs text-[#4A4640] leading-relaxed">
                        Click <strong>Edit</strong> on any item to launch a
                        focused 3-step slide-over drawer with a 1-click Studio
                        Media Gallery and live card preview.
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] p-5 space-y-2">
                      <span className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[#157347] text-xs font-extrabold text-white">
                        3
                      </span>
                      <h3 className="font-display text-base font-extrabold">
                        Instant SSR &amp; Backups
                      </h3>
                      <p className="text-xs text-[#4A4640] leading-relaxed">
                        Every save immediately updates your live HTML pages,
                        sitemap, and SEO tags. Download a 1-click JSON backup
                        anytime under <strong>SEO, Backups &amp; Security</strong>.
                      </p>
                    </div>
                  </div>
                </div>
              </section>
            )}

            {/* ============================================================== */}
            {/* 2) BLOG STUDIO                                                 */}
            {/* ============================================================== */}
            {activeTab === "blog" && (
              <BlogPublisherTab
                posts={blogPosts}
                onSavePosts={handleSaveBlogPosts}
                isSaving={savingSection === "blogPosts"}
                onUploadImage={uploadImageFile}
                autoOpenNewTrigger={blogAutoOpenTrigger}
              />
            )}

            {/* ============================================================== */}
            {/* 3) SERVICES & INNER PAGES                                      */}
            {/* ============================================================== */}
            {activeTab === "services" && (
              <section
                aria-labelledby="services-heading"
                className="space-y-6"
              >
                <div className="rounded-[28px] border border-[#141414]/10 bg-white p-6 sm:p-8 shadow-card flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE27A] px-3.5 py-1 text-xs font-extrabold text-[#141414]">
                      <Briefcase className="h-3.5 w-3.5" aria-hidden="true" />
                      Services &amp; 4-Layer Inner Pages
                    </span>
                    <h1
                      id="services-heading"
                      className="mt-2.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141414]"
                    >
                      Capabilities &amp; Blueprint Manager
                    </h1>
                    <p className="mt-1 text-sm text-[#4A4640] max-w-2xl">
                      Each card powers both the homepage/services grid and its
                      dedicated <code>/services/[slug]</code> 4-layer
                      architectural inner page.
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={openNewServiceWizard}
                    className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-6 py-3 text-sm font-extrabold text-white shadow-badge transition-colors hover:bg-[#141414]"
                  >
                    <Plus className="h-4 w-4" aria-hidden="true" />
                    <span>+ Add Service</span>
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {services.map((srv, idx) => (
                    <article
                      key={srv.id}
                      className="flex flex-col justify-between rounded-[26px] border border-[#141414]/12 bg-white overflow-hidden shadow-card"
                    >
                      <div>
                        <div
                          className="relative h-40 w-full overflow-hidden border-b border-[#141414]/10 p-3 flex items-start justify-between"
                          style={{ backgroundColor: srv.pastelBg }}
                        >
                          {srv.imageUrl && (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={srv.imageUrl}
                              alt={srv.title}
                              className="absolute inset-0 h-full w-full object-cover"
                            />
                          )}

                          <button
                            type="button"
                            disabled={savingSection === "services"}
                            onClick={() => toggleServiceVisible(srv.id)}
                            className={`relative z-10 inline-flex items-center gap-1.5 rounded-full border border-[#141414]/15 px-3 py-1 text-xs font-extrabold shadow-xs ${
                              srv.isVisible
                                ? "bg-[#CDEFD9] text-[#141414]"
                                : "bg-white/95 text-[#6E6960]"
                            }`}
                          >
                            {srv.isVisible ? (
                              <>
                                <Eye className="h-3.5 w-3.5 text-[#157347]" aria-hidden="true" />
                                <span>Visible</span>
                              </>
                            ) : (
                              <>
                                <EyeOff className="h-3.5 w-3.5" aria-hidden="true" />
                                <span>Hidden</span>
                              </>
                            )}
                          </button>

                          <span
                            className="relative z-10 rounded-full border border-[#141414]/15 px-3 py-1 text-[11px] font-extrabold text-[#141414] shadow-xs"
                            style={{ backgroundColor: srv.pastelBg }}
                          >
                            {srv.stickerText}
                          </span>
                        </div>

                        <div className="p-5 space-y-2">
                          <div className="flex items-center justify-between gap-2 text-xs">
                            <a
                              href={`/services/${srv.slug}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="inline-flex items-center gap-1 font-mono font-bold text-[#FF5A36] hover:underline truncate"
                            >
                              <span>/services/{srv.slug}</span>
                              <ExternalLink className="h-3 w-3 shrink-0" aria-hidden="true" />
                            </a>
                            <span className="text-[#8C877E] font-semibold shrink-0">
                              #{idx + 1}
                            </span>
                          </div>

                          <h2 className="font-display text-xl font-extrabold text-[#141414]">
                            {srv.title}
                          </h2>
                          <p className="text-xs sm:text-sm text-[#4A4640] line-clamp-2 leading-relaxed">
                            {srv.shortSummary}
                          </p>
                        </div>
                      </div>

                      <div className="border-t border-[#141414]/10 bg-[#FAF8F4]/70 px-5 py-3 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={idx === 0 || savingSection === "services"}
                            onClick={() => moveServiceCard(idx, -1)}
                            aria-label={`Move ${srv.title} up`}
                            className="rounded-full border border-[#141414]/15 bg-white p-1.5 text-[#141414] hover:border-[#FF5A36] disabled:opacity-35"
                          >
                            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            disabled={
                              idx === services.length - 1 ||
                              savingSection === "services"
                            }
                            onClick={() => moveServiceCard(idx, 1)}
                            aria-label={`Move ${srv.title} down`}
                            className="rounded-full border border-[#141414]/15 bg-white p-1.5 text-[#141414] hover:border-[#FF5A36] disabled:opacity-35"
                          >
                            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditServiceWizard(srv)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-4 py-1.5 text-xs font-bold text-[#FAF8F4] hover:bg-[#FF5A36] hover:text-white"
                          >
                            <Pencil className="h-3 w-3" aria-hidden="true" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setDeleteModal({
                                kind: "service",
                                id: srv.id,
                                title: srv.title,
                              })
                            }
                            aria-label={`Delete ${srv.title}`}
                            className="rounded-full border border-[#FF5A36]/30 bg-[#FFF2EE] p-1.5 text-[#9E2810] hover:bg-[#FF5A36] hover:text-white"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* ============================================================== */}
            {/* 4) PORTFOLIO CONCEPTS                                          */}
            {/* ============================================================== */}
            {activeTab === "portfolio" && (
              <section
                aria-labelledby="portfolio-heading"
                className="space-y-6"
              >
                <div className="rounded-[28px] border border-[#141414]/10 bg-white p-6 sm:p-8 shadow-card space-y-4">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CFE3FF] px-3.5 py-1 text-xs font-extrabold text-[#141414]">
                        <FolderKanban className="h-3.5 w-3.5" aria-hidden="true" />
                        Fictional Demo Concept Showcase
                      </span>
                      <h1
                        id="portfolio-heading"
                        className="mt-2.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141414]"
                      >
                        Portfolio Concepts Manager
                      </h1>
                      <p className="mt-1 text-sm text-[#4A4640] max-w-2xl">
                        Manage demonstration interface concepts. Every item
                        automatically enforces the mandatory{" "}
                        <strong>&ldquo;{MANDATORY_DEMO_BADGE}&rdquo;</strong>{" "}
                        honesty badge.
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={openNewPortfolioWizard}
                      className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-6 py-3 text-sm font-extrabold text-white shadow-badge transition-colors hover:bg-[#141414]"
                    >
                      <Plus className="h-4 w-4" aria-hidden="true" />
                      <span>+ Add Demo Concept</span>
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
                  {portfolio.map((item, idx) => (
                    <article
                      key={item.id}
                      className="flex flex-col justify-between rounded-[26px] border border-[#141414]/12 bg-white overflow-hidden shadow-card"
                    >
                      <div>
                        <div
                          className="relative h-40 w-full overflow-hidden border-b border-[#141414]/10 p-3 flex items-start justify-between gap-2"
                          style={{ backgroundColor: item.pastelBg }}
                        >
                          {item.imageUrl && (
                            /* eslint-disable-next-line @next/next/no-img-element */
                            <img
                              src={item.imageUrl}
                              alt={item.title}
                              className="absolute inset-0 h-full w-full object-cover"
                            />
                          )}

                          <button
                            type="button"
                            disabled={savingSection === "portfolio"}
                            onClick={() => togglePortfolioVisible(item.id)}
                            className={`relative z-10 inline-flex items-center gap-1.5 rounded-full border border-[#141414]/15 px-3 py-1 text-xs font-extrabold shadow-xs ${
                              item.isVisible
                                ? "bg-[#CDEFD9] text-[#141414]"
                                : "bg-white/95 text-[#6E6960]"
                            }`}
                          >
                            {item.isVisible ? "Visible" : "Hidden"}
                          </button>

                          <span className="relative z-10 rounded-full bg-[#141414] px-3 py-1 text-[10px] font-extrabold text-[#FFE27A] shadow-xs">
                            {MANDATORY_DEMO_BADGE}
                          </span>
                        </div>

                        <div className="p-5 space-y-2">
                          <div className="flex items-center justify-between text-xs">
                            <span
                              className="rounded-full px-2.5 py-0.5 font-extrabold text-[#141414]"
                              style={{ backgroundColor: item.pastelBg }}
                            >
                              {item.category}
                            </span>
                            <span className="text-[#8C877E] font-semibold">
                              #{idx + 1}
                            </span>
                          </div>
                          <h2 className="font-display text-xl font-extrabold text-[#141414]">
                            {item.title}
                          </h2>
                          <p className="text-xs sm:text-sm text-[#4A4640] line-clamp-2 leading-relaxed">
                            {item.summary}
                          </p>
                        </div>
                      </div>

                      <div className="border-t border-[#141414]/10 bg-[#FAF8F4]/70 px-5 py-3 flex items-center justify-between gap-2">
                        <div className="flex items-center gap-1">
                          <button
                            type="button"
                            disabled={
                              idx === 0 || savingSection === "portfolio"
                            }
                            onClick={() => movePortfolioCard(idx, -1)}
                            aria-label={`Move ${item.title} up`}
                            className="rounded-full border border-[#141414]/15 bg-white p-1.5 text-[#141414] hover:border-[#FF5A36] disabled:opacity-35"
                          >
                            <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                          <button
                            type="button"
                            disabled={
                              idx === portfolio.length - 1 ||
                              savingSection === "portfolio"
                            }
                            onClick={() => movePortfolioCard(idx, 1)}
                            aria-label={`Move ${item.title} down`}
                            className="rounded-full border border-[#141414]/15 bg-white p-1.5 text-[#141414] hover:border-[#FF5A36] disabled:opacity-35"
                          >
                            <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>

                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => openEditPortfolioWizard(item)}
                            className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-4 py-1.5 text-xs font-bold text-[#FAF8F4] hover:bg-[#FF5A36] hover:text-white"
                          >
                            <Pencil className="h-3 w-3" aria-hidden="true" />
                            <span>Edit</span>
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setDeleteModal({
                                kind: "portfolio",
                                id: item.id,
                                title: item.title,
                              })
                            }
                            aria-label={`Delete ${item.title}`}
                            className="rounded-full border border-[#FF5A36]/30 bg-[#FFF2EE] p-1.5 text-[#9E2810] hover:bg-[#FF5A36] hover:text-white"
                          >
                            <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </article>
                  ))}
                </div>
              </section>
            )}

            {/* ============================================================== */}
            {/* 5) TESTIMONIALS & PROCESS / FAQ                                */}
            {/* ============================================================== */}
            {activeTab === "testimonials_workflow" && (
              <section
                aria-labelledby="workflow-heading"
                className="space-y-6"
              >
                <div className="rounded-[28px] border border-[#141414]/10 bg-white p-6 sm:p-8 shadow-card space-y-5">
                  <div>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CDEFD9] px-3.5 py-1 text-xs font-extrabold text-[#141414]">
                      <Layers className="h-3.5 w-3.5" aria-hidden="true" />
                      Feedback Preview, Delivery Stages &amp; FAQs
                    </span>
                    <h1
                      id="workflow-heading"
                      className="mt-2.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141414]"
                    >
                      Sample Testimonials, Process &amp; FAQ
                    </h1>
                  </div>

                  {/* 3 Sub-Tabs */}
                  <div className="flex flex-wrap gap-2 border-t border-[#141414]/10 pt-5">
                    {(
                      [
                        {
                          id: "testimonials",
                          label: `Sample Testimonials (${testimonials.length})`,
                        },
                        {
                          id: "process",
                          label: `Process Steps (${processSteps.length})`,
                        },
                        { id: "faq", label: `FAQ Entries (${faqs.length})` },
                      ] as const
                    ).map((sub) => {
                      const active = workflowSubTab === sub.id;
                      return (
                        <button
                          key={sub.id}
                          type="button"
                          onClick={() => setWorkflowSubTab(sub.id)}
                          className={`rounded-full px-4 py-2 text-xs sm:text-sm font-extrabold border transition-all ${
                            active
                              ? "border-[#141414] bg-[#141414] text-[#FAF8F4]"
                              : "border-[#141414]/15 bg-[#FAF8F4] text-[#141414] hover:border-[#FF5A36]"
                          }`}
                        >
                          {sub.label}
                        </button>
                      );
                    })}
                  </div>
                </div>

                {/* SUB-TAB A: SAMPLE TESTIMONIALS */}
                {workflowSubTab === "testimonials" && (
                  <div className="space-y-5">
                    {/* 1-Click Master Switch Card */}
                    <div className="rounded-[26px] border-2 border-[#141414] bg-white p-5 sm:p-6 shadow-card flex flex-wrap items-center justify-between gap-4">
                      <div className="max-w-xl">
                        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE27A] px-3 py-0.5 text-[11px] font-extrabold text-[#141414]">
                          Honesty Guardrail Active
                        </span>
                        <h2 className="mt-1.5 font-display text-lg font-extrabold text-[#141414]">
                          Show Sample Testimonials Section on Website
                        </h2>
                        <p className="mt-0.5 text-xs sm:text-sm text-[#4A4640]">
                          Toggle the entire feedback preview module on or off in
                          one click. Every card enforces{" "}
                          <strong>
                            &ldquo;{MANDATORY_SAMPLE_TESTIMONIAL_BADGE}&rdquo;
                          </strong>
                          .
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center gap-3">
                        <button
                          type="button"
                          role="switch"
                          aria-checked={pages.showTestimonialsSection}
                          disabled={savingSection === "pages"}
                          onClick={toggleMasterTestimonialsSection}
                          className={`inline-flex items-center gap-2.5 rounded-full px-5 py-2.5 text-xs sm:text-sm font-extrabold transition-all border-2 ${
                            pages.showTestimonialsSection
                              ? "border-[#157347] bg-[#CDEFD9] text-[#141414]"
                              : "border-[#141414]/25 bg-[#FAF8F4] text-[#4A4640]"
                          }`}
                        >
                          <span
                            className={`h-3 w-3 rounded-full ${
                              pages.showTestimonialsSection
                                ? "bg-[#157347]"
                                : "bg-[#8C877E]"
                            }`}
                            aria-hidden="true"
                          />
                          <span>
                            {pages.showTestimonialsSection
                              ? "Section Visible Live"
                              : "Section Hidden"}
                          </span>
                        </button>

                        <button
                          type="button"
                          onClick={openNewTestimonialModal}
                          className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5A36] px-4 py-2.5 text-xs sm:text-sm font-extrabold text-white hover:bg-[#141414]"
                        >
                          <Plus className="h-4 w-4" aria-hidden="true" />
                          <span>+ Add Sample Card</span>
                        </button>
                      </div>
                    </div>

                    {/* Compact Portrait Cards */}
                    <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
                      {testimonials.map((item, idx) => (
                        <article
                          key={item.id}
                          className="flex flex-col justify-between rounded-[24px] border border-[#141414]/12 bg-white p-5 shadow-card space-y-4"
                        >
                          <div className="space-y-3">
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className="rounded-full px-2.5 py-1 text-[10px] font-extrabold text-[#141414]"
                                style={{ backgroundColor: item.pastelBg }}
                              >
                                {MANDATORY_SAMPLE_TESTIMONIAL_BADGE}
                              </span>
                              <button
                                type="button"
                                onClick={() => toggleTestimonialVisible(item.id)}
                                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                                  item.isVisible
                                    ? "bg-[#CDEFD9] text-[#141414]"
                                    : "bg-[#FAF8F4] text-[#8C877E]"
                                }`}
                              >
                                {item.isVisible ? "Visible" : "Hidden"}
                              </button>
                            </div>

                            <div className="flex items-center gap-3">
                              {/* eslint-disable-next-line @next/next/no-img-element */}
                              <img
                                src={item.avatarUrl || AVATAR_PRESETS[0]!.url}
                                alt={item.authorName}
                                className="h-12 w-12 rounded-full object-cover border border-[#141414]/15 bg-[#FAF8F4]"
                              />
                              <div className="min-w-0">
                                <h3 className="font-display text-sm font-extrabold text-[#141414] truncate">
                                  {item.authorName}
                                </h3>
                                <p className="text-xs text-[#4A4640] truncate">
                                  {item.authorRole}
                                </p>
                              </div>
                            </div>

                            <p className="text-xs text-[#4A4640] italic line-clamp-3 leading-relaxed">
                              &ldquo;{item.quote}&rdquo;
                            </p>
                          </div>

                          <div className="border-t border-[#141414]/10 pt-3 flex items-center justify-between gap-2">
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => moveTestimonialCard(idx, -1)}
                                aria-label="Move up"
                                className="rounded-full border border-[#141414]/15 p-1.5 disabled:opacity-35"
                              >
                                <ArrowUp className="h-3 w-3" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                disabled={idx === testimonials.length - 1}
                                onClick={() => moveTestimonialCard(idx, 1)}
                                aria-label="Move down"
                                className="rounded-full border border-[#141414]/15 p-1.5 disabled:opacity-35"
                              >
                                <ArrowDown className="h-3 w-3" aria-hidden="true" />
                              </button>
                            </div>

                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => {
                                  setTestimonialIsNew(false);
                                  setTestimonialDraft({
                                    ...item,
                                    sampleBadge:
                                      MANDATORY_SAMPLE_TESTIMONIAL_BADGE,
                                  });
                                }}
                                className="inline-flex items-center gap-1 rounded-full bg-[#141414] px-3 py-1.5 text-xs font-bold text-white hover:bg-[#FF5A36]"
                              >
                                <Pencil className="h-3 w-3" aria-hidden="true" />
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setDeleteModal({
                                    kind: "testimonial",
                                    id: item.id,
                                    title: item.authorName,
                                  })
                                }
                                aria-label={`Delete ${item.authorName}`}
                                className="rounded-full border border-[#FF5A36]/30 bg-[#FFF2EE] p-1.5 text-[#9E2810] hover:bg-[#FF5A36] hover:text-white"
                              >
                                <Trash2 className="h-3 w-3" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                )}

                {/* SUB-TAB B: PROCESS STEPS */}
                {workflowSubTab === "process" && (
                  <div className="space-y-4">
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={openNewProcessModal}
                        className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white hover:bg-[#141414]"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        <span>+ Add Process Step</span>
                      </button>
                    </div>

                    <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
                      {processSteps.map((step, idx) => (
                        <article
                          key={step.id}
                          className="rounded-[24px] border border-[#141414]/12 bg-white p-5 shadow-card flex flex-col justify-between gap-4"
                        >
                          <div className="space-y-2">
                            <div className="flex items-center justify-between gap-2">
                              <span
                                className="inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-extrabold text-[#141414]"
                                style={{ backgroundColor: step.pastelBg }}
                              >
                                <span>{step.stepNumber}</span>
                                <span>·</span>
                                <span>{step.phasePill}</span>
                              </span>

                              <button
                                type="button"
                                onClick={() => toggleProcessVisible(step.id)}
                                className={`rounded-full px-2.5 py-0.5 text-xs font-bold ${
                                  step.isVisible
                                    ? "bg-[#CDEFD9] text-[#141414]"
                                    : "bg-[#FAF8F4] text-[#8C877E]"
                                }`}
                              >
                                {step.isVisible ? "Visible" : "Hidden"}
                              </button>
                            </div>

                            <h3 className="font-display text-lg font-extrabold text-[#141414]">
                              {step.title}
                            </h3>
                            <p className="text-xs text-[#4A4640] line-clamp-2 leading-relaxed">
                              {step.description}
                            </p>
                          </div>

                          <div className="border-t border-[#141414]/10 pt-3 flex items-center justify-between">
                            <div className="flex items-center gap-1">
                              <button
                                type="button"
                                disabled={idx === 0}
                                onClick={() => moveProcessCard(idx, -1)}
                                aria-label="Move step up"
                                className="rounded-full border border-[#141414]/15 p-1.5 disabled:opacity-35"
                              >
                                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                              <button
                                type="button"
                                disabled={idx === processSteps.length - 1}
                                onClick={() => moveProcessCard(idx, 1)}
                                aria-label="Move step down"
                                className="rounded-full border border-[#141414]/15 p-1.5 disabled:opacity-35"
                              >
                                <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>

                            <div className="flex items-center gap-1.5">
                              <button
                                type="button"
                                onClick={() => openEditProcessModal(step)}
                                className="inline-flex items-center gap-1 rounded-full bg-[#141414] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#FF5A36]"
                              >
                                <Pencil className="h-3 w-3" aria-hidden="true" />
                                <span>Edit</span>
                              </button>
                              <button
                                type="button"
                                onClick={() =>
                                  setDeleteModal({
                                    kind: "process",
                                    id: step.id,
                                    title: step.title,
                                  })
                                }
                                aria-label={`Delete ${step.title}`}
                                className="rounded-full border border-[#FF5A36]/30 bg-[#FFF2EE] p-1.5 text-[#9E2810] hover:bg-[#FF5A36] hover:text-white"
                              >
                                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                              </button>
                            </div>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                )}

                {/* SUB-TAB C: FAQ ENTRIES */}
                {workflowSubTab === "faq" && (
                  <div className="space-y-4">
                    <div className="flex justify-end">
                      <button
                        type="button"
                        onClick={openNewFaqModal}
                        className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white hover:bg-[#141414]"
                      >
                        <Plus className="h-4 w-4" aria-hidden="true" />
                        <span>+ Add FAQ Question</span>
                      </button>
                    </div>

                    <div className="space-y-3">
                      {faqs.map((faq, idx) => (
                        <article
                          key={faq.id}
                          className="rounded-[22px] border border-[#141414]/12 bg-white px-5 py-4 shadow-card flex flex-wrap items-center justify-between gap-4"
                        >
                          <div className="min-w-0 flex-1 space-y-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <span className="rounded-full bg-[#CFE3FF] px-2.5 py-0.5 text-[11px] font-extrabold text-[#141414]">
                                {faq.category}
                              </span>
                              <button
                                type="button"
                                onClick={() => toggleFaqVisible(faq.id)}
                                className={`rounded-full px-2.5 py-0.5 text-[11px] font-bold ${
                                  faq.isVisible
                                    ? "bg-[#CDEFD9] text-[#141414]"
                                    : "bg-[#FAF8F4] text-[#8C877E]"
                                }`}
                              >
                                {faq.isVisible ? "Visible" : "Hidden"}
                              </button>
                            </div>
                            <h3 className="font-display text-base font-extrabold text-[#141414]">
                              {faq.question}
                            </h3>
                            <p className="text-xs text-[#4A4640] line-clamp-1">
                              {faq.answer}
                            </p>
                          </div>

                          <div className="flex items-center gap-1.5">
                            <button
                              type="button"
                              disabled={idx === 0}
                              onClick={() => moveFaqRow(idx, -1)}
                              aria-label="Move FAQ up"
                              className="rounded-full border border-[#141414]/15 p-1.5 disabled:opacity-35"
                            >
                              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              disabled={idx === faqs.length - 1}
                              onClick={() => moveFaqRow(idx, 1)}
                              aria-label="Move FAQ down"
                              className="rounded-full border border-[#141414]/15 p-1.5 disabled:opacity-35"
                            >
                              <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                            <button
                              type="button"
                              onClick={() => {
                                setFaqIsNew(false);
                                setFaqDraft({ ...faq });
                              }}
                              className="inline-flex items-center gap-1 rounded-full bg-[#141414] px-3.5 py-1.5 text-xs font-bold text-white hover:bg-[#FF5A36]"
                            >
                              <Pencil className="h-3 w-3" aria-hidden="true" />
                              <span>Edit</span>
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setDeleteModal({
                                  kind: "faq",
                                  id: faq.id,
                                  title: faq.question,
                                })
                              }
                              aria-label={`Delete ${faq.question}`}
                              className="rounded-full border border-[#FF5A36]/30 bg-[#FFF2EE] p-1.5 text-[#9E2810] hover:bg-[#FF5A36] hover:text-white"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </article>
                      ))}
                    </div>
                  </div>
                )}
              </section>
            )}

            {/* ============================================================== */}
            {/* 6) BRAND, COPY & CONTACT (SINGLE-OPEN FOCUSED ACCORDIONS)      */}
            {/* ============================================================== */}
            {activeTab === "brand_copy" && (
              <section
                aria-labelledby="brand-copy-heading"
                className="space-y-4"
              >
                <div className="rounded-[28px] border border-[#141414]/10 bg-white p-6 sm:p-8 shadow-card">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFD0E4] px-3.5 py-1 text-xs font-extrabold text-[#141414]">
                    <Palette className="h-3.5 w-3.5" aria-hidden="true" />
                    Focused Single-Card Accordions
                  </span>
                  <h1
                    id="brand-copy-heading"
                    className="mt-2.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141414]"
                  >
                    Brand Identity, Page Copy &amp; Contact Settings
                  </h1>
                  <p className="mt-1 text-sm text-[#4A4640]">
                    Only one focused card opens at a time so editing stays calm,
                    organized, and clutter-free.
                  </p>
                </div>

                {/* ACCORDION 1: BRAND IDENTITY, LOGO & ACCENT COLOR */}
                <div className="rounded-[26px] border border-[#141414]/12 bg-white overflow-hidden shadow-card">
                  <button
                    type="button"
                    aria-expanded={openBrandAccordion === "brand"}
                    onClick={() =>
                      setOpenBrandAccordion((cur) =>
                        cur === "brand" ? null : "brand"
                      )
                    }
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-[#FAF8F4]/60"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFE27A] text-[#141414]">
                        <Palette className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h2 className="font-display text-lg font-extrabold text-[#141414]">
                          Brand Identity, Logo &amp; Accent Color
                        </h2>
                        <p className="text-xs text-[#4A4640]">
                          Official name, hero wordmark, coral accent hex, logo
                          &amp; navigation CTA
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 transition-transform ${
                        openBrandAccordion === "brand" ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {openBrandAccordion === "brand" && (
                    <div className="border-t border-[#141414]/10 p-6 space-y-5">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="brand-official-name"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1.5"
                          >
                            Official Business Name
                          </label>
                          <input
                            id="brand-official-name"
                            type="text"
                            value={brand.officialName}
                            onChange={(e) =>
                              setBrand({
                                ...brand,
                                officialName: e.target.value,
                              })
                            }
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="brand-wordmark"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1.5"
                          >
                            Hero Display Wordmark
                          </label>
                          <input
                            id="brand-wordmark"
                            type="text"
                            value={brand.heroWordmark}
                            onChange={(e) =>
                              setBrand({
                                ...brand,
                                heroWordmark: e.target.value,
                              })
                            }
                            className={inputClass}
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label
                            htmlFor="brand-tagline"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1.5"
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

                        <div>
                          <label
                            htmlFor="brand-accent-color"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1.5"
                          >
                            Primary Accent Color
                          </label>
                          <div className="flex items-center gap-2.5">
                            <input
                              type="color"
                              aria-label="Primary accent color swatch"
                              value={brand.accentColor || "#FF5A36"}
                              onChange={(e) =>
                                setBrand({
                                  ...brand,
                                  accentColor: e.target.value,
                                })
                              }
                              className="h-10 w-12 cursor-pointer rounded-xl border border-[#141414]/15 bg-white p-1"
                            />
                            <input
                              id="brand-accent-color"
                              type="text"
                              value={brand.accentColor}
                              onChange={(e) =>
                                setBrand({
                                  ...brand,
                                  accentColor: e.target.value,
                                })
                              }
                              className={`${inputClass} font-mono`}
                            />
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="brand-nav-cta"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1.5"
                          >
                            Header Navigation CTA Button
                          </label>
                          <input
                            id="brand-nav-cta"
                            type="text"
                            value={brand.navCtaLabel}
                            onChange={(e) =>
                              setBrand({
                                ...brand,
                                navCtaLabel: e.target.value,
                              })
                            }
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="brand-logo-url"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1.5"
                          >
                            Logo Image URL (Optional)
                          </label>
                          <div className="flex gap-2">
                            <input
                              id="brand-logo-url"
                              type="text"
                              value={brand.logoUrl}
                              onChange={(e) =>
                                setBrand({ ...brand, logoUrl: e.target.value })
                              }
                              placeholder="Leave blank for typographic mark"
                              className={inputClass}
                            />
                            <label className="inline-flex cursor-pointer items-center gap-1 rounded-2xl border border-[#141414]/15 bg-[#FAF8F4] px-3.5 text-xs font-bold hover:border-[#FF5A36]">
                              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Upload</span>
                              <input
                                type="file"
                                accept="image/*,.svg"
                                onChange={async (e) => {
                                  const f = e.target.files?.[0];
                                  if (!f) return;
                                  const url = await uploadImageFile(f);
                                  if (url) setBrand({ ...brand, logoUrl: url });
                                  e.target.value = "";
                                }}
                                className="sr-only"
                              />
                            </label>
                          </div>
                        </div>

                        <div>
                          <label
                            htmlFor="brand-copyright"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1.5"
                          >
                            Footer Copyright Notice
                          </label>
                          <input
                            id="brand-copyright"
                            type="text"
                            value={brand.copyrightText}
                            onChange={(e) =>
                              setBrand({
                                ...brand,
                                copyrightText: e.target.value,
                              })
                            }
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <div className="flex justify-end pt-2">
                        <button
                          type="button"
                          disabled={savingSection === "brand"}
                          onClick={() =>
                            saveCmsSection("brand", brand, "Brand Identity")
                          }
                          className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-6 py-2.5 text-sm font-extrabold text-white shadow-badge hover:bg-[#141414] disabled:opacity-60"
                        >
                          {savingSection === "brand" ? (
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          ) : (
                            <Save className="h-4 w-4" aria-hidden="true" />
                          )}
                          <span>Save Brand Identity</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* ACCORDION 2: HERO & VISUAL SECTIONS COPY */}
                <div className="rounded-[26px] border border-[#141414]/12 bg-white overflow-hidden shadow-card">
                  <button
                    type="button"
                    aria-expanded={openBrandAccordion === "hero_sections"}
                    onClick={() =>
                      setOpenBrandAccordion((cur) =>
                        cur === "hero_sections" ? null : "hero_sections"
                      )
                    }
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-[#FAF8F4]/60"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#CFE3FF] text-[#141414]">
                        <Sparkles className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h2 className="font-display text-lg font-extrabold text-[#141414]">
                          Hero &amp; Visual Sections Copy
                        </h2>
                        <p className="text-xs text-[#4A4640]">
                          Homepage hero, collage showcase, before/after slider
                          &amp; section headings
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 transition-transform ${
                        openBrandAccordion === "hero_sections"
                          ? "rotate-180"
                          : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {openBrandAccordion === "hero_sections" && (
                    <div className="border-t border-[#141414]/10 p-6 space-y-5">
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                          <label
                            htmlFor="pages-hero-eyebrow"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                          >
                            Hero Eyebrow Pill
                          </label>
                          <input
                            id="pages-hero-eyebrow"
                            type="text"
                            value={pages.heroEyebrow}
                            onChange={(e) =>
                              setPages({
                                ...pages,
                                heroEyebrow: e.target.value,
                              })
                            }
                            className={inputClass}
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label
                            htmlFor="pages-hero-intro"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                          >
                            Hero Lead Introduction
                          </label>
                          <textarea
                            id="pages-hero-intro"
                            rows={2}
                            value={pages.heroIntro}
                            onChange={(e) =>
                              setPages({ ...pages, heroIntro: e.target.value })
                            }
                            className={textareaClass}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="pages-hero-cta1"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                          >
                            Hero Primary CTA
                          </label>
                          <input
                            id="pages-hero-cta1"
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
                            htmlFor="pages-hero-cta2"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                          >
                            Hero Secondary CTA
                          </label>
                          <input
                            id="pages-hero-cta2"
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
                            htmlFor="pages-collage-heading"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                          >
                            Studio Collage Heading
                          </label>
                          <input
                            id="pages-collage-heading"
                            type="text"
                            value={pages.studioCollageHeading}
                            onChange={(e) =>
                              setPages({
                                ...pages,
                                studioCollageHeading: e.target.value,
                              })
                            }
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="pages-ba-heading"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                          >
                            Before / After Comparison Heading
                          </label>
                          <input
                            id="pages-ba-heading"
                            type="text"
                            value={pages.beforeAfterHeading}
                            onChange={(e) =>
                              setPages({
                                ...pages,
                                beforeAfterHeading: e.target.value,
                              })
                            }
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="pages-services-heading"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                          >
                            Services Section Heading
                          </label>
                          <input
                            id="pages-services-heading"
                            type="text"
                            value={pages.servicesHeading}
                            onChange={(e) =>
                              setPages({
                                ...pages,
                                servicesHeading: e.target.value,
                              })
                            }
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="pages-portfolio-heading"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                          >
                            Portfolio Concepts Heading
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

                        <div>
                          <label
                            htmlFor="pages-blog-heading"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                          >
                            Blog Hub Heading
                          </label>
                          <input
                            id="pages-blog-heading"
                            type="text"
                            value={pages.blogHeading}
                            onChange={(e) =>
                              setPages({
                                ...pages,
                                blogHeading: e.target.value,
                              })
                            }
                            className={inputClass}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="pages-cta-heading"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                          >
                            Bottom CTA Banner Heading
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
                      </div>

                      <div className="flex justify-end pt-2">
                        <button
                          type="button"
                          disabled={savingSection === "pages"}
                          onClick={() =>
                            saveCmsSection(
                              "pages",
                              pages,
                              "Hero & Visual Sections Copy"
                            )
                          }
                          className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-6 py-2.5 text-sm font-extrabold text-white shadow-badge hover:bg-[#141414] disabled:opacity-60"
                        >
                          {savingSection === "pages" ? (
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          ) : (
                            <Save className="h-4 w-4" aria-hidden="true" />
                          )}
                          <span>Save Hero &amp; Section Copy</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* ACCORDION 3: ABOUT & FOOTER COPY */}
                <div className="rounded-[26px] border border-[#141414]/12 bg-white overflow-hidden shadow-card">
                  <button
                    type="button"
                    aria-expanded={openBrandAccordion === "about_footer"}
                    onClick={() =>
                      setOpenBrandAccordion((cur) =>
                        cur === "about_footer" ? null : "about_footer"
                      )
                    }
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-[#FAF8F4]/60"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFD0E4] text-[#141414]">
                        <BookOpen className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h2 className="font-display text-lg font-extrabold text-[#141414]">
                          About &amp; Footer Copy
                        </h2>
                        <p className="text-xs text-[#4A4640]">
                          Studio narrative, demo disclaimers, privacy notice
                          &amp; footer summary
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 transition-transform ${
                        openBrandAccordion === "about_footer"
                          ? "rotate-180"
                          : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {openBrandAccordion === "about_footer" && (
                    <div className="border-t border-[#141414]/10 p-6 space-y-4">
                      <div>
                        <label
                          htmlFor="about-heading"
                          className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                        >
                          About Page Heading
                        </label>
                        <input
                          id="about-heading"
                          type="text"
                          value={pages.aboutHeading}
                          onChange={(e) =>
                            setPages({ ...pages, aboutHeading: e.target.value })
                          }
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="about-lead"
                          className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                        >
                          About Lead Statement
                        </label>
                        <textarea
                          id="about-lead"
                          rows={2}
                          value={pages.aboutLead}
                          onChange={(e) =>
                            setPages({ ...pages, aboutLead: e.target.value })
                          }
                          className={textareaClass}
                        />
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="about-p1"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                          >
                            About Paragraph 1
                          </label>
                          <textarea
                            id="about-p1"
                            rows={4}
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

                        <div>
                          <label
                            htmlFor="about-p2"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                          >
                            About Paragraph 2
                          </label>
                          <textarea
                            id="about-p2"
                            rows={4}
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
                      </div>

                      <div>
                        <label
                          htmlFor="about-disclaimer"
                          className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                        >
                          Demonstration Honesty Disclaimer
                        </label>
                        <textarea
                          id="about-disclaimer"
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

                      <div>
                        <label
                          htmlFor="privacy-body"
                          className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                        >
                          Demo Privacy Notice Body
                        </label>
                        <textarea
                          id="privacy-body"
                          rows={3}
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

                      <div>
                        <label
                          htmlFor="footer-tagline"
                          className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                        >
                          Footer Tagline
                        </label>
                        <textarea
                          id="footer-tagline"
                          rows={2}
                          value={pages.footerTagline}
                          onChange={(e) =>
                            setPages({
                              ...pages,
                              footerTagline: e.target.value,
                            })
                          }
                          className={textareaClass}
                        />
                      </div>

                      <div className="flex justify-end pt-2">
                        <button
                          type="button"
                          disabled={savingSection === "pages"}
                          onClick={() =>
                            saveCmsSection(
                              "pages",
                              pages,
                              "About & Footer Copy"
                            )
                          }
                          className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-6 py-2.5 text-sm font-extrabold text-white shadow-badge hover:bg-[#141414] disabled:opacity-60"
                        >
                          {savingSection === "pages" ? (
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          ) : (
                            <Save className="h-4 w-4" aria-hidden="true" />
                          )}
                          <span>Save About &amp; Footer Copy</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* ACCORDION 4: CONTACT PLACEHOLDERS & EMAIL STATUS NOTICE */}
                <div className="rounded-[26px] border border-[#141414]/12 bg-white overflow-hidden shadow-card">
                  <button
                    type="button"
                    aria-expanded={openBrandAccordion === "contact"}
                    onClick={() =>
                      setOpenBrandAccordion((cur) =>
                        cur === "contact" ? null : "contact"
                      )
                    }
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-[#FAF8F4]/60"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#CDEFD9] text-[#141414]">
                        <Phone className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h2 className="font-display text-lg font-extrabold text-[#141414]">
                          Contact Placeholders &amp; Email Status Notice
                        </h2>
                        <p className="text-xs text-[#4A4640]">
                          Public email, phone, WhatsApp, social links &amp;
                          zero-budget email transparency
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 transition-transform ${
                        openBrandAccordion === "contact" ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {openBrandAccordion === "contact" && (
                    <div className="border-t border-[#141414]/10 p-6 space-y-5">
                      {/* Amber Transparency Notice when Outbound Email is Not Configured */}
                      {!contact.emailNotificationsConfigured && (
                        <div className="flex items-start gap-3 rounded-2xl border-2 border-[#D97706]/45 bg-[#FFE27A]/55 p-4 text-xs sm:text-sm text-[#141414] leading-relaxed">
                          <AlertTriangle
                            className="h-5 w-5 shrink-0 text-[#B45309] mt-0.5"
                            aria-hidden="true"
                          />
                          <div>
                            <p className="font-extrabold">
                              Zero-Budget Demo Transparency: Outbound Email
                              Notifications Are Not Configured
                            </p>
                            <p className="mt-0.5 text-[#141414]/85">
                              {contact.emailStatusExplanation ||
                                "Submitted enquiries are validated and stored directly in your secured database and appear immediately inside Enquiries Inbox."}
                            </p>
                          </div>
                        </div>
                      )}

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="contact-email"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                          >
                            Public Email (Demo Placeholder)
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
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                          >
                            Public Phone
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
                            htmlFor="contact-whatsapp"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                          >
                            WhatsApp Display Label
                          </label>
                          <input
                            id="contact-whatsapp"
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
                            htmlFor="contact-location"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                          >
                            Location Label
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

                        <div className="sm:col-span-2">
                          <label
                            htmlFor="contact-hours"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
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
                            htmlFor="contact-email-explanation"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                          >
                            Email Delivery Status Explanation
                          </label>
                          <textarea
                            id="contact-email-explanation"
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

                      {/* Social Links Compact List */}
                      <div className="space-y-2 border-t border-[#141414]/10 pt-4">
                        <span className="block text-xs font-extrabold uppercase tracking-wider text-[#4A4640]">
                          Social Links
                        </span>
                        <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2">
                          {contact.socialLinks.map((soc: SocialLinkItem, i) => (
                            <div
                              key={soc.id}
                              className="rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] p-3 space-y-2"
                            >
                              <div className="flex items-center justify-between text-xs font-extrabold">
                                <span>{soc.platform}</span>
                                <label className="inline-flex items-center gap-1.5 font-semibold text-[#4A4640]">
                                  <input
                                    type="checkbox"
                                    checked={soc.isPlaceholder}
                                    onChange={(e) => {
                                      const next = [...contact.socialLinks];
                                      next[i] = {
                                        ...soc,
                                        isPlaceholder: e.target.checked,
                                      };
                                      setContact({
                                        ...contact,
                                        socialLinks: next,
                                      });
                                    }}
                                    className="accent-[#FF5A36]"
                                  />
                                  <span>Demo Placeholder</span>
                                </label>
                              </div>
                              <input
                                type="text"
                                aria-label={`${soc.platform} URL`}
                                value={soc.url}
                                onChange={(e) => {
                                  const next = [...contact.socialLinks];
                                  next[i] = { ...soc, url: e.target.value };
                                  setContact({ ...contact, socialLinks: next });
                                }}
                                className="w-full rounded-xl border border-[#141414]/12 bg-white px-3 py-1.5 font-mono text-xs"
                              />
                            </div>
                          ))}
                        </div>
                      </div>

                      <div className="flex justify-end pt-2">
                        <button
                          type="button"
                          disabled={savingSection === "contact"}
                          onClick={() =>
                            saveCmsSection(
                              "contact",
                              contact,
                              "Contact Settings"
                            )
                          }
                          className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-6 py-2.5 text-sm font-extrabold text-white shadow-badge hover:bg-[#141414] disabled:opacity-60"
                        >
                          {savingSection === "contact" ? (
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          ) : (
                            <Save className="h-4 w-4" aria-hidden="true" />
                          )}
                          <span>Save Contact Details</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>
              </section>
            )}

            {/* ============================================================== */}
            {/* 7) ENQUIRIES INBOX                                             */}
            {/* ============================================================== */}
            {activeTab === "enquiries" && (
              <section
                aria-labelledby="enquiries-heading"
                className="space-y-5"
              >
                <div className="rounded-[28px] border border-[#141414]/10 bg-white p-6 sm:p-8 shadow-card space-y-5">
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFE27A] px-3.5 py-1 text-xs font-extrabold text-[#141414]">
                        <Inbox className="h-3.5 w-3.5" aria-hidden="true" />
                        RLS-Protected Leads Inbox
                      </span>
                      <h1
                        id="enquiries-heading"
                        className="mt-2.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141414]"
                      >
                        Project Enquiries ({enquiries.length})
                      </h1>
                      <p className="mt-1 text-sm text-[#4A4640]">
                        Click any row to inspect the full message in a clean
                        slide-over drawer, update triage status, or export CSV.
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center gap-2">
                      <button
                        type="button"
                        disabled={isRefreshingEnquiries}
                        onClick={refreshEnquiries}
                        className="inline-flex items-center gap-1.5 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-4 py-2.5 text-xs font-bold text-[#141414] hover:border-[#FF5A36]"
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
                        className="inline-flex items-center gap-1.5 rounded-full bg-[#141414] px-4 py-2.5 text-xs font-extrabold text-[#FAF8F4] hover:bg-[#FF5A36] hover:text-white"
                      >
                        <Download className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Export CSV</span>
                      </a>
                    </div>
                  </div>

                  {/* Filter Pills + Search */}
                  <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between border-t border-[#141414]/10 pt-5">
                    <div className="flex flex-wrap gap-2">
                      {(
                        [
                          { id: "all", label: "All", count: enquiries.length },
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
                      ).map((f) => {
                        const active = enquiryFilter === f.id;
                        return (
                          <button
                            key={f.id}
                            type="button"
                            onClick={() => setEnquiryFilter(f.id)}
                            className={`inline-flex items-center gap-2 rounded-full px-4 py-2 text-xs font-bold border transition-all ${
                              active
                                ? "border-[#141414] bg-[#141414] text-white"
                                : "border-[#141414]/15 bg-[#FAF8F4] text-[#141414] hover:border-[#FF5A36]"
                            }`}
                          >
                            <span>{f.label}</span>
                            <span
                              className={`rounded-full px-2 py-0.5 text-[11px] font-extrabold ${
                                active
                                  ? "bg-white/20 text-white"
                                  : "bg-white text-[#141414]"
                              }`}
                            >
                              {f.count}
                            </span>
                          </button>
                        );
                      })}
                    </div>

                    <div className="relative w-full md:w-72">
                      <label htmlFor="enquiry-search-input" className="sr-only">
                        Search enquiries
                      </label>
                      <Search
                        className="pointer-events-none absolute left-3.5 top-1/2 -translate-y-1/2 h-4 w-4 text-[#8C877E]"
                        aria-hidden="true"
                      />
                      <input
                        id="enquiry-search-input"
                        type="search"
                        value={enquirySearch}
                        onChange={(e) => setEnquirySearch(e.target.value)}
                        placeholder="Search name, email, message…"
                        className="w-full rounded-full border border-[#141414]/15 bg-[#FAF8F4] pl-10 pr-4 py-2 text-xs sm:text-sm focus:border-[#FF5A36] focus:bg-white focus:outline-none"
                      />
                    </div>
                  </div>
                </div>

                {/* Compact Enquiry Rows */}
                {filteredEnquiries.length === 0 ? (
                  <div className="rounded-[26px] border border-[#141414]/10 bg-white p-10 text-center shadow-card">
                    <p className="font-display text-lg font-extrabold text-[#141414]">
                      No enquiries match this filter
                    </p>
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
                      page to watch it appear here.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {filteredEnquiries.map((enq) => {
                      const isBusy = busyEnquiryId === enq.id;
                      const badge =
                        enq.status === "new"
                          ? { bg: "#FFE27A", label: "New" }
                          : enq.status === "in_progress"
                          ? { bg: "#CFE3FF", label: "In Progress" }
                          : { bg: "#CDEFD9", label: "Closed" };

                      return (
                        <article
                          key={enq.id}
                          className="rounded-[22px] border border-[#141414]/12 bg-white px-5 py-4 shadow-card flex flex-wrap items-center justify-between gap-4 transition-colors hover:border-[#141414]/30"
                        >
                          <div
                            onClick={() => setInspectedEnquiryId(enq.id)}
                            className="min-w-0 flex-1 cursor-pointer space-y-1"
                          >
                            <div className="flex flex-wrap items-center gap-2">
                              <span
                                className="inline-flex items-center gap-1.5 rounded-full px-2.5 py-0.5 text-xs font-extrabold text-[#141414]"
                                style={{ backgroundColor: badge.bg }}
                              >
                                {enq.status === "new" && (
                                  <span
                                    className="h-2 w-2 rounded-full bg-[#FF5A36]"
                                    aria-hidden="true"
                                  />
                                )}
                                <span>{badge.label}</span>
                              </span>

                              <span className="font-display text-base font-extrabold text-[#141414]">
                                {enq.fullName}
                              </span>

                              <span className="text-xs text-[#4A4640]">
                                {enq.email}
                              </span>

                              {enq.serviceInterest && (
                                <span className="rounded-full bg-[#FFD0E4] px-2.5 py-0.5 text-[11px] font-bold text-[#141414]">
                                  {enq.serviceInterest}
                                </span>
                              )}

                              <span className="text-xs text-[#8C877E]">
                                {formatDateTime(enq.createdAt)}
                              </span>
                            </div>

                            <p className="text-xs sm:text-sm text-[#4A4640] line-clamp-1">
                              {enq.message}
                            </p>
                          </div>

                          <div className="flex flex-wrap items-center gap-1.5">
                            <button
                              type="button"
                              disabled={isBusy || enq.status === "new"}
                              onClick={() => updateEnquiryStatus(enq.id, "new")}
                              className="rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-2.5 py-1 text-xs font-bold hover:bg-[#FFE27A] disabled:opacity-45"
                            >
                              Mark New
                            </button>
                            <button
                              type="button"
                              disabled={isBusy || enq.status === "in_progress"}
                              onClick={() =>
                                updateEnquiryStatus(enq.id, "in_progress")
                              }
                              className="rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-2.5 py-1 text-xs font-bold hover:bg-[#CFE3FF] disabled:opacity-45"
                            >
                              In Progress
                            </button>
                            <button
                              type="button"
                              disabled={isBusy || enq.status === "closed"}
                              onClick={() =>
                                updateEnquiryStatus(enq.id, "closed")
                              }
                              className="rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-2.5 py-1 text-xs font-bold hover:bg-[#CDEFD9] disabled:opacity-45"
                            >
                              Closed
                            </button>

                            <button
                              type="button"
                              onClick={() => setInspectedEnquiryId(enq.id)}
                              className="inline-flex items-center gap-1 rounded-full bg-[#141414] px-3.5 py-1 text-xs font-bold text-white hover:bg-[#FF5A36]"
                            >
                              <Eye className="h-3 w-3" aria-hidden="true" />
                              <span>Inspect</span>
                            </button>

                            <button
                              type="button"
                              disabled={isBusy}
                              onClick={() =>
                                setDeleteModal({
                                  kind: "enquiry",
                                  id: enq.id,
                                  title: `Enquiry from ${enq.fullName}`,
                                })
                              }
                              aria-label={`Delete enquiry from ${enq.fullName}`}
                              className="rounded-full border border-[#FF5A36]/30 bg-[#FFF2EE] p-1.5 text-[#9E2810] hover:bg-[#FF5A36] hover:text-white"
                            >
                              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                            </button>
                          </div>
                        </article>
                      );
                    })}
                  </div>
                )}
              </section>
            )}

            {/* ============================================================== */}
            {/* 8) SEO, BACKUPS & SECURITY (FOCUSED COLLAPSIBLE CARDS)         */}
            {/* ============================================================== */}
            {activeTab === "seo_security" && (
              <section
                aria-labelledby="seo-security-heading"
                className="space-y-4"
              >
                <div className="rounded-[28px] border border-[#141414]/10 bg-white p-6 sm:p-8 shadow-card">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#CDEFD9] px-3.5 py-1 text-xs font-extrabold text-[#141414]">
                    <Globe className="h-3.5 w-3.5" aria-hidden="true" />
                    SSR Metadata, Snapshots &amp; Access
                  </span>
                  <h1
                    id="seo-security-heading"
                    className="mt-2.5 font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#141414]"
                  >
                    SEO, Backups &amp; Admin Security
                  </h1>
                  <p className="mt-1 text-sm text-[#4A4640]">
                    Open any focused card below to manage live server-rendered
                    metadata, export/restore JSON backups, rotate passwords, or
                    manage authorized admins.
                  </p>
                </div>

                {/* CARD 1: GLOBAL & PER-PAGE SEO METADATA (INCLUDING BLOG) */}
                <div className="rounded-[26px] border border-[#141414]/12 bg-white overflow-hidden shadow-card">
                  <button
                    type="button"
                    aria-expanded={openSeoAccordion === "seo"}
                    onClick={() =>
                      setOpenSeoAccordion((c) => (c === "seo" ? null : "seo"))
                    }
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-[#FAF8F4]/60"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#CDEFD9] text-[#141414]">
                        <Globe className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h2 className="font-display text-lg font-extrabold text-[#141414]">
                          Global &amp; Per-Page SEO Metadata
                        </h2>
                        <p className="text-xs text-[#4A4640]">
                          Homepage title/OG tags, robots indexing switch &amp;
                          per-route overrides (including <code>/blog</code>)
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 transition-transform ${
                        openSeoAccordion === "seo" ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {openSeoAccordion === "seo" && (
                    <div className="border-t border-[#141414]/10 p-6 space-y-5">
                      <div className="rounded-2xl border border-[#141414]/12 bg-[#CFE3FF]/45 p-3.5 text-xs text-[#141414]">
                        <strong>Live HTML Source Rendering:</strong> Saved
                        titles, descriptions, Open Graph cards, canonical URLs,
                        and robots rules render directly in raw SSR HTML.
                      </div>

                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div className="sm:col-span-2">
                          <label
                            htmlFor="seo-site-title"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                          >
                            Global Homepage Title (<code>&lt;title&gt;</code>)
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
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                          >
                            Global Meta Description
                          </label>
                          <textarea
                            id="seo-meta-desc"
                            rows={2}
                            value={seo.metaDescription}
                            onChange={(e) =>
                              setSeo({
                                ...seo,
                                metaDescription: e.target.value,
                              })
                            }
                            className={textareaClass}
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="seo-og-title"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                          >
                            Open Graph Title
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
                            htmlFor="seo-canonical"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                          >
                            Canonical Base URL
                          </label>
                          <input
                            id="seo-canonical"
                            type="text"
                            value={seo.canonicalBase}
                            onChange={(e) =>
                              setSeo({ ...seo, canonicalBase: e.target.value })
                            }
                            className={`${inputClass} font-mono`}
                          />
                        </div>

                        <div className="sm:col-span-2">
                          <label
                            htmlFor="seo-og-desc"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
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
                          <label
                            htmlFor="seo-og-img"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                          >
                            Open Graph Image URL (<code>og:image</code>)
                          </label>
                          <div className="flex gap-2">
                            <input
                              id="seo-og-img"
                              type="text"
                              value={seo.ogImageUrl}
                              onChange={(e) =>
                                setSeo({ ...seo, ogImageUrl: e.target.value })
                              }
                              className={`${inputClass} font-mono`}
                            />
                            <label className="inline-flex cursor-pointer items-center gap-1 rounded-2xl border border-[#141414]/15 bg-[#FAF8F4] px-4 text-xs font-bold hover:border-[#FF5A36]">
                              <Upload className="h-3.5 w-3.5" aria-hidden="true" />
                              <span>Upload</span>
                              <input
                                type="file"
                                accept="image/*"
                                onChange={async (e) => {
                                  const f = e.target.files?.[0];
                                  if (!f) return;
                                  const url = await uploadImageFile(f);
                                  if (url) setSeo({ ...seo, ogImageUrl: url });
                                  e.target.value = "";
                                }}
                                className="sr-only"
                              />
                            </label>
                          </div>
                        </div>

                        <div className="sm:col-span-2 rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] p-4 flex items-center justify-between gap-3">
                          <div>
                            <span className="font-bold text-sm block">
                              Allow Search Engine Indexing
                            </span>
                            <span className="text-xs text-[#4A4640]">
                              Outputs{" "}
                              <code>
                                {seo.allowIndexing
                                  ? "index, follow"
                                  : "noindex, nofollow"}
                              </code>{" "}
                              across public pages &amp; <code>/robots.txt</code>.
                            </span>
                          </div>
                          <input
                            type="checkbox"
                            aria-label="Allow Search Engine Indexing"
                            checked={seo.allowIndexing}
                            onChange={(e) =>
                              setSeo({
                                ...seo,
                                allowIndexing: e.target.checked,
                              })
                            }
                            className="h-5 w-5 accent-[#FF5A36]"
                          />
                        </div>
                      </div>

                      {/* Per-Page SEO Overrides including Blog */}
                      <div className="border-t border-[#141414]/10 pt-4 space-y-3">
                        <h3 className="font-display text-base font-extrabold">
                          Per-Page SEO Overrides
                        </h3>
                        <div className="grid grid-cols-1 gap-3 md:grid-cols-2">
                          {SEO_OVERRIDE_KEYS.map(({ key, label, route }) => {
                            const cur = seo.pageOverrides[key] || {
                              title: "",
                              description: "",
                            };
                            return (
                              <div
                                key={key}
                                className="rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] p-4 space-y-2.5"
                              >
                                <div className="flex items-center justify-between">
                                  <span className="font-display text-sm font-extrabold">
                                    {label}
                                  </span>
                                  <code className="rounded-full bg-white px-2.5 py-0.5 text-xs font-mono text-[#4A4640]">
                                    {route}
                                  </code>
                                </div>
                                <input
                                  type="text"
                                  aria-label={`${label} SEO Title`}
                                  value={cur.title}
                                  onChange={(e) =>
                                    updateSeoOverride(
                                      key,
                                      "title",
                                      e.target.value
                                    )
                                  }
                                  placeholder="Page Title"
                                  className="w-full rounded-xl border border-[#141414]/15 bg-white px-3 py-2 text-xs sm:text-sm"
                                />
                                <textarea
                                  rows={2}
                                  aria-label={`${label} Meta Description`}
                                  value={cur.description}
                                  onChange={(e) =>
                                    updateSeoOverride(
                                      key,
                                      "description",
                                      e.target.value
                                    )
                                  }
                                  placeholder="Meta Description"
                                  className="w-full rounded-xl border border-[#141414]/15 bg-white px-3 py-2 text-xs leading-relaxed"
                                />
                              </div>
                            );
                          })}
                        </div>
                      </div>

                      <div className="flex justify-end pt-2">
                        <button
                          type="button"
                          disabled={savingSection === "seo"}
                          onClick={() =>
                            saveCmsSection("seo", seo, "SEO Metadata Settings")
                          }
                          className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-6 py-2.5 text-sm font-extrabold text-white shadow-badge hover:bg-[#141414] disabled:opacity-60"
                        >
                          {savingSection === "seo" ? (
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          ) : (
                            <Save className="h-4 w-4" aria-hidden="true" />
                          )}
                          <span>Save SEO Settings</span>
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* CARD 2: 1-CLICK BACKUP & RESTORE */}
                <div className="rounded-[26px] border border-[#141414]/12 bg-white overflow-hidden shadow-card">
                  <button
                    type="button"
                    aria-expanded={openSeoAccordion === "backups"}
                    onClick={() =>
                      setOpenSeoAccordion((c) =>
                        c === "backups" ? null : "backups"
                      )
                    }
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-[#FAF8F4]/60"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFE27A] text-[#141414]">
                        <Download className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h2 className="font-display text-lg font-extrabold text-[#141414]">
                          1-Click JSON Backup &amp; Restore
                        </h2>
                        <p className="text-xs text-[#4A4640]">
                          Download full portable JSON site snapshot or restore
                          from a saved backup file
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 transition-transform ${
                        openSeoAccordion === "backups" ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {openSeoAccordion === "backups" && (
                    <div className="border-t border-[#141414]/10 p-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] p-5 flex flex-col justify-between gap-4">
                        <div>
                          <h3 className="font-display text-base font-extrabold">
                            Download Full JSON Backup
                          </h3>
                          <p className="mt-1 text-xs text-[#4A4640] leading-relaxed">
                            Exports all brand settings, copy, services,
                            portfolio concepts, blog posts, testimonials,
                            process steps, FAQs, SEO tags, and enquiries.
                          </p>
                        </div>
                        <a
                          href="/api/admin/backup?format=json"
                          download
                          className="inline-flex items-center justify-center gap-2 rounded-full bg-[#141414] px-5 py-3 text-xs sm:text-sm font-extrabold text-[#FAF8F4] hover:bg-[#FF5A36] hover:text-white"
                        >
                          <Download className="h-4 w-4" aria-hidden="true" />
                          <span>Download Full JSON Backup</span>
                        </a>
                      </div>

                      <div className="rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] p-5 flex flex-col justify-between gap-4">
                        <div>
                          <h3 className="font-display text-base font-extrabold">
                            Restore JSON Backup
                          </h3>
                          <p className="mt-1 text-xs text-[#4A4640] leading-relaxed">
                            Upload a previously exported Webnova JSON backup
                            file to restore all website sections immediately.
                          </p>
                        </div>
                        <div>
                          <input
                            ref={restoreInputRef}
                            type="file"
                            accept="application/json,.json"
                            onChange={handleRestoreFile}
                            className="sr-only"
                          />
                          <button
                            type="button"
                            disabled={isRestoringBackup}
                            onClick={() => restoreInputRef.current?.click()}
                            className="w-full inline-flex items-center justify-center gap-2 rounded-full border-2 border-[#141414] bg-white px-5 py-2.5 text-xs sm:text-sm font-extrabold text-[#141414] hover:bg-[#FFE27A] disabled:opacity-60"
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
                                : "Restore JSON Backup"}
                            </span>
                          </button>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* CARD 3: CHANGE ADMIN PASSWORD */}
                <div className="rounded-[26px] border border-[#141414]/12 bg-white overflow-hidden shadow-card">
                  <button
                    type="button"
                    aria-expanded={openSeoAccordion === "password"}
                    onClick={() =>
                      setOpenSeoAccordion((c) =>
                        c === "password" ? null : "password"
                      )
                    }
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-[#FAF8F4]/60"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#FFD0E4] text-[#141414]">
                        <KeyRound className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h2 className="font-display text-lg font-extrabold text-[#141414]">
                          Change Admin Password
                        </h2>
                        <p className="text-xs text-[#4A4640]">
                          Rotate your owner login password (salted scrypt hash
                          locally or Supabase Auth in cloud)
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 transition-transform ${
                        openSeoAccordion === "password" ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {openSeoAccordion === "password" && (
                    <form
                      onSubmit={handlePasswordChange}
                      className="border-t border-[#141414]/10 p-6 space-y-4"
                    >
                      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="new-admin-pwd"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                          >
                            New Password (min. 8 characters)
                          </label>
                          <div className="relative">
                            <input
                              id="new-admin-pwd"
                              type={showNewPassword ? "text" : "password"}
                              autoComplete="new-password"
                              value={newPassword}
                              onChange={(e) => setNewPassword(e.target.value)}
                              placeholder="Enter new password"
                              className={`${inputClass} pr-10`}
                            />
                            <button
                              type="button"
                              onClick={() => setShowNewPassword((p) => !p)}
                              aria-label={
                                showNewPassword
                                  ? "Hide password"
                                  : "Show password"
                              }
                              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#4A4640]"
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
                            htmlFor="confirm-admin-pwd"
                            className="block text-xs font-bold uppercase tracking-wider text-[#4A4640] mb-1"
                          >
                            Confirm New Password
                          </label>
                          <input
                            id="confirm-admin-pwd"
                            type={showNewPassword ? "text" : "password"}
                            autoComplete="new-password"
                            value={confirmPassword}
                            onChange={(e) => setConfirmPassword(e.target.value)}
                            placeholder="Repeat new password"
                            className={inputClass}
                          />
                        </div>
                      </div>

                      <button
                        type="submit"
                        disabled={isUpdatingPassword}
                        className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-6 py-2.5 text-xs sm:text-sm font-extrabold text-white hover:bg-[#FF5A36] disabled:opacity-60"
                      >
                        {isUpdatingPassword ? (
                          <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                        ) : (
                          <KeyRound className="h-4 w-4" aria-hidden="true" />
                        )}
                        <span>Update Password</span>
                      </button>
                    </form>
                  )}
                </div>

                {/* CARD 4: ADMIN USERS ALLOWLIST */}
                <div className="rounded-[26px] border border-[#141414]/12 bg-white overflow-hidden shadow-card">
                  <button
                    type="button"
                    aria-expanded={openSeoAccordion === "admins"}
                    onClick={() =>
                      setOpenSeoAccordion((c) =>
                        c === "admins" ? null : "admins"
                      )
                    }
                    className="w-full flex items-center justify-between gap-4 px-6 py-5 text-left hover:bg-[#FAF8F4]/60"
                  >
                    <div className="flex items-center gap-3.5">
                      <span className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[#CFE3FF] text-[#141414]">
                        <ShieldCheck className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <div>
                        <h2 className="font-display text-lg font-extrabold text-[#141414]">
                          Admin Users Allowlist
                        </h2>
                        <p className="text-xs text-[#4A4640]">
                          Authorize or revoke additional administrator accounts
                        </p>
                      </div>
                    </div>
                    <ChevronDown
                      className={`h-5 w-5 transition-transform ${
                        openSeoAccordion === "admins" ? "rotate-180" : ""
                      }`}
                      aria-hidden="true"
                    />
                  </button>

                  {openSeoAccordion === "admins" && (
                    <div className="border-t border-[#141414]/10 p-6 space-y-4">
                      <form
                        onSubmit={handleAddAdmin}
                        className="flex flex-col sm:flex-row gap-2.5"
                      >
                        <input
                          type="email"
                          aria-label="New administrator email"
                          value={newAdminEmail}
                          onChange={(e) => setNewAdminEmail(e.target.value)}
                          placeholder="teammate@company.com"
                          className={`flex-1 ${inputClass}`}
                        />
                        <select
                          aria-label="Administrator role"
                          value={newAdminRole}
                          onChange={(e) =>
                            setNewAdminRole(
                              e.target.value as "admin" | "owner"
                            )
                          }
                          className={`sm:w-44 ${inputClass}`}
                        >
                          <option value="admin">Role: Admin</option>
                          <option value="owner">Role: Owner</option>
                        </select>
                        <button
                          type="submit"
                          disabled={isAddingAdmin}
                          className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[#FF5A36] px-5 py-2.5 text-xs sm:text-sm font-extrabold text-white hover:bg-[#141414] disabled:opacity-60"
                        >
                          {isAddingAdmin ? (
                            <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                          ) : (
                            <UserPlus className="h-4 w-4" aria-hidden="true" />
                          )}
                          <span>Add Admin</span>
                        </button>
                      </form>

                      <div className="space-y-2">
                        {admins.length === 0 ? (
                          <div className="rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] p-4 text-xs text-[#4A4640]">
                            Active signed-in owner:{" "}
                            <strong className="text-[#141414]">
                              {sessionEmail}
                            </strong>
                            {isLoadingAdmins ? " · Loading allowlist…" : ""}
                          </div>
                        ) : (
                          admins.map((adm) => (
                            <div
                              key={adm.id}
                              className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] px-4 py-3"
                            >
                              <div className="flex items-center gap-2.5">
                                <span className="font-bold text-sm">
                                  {adm.email}
                                </span>
                                <span
                                  className={`rounded-full px-2.5 py-0.5 text-xs font-extrabold ${
                                    adm.role === "owner"
                                      ? "bg-[#FFE27A]"
                                      : "bg-[#CFE3FF]"
                                  }`}
                                >
                                  {adm.role}
                                </span>
                              </div>
                              <button
                                type="button"
                                onClick={() =>
                                  setDeleteModal({
                                    kind: "admin",
                                    id: adm.id,
                                    title: adm.email,
                                  })
                                }
                                className="inline-flex items-center gap-1 rounded-full border border-[#FF5A36]/30 bg-[#FFF2EE] px-3 py-1 text-xs font-bold text-[#9E2810] hover:bg-[#FF5A36] hover:text-white"
                              >
                                <Trash2 className="h-3 w-3" aria-hidden="true" />
                                <span>Remove</span>
                              </button>
                            </div>
                          ))
                        )}
                      </div>
                    </div>
                  )}
                </div>
              </section>
            )}
          </div>
        </div>
      </main>

      {/* ==================================================================== */}
      {/* DRAWER 1: FOCUSED 3-STEP SERVICE & INNER PAGE WIZARD                 */}
      {/* ==================================================================== */}
      {serviceDraft && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="service-wizard-title"
          className="fixed inset-0 z-50 flex justify-end bg-[#141414]/50 backdrop-blur-xs"
        >
          <div
            className="hidden sm:block flex-1"
            onClick={() => {
              if (!savingSection) setServiceDraft(null);
            }}
          />
          <div className="relative flex h-full w-full max-w-3xl flex-col bg-[#FAF8F4] shadow-2xl border-l border-[#141414]/15">
            {/* Header + 3-Step Bar */}
            <div className="border-b border-[#141414]/12 bg-white px-5 py-4 sm:px-7 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="rounded-full bg-[#FFE27A] px-3 py-0.5 text-[11px] font-extrabold uppercase">
                    {serviceIsNew ? "New Service Blueprint" : "Edit Service"}
                  </span>
                  <h2
                    id="service-wizard-title"
                    className="mt-1 font-display text-lg sm:text-xl font-extrabold truncate max-w-lg"
                  >
                    {serviceDraft.title.trim() || "Untitled Service"}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setServiceDraft(null)}
                  className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-3 py-1.5 text-xs font-bold"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>Esc</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { step: 1, label: "1. Overview & Cover Photo" },
                    { step: 2, label: "2. Deliverables & Timeline" },
                    { step: 3, label: "3. 4-Layer Architecture" },
                  ] as const
                ).map((s) => {
                  const active = serviceStep === s.step;
                  const done = serviceStep > s.step;
                  return (
                    <button
                      key={s.step}
                      type="button"
                      onClick={() => setServiceStep(s.step)}
                      className={`flex items-center justify-center gap-1.5 rounded-2xl px-2 py-2.5 text-xs font-extrabold border ${
                        active
                          ? "border-[#141414] bg-[#141414] text-white"
                          : done
                          ? "border-[#141414]/20 bg-[#CDEFD9] text-[#141414]"
                          : "border-[#141414]/10 bg-[#FAF8F4] text-[#4A4640]"
                      }`}
                    >
                      {done && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                      <span className="truncate">{s.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7 space-y-5">
              {serviceStep === 1 && (
                <>
                  <div className="rounded-[24px] border border-[#141414]/10 bg-white p-5 space-y-4">
                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div className="sm:col-span-2">
                        <label
                          htmlFor="srv-title"
                          className="block text-sm font-extrabold mb-1"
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
                              slug:
                                serviceIsNew && !serviceSlugTouched
                                  ? slugify(e.target.value)
                                  : serviceDraft.slug,
                            })
                          }
                          placeholder="e.g., Conversion-Focused Business Websites"
                          className={`${inputClass} font-bold`}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="srv-slug"
                          className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
                        >
                          Inner Page Slug (<code>/services/...</code>)
                        </label>
                        <input
                          id="srv-slug"
                          type="text"
                          value={serviceDraft.slug}
                          onChange={(e) => {
                            setServiceSlugTouched(true);
                            setServiceDraft({
                              ...serviceDraft,
                              slug: e.target.value,
                            });
                          }}
                          className={`${inputClass} font-mono text-xs`}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="srv-sticker"
                          className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
                        >
                          Card Badge Pill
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
                          className={inputClass}
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="srv-theme"
                          className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
                        >
                          Visual Blueprint Theme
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
                          {SERVICE_THEMES.map((t) => (
                            <option key={t.value} value={t.value}>
                              {t.label}
                            </option>
                          ))}
                        </select>
                      </div>

                      <div className="flex items-end pb-2">
                        <label className="inline-flex items-center gap-2 cursor-pointer text-sm font-bold">
                          <input
                            type="checkbox"
                            checked={serviceDraft.isVisible}
                            onChange={(e) =>
                              setServiceDraft({
                                ...serviceDraft,
                                isVisible: e.target.checked,
                              })
                            }
                            className="h-4 w-4 accent-[#FF5A36]"
                          />
                          <span>Visible on Public Site</span>
                        </label>
                      </div>

                      <div className="sm:col-span-2">
                        <PastelPicker
                          value={serviceDraft.pastelBg}
                          onChange={(pastelBg) =>
                            setServiceDraft({ ...serviceDraft, pastelBg })
                          }
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="srv-tagline"
                          className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
                        >
                          Inner Page Hero Tagline
                        </label>
                        <input
                          id="srv-tagline"
                          type="text"
                          value={serviceDraft.heroTagline || ""}
                          onChange={(e) =>
                            setServiceDraft({
                              ...serviceDraft,
                              heroTagline: e.target.value,
                            })
                          }
                          className={inputClass}
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="srv-short"
                          className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
                        >
                          Short Card Summary
                        </label>
                        <textarea
                          id="srv-short"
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
                          htmlFor="srv-full"
                          className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
                        >
                          Full Service Description
                        </label>
                        <textarea
                          id="srv-full"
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
                          htmlFor="srv-problem"
                          className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
                        >
                          Operational Problem Solved
                        </label>
                        <textarea
                          id="srv-problem"
                          rows={2}
                          value={serviceDraft.problemStatement || ""}
                          onChange={(e) =>
                            setServiceDraft({
                              ...serviceDraft,
                              problemStatement: e.target.value,
                            })
                          }
                          className={textareaClass}
                        />
                      </div>
                    </div>
                  </div>

                  <StudioMediaPicker
                    label="Service Cover Photo"
                    value={serviceDraft.imageUrl}
                    pastelBg={serviceDraft.pastelBg}
                    onChange={(imageUrl) =>
                      setServiceDraft({ ...serviceDraft, imageUrl })
                    }
                    onUploadImage={uploadImageFile}
                  />
                </>
              )}

              {serviceStep === 2 && (
                <div className="space-y-5">
                  <div className="rounded-[24px] border border-[#141414]/10 bg-white p-5 space-y-5">
                    <BulletListEditor
                      label="Core Deliverables"
                      helper="Concrete items included in this service capability."
                      items={serviceDraft.deliverables}
                      onChange={(deliverables) =>
                        setServiceDraft({ ...serviceDraft, deliverables })
                      }
                      placeholder="e.g., Responsive Home, Services & Contact templates"
                    />

                    <div>
                      <label
                        htmlFor="srv-tags"
                        className="block text-xs font-extrabold uppercase tracking-wider mb-1"
                      >
                        Capability Tags (comma-separated)
                      </label>
                      <input
                        id="srv-tags"
                        type="text"
                        value={serviceTagsText}
                        onChange={(e) => setServiceTagsText(e.target.value)}
                        placeholder="Responsive UI, Editable CMS, Technical SEO"
                        className={inputClass}
                      />
                    </div>

                    <BulletListEditor
                      label="Ideal For (Use-Cases)"
                      helper="Who benefits most from this service architecture."
                      items={serviceDraft.idealFor || []}
                      onChange={(idealFor) =>
                        setServiceDraft({ ...serviceDraft, idealFor })
                      }
                      placeholder="e.g., Growing service firms needing clear positioning"
                    />
                  </div>

                  {/* Timeline Phases */}
                  <div className="rounded-[24px] border border-[#141414]/10 bg-white p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-extrabold">
                        Rollout Timeline Phases
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setServiceDraft({
                            ...serviceDraft,
                            timelinePhases: [
                              ...(serviceDraft.timelinePhases || []),
                              {
                                phase: `Phase ${
                                  (serviceDraft.timelinePhases?.length || 0) + 1
                                }`,
                                title: "",
                                outcome: "",
                              },
                            ],
                          })
                        }
                        className="rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-3 py-1 text-xs font-bold"
                      >
                        + Add Phase
                      </button>
                    </div>

                    {(serviceDraft.timelinePhases || []).map((ph, idx) => (
                      <div
                        key={idx}
                        className="rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] p-3.5 space-y-2"
                      >
                        <div className="flex items-center gap-2">
                          <input
                            type="text"
                            aria-label="Phase label"
                            value={ph.phase}
                            onChange={(e) => {
                              const next = [
                                ...(serviceDraft.timelinePhases || []),
                              ];
                              next[idx] = { ...ph, phase: e.target.value };
                              setServiceDraft({
                                ...serviceDraft,
                                timelinePhases: next,
                              });
                            }}
                            className="w-24 rounded-xl border border-[#141414]/15 bg-white px-2.5 py-1.5 text-xs font-bold"
                          />
                          <input
                            type="text"
                            aria-label="Phase title"
                            value={ph.title}
                            onChange={(e) => {
                              const next = [
                                ...(serviceDraft.timelinePhases || []),
                              ];
                              next[idx] = { ...ph, title: e.target.value };
                              setServiceDraft({
                                ...serviceDraft,
                                timelinePhases: next,
                              });
                            }}
                            placeholder="Milestone Title"
                            className="flex-1 rounded-xl border border-[#141414]/15 bg-white px-3 py-1.5 text-xs font-bold"
                          />
                          <button
                            type="button"
                            onClick={() =>
                              setServiceDraft({
                                ...serviceDraft,
                                timelinePhases: (
                                  serviceDraft.timelinePhases || []
                                ).filter((_, i) => i !== idx),
                              })
                            }
                            aria-label="Remove phase"
                            className="p-1 text-[#9E2810]"
                          >
                            <X className="h-4 w-4" aria-hidden="true" />
                          </button>
                        </div>
                        <input
                          type="text"
                          aria-label="Phase outcome"
                          value={ph.outcome}
                          onChange={(e) => {
                            const next = [
                              ...(serviceDraft.timelinePhases || []),
                            ];
                            next[idx] = { ...ph, outcome: e.target.value };
                            setServiceDraft({
                              ...serviceDraft,
                              timelinePhases: next,
                            });
                          }}
                          placeholder="Concrete milestone outcome…"
                          className="w-full rounded-xl border border-[#141414]/15 bg-white px-3 py-1.5 text-xs"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Service FAQs */}
                  <div className="rounded-[24px] border border-[#141414]/10 bg-white p-5 space-y-3">
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-extrabold">
                        Service-Specific FAQs
                      </span>
                      <button
                        type="button"
                        onClick={() =>
                          setServiceDraft({
                            ...serviceDraft,
                            serviceFaqs: [
                              ...(serviceDraft.serviceFaqs || []),
                              { question: "", answer: "" },
                            ],
                          })
                        }
                        className="rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-3 py-1 text-xs font-bold"
                      >
                        + Add Q&amp;A
                      </button>
                    </div>
                    {(serviceDraft.serviceFaqs || []).map(
                      (sf: ServiceFaqEntry, idx: number) => (
                        <div
                          key={idx}
                          className="rounded-2xl border border-[#141414]/10 bg-[#FAF8F4] p-3.5 space-y-2"
                        >
                          <div className="flex items-center gap-2">
                            <input
                              type="text"
                              aria-label="Service FAQ Question"
                              value={sf.question}
                              onChange={(e) => {
                                const next = [
                                  ...(serviceDraft.serviceFaqs || []),
                                ];
                                next[idx] = { ...sf, question: e.target.value };
                                setServiceDraft({
                                  ...serviceDraft,
                                  serviceFaqs: next,
                                });
                              }}
                              placeholder="Question…"
                              className="flex-1 rounded-xl border border-[#141414]/15 bg-white px-3 py-1.5 text-xs font-bold"
                            />
                            <button
                              type="button"
                              onClick={() =>
                                setServiceDraft({
                                  ...serviceDraft,
                                  serviceFaqs: (
                                    serviceDraft.serviceFaqs || []
                                  ).filter((_, i) => i !== idx),
                                })
                              }
                              aria-label="Remove service FAQ"
                              className="p-1 text-[#9E2810]"
                            >
                              <X className="h-4 w-4" aria-hidden="true" />
                            </button>
                          </div>
                          <textarea
                            rows={2}
                            aria-label="Service FAQ Answer"
                            value={sf.answer}
                            onChange={(e) => {
                              const next = [
                                ...(serviceDraft.serviceFaqs || []),
                              ];
                              next[idx] = { ...sf, answer: e.target.value };
                              setServiceDraft({
                                ...serviceDraft,
                                serviceFaqs: next,
                              });
                            }}
                            placeholder="Answer…"
                            className="w-full rounded-xl border border-[#141414]/15 bg-white px-3 py-1.5 text-xs"
                          />
                        </div>
                      )
                    )}
                  </div>
                </div>
              )}

              {serviceStep === 3 && (
                <div className="space-y-4">
                  <div className="rounded-2xl border border-[#141414]/12 bg-[#CFE3FF]/50 p-4 text-xs text-[#141414]">
                    <strong>4-Layer Inner Page Blueprint:</strong> Powers the
                    interactive architectural stack on{" "}
                    <code>
                      /services/
                      {serviceDraft.slug || slugify(serviceDraft.title)}
                    </code>
                    .
                  </div>

                  {(
                    serviceDraft.architectureLayers ||
                    createDefaultArchitectureLayers()
                  ).map((layer, idx) => (
                    <div
                      key={idx}
                      className="rounded-[22px] border border-[#141414]/12 bg-white p-4 space-y-3"
                    >
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className="rounded-full px-3 py-1 text-xs font-extrabold text-[#141414]"
                          style={{ backgroundColor: layer.accentBg }}
                        >
                          {layer.layerCode}
                        </span>
                        <div className="flex gap-1.5">
                          {PASTEL_OPTIONS.map((p) => (
                            <button
                              key={p.value}
                              type="button"
                              aria-label={`Set ${layer.layerCode} color ${p.label}`}
                              onClick={() => {
                                const next = [
                                  ...(serviceDraft.architectureLayers || []),
                                ];
                                next[idx] = { ...layer, accentBg: p.value };
                                setServiceDraft({
                                  ...serviceDraft,
                                  architectureLayers: next,
                                });
                              }}
                              style={{ backgroundColor: p.value }}
                              className={`h-6 w-6 rounded-full border ${
                                layer.accentBg === p.value
                                  ? "border-2 border-[#141414]"
                                  : "border-[#141414]/20"
                              }`}
                            />
                          ))}
                        </div>
                      </div>

                      <input
                        type="text"
                        aria-label={`${layer.layerCode} title`}
                        value={layer.title}
                        onChange={(e) => {
                          const next = [
                            ...(serviceDraft.architectureLayers || []),
                          ];
                          next[idx] = { ...layer, title: e.target.value };
                          setServiceDraft({
                            ...serviceDraft,
                            architectureLayers: next,
                          });
                        }}
                        placeholder="Layer Title"
                        className={`${inputClass} font-bold`}
                      />

                      <textarea
                        rows={2}
                        aria-label={`${layer.layerCode} description`}
                        value={layer.description}
                        onChange={(e) => {
                          const next = [
                            ...(serviceDraft.architectureLayers || []),
                          ];
                          next[idx] = { ...layer, description: e.target.value };
                          setServiceDraft({
                            ...serviceDraft,
                            architectureLayers: next,
                          });
                        }}
                        placeholder="Layer Description"
                        className={textareaClass}
                      />

                      <input
                        type="text"
                        aria-label={`${layer.layerCode} deliverables comma separated`}
                        value={joinCommaList(layer.deliverables)}
                        onChange={(e) => {
                          const next = [
                            ...(serviceDraft.architectureLayers || []),
                          ];
                          next[idx] = {
                            ...layer,
                            deliverables: splitCommaList(e.target.value),
                          };
                          setServiceDraft({
                            ...serviceDraft,
                            architectureLayers: next,
                          });
                        }}
                        placeholder="Layer pills (comma-separated)…"
                        className={inputClass}
                      />
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="border-t border-[#141414]/12 bg-white px-5 py-4 sm:px-7 flex items-center justify-between gap-3">
              {serviceStep > 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setServiceStep((s) => (s === 3 ? 2 : 1))
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#141414]/20 bg-[#FAF8F4] px-4 py-2.5 text-xs sm:text-sm font-bold"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setServiceDraft(null)}
                  className="rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#4A4640]"
                >
                  Cancel
                </button>
              )}

              {serviceStep < 3 ? (
                <button
                  type="button"
                  onClick={() => {
                    if (serviceStep === 1 && !serviceDraft.title.trim()) {
                      notify("error", "Please enter a Service Title first.");
                      return;
                    }
                    setServiceStep((s) => (s === 1 ? 2 : 3));
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-6 py-2.5 text-xs sm:text-sm font-extrabold text-white hover:bg-[#FF5A36]"
                >
                  <span>Next Step</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={savingSection === "services"}
                  onClick={saveServiceWizard}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-6 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-badge hover:bg-[#141414] disabled:opacity-60"
                >
                  {savingSection === "services" ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>Save &amp; Publish Service</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* DRAWER 2: FOCUSED 3-STEP PORTFOLIO CONCEPT WIZARD                    */}
      {/* ==================================================================== */}
      {portfolioDraft && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="portfolio-wizard-title"
          className="fixed inset-0 z-50 flex justify-end bg-[#141414]/50 backdrop-blur-xs"
        >
          <div
            className="hidden sm:block flex-1"
            onClick={() => {
              if (!savingSection) setPortfolioDraft(null);
            }}
          />
          <div className="relative flex h-full w-full max-w-2xl flex-col bg-[#FAF8F4] shadow-2xl border-l border-[#141414]/15">
            <div className="border-b border-[#141414]/12 bg-white px-5 py-4 sm:px-7 space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="rounded-full bg-[#CFE3FF] px-3 py-0.5 text-[11px] font-extrabold uppercase">
                    {portfolioIsNew ? "New Demo Concept" : "Edit Demo Concept"}
                  </span>
                  <h2
                    id="portfolio-wizard-title"
                    className="mt-1 font-display text-lg sm:text-xl font-extrabold truncate max-w-md"
                  >
                    {portfolioDraft.title.trim() || "Untitled Demo Concept"}
                  </h2>
                </div>
                <button
                  type="button"
                  onClick={() => setPortfolioDraft(null)}
                  className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-3 py-1.5 text-xs font-bold"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                  <span>Esc</span>
                </button>
              </div>

              <div className="grid grid-cols-3 gap-2">
                {(
                  [
                    { step: 1, label: "1. Title & Cover Photo" },
                    { step: 2, label: "2. Challenge & Solution" },
                    { step: 3, label: "3. Demo Badge & Save" },
                  ] as const
                ).map((s) => {
                  const active = portfolioStep === s.step;
                  const done = portfolioStep > s.step;
                  return (
                    <button
                      key={s.step}
                      type="button"
                      onClick={() => setPortfolioStep(s.step)}
                      className={`flex items-center justify-center gap-1.5 rounded-2xl px-2 py-2.5 text-xs font-extrabold border ${
                        active
                          ? "border-[#141414] bg-[#141414] text-white"
                          : done
                          ? "border-[#141414]/20 bg-[#CDEFD9] text-[#141414]"
                          : "border-[#141414]/10 bg-[#FAF8F4] text-[#4A4640]"
                      }`}
                    >
                      {done && <Check className="h-3.5 w-3.5" aria-hidden="true" />}
                      <span className="truncate">{s.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-7 space-y-5">
              {portfolioStep === 1 && (
                <>
                  <div className="rounded-[24px] border border-[#141414]/10 bg-white p-5 space-y-4">
                    <div>
                      <label
                        htmlFor="port-title"
                        className="block text-sm font-extrabold mb-1"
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
                            slug:
                              portfolioIsNew && !portfolioSlugTouched
                                ? slugify(e.target.value)
                                : portfolioDraft.slug,
                          })
                        }
                        placeholder="e.g., AuraClinic — Appointment Booking Concept"
                        className={`${inputClass} font-bold`}
                      />
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="port-cat"
                          className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
                        >
                          Category
                        </label>
                        <select
                          id="port-cat"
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

                      <div>
                        <label
                          htmlFor="port-slug"
                          className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
                        >
                          Concept Slug
                        </label>
                        <input
                          id="port-slug"
                          type="text"
                          value={portfolioDraft.slug}
                          onChange={(e) => {
                            setPortfolioSlugTouched(true);
                            setPortfolioDraft({
                              ...portfolioDraft,
                              slug: e.target.value,
                            });
                          }}
                          className={`${inputClass} font-mono text-xs`}
                        />
                      </div>
                    </div>

                    <PastelPicker
                      value={portfolioDraft.pastelBg}
                      onChange={(pastelBg) =>
                        setPortfolioDraft({ ...portfolioDraft, pastelBg })
                      }
                    />

                    <label className="inline-flex items-center gap-2 cursor-pointer text-sm font-bold">
                      <input
                        type="checkbox"
                        checked={portfolioDraft.isVisible}
                        onChange={(e) =>
                          setPortfolioDraft({
                            ...portfolioDraft,
                            isVisible: e.target.checked,
                          })
                        }
                        className="h-4 w-4 accent-[#FF5A36]"
                      />
                      <span>Visible in Public Portfolio</span>
                    </label>
                  </div>

                  <StudioMediaPicker
                    label="Concept Cover Photo"
                    value={portfolioDraft.imageUrl}
                    pastelBg={portfolioDraft.pastelBg}
                    onChange={(imageUrl) =>
                      setPortfolioDraft({ ...portfolioDraft, imageUrl })
                    }
                    onUploadImage={uploadImageFile}
                  />
                </>
              )}

              {portfolioStep === 2 && (
                <div className="rounded-[24px] border border-[#141414]/10 bg-white p-5 space-y-4">
                  <div>
                    <label
                      htmlFor="port-summary"
                      className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
                    >
                      Concept Summary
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
                      className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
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
                      className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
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

                  <BulletListEditor
                    label="Concept Deliverables"
                    items={portfolioDraft.deliverables}
                    onChange={(deliverables) =>
                      setPortfolioDraft({ ...portfolioDraft, deliverables })
                    }
                  />

                  <div>
                    <label
                      htmlFor="port-note"
                      className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
                    >
                      Honesty Architecture Note
                    </label>
                    <input
                      id="port-note"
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
                </div>
              )}

              {portfolioStep === 3 && (
                <div className="space-y-4">
                  <div className="rounded-2xl border-2 border-[#141414] bg-[#FFE27A]/60 p-4 flex items-start gap-3 text-xs text-[#141414]">
                    <Lock className="h-4 w-4 shrink-0 mt-0.5" aria-hidden="true" />
                    <div>
                      <p className="font-extrabold">
                        Mandatory Honesty Badge Enforced
                      </p>
                      <p className="mt-0.5">
                        Every portfolio concept displays{" "}
                        <strong>&ldquo;{MANDATORY_DEMO_BADGE}&rdquo;</strong> so
                        visitors never mistake demonstration concepts for
                        commercial client work.
                      </p>
                    </div>
                  </div>

                  {/* Live Card Preview */}
                  <div className="rounded-[24px] border border-[#141414]/15 bg-white overflow-hidden shadow-card">
                    <div
                      className="relative h-44 w-full p-3 flex items-start justify-between border-b border-[#141414]/10"
                      style={{ backgroundColor: portfolioDraft.pastelBg }}
                    >
                      {portfolioDraft.imageUrl && (
                        /* eslint-disable-next-line @next/next/no-img-element */
                        <img
                          src={portfolioDraft.imageUrl}
                          alt={portfolioDraft.title}
                          className="absolute inset-0 h-full w-full object-cover"
                        />
                      )}
                      <span
                        className="relative z-10 rounded-full border border-[#141414]/15 px-3 py-1 text-xs font-extrabold"
                        style={{ backgroundColor: portfolioDraft.pastelBg }}
                      >
                        {portfolioDraft.category}
                      </span>
                      <span className="relative z-10 rounded-full bg-[#141414] px-3 py-1 text-xs font-extrabold text-[#FFE27A]">
                        {MANDATORY_DEMO_BADGE}
                      </span>
                    </div>
                    <div className="p-5 space-y-2">
                      <h3 className="font-display text-xl font-extrabold">
                        {portfolioDraft.title || "Concept Title"}
                      </h3>
                      <p className="text-sm text-[#4A4640]">
                        {portfolioDraft.summary ||
                          "Concept summary preview appears here."}
                      </p>
                    </div>
                  </div>
                </div>
              )}
            </div>

            <div className="border-t border-[#141414]/12 bg-white px-5 py-4 sm:px-7 flex items-center justify-between gap-3">
              {portfolioStep > 1 ? (
                <button
                  type="button"
                  onClick={() =>
                    setPortfolioStep((s) => (s === 3 ? 2 : 1))
                  }
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#141414]/20 bg-[#FAF8F4] px-4 py-2.5 text-xs sm:text-sm font-bold"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back</span>
                </button>
              ) : (
                <button
                  type="button"
                  onClick={() => setPortfolioDraft(null)}
                  className="rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-4 py-2.5 text-xs sm:text-sm font-bold text-[#4A4640]"
                >
                  Cancel
                </button>
              )}

              {portfolioStep < 3 ? (
                <button
                  type="button"
                  onClick={() => {
                    if (portfolioStep === 1 && !portfolioDraft.title.trim()) {
                      notify("error", "Please enter a Concept Title first.");
                      return;
                    }
                    setPortfolioStep((s) => (s === 1 ? 2 : 3));
                  }}
                  className="inline-flex items-center gap-2 rounded-full bg-[#141414] px-6 py-2.5 text-xs sm:text-sm font-extrabold text-white hover:bg-[#FF5A36]"
                >
                  <span>Next Step</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </button>
              ) : (
                <button
                  type="button"
                  disabled={savingSection === "portfolio"}
                  onClick={savePortfolioWizard}
                  className="inline-flex items-center gap-2 rounded-full bg-[#FF5A36] px-6 py-2.5 text-xs sm:text-sm font-extrabold text-white shadow-badge hover:bg-[#141414] disabled:opacity-60"
                >
                  {savingSection === "portfolio" ? (
                    <Loader2 className="h-4 w-4 animate-spin" aria-hidden="true" />
                  ) : (
                    <Check className="h-4 w-4" aria-hidden="true" />
                  )}
                  <span>Save &amp; Publish Concept</span>
                </button>
              )}
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL EDITOR: SAMPLE TESTIMONIAL                                     */}
      {/* ==================================================================== */}
      {testimonialDraft && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="testimonial-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141414]/55 p-4 backdrop-blur-xs"
        >
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[28px] border-2 border-[#141414] bg-[#FAF8F4] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h2
                id="testimonial-modal-title"
                className="font-display text-xl font-extrabold"
              >
                {testimonialIsNew
                  ? "Add Sample Testimonial Preview"
                  : "Edit Sample Testimonial Preview"}
              </h2>
              <button
                type="button"
                onClick={() => setTestimonialDraft(null)}
                aria-label="Close modal"
                className="rounded-full border border-[#141414]/15 bg-white p-1.5"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="rounded-2xl border border-[#141414]/15 bg-[#FFE27A]/60 p-3 text-xs font-bold text-[#141414] flex items-center gap-2">
              <Lock className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Enforced Badge: {MANDATORY_SAMPLE_TESTIMONIAL_BADGE}</span>
            </div>

            <div className="rounded-2xl border border-[#141414]/10 bg-white p-4 space-y-3">
              <div>
                <label
                  htmlFor="test-quote"
                  className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
                >
                  Sample Layout Quote *
                </label>
                <textarea
                  id="test-quote"
                  rows={3}
                  value={testimonialDraft.quote}
                  onChange={(e) =>
                    setTestimonialDraft({
                      ...testimonialDraft,
                      quote: e.target.value,
                    })
                  }
                  className={textareaClass}
                />
              </div>

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="test-author"
                    className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
                  >
                    Fictional Persona Name
                  </label>
                  <input
                    id="test-author"
                    type="text"
                    value={testimonialDraft.authorName}
                    onChange={(e) =>
                      setTestimonialDraft({
                        ...testimonialDraft,
                        authorName: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>
                <div>
                  <label
                    htmlFor="test-role"
                    className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
                  >
                    Role / Layout Note
                  </label>
                  <input
                    id="test-role"
                    type="text"
                    value={testimonialDraft.authorRole}
                    onChange={(e) =>
                      setTestimonialDraft({
                        ...testimonialDraft,
                        authorRole: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="test-context"
                  className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
                >
                  Concept Context Pill
                </label>
                <input
                  id="test-context"
                  type="text"
                  value={testimonialDraft.conceptContext}
                  onChange={(e) =>
                    setTestimonialDraft({
                      ...testimonialDraft,
                      conceptContext: e.target.value,
                    })
                  }
                  className={inputClass}
                />
              </div>

              <PastelPicker
                value={testimonialDraft.pastelBg}
                onChange={(pastelBg) =>
                  setTestimonialDraft({ ...testimonialDraft, pastelBg })
                }
              />
            </div>

            <StudioMediaPicker
              label="Sample Portrait Image"
              value={testimonialDraft.avatarUrl}
              pastelBg={testimonialDraft.pastelBg}
              extraPresets={AVATAR_PRESETS}
              onChange={(avatarUrl) =>
                setTestimonialDraft({ ...testimonialDraft, avatarUrl })
              }
              onUploadImage={uploadImageFile}
            />

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setTestimonialDraft(null)}
                className="rounded-full border border-[#141414]/20 bg-white px-4 py-2 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={savingSection === "testimonials"}
                onClick={saveTestimonialModal}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5A36] px-5 py-2 text-xs font-extrabold text-white hover:bg-[#141414]"
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Save Sample Card</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL EDITOR: PROCESS STEP                                           */}
      {/* ==================================================================== */}
      {processDraft && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="process-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141414]/55 p-4 backdrop-blur-xs"
        >
          <div className="max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-[28px] border-2 border-[#141414] bg-[#FAF8F4] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h2
                id="process-modal-title"
                className="font-display text-xl font-extrabold"
              >
                {processIsNew ? "Add Process Step" : "Edit Process Step"}
              </h2>
              <button
                type="button"
                onClick={() => setProcessDraft(null)}
                aria-label="Close modal"
                className="rounded-full border border-[#141414]/15 bg-white p-1.5"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="rounded-2xl border border-[#141414]/10 bg-white p-4 space-y-3">
              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label
                    htmlFor="proc-num"
                    className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
                  >
                    Step #
                  </label>
                  <input
                    id="proc-num"
                    type="text"
                    value={processDraft.stepNumber}
                    onChange={(e) =>
                      setProcessDraft({
                        ...processDraft,
                        stepNumber: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>
                <div className="col-span-2">
                  <label
                    htmlFor="proc-pill"
                    className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
                  >
                    Phase Pill
                  </label>
                  <input
                    id="proc-pill"
                    type="text"
                    value={processDraft.phasePill}
                    onChange={(e) =>
                      setProcessDraft({
                        ...processDraft,
                        phasePill: e.target.value,
                      })
                    }
                    className={inputClass}
                  />
                </div>
              </div>

              <div>
                <label
                  htmlFor="proc-title"
                  className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
                >
                  Step Title *
                </label>
                <input
                  id="proc-title"
                  type="text"
                  value={processDraft.title}
                  onChange={(e) =>
                    setProcessDraft({ ...processDraft, title: e.target.value })
                  }
                  className={`${inputClass} font-bold`}
                />
              </div>

              <div>
                <label
                  htmlFor="proc-desc"
                  className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
                >
                  Description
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

              <BulletListEditor
                label="Milestone Checklist"
                items={processDraft.checklist}
                onChange={(checklist) =>
                  setProcessDraft({ ...processDraft, checklist })
                }
              />

              <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="proc-stage-head"
                    className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
                  >
                    Stage Card Headline
                  </label>
                  <input
                    id="proc-stage-head"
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
                    htmlFor="proc-metric"
                    className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
                  >
                    Stage Metric Badge
                  </label>
                  <input
                    id="proc-metric"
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
              </div>

              <div>
                <label
                  htmlFor="proc-highlights"
                  className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
                >
                  Stage Highlights (comma-separated)
                </label>
                <input
                  id="proc-highlights"
                  type="text"
                  value={processHighlightsText}
                  onChange={(e) => setProcessHighlightsText(e.target.value)}
                  className={inputClass}
                />
              </div>

              <PastelPicker
                value={processDraft.pastelBg}
                onChange={(pastelBg) =>
                  setProcessDraft({ ...processDraft, pastelBg })
                }
              />
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setProcessDraft(null)}
                className="rounded-full border border-[#141414]/20 bg-white px-4 py-2 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={savingSection === "processSteps"}
                onClick={saveProcessModal}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5A36] px-5 py-2 text-xs font-extrabold text-white hover:bg-[#141414]"
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Save Process Step</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* MODAL EDITOR: FAQ ENTRY                                              */}
      {/* ==================================================================== */}
      {faqDraft && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="faq-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141414]/55 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-lg rounded-[28px] border-2 border-[#141414] bg-[#FAF8F4] p-6 shadow-2xl space-y-4">
            <div className="flex items-center justify-between">
              <h2
                id="faq-modal-title"
                className="font-display text-xl font-extrabold"
              >
                {faqIsNew ? "Add FAQ Question" : "Edit FAQ Question"}
              </h2>
              <button
                type="button"
                onClick={() => setFaqDraft(null)}
                aria-label="Close modal"
                className="rounded-full border border-[#141414]/15 bg-white p-1.5"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <div className="rounded-2xl border border-[#141414]/10 bg-white p-4 space-y-3">
              <div>
                <label
                  htmlFor="faq-cat"
                  className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
                >
                  Category Pill
                </label>
                <input
                  id="faq-cat"
                  type="text"
                  value={faqDraft.category}
                  onChange={(e) =>
                    setFaqDraft({ ...faqDraft, category: e.target.value })
                  }
                  className={inputClass}
                />
              </div>

              <div>
                <label
                  htmlFor="faq-q"
                  className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
                >
                  Question *
                </label>
                <input
                  id="faq-q"
                  type="text"
                  value={faqDraft.question}
                  onChange={(e) =>
                    setFaqDraft({ ...faqDraft, question: e.target.value })
                  }
                  className={`${inputClass} font-bold`}
                />
              </div>

              <div>
                <label
                  htmlFor="faq-a"
                  className="block text-xs font-bold uppercase text-[#4A4640] mb-1"
                >
                  Answer *
                </label>
                <textarea
                  id="faq-a"
                  rows={4}
                  value={faqDraft.answer}
                  onChange={(e) =>
                    setFaqDraft({ ...faqDraft, answer: e.target.value })
                  }
                  className={textareaClass}
                />
              </div>

              <label className="inline-flex items-center gap-2 cursor-pointer text-sm font-bold">
                <input
                  type="checkbox"
                  checked={faqDraft.isVisible}
                  onChange={(e) =>
                    setFaqDraft({ ...faqDraft, isVisible: e.target.checked })
                  }
                  className="h-4 w-4 accent-[#FF5A36]"
                />
                <span>Visible in Public FAQ</span>
              </label>
            </div>

            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setFaqDraft(null)}
                className="rounded-full border border-[#141414]/20 bg-white px-4 py-2 text-xs font-bold"
              >
                Cancel
              </button>
              <button
                type="button"
                disabled={savingSection === "faqs"}
                onClick={saveFaqModal}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5A36] px-5 py-2 text-xs font-extrabold text-white hover:bg-[#141414]"
              >
                <Check className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Save FAQ</span>
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* SLIDE-OVER DRAWER: ENQUIRY DETAIL INSPECTOR                          */}
      {/* ==================================================================== */}
      {inspectedEnquiry && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="enquiry-inspector-title"
          className="fixed inset-0 z-50 flex justify-end bg-[#141414]/50 backdrop-blur-xs"
        >
          <div
            className="hidden sm:block flex-1"
            onClick={() => setInspectedEnquiryId(null)}
          />
          <div className="relative flex h-full w-full max-w-xl flex-col bg-[#FAF8F4] shadow-2xl border-l border-[#141414]/15">
            <div className="border-b border-[#141414]/12 bg-white px-6 py-5 flex items-center justify-between gap-3">
              <div>
                <span className="rounded-full bg-[#FFE27A] px-3 py-0.5 text-xs font-extrabold">
                  Enquiry Inspector
                </span>
                <h2
                  id="enquiry-inspector-title"
                  className="mt-1 font-display text-xl font-extrabold"
                >
                  {inspectedEnquiry.fullName}
                </h2>
              </div>
              <button
                type="button"
                onClick={() => setInspectedEnquiryId(null)}
                className="inline-flex items-center gap-1 rounded-full border border-[#141414]/15 bg-[#FAF8F4] px-3 py-1.5 text-xs font-bold"
              >
                <X className="h-4 w-4" aria-hidden="true" />
                <span>Esc</span>
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-6 space-y-5">
              <div className="rounded-2xl border border-[#141414]/10 bg-white p-5 space-y-3 text-sm">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="text-xs font-bold uppercase text-[#8C877E]">
                    Submitted:
                  </span>
                  <span className="font-semibold">
                    {formatDateTime(inspectedEnquiry.createdAt)}
                  </span>
                </div>

                <div className="flex flex-wrap items-center gap-2">
                  <Mail className="h-4 w-4 text-[#FF5A36]" aria-hidden="true" />
                  <a
                    href={`mailto:${inspectedEnquiry.email}`}
                    className="font-bold underline hover:text-[#FF5A36]"
                  >
                    {inspectedEnquiry.email}
                  </a>
                </div>

                {inspectedEnquiry.phone && (
                  <div className="flex items-center gap-2">
                    <Phone className="h-4 w-4 text-[#4A4640]" aria-hidden="true" />
                    <span>{inspectedEnquiry.phone}</span>
                  </div>
                )}

                <div className="flex flex-wrap gap-2 pt-1">
                  {inspectedEnquiry.serviceInterest && (
                    <span className="rounded-full bg-[#FFD0E4] px-3 py-1 text-xs font-extrabold">
                      Service: {inspectedEnquiry.serviceInterest}
                    </span>
                  )}
                  {inspectedEnquiry.timeline && (
                    <span className="rounded-full bg-[#CFE3FF] px-3 py-1 text-xs font-extrabold">
                      Timeline: {inspectedEnquiry.timeline}
                    </span>
                  )}
                  <span className="rounded-full bg-[#CDEFD9] px-3 py-1 text-xs font-bold">
                    Demo Consent:{" "}
                    {inspectedEnquiry.consentAccepted ? "Accepted" : "No"}
                  </span>
                </div>
              </div>

              <div className="rounded-2xl border border-[#141414]/10 bg-white p-5 space-y-2">
                <span className="block text-xs font-extrabold uppercase tracking-wider text-[#4A4640]">
                  Project Brief Message
                </span>
                <p className="whitespace-pre-wrap text-sm leading-relaxed text-[#141414]">
                  {inspectedEnquiry.message}
                </p>
              </div>

              <div className="rounded-2xl border border-[#141414]/10 bg-white p-5 space-y-3">
                <span className="block text-xs font-extrabold uppercase tracking-wider text-[#4A4640]">
                  Update Status
                </span>
                <div className="flex flex-wrap gap-2">
                  {(
                    [
                      { id: "new", label: "Mark New", bg: "#FFE27A" },
                      {
                        id: "in_progress",
                        label: "Mark In Progress",
                        bg: "#CFE3FF",
                      },
                      { id: "closed", label: "Mark Closed", bg: "#CDEFD9" },
                    ] as const
                  ).map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      disabled={
                        busyEnquiryId === inspectedEnquiry.id ||
                        inspectedEnquiry.status === st.id
                      }
                      onClick={() =>
                        updateEnquiryStatus(inspectedEnquiry.id, st.id)
                      }
                      style={{
                        backgroundColor:
                          inspectedEnquiry.status === st.id ? st.bg : "#FAF8F4",
                      }}
                      className="rounded-full border border-[#141414]/20 px-4 py-2 text-xs font-extrabold disabled:opacity-70"
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="border-t border-[#141414]/12 bg-white px-6 py-4 flex items-center justify-between">
              <button
                type="button"
                onClick={() =>
                  setDeleteModal({
                    kind: "enquiry",
                    id: inspectedEnquiry.id,
                    title: `Enquiry from ${inspectedEnquiry.fullName}`,
                  })
                }
                className="inline-flex items-center gap-1.5 rounded-full border border-[#FF5A36]/35 bg-[#FFF2EE] px-4 py-2 text-xs font-extrabold text-[#9E2810] hover:bg-[#FF5A36] hover:text-white"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Delete Enquiry</span>
              </button>

              <button
                type="button"
                onClick={() => setInspectedEnquiryId(null)}
                className="rounded-full bg-[#141414] px-5 py-2 text-xs font-extrabold text-white"
              >
                Done
              </button>
            </div>
          </div>
        </div>
      )}

      {/* ==================================================================== */}
      {/* UNIFIED CONFIRMATION MODAL FOR DELETIONS                             */}
      {/* ==================================================================== */}
      {deleteModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="unified-delete-modal-title"
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#141414]/60 p-4 backdrop-blur-xs"
        >
          <div className="w-full max-w-md rounded-[28px] border-2 border-[#141414] bg-white p-6 shadow-2xl space-y-4">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#FFF2EE] px-3 py-1 text-xs font-extrabold text-[#9E2810]">
              <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
              Confirm Removal
            </span>

            <h3
              id="unified-delete-modal-title"
              className="font-display text-xl font-extrabold text-[#141414]"
            >
              Remove &ldquo;{deleteModal.title}&rdquo;?
            </h3>

            <p className="text-sm text-[#4A4640] leading-relaxed">
              This item will be permanently deleted and saved immediately. You
              can always export a JSON backup beforehand if you want an archive.
            </p>

            <div className="flex items-center justify-end gap-2.5 pt-2">
              <button
                type="button"
                onClick={() => setDeleteModal(null)}
                className="rounded-full border border-[#141414]/20 bg-[#FAF8F4] px-4 py-2 text-xs font-bold text-[#141414]"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={executeConfirmedDelete}
                className="inline-flex items-center gap-1.5 rounded-full bg-[#FF5A36] px-5 py-2 text-xs font-extrabold text-white hover:bg-[#141414]"
              >
                <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Confirm Delete</span>
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default OwnerControlPanel;
