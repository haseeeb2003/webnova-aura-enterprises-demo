import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import {
  DEFAULT_SITE_BUNDLE,
  MANDATORY_DEMO_BADGE,
  MANDATORY_SAMPLE_TESTIMONIAL_BADGE,
} from "@/lib/cms/default-seed";
import { createSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase/server";
import type {
  BlogPostItem,
  BrandSettings,
  ContactSettings,
  EnquiryItem,
  EnquiryStatus,
  FaqItem,
  FullSiteBackup,
  PageContent,
  PortfolioItem,
  ProcessStep,
  SeoSettings,
  ServiceItem,
  SiteContentBundle,
  TestimonialItem,
} from "@/types/cms";

interface LocalCmsStore {
  content: SiteContentBundle;
  enquiries: EnquiryItem[];
}

interface SiteMetaPayload {
  initializedCollections?: string[];
}

const LOCAL_DATA_DIR = path.join(process.cwd(), ".local-data");
const LOCAL_CMS_FILE = path.join(LOCAL_DATA_DIR, "cms-store.json");

let memoryCmsFallback: LocalCmsStore | null = null;

function cloneDeep<T>(value: T): T {
  return JSON.parse(JSON.stringify(value)) as T;
}

function sortByOrderIndex<T extends { orderIndex: number }>(items: T[]): T[] {
  return [...items].sort((a, b) => (a.orderIndex ?? 0) - (b.orderIndex ?? 0));
}

function normalizePortfolioItems(items: PortfolioItem[]): PortfolioItem[] {
  const defaultById = new Map(DEFAULT_SITE_BUNDLE.portfolio.map((p) => [p.id, p]));
  return sortByOrderIndex(
    items.map((item, idx) => {
      const seedMatch = defaultById.get(item.id);
      return {
        ...(seedMatch ?? {}),
        ...item,
        imageUrl: item.imageUrl || seedMatch?.imageUrl || "",
        orderIndex: typeof item.orderIndex === "number" ? item.orderIndex : idx + 1,
        isVisible: item.isVisible !== false,
        demoBadge:
          typeof item.demoBadge === "string" && item.demoBadge.trim().length > 0
            ? item.demoBadge.trim()
            : MANDATORY_DEMO_BADGE,
      };
    })
  );
}

function normalizeServiceItems(items: ServiceItem[]): ServiceItem[] {
  const defaultById = new Map(DEFAULT_SITE_BUNDLE.services.map((s) => [s.id, s]));
  return sortByOrderIndex(
    items.map((item, idx) => {
      const seedMatch = defaultById.get(item.id);
      return {
        ...(seedMatch ?? {}),
        ...item,
        imageUrl: item.imageUrl || seedMatch?.imageUrl || "",
        architectureLayers:
          Array.isArray(item.architectureLayers) && item.architectureLayers.length > 0
            ? item.architectureLayers
            : seedMatch?.architectureLayers ?? [],
        idealFor:
          Array.isArray(item.idealFor) && item.idealFor.length > 0
            ? item.idealFor
            : seedMatch?.idealFor ?? [],
        timelinePhases:
          Array.isArray(item.timelinePhases) && item.timelinePhases.length > 0
            ? item.timelinePhases
            : seedMatch?.timelinePhases ?? [],
        serviceFaqs:
          Array.isArray(item.serviceFaqs) && item.serviceFaqs.length > 0
            ? item.serviceFaqs
            : seedMatch?.serviceFaqs ?? [],
        orderIndex: typeof item.orderIndex === "number" ? item.orderIndex : idx + 1,
        isVisible: item.isVisible !== false,
      };
    })
  );
}

function normalizeBlogPosts(items: BlogPostItem[]): BlogPostItem[] {
  return sortByOrderIndex(
    items.map((item, idx) => ({
      ...item,
      orderIndex: typeof item.orderIndex === "number" ? item.orderIndex : idx + 1,
      status: item.status === "draft" ? "draft" : "published",
      isFeatured: Boolean(item.isFeatured),
      tags: Array.isArray(item.tags) ? item.tags : [],
      keyTakeaways: Array.isArray(item.keyTakeaways) ? item.keyTakeaways : [],
      sections: Array.isArray(item.sections) ? item.sections : [],
    }))
  );
}

function normalizeTestimonials(items: TestimonialItem[]): TestimonialItem[] {
  return sortByOrderIndex(
    items.map((item, idx) => ({
      ...item,
      orderIndex: typeof item.orderIndex === "number" ? item.orderIndex : idx + 1,
      isVisible: item.isVisible !== false,
      sampleBadge:
        typeof item.sampleBadge === "string" && item.sampleBadge.trim().length > 0
          ? item.sampleBadge.trim()
          : MANDATORY_SAMPLE_TESTIMONIAL_BADGE,
    }))
  );
}

function normalizeProcessSteps(items: ProcessStep[]): ProcessStep[] {
  return sortByOrderIndex(
    items.map((item, idx) => ({
      ...item,
      orderIndex: typeof item.orderIndex === "number" ? item.orderIndex : idx + 1,
      isVisible: item.isVisible !== false,
    }))
  );
}

function normalizeFaqItems(items: FaqItem[]): FaqItem[] {
  return sortByOrderIndex(
    items.map((item, idx) => ({
      ...item,
      orderIndex: typeof item.orderIndex === "number" ? item.orderIndex : idx + 1,
      isVisible: item.isVisible !== false,
    }))
  );
}

function normalizeBundle(
  raw: Partial<SiteContentBundle>,
  includeHidden = false
): SiteContentBundle {
  const defaults = cloneDeep(DEFAULT_SITE_BUNDLE);

  const brand: BrandSettings = { ...defaults.brand, ...(raw.brand ?? {}) };
  const pages: PageContent = { ...defaults.pages, ...(raw.pages ?? {}) };
  const contact: ContactSettings = {
    ...defaults.contact,
    ...(raw.contact ?? {}),
    socialLinks: Array.isArray(raw.contact?.socialLinks)
      ? raw.contact.socialLinks
      : defaults.contact.socialLinks,
  };
  const seo: SeoSettings = {
    ...defaults.seo,
    ...(raw.seo ?? {}),
    pageOverrides: {
      ...defaults.seo.pageOverrides,
      ...(raw.seo?.pageOverrides ?? {}),
    },
  };

  const allServices = normalizeServiceItems(
    Array.isArray(raw.services) ? raw.services : defaults.services
  );
  const allPortfolio = normalizePortfolioItems(
    Array.isArray(raw.portfolio) ? raw.portfolio : defaults.portfolio
  );
  const allProcessSteps = normalizeProcessSteps(
    Array.isArray(raw.processSteps) ? raw.processSteps : defaults.processSteps
  );
  const allFaqs = normalizeFaqItems(
    Array.isArray(raw.faqs) ? raw.faqs : defaults.faqs
  );
  const allBlogPosts = normalizeBlogPosts(
    Array.isArray(raw.blogPosts) ? raw.blogPosts : defaults.blogPosts
  );
  const allTestimonials = normalizeTestimonials(
    Array.isArray(raw.testimonials) ? raw.testimonials : defaults.testimonials
  );

  return {
    brand,
    pages,
    services: includeHidden ? allServices : allServices.filter((item) => item.isVisible),
    portfolio: includeHidden ? allPortfolio : allPortfolio.filter((item) => item.isVisible),
    blogPosts: includeHidden
      ? allBlogPosts
      : allBlogPosts.filter((post) => post.status === "published"),
    testimonials: includeHidden
      ? allTestimonials
      : allTestimonials.filter((item) => item.isVisible),
    processSteps: includeHidden
      ? allProcessSteps
      : allProcessSteps.filter((item) => item.isVisible),
    faqs: includeHidden ? allFaqs : allFaqs.filter((item) => item.isVisible),
    contact,
    seo,
    updatedAt: raw.updatedAt || defaults.updatedAt,
  };
}

function readLocalStore(): LocalCmsStore {
  try {
    if (fs.existsSync(LOCAL_CMS_FILE)) {
      const raw = fs.readFileSync(LOCAL_CMS_FILE, "utf8");
      const parsed = JSON.parse(raw) as Partial<LocalCmsStore>;
      if (parsed && typeof parsed === "object" && parsed.content) {
        const store: LocalCmsStore = {
          content: normalizeBundle(parsed.content, true),
          enquiries: Array.isArray(parsed.enquiries) ? parsed.enquiries : [],
        };
        memoryCmsFallback = cloneDeep(store);
        return store;
      }
    }
  } catch {
    // Fall back to memory or default seed
  }

  if (memoryCmsFallback) {
    return cloneDeep(memoryCmsFallback);
  }

  const seeded: LocalCmsStore = {
    content: normalizeBundle(cloneDeep(DEFAULT_SITE_BUNDLE), true),
    enquiries: [],
  };

  writeLocalStore(seeded);
  return cloneDeep(seeded);
}

function writeLocalStore(store: LocalCmsStore): void {
  memoryCmsFallback = cloneDeep(store);
  try {
    fs.mkdirSync(LOCAL_DATA_DIR, { recursive: true });
    const tmpPath = `${LOCAL_CMS_FILE}.tmp`;
    fs.writeFileSync(tmpPath, JSON.stringify(store, null, 2), "utf8");
    fs.renameSync(tmpPath, LOCAL_CMS_FILE);
  } catch {
    // Read-only serverless filesystem fallback uses memoryCmsFallback without crashing
  }
}

export function getStorageMode(): "supabase" | "local-sandbox" {
  return isSupabaseConfigured() ? "supabase" : "local-sandbox";
}

async function markSupabaseCollectionInitialized(
  collectionName: string,
  nowIso: string
): Promise<void> {
  const supabase = await createSupabaseServerClient();
  const { data: existingMeta } = await supabase
    .from("site_kv")
    .select("payload")
    .eq("section_key", "_meta")
    .maybeSingle();

  const currentPayload = (existingMeta?.payload as SiteMetaPayload | undefined) ?? {};
  const set = new Set<string>(currentPayload.initializedCollections ?? []);
  set.add(collectionName);

  await supabase.from("site_kv").upsert(
    {
      section_key: "_meta",
      payload: { initializedCollections: Array.from(set) },
      updated_at: nowIso,
    },
    { onConflict: "section_key" }
  );
}

export async function getSiteContent(includeHidden = false): Promise<SiteContentBundle> {
  if (!isSupabaseConfigured()) {
    const store = readLocalStore();
    return normalizeBundle(store.content, includeHidden);
  }

  try {
    const supabase = await createSupabaseServerClient();

    const servicesQuery = supabase
      .from("services")
      .select("id, slug, order_index, is_visible, payload, updated_at")
      .order("order_index", { ascending: true });

    const portfolioQuery = supabase
      .from("portfolio_items")
      .select("id, slug, order_index, is_visible, payload, updated_at")
      .order("order_index", { ascending: true });

    const processQuery = supabase
      .from("process_steps")
      .select("id, order_index, is_visible, payload, updated_at")
      .order("order_index", { ascending: true });

    const faqQuery = supabase
      .from("faq_items")
      .select("id, order_index, is_visible, payload, updated_at")
      .order("order_index", { ascending: true });

    const blogQuery = supabase
      .from("blog_posts")
      .select("id, slug, order_index, status, payload, updated_at")
      .order("order_index", { ascending: true });

    const testimonialQuery = supabase
      .from("testimonials")
      .select("id, order_index, is_visible, payload, updated_at")
      .order("order_index", { ascending: true });

    const [kvRes, srvRes, portRes, procRes, faqRes, blogRes, testRes] = await Promise.all([
      supabase.from("site_kv").select("section_key, payload, updated_at"),
      includeHidden ? servicesQuery : servicesQuery.eq("is_visible", true),
      includeHidden ? portfolioQuery : portfolioQuery.eq("is_visible", true),
      includeHidden ? processQuery : processQuery.eq("is_visible", true),
      includeHidden ? faqQuery : faqQuery.eq("is_visible", true),
      includeHidden ? blogQuery : blogQuery.eq("status", "published"),
      includeHidden ? testimonialQuery : testimonialQuery.eq("is_visible", true),
    ]);

    // Graceful fallback if tables are not migrated yet
    if (kvRes.error || srvRes.error || portRes.error || procRes.error || faqRes.error) {
      return normalizeBundle(cloneDeep(DEFAULT_SITE_BUNDLE), includeHidden);
    }

    const kvMap = new Map<string, { payload: unknown; updatedAt: string }>();
    let latestUpdatedAt = DEFAULT_SITE_BUNDLE.updatedAt;

    for (const row of kvRes.data ?? []) {
      kvMap.set(String(row.section_key), {
        payload: row.payload,
        updatedAt: String(row.updated_at),
      });
      if (row.updated_at && String(row.updated_at) > latestUpdatedAt) {
        latestUpdatedAt = String(row.updated_at);
      }
    }

    const meta = (kvMap.get("_meta")?.payload as SiteMetaPayload | undefined) ?? {};
    const initializedSet = new Set<string>(meta.initializedCollections ?? []);

    const mapServices: ServiceItem[] | undefined =
      (srvRes.data && srvRes.data.length > 0) || initializedSet.has("services")
        ? (srvRes.data ?? []).map((row) => ({
            ...(row.payload as ServiceItem),
            id: String(row.id),
            slug: String(row.slug),
            orderIndex: Number(row.order_index),
            isVisible: Boolean(row.is_visible),
          }))
        : undefined;

    const mapPortfolio: PortfolioItem[] | undefined =
      (portRes.data && portRes.data.length > 0) || initializedSet.has("portfolio")
        ? (portRes.data ?? []).map((row) => ({
            ...(row.payload as PortfolioItem),
            id: String(row.id),
            slug: String(row.slug),
            orderIndex: Number(row.order_index),
            isVisible: Boolean(row.is_visible),
          }))
        : undefined;

    const mapProcess: ProcessStep[] | undefined =
      (procRes.data && procRes.data.length > 0) || initializedSet.has("processSteps")
        ? (procRes.data ?? []).map((row) => ({
            ...(row.payload as ProcessStep),
            id: String(row.id),
            orderIndex: Number(row.order_index),
            isVisible: Boolean(row.is_visible),
          }))
        : undefined;

    const mapFaqs: FaqItem[] | undefined =
      (faqRes.data && faqRes.data.length > 0) || initializedSet.has("faqs")
        ? (faqRes.data ?? []).map((row) => ({
            ...(row.payload as FaqItem),
            id: String(row.id),
            orderIndex: Number(row.order_index),
            isVisible: Boolean(row.is_visible),
          }))
        : undefined;

    const mapBlogPosts: BlogPostItem[] | undefined =
      !blogRes.error &&
      ((blogRes.data && blogRes.data.length > 0) || initializedSet.has("blogPosts"))
        ? (blogRes.data ?? []).map((row) => ({
            ...(row.payload as BlogPostItem),
            id: String(row.id),
            slug: String(row.slug),
            orderIndex: Number(row.order_index),
            status: row.status === "draft" ? "draft" : "published",
          }))
        : undefined;

    const mapTestimonials: TestimonialItem[] | undefined =
      !testRes.error &&
      ((testRes.data && testRes.data.length > 0) || initializedSet.has("testimonials"))
        ? (testRes.data ?? []).map((row) => ({
            ...(row.payload as TestimonialItem),
            id: String(row.id),
            orderIndex: Number(row.order_index),
            isVisible: Boolean(row.is_visible),
          }))
        : undefined;

    return normalizeBundle(
      {
        brand: kvMap.get("brand")?.payload as BrandSettings | undefined,
        pages: kvMap.get("pages")?.payload as PageContent | undefined,
        contact: kvMap.get("contact")?.payload as ContactSettings | undefined,
        seo: kvMap.get("seo")?.payload as SeoSettings | undefined,
        services: mapServices,
        portfolio: mapPortfolio,
        blogPosts: mapBlogPosts,
        testimonials: mapTestimonials,
        processSteps: mapProcess,
        faqs: mapFaqs,
        updatedAt: latestUpdatedAt,
      },
      includeHidden
    );
  } catch {
    return normalizeBundle(cloneDeep(DEFAULT_SITE_BUNDLE), includeHidden);
  }
}

export async function saveSiteSection<K extends keyof SiteContentBundle>(
  section: K,
  data: SiteContentBundle[K]
): Promise<SiteContentBundle> {
  const nowIso = new Date().toISOString();

  if (!isSupabaseConfigured()) {
    const store = readLocalStore();
    const updatedRaw: SiteContentBundle = {
      ...store.content,
      [section]: cloneDeep(data),
      updatedAt: nowIso,
    };
    store.content = normalizeBundle(updatedRaw, true);
    writeLocalStore(store);
    return cloneDeep(store.content);
  }

  const supabase = await createSupabaseServerClient();

  if (
    section === "brand" ||
    section === "pages" ||
    section === "contact" ||
    section === "seo"
  ) {
    const { error } = await supabase.from("site_kv").upsert(
      {
        section_key: section,
        payload: data,
        updated_at: nowIso,
      },
      { onConflict: "section_key" }
    );
    if (error) {
      throw new Error(error.message);
    }
    return getSiteContent(true);
  }

  if (section === "services") {
    const normalized = normalizeServiceItems(data as ServiceItem[]);
    const keepIds = new Set(normalized.map((item) => item.id));
    const { data: existingRows, error: fetchErr } = await supabase
      .from("services")
      .select("id");
    if (fetchErr) throw new Error(fetchErr.message);

    const toDelete = (existingRows ?? [])
      .map((r) => String(r.id))
      .filter((id) => !keepIds.has(id));
    if (toDelete.length > 0) {
      const { error: delErr } = await supabase.from("services").delete().in("id", toDelete);
      if (delErr) throw new Error(delErr.message);
    }

    if (normalized.length > 0) {
      const rows = normalized.map((item) => ({
        id: item.id,
        slug: item.slug,
        order_index: item.orderIndex,
        is_visible: item.isVisible,
        payload: item,
        updated_at: nowIso,
      }));
      const { error: upsertErr } = await supabase
        .from("services")
        .upsert(rows, { onConflict: "id" });
      if (upsertErr) throw new Error(upsertErr.message);
    }

    await markSupabaseCollectionInitialized("services", nowIso);
    return getSiteContent(true);
  }

  if (section === "portfolio") {
    const normalized = normalizePortfolioItems(data as PortfolioItem[]);
    const keepIds = new Set(normalized.map((item) => item.id));
    const { data: existingRows, error: fetchErr } = await supabase
      .from("portfolio_items")
      .select("id");
    if (fetchErr) throw new Error(fetchErr.message);

    const toDelete = (existingRows ?? [])
      .map((r) => String(r.id))
      .filter((id) => !keepIds.has(id));
    if (toDelete.length > 0) {
      const { error: delErr } = await supabase
        .from("portfolio_items")
        .delete()
        .in("id", toDelete);
      if (delErr) throw new Error(delErr.message);
    }

    if (normalized.length > 0) {
      const rows = normalized.map((item) => ({
        id: item.id,
        slug: item.slug,
        order_index: item.orderIndex,
        is_visible: item.isVisible,
        payload: item,
        updated_at: nowIso,
      }));
      const { error: upsertErr } = await supabase
        .from("portfolio_items")
        .upsert(rows, { onConflict: "id" });
      if (upsertErr) throw new Error(upsertErr.message);
    }

    await markSupabaseCollectionInitialized("portfolio", nowIso);
    return getSiteContent(true);
  }

  if (section === "processSteps") {
    const normalized = normalizeProcessSteps(data as ProcessStep[]);
    const keepIds = new Set(normalized.map((item) => item.id));
    const { data: existingRows, error: fetchErr } = await supabase
      .from("process_steps")
      .select("id");
    if (fetchErr) throw new Error(fetchErr.message);

    const toDelete = (existingRows ?? [])
      .map((r) => String(r.id))
      .filter((id) => !keepIds.has(id));
    if (toDelete.length > 0) {
      const { error: delErr } = await supabase
        .from("process_steps")
        .delete()
        .in("id", toDelete);
      if (delErr) throw new Error(delErr.message);
    }

    if (normalized.length > 0) {
      const rows = normalized.map((item) => ({
        id: item.id,
        order_index: item.orderIndex,
        is_visible: item.isVisible,
        payload: item,
        updated_at: nowIso,
      }));
      const { error: upsertErr } = await supabase
        .from("process_steps")
        .upsert(rows, { onConflict: "id" });
      if (upsertErr) throw new Error(upsertErr.message);
    }

    await markSupabaseCollectionInitialized("processSteps", nowIso);
    return getSiteContent(true);
  }

  if (section === "faqs") {
    const normalized = normalizeFaqItems(data as FaqItem[]);
    const keepIds = new Set(normalized.map((item) => item.id));
    const { data: existingRows, error: fetchErr } = await supabase
      .from("faq_items")
      .select("id");
    if (fetchErr) throw new Error(fetchErr.message);

    const toDelete = (existingRows ?? [])
      .map((r) => String(r.id))
      .filter((id) => !keepIds.has(id));
    if (toDelete.length > 0) {
      const { error: delErr } = await supabase.from("faq_items").delete().in("id", toDelete);
      if (delErr) throw new Error(delErr.message);
    }

    if (normalized.length > 0) {
      const rows = normalized.map((item) => ({
        id: item.id,
        order_index: item.orderIndex,
        is_visible: item.isVisible,
        payload: item,
        updated_at: nowIso,
      }));
      const { error: upsertErr } = await supabase
        .from("faq_items")
        .upsert(rows, { onConflict: "id" });
      if (upsertErr) throw new Error(upsertErr.message);
    }

    await markSupabaseCollectionInitialized("faqs", nowIso);
    return getSiteContent(true);
  }

  if (section === "blogPosts") {
    const normalized = normalizeBlogPosts(data as BlogPostItem[]);
    const keepIds = new Set(normalized.map((item) => item.id));
    const { data: existingRows, error: fetchErr } = await supabase
      .from("blog_posts")
      .select("id");
    if (fetchErr) throw new Error(fetchErr.message);

    const toDelete = (existingRows ?? [])
      .map((r) => String(r.id))
      .filter((id) => !keepIds.has(id));
    if (toDelete.length > 0) {
      const { error: delErr } = await supabase.from("blog_posts").delete().in("id", toDelete);
      if (delErr) throw new Error(delErr.message);
    }

    if (normalized.length > 0) {
      const rows = normalized.map((item) => ({
        id: item.id,
        slug: item.slug,
        order_index: item.orderIndex,
        status: item.status,
        payload: item,
        updated_at: nowIso,
      }));
      const { error: upsertErr } = await supabase
        .from("blog_posts")
        .upsert(rows, { onConflict: "id" });
      if (upsertErr) throw new Error(upsertErr.message);
    }

    await markSupabaseCollectionInitialized("blogPosts", nowIso);
    return getSiteContent(true);
  }

  if (section === "testimonials") {
    const normalized = normalizeTestimonials(data as TestimonialItem[]);
    const keepIds = new Set(normalized.map((item) => item.id));
    const { data: existingRows, error: fetchErr } = await supabase
      .from("testimonials")
      .select("id");
    if (fetchErr) throw new Error(fetchErr.message);

    const toDelete = (existingRows ?? [])
      .map((r) => String(r.id))
      .filter((id) => !keepIds.has(id));
    if (toDelete.length > 0) {
      const { error: delErr } = await supabase.from("testimonials").delete().in("id", toDelete);
      if (delErr) throw new Error(delErr.message);
    }

    if (normalized.length > 0) {
      const rows = normalized.map((item) => ({
        id: item.id,
        order_index: item.orderIndex,
        is_visible: item.isVisible,
        payload: item,
        updated_at: nowIso,
      }));
      const { error: upsertErr } = await supabase
        .from("testimonials")
        .upsert(rows, { onConflict: "id" });
      if (upsertErr) throw new Error(upsertErr.message);
    }

    await markSupabaseCollectionInitialized("testimonials", nowIso);
    return getSiteContent(true);
  }

  return getSiteContent(true);
}

export async function createEnquiry(input: {
  fullName: string;
  email: string;
  phone?: string;
  serviceInterest: string;
  timeline?: string;
  message: string;
  consentAccepted: boolean;
}): Promise<EnquiryItem> {
  const id = crypto.randomUUID();
  const createdAt = new Date().toISOString();

  const enquiry: EnquiryItem = {
    id,
    fullName: input.fullName.trim(),
    email: input.email.trim(),
    phone: (input.phone ?? "").trim(),
    serviceInterest: input.serviceInterest.trim(),
    timeline: (input.timeline ?? "").trim(),
    message: input.message.trim(),
    consentAccepted: Boolean(input.consentAccepted),
    status: "new",
    createdAt,
  };

  if (!isSupabaseConfigured()) {
    const store = readLocalStore();
    store.enquiries = [enquiry, ...store.enquiries];
    writeLocalStore(store);
    return enquiry;
  }

  const supabase = await createSupabaseServerClient();
  // IMPORTANT: Do NOT chain .select() here because anon has INSERT-only RLS and
  // ZERO SELECT privilege on public.enquiries by design.
  const { error } = await supabase.from("enquiries").insert({
    id: enquiry.id,
    full_name: enquiry.fullName,
    email: enquiry.email,
    phone: enquiry.phone,
    service_interest: enquiry.serviceInterest,
    timeline: enquiry.timeline,
    message: enquiry.message,
    consent_accepted: enquiry.consentAccepted,
    status: enquiry.status,
    created_at: enquiry.createdAt,
  });

  if (error) {
    throw new Error(error.message);
  }

  return enquiry;
}

export async function listEnquiries(): Promise<EnquiryItem[]> {
  if (!isSupabaseConfigured()) {
    const store = readLocalStore();
    return [...store.enquiries].sort((a, b) =>
      b.createdAt.localeCompare(a.createdAt)
    );
  }

  const supabase = await createSupabaseServerClient();
  const { data, error } = await supabase
    .from("enquiries")
    .select(
      "id, full_name, email, phone, service_interest, timeline, message, consent_accepted, status, created_at"
    )
    .order("created_at", { ascending: false });

  if (error) {
    throw new Error(error.message);
  }

  return (data ?? []).map((row) => ({
    id: String(row.id),
    fullName: String(row.full_name),
    email: String(row.email),
    phone: String(row.phone ?? ""),
    serviceInterest: String(row.service_interest),
    timeline: String(row.timeline ?? ""),
    message: String(row.message),
    consentAccepted: Boolean(row.consent_accepted),
    status: (["new", "in_progress", "closed"].includes(String(row.status))
      ? row.status
      : "new") as EnquiryStatus,
    createdAt: String(row.created_at),
  }));
}

export async function updateEnquiryStatus(
  id: string,
  status: EnquiryStatus
): Promise<void> {
  if (!isSupabaseConfigured()) {
    const store = readLocalStore();
    store.enquiries = store.enquiries.map((item) =>
      item.id === id ? { ...item, status } : item
    );
    writeLocalStore(store);
    return;
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase
    .from("enquiries")
    .update({ status })
    .eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}

export async function deleteEnquiry(id: string): Promise<void> {
  if (!isSupabaseConfigured()) {
    const store = readLocalStore();
    store.enquiries = store.enquiries.filter((item) => item.id !== id);
    writeLocalStore(store);
    return;
  }

  const supabase = await createSupabaseServerClient();
  const { error } = await supabase.from("enquiries").delete().eq("id", id);

  if (error) {
    throw new Error(error.message);
  }
}

export async function exportFullBackup(): Promise<FullSiteBackup> {
  const [content, enquiries] = await Promise.all([
    getSiteContent(true),
    listEnquiries(),
  ]);

  return {
    ...content,
    enquiries,
    exportedAt: new Date().toISOString(),
    schemaVersion: "2.0.0",
  };
}

export async function restoreFullBackup(
  backup: FullSiteBackup
): Promise<SiteContentBundle> {
  const normalizedContent = normalizeBundle(backup, true);
  const nowIso = new Date().toISOString();
  normalizedContent.updatedAt = nowIso;

  if (!isSupabaseConfigured()) {
    const store = readLocalStore();
    store.content = normalizedContent;
    if (Array.isArray(backup.enquiries)) {
      store.enquiries = cloneDeep(backup.enquiries);
    }
    writeLocalStore(store);
    return cloneDeep(store.content);
  }

  await saveSiteSection("brand", normalizedContent.brand);
  await saveSiteSection("pages", normalizedContent.pages);
  await saveSiteSection("contact", normalizedContent.contact);
  await saveSiteSection("seo", normalizedContent.seo);
  await saveSiteSection("services", normalizedContent.services);
  await saveSiteSection("portfolio", normalizedContent.portfolio);
  await saveSiteSection("blogPosts", normalizedContent.blogPosts);
  await saveSiteSection("testimonials", normalizedContent.testimonials);
  await saveSiteSection("processSteps", normalizedContent.processSteps);
  await saveSiteSection("faqs", normalizedContent.faqs);

  if (Array.isArray(backup.enquiries) && backup.enquiries.length > 0) {
    const supabase = await createSupabaseServerClient();
    const enquiryRows = backup.enquiries.map((enq) => ({
      id: enq.id || crypto.randomUUID(),
      full_name: enq.fullName,
      email: enq.email,
      phone: enq.phone ?? "",
      service_interest: enq.serviceInterest,
      timeline: enq.timeline ?? "",
      message: enq.message,
      consent_accepted: enq.consentAccepted !== false,
      status: enq.status || "new",
      created_at: enq.createdAt || nowIso,
    }));
    await supabase.from("enquiries").upsert(enquiryRows, { onConflict: "id" });
  }

  return getSiteContent(true);
}
