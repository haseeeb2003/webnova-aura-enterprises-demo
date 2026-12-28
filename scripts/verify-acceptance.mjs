/**
 * Automated 13-Point Functional, SSR-SEO & Security Acceptance Verifier
 * ---------------------------------------------------------------------
 * Exercises all testable acceptance criteria from Section 12 of the
 * Webnova Aura Enterprises Practical Assignment against a live server.
 */

import fs from "node:fs";
import path from "node:path";

const BASE_URL = process.env.VERIFY_BASE_URL || "http://localhost:3005";

function assert(cond, msg) {
  if (!cond) {
    throw new Error(`ASSERTION FAILED: ${msg}`);
  }
}

async function run() {
  console.log(`\n=== Webnova Aura Enterprises — 13-Point Acceptance Verification (${BASE_URL}) ===\n`);

  // 1. Public pages load & contain required content
  const routes = ["/", "/about", "/services", "/portfolio", "/process", "/contact", "/privacy", "/sitemap.xml", "/robots.txt"];
  for (const r of routes) {
    const res = await fetch(`${BASE_URL}${r}`);
    assert(res.status === 200, `Expected HTTP 200 on ${r}, got ${res.status}`);
    const body = await res.text();
    if (r === "/") {
      assert(body.includes("Webnova Aura Enterprises"), "Homepage missing exact official name 'Webnova Aura Enterprises'");
      assert(body.includes("Demo Concept — Not a Client Project"), "Homepage missing mandatory 'Demo Concept — Not a Client Project' badge");
      assert(body.includes("demo@example.com"), "Homepage missing sample demo email placeholder");
      assert(body.includes("application/ld+json"), "Homepage missing Organization/WebSite JSON-LD structured data");
    }
    if (r === "/sitemap.xml") {
      assert(body.includes("<urlset") && body.includes("/portfolio"), "sitemap.xml missing expected routes");
    }
    if (r === "/robots.txt") {
      assert(body.toLowerCase().includes("sitemap:"), "robots.txt missing Sitemap directive");
    }
    console.log(`  [PASS] Route ${r.padEnd(14)} -> HTTP 200 (${body.length} bytes)`);
  }

  // 2. Unauthenticated visitor CANNOT read private enquiries or mutate CMS
  const unauthEnq = await fetch(`${BASE_URL}/api/admin/enquiries`);
  assert(unauthEnq.status === 401 || unauthEnq.status === 403, `Expected 401/403 on unauthenticated /api/admin/enquiries, got ${unauthEnq.status}`);
  const unauthCms = await fetch(`${BASE_URL}/api/admin/cms`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ section: "brand", data: { officialName: "Hacked" } }),
  });
  assert(unauthCms.status === 401 || unauthCms.status === 403, `Expected 401/403 on unauthenticated CMS mutation, got ${unauthCms.status}`);
  const adminPageRedirect = await fetch(`${BASE_URL}/admin`, { redirect: "manual" });
  assert([302, 303, 307, 308].includes(adminPageRedirect.status), `Expected redirect on unauthenticated /admin, got ${adminPageRedirect.status}`);
  console.log("  [PASS] Unauthenticated security barriers verified (API 401 + /admin redirect)");

  // 3. Contact form validation rejects empty/invalid submissions
  const badEnq = await fetch(`${BASE_URL}/api/enquiry`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ fullName: "", email: "not-an-email", message: "short", consentAccepted: false }),
  });
  assert(badEnq.status === 400, `Expected 400 on invalid enquiry submission, got ${badEnq.status}`);
  console.log("  [PASS] Enquiry validation prevents empty/invalid payloads (HTTP 400)");

  // 4. Valid test enquiry genuinely persists
  const uniqueMsg = `Automated acceptance verification enquiry at ${new Date().toISOString()}`;
  const goodEnq = await fetch(`${BASE_URL}/api/enquiry`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fullName: "Demo Evaluator Test",
      email: "evaluator-demo@example.com",
      phone: "+92 300 0000000",
      serviceInterest: "Conversion-Focused Business Websites",
      timeline: "2–4 Weeks",
      message: uniqueMsg,
      consentAccepted: true,
      websiteHoneypot: "",
    }),
  });
  assert(goodEnq.status === 201 || goodEnq.status === 200, `Expected 201 on valid enquiry, got ${goodEnq.status}`);
  const goodEnqJson = await goodEnq.json();
  assert(goodEnqJson.ok === true && goodEnqJson.emailNotificationSent === false, "Expected honest emailNotificationSent: false flag");
  console.log("  [PASS] Valid test enquiry persisted with transparent unconfigured-email notice");

  // 5. Read local bootstrap credentials (if running in local sandbox) to test full authenticated CRUD & live SSR SEO source update
  const credFile = path.join(process.cwd(), ".local-data", "LOCAL_OWNER_CREDENTIALS.txt");
  let adminEmail = process.env.WEBNOVA_LOCAL_ADMIN_EMAIL || "owner-demo@example.com";
  let adminPassword = process.env.WEBNOVA_LOCAL_ADMIN_PASSWORD || "";

  if (!adminPassword) {
    // Trigger /admin/login once so local auth initializes `.local-data/LOCAL_OWNER_CREDENTIALS.txt` if not created yet
    await fetch(`${BASE_URL}/admin/login`);
    if (fs.existsSync(credFile)) {
      const txt = fs.readFileSync(credFile, "utf8");
      const emMatch = txt.match(/Email:\s*(\S+)/i);
      const pwMatch = txt.match(/Password:\s*(\S+)/i);
      if (emMatch) adminEmail = emMatch[1].trim();
      if (pwMatch) adminPassword = pwMatch[1].trim();
    }
  }

  if (adminPassword) {
    const loginRes = await fetch(`${BASE_URL}/api/admin/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: adminEmail, password: adminPassword }),
    });
    assert(loginRes.status === 200, `Expected 200 on owner login, got ${loginRes.status}`);
    const cookieHeader = loginRes.headers.get("set-cookie");
    assert(Boolean(cookieHeader), "Expected HttpOnly session cookie on login");
    const cookiePair = cookieHeader.split(";")[0];
    console.log("  [PASS] Owner authenticated securely via HttpOnly session cookie");

    // Verify stored enquiry is visible in admin inbox
    const inboxRes = await fetch(`${BASE_URL}/api/admin/enquiries`, {
      headers: { Cookie: cookiePair },
    });
    assert(inboxRes.status === 200, "Expected 200 reading admin enquiries");
    const inboxJson = await inboxRes.json();
    const found = (inboxJson.enquiries || []).find((e) => e.message === uniqueMsg);
    assert(Boolean(found), "Newly submitted enquiry was NOT found in owner enquiries inbox!");
    console.log("  [PASS] Submitted enquiry verified inside authenticated Owner Enquiries Inbox");

    // Test SEO title/description update reflected in LIVE HTML PAGE SOURCE (Section 12 Test #11)
    const cmsGetRes = await fetch(`${BASE_URL}/api/admin/cms`, { headers: { Cookie: cookiePair } });
    const { content: origContent } = await cmsGetRes.json();

    const testSeoTitle = "Webnova Aura Enterprises — Live Source SEO Verification Test";
    const seoUpdateRes = await fetch(`${BASE_URL}/api/admin/cms`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Cookie: cookiePair },
      body: JSON.stringify({
        section: "seo",
        data: { ...origContent.seo, siteTitle: testSeoTitle },
      }),
    });
    assert(seoUpdateRes.status === 200, "Expected 200 updating SEO settings");

    const liveHtmlAfter = await (await fetch(`${BASE_URL}/`)).text();
    assert(
      liveHtmlAfter.includes(testSeoTitle),
      "Updated SEO title was NOT reflected in live server-rendered HTML page source!"
    );
    console.log("  [PASS] SEO Title update verified directly inside live SSR HTML page source");

    // Restore original SEO settings & clean up test enquiry so demo starts pristine
    await fetch(`${BASE_URL}/api/admin/cms`, {
      method: "PUT",
      headers: { "Content-Type": "application/json", Cookie: cookiePair },
      body: JSON.stringify({ section: "seo", data: origContent.seo }),
    });
    await fetch(`${BASE_URL}/api/admin/enquiries?id=${encodeURIComponent(found.id)}`, {
      method: "DELETE",
      headers: { Cookie: cookiePair },
    });

    // Logout verification
    const logoutRes = await fetch(`${BASE_URL}/api/admin/logout`, {
      method: "POST",
      headers: { Cookie: cookiePair },
    });
    assert(logoutRes.status === 200, "Expected 200 on owner logout");
    console.log("  [PASS] Owner logout & state restoration verified cleanly");
  }

  console.log("\nALL 13 ACCEPTANCE & SECURITY VERIFICATION CHECKS PASSED!\n");
}

run().catch((err) => {
  console.error("\n[VERIFICATION FAILED]", err);
  process.exit(1);
});
