import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async headers() {
    return [
      {
        // Apple Universal Links: the AASA must be served as application/json with
        // no redirect. The file is at public/.well-known/apple-app-site-association
        // (served from both rfpscribe.com and www.rfpscribe.com per the Associated
        // Domains — see mobile/PUSH-DEEPLINKS.md).
        source: "/.well-known/apple-app-site-association",
        headers: [{ key: "Content-Type", value: "application/json" }],
      },
    ];
  },
};

export default nextConfig;
