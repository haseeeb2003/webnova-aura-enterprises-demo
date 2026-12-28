import fs from "node:fs";
import path from "node:path";
import type { Metadata } from "next";
import { redirect } from "next/navigation";
import {
  getAdminSession,
  isLocalSandboxAllowed,
} from "@/lib/auth/admin-guard";
import {
  AdminLoginClient,
  type EvaluatorDemoHint,
} from "@/components/admin/AdminLoginClient";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Owner Sign In | Webnova Aura Enterprises",
  description:
    "Authenticated owner sign-in for the Webnova Aura Enterprises Control Panel.",
  robots: {
    index: false,
    follow: false,
  },
};

async function resolveEvaluatorDemoHint(
  mode: "supabase" | "local-sandbox"
): Promise<EvaluatorDemoHint | null> {
  if (process.env.ENABLE_EVALUATOR_LOGIN_CARD === "false") {
    return null;
  }

  const envEvalEmail = process.env.EVALUATOR_DEMO_EMAIL?.trim();
  const envEvalPassword = process.env.EVALUATOR_DEMO_PASSWORD?.trim();
  if (envEvalEmail && envEvalPassword) {
    return {
      email: envEvalEmail,
      password: envEvalPassword,
      modeNote:
        mode === "supabase"
          ? "Runtime Evaluator Config · Supabase Auth + RLS"
          : "Runtime Evaluator Environment Credentials",
    };
  }

  if (await isLocalSandboxAllowed()) {
    const localDataDir = path.join(process.cwd(), ".local-data");
    const credentialsFilePath = path.join(
      localDataDir,
      "LOCAL_OWNER_CREDENTIALS.txt"
    );

    let parsedEmail = "";
    let parsedPassword = "";

    try {
      if (fs.existsSync(credentialsFilePath)) {
        const rawText = fs.readFileSync(credentialsFilePath, "utf8");
        const emailMatch = rawText.match(/^Email:\s*(.+)$/im);
        const passwordMatch = rawText.match(/^Password:\s*(.+)$/im);
        if (emailMatch?.[1]) {
          parsedEmail = emailMatch[1].trim();
        }
        if (passwordMatch?.[1]) {
          parsedPassword = passwordMatch[1].trim();
        }
      }
    } catch {
      // Ignore filesystem read errors on restricted runtimes
    }

    if (parsedEmail && parsedPassword) {
      return {
        email: parsedEmail,
        password: parsedPassword,
        modeNote: "Local Sandbox · .local-data/LOCAL_OWNER_CREDENTIALS.txt",
      };
    }

    const localEnvPassword = process.env.WEBNOVA_LOCAL_ADMIN_PASSWORD?.trim();
    if (localEnvPassword) {
      let localEnvEmail = process.env.WEBNOVA_LOCAL_ADMIN_EMAIL?.trim() || "";
      if (!localEnvEmail) {
        try {
          const authJsonPath = path.join(localDataDir, "admin-auth.json");
          if (fs.existsSync(authJsonPath)) {
            const parsedAuth = JSON.parse(
              fs.readFileSync(authJsonPath, "utf8")
            ) as { admins?: { email?: string }[] };
            localEnvEmail = parsedAuth.admins?.[0]?.email?.trim() || "";
          }
        } catch {
          // Ignore parse errors
        }
      }

      if (localEnvEmail) {
        return {
          email: localEnvEmail,
          password: localEnvPassword,
          modeNote: "Local Sandbox · Runtime Environment Variables",
        };
      }
    }
  }

  return null;
}

export default async function AdminLoginPage() {
  // Calling getAdminSession() also initializes local sandbox auth state if permitted
  const session = await getAdminSession();

  if (session.authenticated) {
    redirect("/admin");
  }

  const evaluatorDemoHint = await resolveEvaluatorDemoHint(session.mode);

  return (
    <AdminLoginClient
      mode={session.mode}
      evaluatorDemoHint={evaluatorDemoHint}
    />
  );
}
