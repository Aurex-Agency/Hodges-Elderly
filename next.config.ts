import type { NextConfig } from "next";

/* Pages retired on 2026-12-09 when the client narrowed the business to
 * in-home care for elderly and disabled adults, paid for by Medicaid.
 * They were live and indexed from August, so each one forwards to the
 * nearest page that still exists rather than returning a 404.
 *
 * scripts/content-audit.mjs checks every entry here. */
const RETIRED: Record<string, string> = {
  "/services/idd-and-mental-health-support": "/services",
  "/services/errands-and-transportation": "/services",
  "/services/home-and-community-supports": "/services",
  "/services/supervised-living": "/services",
  "/services/behavioral-supervised-living": "/services",
  "/services/behavior-support": "/services",
  "/guides/home-health-vs-in-home-care": "/guides",
  "/guides/what-in-home-care-costs-in-mississippi": "/paying-for-care",
  "/guides/va-aid-and-attendance-for-in-home-care": "/paying-for-care",
};

const nextConfig: NextConfig = {
  async redirects() {
    return Object.entries(RETIRED).map(([source, destination]) => ({
      source,
      destination,
      permanent: true,
    }));
  },
};

export default nextConfig;
