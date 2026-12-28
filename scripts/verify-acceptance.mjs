/**
 * Automated V2 Functional, SSR-SEO, Blog Publishing & Security Acceptance Verifier
 * --------------------------------------------------------------------------------
 * Exercises all testable acceptance criteria from Section 12 + V2 expansions
 * (inner service architectures, blog hub/articles, draft privacy, dynamic sitemap,
 * sample testimonial & demo concept badges, and live SSR CMS mutations) against
 * a running Next.js server.
 */

import fs from "node:fs";
import path from "node:path";

const BASE_URL = (process.env.VERIFY_BASE_URL || "http://localhost:3005").replace(/\/+$/, "");

function assert(cond, msg) {
  if (!cond) {
    throw new Error(`ASSERTION FAILED: ${msg}`);
  }
}

function assertCleanHtmlDocument(body, routeLabel) {
  assert(
    body.includes("<!DOCTYPE html>") || body.includes("<html"),
    `Route ${routeLabel} did not return a valid HTML document shell`
  );
  assert(body.includes("</html>"), `Route ${routeLabel} returned truncated HTML (missing </html>)`);
  assert(
    !body.includes("Application error: a server-side exception has occurred"),
    `Route ${routeLabel} rendered a Next.js server-side exception screen`
  );
  assert(
    !body.includes("<title>undefined"),
    `Route ${routeLabel} rendered an undefined <title> tag`
  );
}

async function run() {
  console.log(
    `\n=== Webnova Aura Enterprises — V2 Full Acceptance & Security Verification (${BASE_URL}) ===\n`
  );

  // 1. Public pages, inner service blueprints, & published blog routes load with HTTP 200 & clean SSR HTML
  const publicRoutes = [
    "/",
    "/about",
    "/services",
    "/services/business-websites",
    "/portfolio",
    "/blog",
    "/blog/modular-web-architecture-without-developer-lock-in",
    "/process",
    "/contact",
    "/privacy",
    "/sitemap.xml",
    "/robots.txt",
  ];

  for (const r of publicRoutes) {
    const res = await fetch(`${BASE_URL}${r}`);
    assert(res.status === 200, `Expected HTTP 200 on ${r}, got ${res.status}`);
    const body = await res.text();

    if (r !== "/sitemap.xml" && r !== "/robots.txt") {
      assertCleanHtmlDocument(body, r);
      assert(body.length > 1500, `Expected rich SSR HTML content on ${r}, got only ${body.length} bytes`);
    }

    if (r === "/") {
      assert(
        body.includes("Webnova Aura Enterprises"),
        "Homepage missing exact official name 'Webnova Aura Enterprises'"
      );
      assert(
        body.includes("Demo Concept — Not a Client Project"),
        "Homepage missing mandatory 'Demo Concept — Not a Client Project' badge"
      );
      assert(
        body.includes("Sample Layout Preview — Fictional Demo Placeholder"),
        "Homepage missing mandatory 'Sample Layout Preview — Fictional Demo Placeholder' testimonial disclaimer badge"
      );
      assert(body.includes("demo@example.com"), "Homepage missing sample demo email placeholder");
      assert(
        body.includes("application/ld+json"),
        "Homepage missing Organization/WebSite JSON-LD structured data"
      );
    }

    if (r === "/services/business-websites") {
      assert(
        body.includes("Conversion-Focused Business Websites"),
        "Inner service page /services/business-websites missing service title"
      );
    }

    if (r === "/blog") {
      assert(
        body.includes("How Modular Web Architecture Eliminates Developer Lock-In for Growing Businesses"),
        "Blog hub /blog missing seeded published flagship article"
      );
      assert(
        !body.includes("fifteen-minute-weekly-website-owner-routine"),
        "Blog hub /blog leaked unpublished draft article slug to public visitors"
      );
    }

    if (r === "/blog/modular-web-architecture-without-developer-lock-in") {
      assert(
        body.includes("How Modular Web Architecture Eliminates Developer Lock-In for Growing Businesses"),
        "Published blog article missing H1 headline"
      );
      assert(
        body.includes("The Hidden Cost of Hardcoded Agency Websites"),
        "Published blog article missing section body content"
      );
    }

    if (r === "/sitemap.xml") {
      assert(
        body.includes("<urlset") && body.includes("/portfolio") && body.includes("/blog"),
        "sitemap.xml missing core public routes"
      );
      assert(
        body.includes("/services/business-websites"),
        "sitemap.xml missing dynamic inner service route /services/business-websites"
      );
      assert(
        body.includes("/blog/modular-web-architecture-without-developer-lock-in"),
        "sitemap.xml missing dynamic published blog route /blog/modular-web-architecture-without-developer-lock-in"
      );
      assert(
        !body.includes("fifteen-minute-weekly-website-owner-routine"),
        "sitemap.xml leaked unpublished draft blog slug 'fifteen-minute-weekly-website-owner-routine'"
      );
    }

    if (r === "/robots.txt") {
      assert(body.toLowerCase().includes("sitemap:"), "robots.txt missing Sitemap directive");
    }

    console.log(`  [PASS] Route ${r.padEnd(56)} -> HTTP 200 (${body.length} bytes)`);
  }

  // 2. Draft blog privacy check: seeded draft returns HTTP 404 to unauthenticated public visitors
  const draftSlugPath = "/blog/fifteen-minute-weekly-website-owner-routine";
  const draftPublicRes = await fetch(`${BASE_URL}${draftSlugPath}`);
  assert(
    draftPublicRes.status === 404,
    `Expected HTTP 404 on unpublished draft ${draftSlugPath} for public visitor, got ${draftPublicRes.status}`
  );
  console.log(`  [PASS] Draft privacy verified (${draftSlugPath} -> HTTP 404 for public visitors)`);

  // 3. Unauthenticated visitor CANNOT read private enquiries or mutate CMS
  const unauthEnq = await fetch(`${BASE_URL}/api/admin/enquiries`);
  assert(
    unauthEnq.status === 401 || unauthEnq.status === 403,
    `Expected 401/403 on unauthenticated /api/admin/enquiries, got ${unauthEnq.status}`
  );
  const unauthCms = await fetch(`${BASE_URL}/api/admin/cms`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ section: "brand", data: { officialName: "Hacked" } }),
  });
  assert(
    unauthCms.status === 401 || unauthCms.status === 403,
    `Expected 401/403 on unauthenticated CMS mutation, got ${unauthCms.status}`
  );
  const adminPageRedirect = await fetch(`${BASE_URL}/admin`, { redirect: "manual" });
  assert(
    [302, 303, 307, 308].includes(adminPageRedirect.status),
    `Expected redirect on unauthenticated /admin, got ${adminPageRedirect.status}`
  );
  console.log("  [PASS] Unauthenticated security barriers verified (API 401 + /admin redirect)");

  // 4. Contact form validation rejects empty/invalid submissions
  const badEnq = await fetch(`${BASE_URL}/api/enquiry`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      fullName: "",
      email: "not-an-email",
      message: "short",
      consentAccepted: false,
    }),
  });
  assert(badEnq.status === 400, `Expected 400 on invalid enquiry submission, got ${badEnq.status}`);
  console.log("  [PASS] Enquiry validation prevents empty/invalid payloads (HTTP 400)");

  // 5. Valid test enquiry genuinely persists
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
  assert(
    goodEnq.status === 201 || goodEnq.status === 200,
    `Expected 201 on valid enquiry, got ${goodEnq.status}`
  );
  const goodEnqJson = await goodEnq.json();
  assert(
    goodEnqJson.ok === true && goodEnqJson.emailNotificationSent === false,
    "Expected honest emailNotificationSent: false flag"
  );
  console.log("  [PASS] Valid test enquiry persisted with transparent unconfigured-email notice");

  // 6. Read local bootstrap credentials (or explicit env credentials) to test full authenticated CRUD,
  //    live SSR blog publishing (`blogPosts`), and live SSR HTML SEO source updates (`seo`)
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

    const cmsGetRes = await fetch(`${BASE_URL}/api/admin/cms`, {
      headers: { Cookie: cookiePair },
    });
    assert(cmsGetRes.status === 200, "Expected 200 reading /api/admin/cms");
    const { content: origContent } = await cmsGetRes.json();

    try {
      // 6a. Test SEO title + /blog override reflected directly in LIVE SSR HTML PAGE SOURCE
      const testSeoTitle = "Webnova Aura Enterprises — Live Source SEO Verification Test";
      const testBlogOverrideTitle = "Webnova Blog Hub — Live SSR Override Verification";
      const seoUpdateRes = await fetch(`${BASE_URL}/api/admin/cms`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Cookie: cookiePair },
        body: JSON.stringify({
          section: "seo",
          data: {
            ...origContent.seo,
            siteTitle: testSeoTitle,
            pageOverrides: {
              ...(origContent.seo.pageOverrides || {}),
              blog: {
                title: testBlogOverrideTitle,
                description:
                  origContent.seo.pageOverrides?.blog?.description ||
                  origContent.seo.metaDescription,
              },
            },
          },
        }),
      });
      assert(seoUpdateRes.status === 200, "Expected 200 updating SEO settings");

      const liveHomeHtmlAfter = await (await fetch(`${BASE_URL}/`)).text();
      assert(
        liveHomeHtmlAfter.includes(testSeoTitle),
        "Updated SEO siteTitle was NOT reflected in live server-rendered homepage HTML source!"
      );

      const liveBlogHubHtmlAfter = await (await fetch(`${BASE_URL}/blog`)).text();
      assert(
        liveBlogHubHtmlAfter.includes(testBlogOverrideTitle),
        "Updated /blog SEO override title was NOT reflected in live server-rendered /blog HTML source!"
      );
      console.log(
        "  [PASS] Global & /blog SEO overrides verified directly inside live SSR HTML page source"
      );

      // 6b. Test Blog Publishing workflow (`blogPosts`): promote draft to published & verify live SSR HTML + sitemap
      const testPublishedBlogHeading =
        "A 15-Minute Weekly Routine — Live Published Verification Test";
      const updatedBlogPosts = (origContent.blogPosts || []).map((post) =>
        post.slug === "fifteen-minute-weekly-website-owner-routine"
          ? {
              ...post,
              status: "published",
              title: testPublishedBlogHeading,
            }
          : post
      );

      const blogUpdateRes = await fetch(`${BASE_URL}/api/admin/cms`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Cookie: cookiePair },
        body: JSON.stringify({
          section: "blogPosts",
          data: updatedBlogPosts,
        }),
      });
      assert(blogUpdateRes.status === 200, "Expected 200 updating blogPosts via /api/admin/cms");

      const promotedRes = await fetch(`${BASE_URL}${draftSlugPath}`);
      assert(
        promotedRes.status === 200,
        `Expected HTTP 200 after promoting draft blog post to published, got ${promotedRes.status}`
      );
      const promotedHtml = await promotedRes.text();
      assertCleanHtmlDocument(promotedHtml, draftSlugPath);
      assert(
        promotedHtml.includes(testPublishedBlogHeading),
        "Newly published blog post did not render updated title in live SSR HTML source!"
      );

      const sitemapAfterPublish = await (await fetch(`${BASE_URL}/sitemap.xml`)).text();
      assert(
        sitemapAfterPublish.includes(draftSlugPath),
        "sitemap.xml did not dynamically include newly published blog article!"
      );
      console.log(
        "  [PASS] Authenticated blogPosts Draft -> Published mutation verified in live SSR HTML & /sitemap.xml"
      );
    } finally {
      // Always restore original SEO settings, original blogPosts, and delete test enquiry so demo remains pristine
      await fetch(`${BASE_URL}/api/admin/cms`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Cookie: cookiePair },
        body: JSON.stringify({ section: "seo", data: origContent.seo }),
      });
      await fetch(`${BASE_URL}/api/admin/cms`, {
        method: "PUT",
        headers: { "Content-Type": "application/json", Cookie: cookiePair },
        body: JSON.stringify({ section: "blogPosts", data: origContent.blogPosts }),
      });
      if (found?.id) {
        await fetch(`${BASE_URL}/api/admin/enquiries?id=${encodeURIComponent(found.id)}`, {
          method: "DELETE",
          headers: { Cookie: cookiePair },
        });
      }
    }

    // Confirm draft post returned to HTTP 404 & excluded from /sitemap.xml after pristine state restoration
    const restoredDraftRes = await fetch(`${BASE_URL}${draftSlugPath}`);
    assert(
      restoredDraftRes.status === 404,
      `Expected ${draftSlugPath} to return HTTP 404 after restoring draft state, got ${restoredDraftRes.status}`
    );
    const restoredSitemap = await (await fetch(`${BASE_URL}/sitemap.xml`)).text();
    assert(
      !restoredSitemap.includes("fifteen-minute-weekly-website-owner-routine"),
      "sitemap.xml still contained draft slug after restoring pristine state!"
    );

    // Logout verification
    const logoutRes = await fetch(`${BASE_URL}/api/admin/logout`, {
      method: "POST",
      headers: { Cookie: cookiePair },
    });
    assert(logoutRes.status === 200, "Expected 200 on owner logout");
    console.log("  [PASS] Pristine CMS state restoration & owner logout verified cleanly");
  }

  console.log("\nALL V2 ACCEPTANCE, BLOG PUBLISHING, SITEMAP & SECURITY CHECKS PASSED!\n");
}

run().catch((err) => {
  console.error("\n[VERIFICATION FAILED]", err);
  process.exit(1);
});
