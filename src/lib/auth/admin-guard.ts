import crypto from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { cookies, headers } from "next/headers";
import { createSupabaseServerClient, isSupabaseConfigured } from "@/lib/supabase/server";
import type { AdminUserRecord } from "@/types/cms";

export const SESSION_COOKIE_NAME = "webnova_admin_session";

export interface AdminSession {
  authenticated: boolean;
  email: string;
  mode: "supabase" | "local-sandbox";
}

interface LocalAdminAuthState {
  salt: string;
  passwordHash: string;
  signingSecret: string;
  admins: AdminUserRecord[];
  updatedAt: string;
}

interface SessionTokenPayload {
  email: string;
  iat: number;
  exp: number;
}

const LOCAL_DATA_DIR = path.join(process.cwd(), ".local-data");
const LOCAL_AUTH_FILE = path.join(LOCAL_DATA_DIR, "admin-auth.json");
const LOCAL_CREDENTIALS_FILE = path.join(LOCAL_DATA_DIR, "LOCAL_OWNER_CREDENTIALS.txt");
const SESSION_TTL_MS = 7 * 24 * 60 * 60 * 1000; // 7 days

let memoryAuthFallback: LocalAdminAuthState | null = null;

function extractHostname(rawHost: string | null): string {
  if (!rawHost) return "";
  const firstHost = rawHost.split(",")[0]?.trim().toLowerCase() ?? "";
  if (!firstHost) return "";
  if (firstHost.startsWith("[")) {
    const endBracket = firstHost.indexOf("]");
    return endBracket !== -1 ? firstHost.slice(0, endBracket + 1) : firstHost;
  }
  return firstHost.split(":")[0] ?? "";
}

export async function isLocalSandboxAllowed(): Promise<boolean> {
  if (isSupabaseConfigured()) {
    return false;
  }
  if (process.env.NODE_ENV !== "production") {
    return true;
  }
  if (process.env.WEBNOVA_ALLOW_LOCAL_SANDBOX === "true") {
    return true;
  }

  try {
    const hdrs = await headers();
    const hostHeader = hdrs.get("x-forwarded-host") || hdrs.get("host");
    const hostname = extractHostname(hostHeader);
    if (
      hostname === "localhost" ||
      hostname === "127.0.0.1" ||
      hostname === "::1" ||
      hostname === "[::1]"
    ) {
      return true;
    }
  } catch {
    // Called outside request context
  }

  return false;
}

function generateStrongPassword(length = 16): string {
  const alphabet = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz23456789!@#$%&*?";
  const chars: string[] = [];
  for (let i = 0; i < length; i += 1) {
    chars.push(alphabet[crypto.randomInt(0, alphabet.length)]!);
  }
  return chars.join("");
}

function hashPasswordScrypt(password: string, saltHex: string): string {
  return crypto.scryptSync(password, saltHex, 64).toString("hex");
}

function writeLocalAuthState(state: LocalAdminAuthState): void {
  memoryAuthFallback = state;
  try {
    fs.mkdirSync(LOCAL_DATA_DIR, { recursive: true });
    const tmpFile = `${LOCAL_AUTH_FILE}.tmp`;
    fs.writeFileSync(tmpFile, JSON.stringify(state, null, 2), { encoding: "utf8", mode: 0o600 });
    fs.renameSync(tmpFile, LOCAL_AUTH_FILE);
  } catch {
    // Read-only serverless filesystem fallback uses memoryAuthFallback cleanly
  }
}

function ensureLocalAuthState(): LocalAdminAuthState {
  try {
    if (fs.existsSync(LOCAL_AUTH_FILE)) {
      const raw = fs.readFileSync(LOCAL_AUTH_FILE, "utf8");
      const parsed = JSON.parse(raw) as Partial<LocalAdminAuthState>;
      if (
        typeof parsed.salt === "string" &&
        typeof parsed.passwordHash === "string" &&
        typeof parsed.signingSecret === "string" &&
        Array.isArray(parsed.admins) &&
        parsed.admins.length > 0
      ) {
        const validState: LocalAdminAuthState = {
          salt: parsed.salt,
          passwordHash: parsed.passwordHash,
          signingSecret: parsed.signingSecret,
          admins: parsed.admins,
          updatedAt: parsed.updatedAt || new Date().toISOString(),
        };
        memoryAuthFallback = validState;
        return validState;
      }
    }
  } catch {
    // Fall through to initialize fresh state
  }

  if (memoryAuthFallback) {
    return memoryAuthFallback;
  }

  const initialEmail = (
    process.env.WEBNOVA_LOCAL_ADMIN_EMAIL?.trim() || "owner-demo@example.com"
  ).toLowerCase();
  const envPassword = process.env.WEBNOVA_LOCAL_ADMIN_PASSWORD?.trim();
  const shouldGenerateRandom = !envPassword;
  const plainPasswordToHash = shouldGenerateRandom
    ? generateStrongPassword(16)
    : envPassword;

  const salt = crypto.randomBytes(16).toString("hex");
  const signingSecret = crypto.randomBytes(32).toString("hex");
  const passwordHash = hashPasswordScrypt(plainPasswordToHash, salt);
  const nowIso = new Date().toISOString();

  const initialState: LocalAdminAuthState = {
    salt,
    passwordHash,
    signingSecret,
    admins: [
      {
        id: "local-owner-1",
        email: initialEmail,
        role: "owner",
        addedAt: nowIso,
      },
    ],
    updatedAt: nowIso,
  };

  writeLocalAuthState(initialState);

  if (shouldGenerateRandom) {
    try {
      fs.mkdirSync(LOCAL_DATA_DIR, { recursive: true });
      const credentialsNotice = [
        "Webnova Aura Enterprises — Local Sandbox Owner Credentials",
        "==========================================================",
        "Generated automatically for zero-budget local sandbox testing (.local-data/ is gitignored).",
        "NOTE: admin-auth.json stores ONLY a salted scrypt hash — never plain text.",
        "In production, set NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY to enforce Supabase Auth + RLS.",
        "",
        `Email: ${initialEmail}`,
        `Password: ${plainPasswordToHash}`,
        `GeneratedAt: ${nowIso}`,
        "",
      ].join("\n");
      fs.writeFileSync(LOCAL_CREDENTIALS_FILE, credentialsNotice, {
        encoding: "utf8",
        mode: 0o600,
      });
    } catch {
      // Ignore write error on read-only environments
    }
  }

  return initialState;
}

function signSessionToken(email: string, signingSecret: string): string {
  const now = Date.now();
  const payload: SessionTokenPayload = {
    email: email.toLowerCase(),
    iat: now,
    exp: now + SESSION_TTL_MS,
  };
  const encodedPayload = Buffer.from(JSON.stringify(payload), "utf8").toString("base64url");
  const signature = crypto
    .createHmac("sha256", signingSecret)
    .update(encodedPayload)
    .digest("base64url");
  return `${encodedPayload}.${signature}`;
}

function verifySessionToken(
  token: string | undefined,
  state: LocalAdminAuthState
): { valid: boolean; email: string } {
  if (!token || !token.includes(".")) {
    return { valid: false, email: "" };
  }

  const parts = token.split(".");
  if (parts.length !== 2) {
    return { valid: false, email: "" };
  }

  const [encodedPayload, providedSig] = parts;
  if (!encodedPayload || !providedSig) {
    return { valid: false, email: "" };
  }

  const expectedSig = crypto
    .createHmac("sha256", state.signingSecret)
    .update(encodedPayload)
    .digest("base64url");

  const providedBuf = Buffer.from(providedSig, "utf8");
  const expectedBuf = Buffer.from(expectedSig, "utf8");
  if (
    providedBuf.length !== expectedBuf.length ||
    !crypto.timingSafeEqual(providedBuf, expectedBuf)
  ) {
    return { valid: false, email: "" };
  }

  try {
    const decodedJson = Buffer.from(encodedPayload, "base64url").toString("utf8");
    const payload = JSON.parse(decodedJson) as Partial<SessionTokenPayload>;
    if (
      typeof payload.email !== "string" ||
      typeof payload.exp !== "number" ||
      payload.exp <= Date.now()
    ) {
      return { valid: false, email: "" };
    }

    const normalizedEmail = payload.email.toLowerCase();
    const isRegisteredAdmin = state.admins.some(
      (admin) => admin.email.toLowerCase() === normalizedEmail
    );
    if (!isRegisteredAdmin) {
      return { valid: false, email: "" };
    }

    return { valid: true, email: normalizedEmail };
  } catch {
    return { valid: false, email: "" };
  }
}

export async function getAdminSession(): Promise<AdminSession> {
  if (isSupabaseConfigured()) {
    try {
      const supabase = await createSupabaseServerClient();
      const {
        data: { user },
        error: userError,
      } = await supabase.auth.getUser();

      if (userError || !user || !user.email) {
        return { authenticated: false, email: "", mode: "supabase" };
      }

      const normalizedEmail = user.email.toLowerCase();

      const { data: existingAdmin, error: selectError } = await supabase
        .from("admin_users")
        .select("user_id, email, role")
        .eq("user_id", user.id)
        .maybeSingle();

      if (!selectError && existingAdmin) {
        return {
          authenticated: true,
          email: (existingAdmin.email || normalizedEmail).toLowerCase(),
          mode: "supabase",
        };
      }

      // First-login bootstrap check on a brand-new empty Supabase project:
      const { data: claimedOwner, error: claimRpcError } = await supabase.rpc(
        "claim_initial_webnova_owner"
      );
      if (!claimRpcError && claimedOwner === true) {
        return {
          authenticated: true,
          email: normalizedEmail,
          mode: "supabase",
        };
      }

      // Fallback if migration RPC was not created yet but table exists and is empty:
      if (claimRpcError) {
        const { count, error: countError } = await supabase
          .from("admin_users")
          .select("user_id", { count: "exact", head: true });
        if (!countError && count === 0) {
          const { error: insertError } = await supabase.from("admin_users").insert({
            user_id: user.id,
            email: normalizedEmail,
            role: "owner",
          });
          if (!insertError) {
            return {
              authenticated: true,
              email: normalizedEmail,
              mode: "supabase",
            };
          }
        }
      }

      return { authenticated: false, email: "", mode: "supabase" };
    } catch {
      return { authenticated: false, email: "", mode: "supabase" };
    }
  }

  if (!(await isLocalSandboxAllowed())) {
    return { authenticated: false, email: "", mode: "local-sandbox" };
  }

  const state = ensureLocalAuthState();
  try {
    const cookieStore = await cookies();
    const rawToken = cookieStore.get(SESSION_COOKIE_NAME)?.value;
    const verified = verifySessionToken(rawToken, state);
    if (!verified.valid) {
      return { authenticated: false, email: "", mode: "local-sandbox" };
    }
    return {
      authenticated: true,
      email: verified.email,
      mode: "local-sandbox",
    };
  } catch {
    return { authenticated: false, email: "", mode: "local-sandbox" };
  }
}

export async function verifyLocalLogin(
  email: string,
  password: string
): Promise<{ ok: boolean; token?: string; error?: string }> {
  if (isSupabaseConfigured()) {
    return {
      ok: false,
      error: "Supabase Auth is enabled. Please authenticate with your Supabase account.",
    };
  }

  if (!(await isLocalSandboxAllowed())) {
    return {
      ok: false,
      error:
        "Local sandbox authentication is disabled in production. Configure NEXT_PUBLIC_SUPABASE_URL and NEXT_PUBLIC_SUPABASE_ANON_KEY.",
    };
  }

  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail || !password) {
    return { ok: false, error: "Email and password are required." };
  }

  const state = ensureLocalAuthState();
  const matchedAdmin = state.admins.find(
    (admin) => admin.email.toLowerCase() === normalizedEmail
  );

  const derivedBuf = crypto.scryptSync(password, state.salt, 64);
  const storedBuf = Buffer.from(state.passwordHash, "hex");
  const hashMatches =
    derivedBuf.length === storedBuf.length &&
    crypto.timingSafeEqual(derivedBuf, storedBuf);

  if (!matchedAdmin || !hashMatches) {
    return { ok: false, error: "Invalid email or password." };
  }

  const token = signSessionToken(matchedAdmin.email, state.signingSecret);
  return { ok: true, token };
}

export async function changeLocalPassword(newPassword: string): Promise<void> {
  const trimmed = newPassword.trim();
  if (trimmed.length < 8) {
    throw new Error("New password must be at least 8 characters long.");
  }

  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { error } = await supabase.auth.updateUser({ password: trimmed });
    if (error) {
      throw new Error(error.message);
    }
    return;
  }

  if (!(await isLocalSandboxAllowed())) {
    throw new Error("Local sandbox mode is disabled in this environment.");
  }

  const state = ensureLocalAuthState();
  const newSalt = crypto.randomBytes(16).toString("hex");
  const newPasswordHash = hashPasswordScrypt(trimmed, newSalt);

  const updatedState: LocalAdminAuthState = {
    ...state,
    salt: newSalt,
    passwordHash: newPasswordHash,
    updatedAt: new Date().toISOString(),
  };

  writeLocalAuthState(updatedState);

  // Redact initial bootstrap credentials file if present so no stale or plain-text password remains
  try {
    if (fs.existsSync(LOCAL_CREDENTIALS_FILE)) {
      fs.writeFileSync(
        LOCAL_CREDENTIALS_FILE,
        [
          "Webnova Aura Enterprises — Local Sandbox Owner Credentials",
          "==========================================================",
          `Password was rotated via Owner Control Panel at ${updatedState.updatedAt}.`,
          "Only the salted scrypt hash is stored in .local-data/admin-auth.json.",
          "",
        ].join("\n"),
        { encoding: "utf8", mode: 0o600 }
      );
    }
  } catch {
    // Ignore on read-only environments
  }
}

export async function listAdminUsers(): Promise<AdminUserRecord[]> {
  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase
      .from("admin_users")
      .select("user_id, email, role, added_at")
      .order("added_at", { ascending: true });

    if (error) {
      throw new Error(error.message);
    }

    return (data ?? []).map((row) => ({
      id: String(row.user_id),
      email: String(row.email),
      role: row.role === "owner" ? "owner" : "admin",
      addedAt: String(row.added_at),
    }));
  }

  if (!(await isLocalSandboxAllowed())) {
    return [];
  }

  const state = ensureLocalAuthState();
  return state.admins.map((admin) => ({ ...admin }));
}

export async function addAdminUser(
  email: string,
  role: "owner" | "admin" = "admin"
): Promise<AdminUserRecord> {
  const normalizedEmail = email.trim().toLowerCase();
  if (!normalizedEmail || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(normalizedEmail)) {
    throw new Error("Please provide a valid administrator email address.");
  }

  const safeRole: "owner" | "admin" = role === "owner" ? "owner" : "admin";

  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const { data, error } = await supabase.rpc("add_webnova_admin_by_email", {
      target_email: normalizedEmail,
      target_role: safeRole,
    });

    if (error || !data) {
      throw new Error(
        error?.message ||
          "Could not add administrator. Ensure the user exists in Supabase Auth first."
      );
    }

    const row = data as {
      user_id: string;
      email: string;
      role: string;
      added_at: string;
    };

    return {
      id: row.user_id,
      email: row.email,
      role: row.role === "owner" ? "owner" : "admin",
      addedAt: row.added_at,
    };
  }

  if (!(await isLocalSandboxAllowed())) {
    throw new Error("Local sandbox mode is disabled in this environment.");
  }

  const state = ensureLocalAuthState();
  const existing = state.admins.find(
    (admin) => admin.email.toLowerCase() === normalizedEmail
  );
  if (existing) {
    throw new Error(`Administrator ${normalizedEmail} is already registered.`);
  }

  const record: AdminUserRecord = {
    id: `local-admin-${crypto.randomUUID().slice(0, 8)}`,
    email: normalizedEmail,
    role: safeRole,
    addedAt: new Date().toISOString(),
  };

  const updatedState: LocalAdminAuthState = {
    ...state,
    admins: [...state.admins, record],
    updatedAt: new Date().toISOString(),
  };
  writeLocalAuthState(updatedState);

  return record;
}

export async function removeAdminUser(idOrEmail: string): Promise<void> {
  const target = idOrEmail.trim();
  if (!target) {
    throw new Error("Administrator identifier is required.");
  }

  if (isSupabaseConfigured()) {
    const supabase = await createSupabaseServerClient();
    const currentAdmins = await listAdminUsers();
    if (currentAdmins.length <= 1) {
      throw new Error("Cannot remove the last remaining administrator.");
    }

    const isUuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
      target
    );

    const query = supabase.from("admin_users").delete();
    const { error } = isUuid
      ? await query.eq("user_id", target)
      : await query.eq("email", target.toLowerCase());

    if (error) {
      throw new Error(error.message);
    }
    return;
  }

  if (!(await isLocalSandboxAllowed())) {
    throw new Error("Local sandbox mode is disabled in this environment.");
  }

  const state = ensureLocalAuthState();
  const lowerTarget = target.toLowerCase();
  const remaining = state.admins.filter(
    (admin) => admin.id !== target && admin.email.toLowerCase() !== lowerTarget
  );

  if (remaining.length === state.admins.length) {
    throw new Error("Administrator not found.");
  }

  if (remaining.length === 0) {
    throw new Error("Cannot remove the last remaining administrator.");
  }

  writeLocalAuthState({
    ...state,
    admins: remaining,
    updatedAt: new Date().toISOString(),
  });
}
