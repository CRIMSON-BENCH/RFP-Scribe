import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import { SpeedInsights } from "@vercel/speed-insights/next";
import "./globals.css";
import Header from "@/components/Header";
import Footer from "@/components/Footer";
import Providers from "@/components/Providers";
import JsonLd from "@/components/JsonLd";
import { rfpOrganizationLd } from "@/lib/seo";
import { IOS_COMPANION_UA } from "@/lib/companion";

export const metadata: Metadata = {
  title: {
    default: "RFPScribe — AI Proposal Engine for Government Contracts",
    template: "%s | RFPScribe",
  },
  description:
    "Search live federal RFPs on SAM.gov, score the fit against your Company Brain, and generate winning proposals in minutes. Start free — plans from $29/mo or pay-as-you-go token packs.",
  metadataBase: new URL("https://www.rfpscribe.com"),
  openGraph: {
    type: "website",
    siteName: "RFPScribe",
    title: "RFPScribe — AI Proposal Engine for Government Contracts",
    description:
      "Search live federal RFPs, score fit, and generate winning proposals in minutes.",
  },
  twitter: {
    card: "summary_large_image",
    title: "RFPScribe — AI Proposal Engine for Government Contracts",
    description:
      "Search live federal RFPs, score fit, and generate winning proposals in minutes.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className="h-full antialiased" suppressHydrationWarning>
      <body className="flex min-h-full flex-col bg-warm dark:bg-navy-dark">
        <script
          dangerouslySetInnerHTML={{
            __html:
              "(function(){try{var t=localStorage.getItem('theme');if(t==='dark'||(!t&&window.matchMedia('(prefers-color-scheme: dark)').matches)){document.documentElement.classList.add('dark');}}catch(e){}})();",
          }}
        />
        <script
          dangerouslySetInnerHTML={{
            __html: `(function(){try{if(navigator.userAgent.indexOf('${IOS_COMPANION_UA}')>-1){document.documentElement.classList.add('ios-companion');}}catch(e){}})();`,
          }}
        />
        <JsonLd data={rfpOrganizationLd()} />
        <Providers>
          <Header />
          <main className="flex-1">{children}</main>
          <Footer />
        </Providers>
        <Analytics />
        <SpeedInsights />
      </body>
    </html>
  );
}
