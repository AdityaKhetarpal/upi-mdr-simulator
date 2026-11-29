// The frame around every page: fonts, header with menu, footer with the disclaimer
import type { Metadata } from "next";
import Link from "next/link";
import "@fontsource-variable/bricolage-grotesque"; // headline font
import "@fontsource-variable/hanken-grotesk"; // body font
import "./globals.css";
import Nav from "@/components/Nav";
import SiteMark from "@/components/SiteMark";
import meta from "@/public/data/meta.json";
import { SpeedInsights } from "@vercel/speed-insights/next";

const SITE = "https://upi-mdr-simulator.vercel.app";
const ONE_LINER = "What India's new UPI Merchant Discount Rate (MDR) costs each payment, how much it raises in total, and who gets the money.";

// Title, one-line description and preview image used when the link is shared (WhatsApp, LinkedIn, X, Slack...).
// The image itself is app/opengraph-image.jpg (and twitter-image.jpg); Next.js adds its tags automatically.
export const metadata: Metadata = {
  metadataBase: new URL(SITE),
  title: "UPI Merchant Discount Rate (MDR) Impact Simulator",
  description: ONE_LINER,
  openGraph: {
    type: "website",
    url: SITE,
    siteName: "UPI Merchant Discount Rate (MDR) Impact Simulator",
    title: "UPI Merchant Discount Rate (MDR) Impact Simulator: the real price of UPI's 0.4% fee",
    description: ONE_LINER,
    locale: "en_IN",
  },
  twitter: {
    card: "summary_large_image",
    title: "UPI Merchant Discount Rate (MDR) Impact Simulator: the real price of UPI's 0.4% fee",
    description: ONE_LINER,
  },
};

// Structured data (JSON-LD) so search engines and AI assistants know what this site is and who built it
const JSON_LD = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "UPI Merchant Discount Rate (MDR) Impact Simulator",
  url: "https://upi-mdr-simulator.vercel.app",
  description: ONE_LINER,
  author: {
    "@type": "Person",
    name: "Aditya Khetarpal",
    url: "https://adityakhetarpal.vercel.app",
    sameAs: ["https://github.com/AdityaKhetarpal", "https://www.linkedin.com/in/adityakhetarpal"],
  },
};

// "2026-10-10" -> "10 Oct 2026"
function dateText(v: string): string {
  return new Date(v + "T00:00:00").toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en">
      <body>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(JSON_LD) }} />
        <header className="site-header">
          <div className="wrap">
            <Link href="/" className="site-name">
              <SiteMark />
              UPI Merchant Discount Rate (MDR) Impact Simulator
            </Link>
            <Nav />
          </div>
        </header>

        <main className="wrap">{children}</main>

        <footer className="site-footer">
          <div className="wrap footer-row">
            <p className="footer-by">
              Built by <strong>Aditya Khetarpal</strong>
            </p>
            <nav className="footer-links" aria-label="Aditya Khetarpal elsewhere">
              <a href="https://github.com/AdityaKhetarpal" target="_blank" rel="noreferrer">GitHub</a>
              <a href="https://www.linkedin.com/in/adityakhetarpal" target="_blank" rel="noreferrer">LinkedIn</a>
              <a href="https://github.com/AdityaKhetarpal/upi-mdr-simulator" target="_blank" rel="noreferrer">Source code</a>
            </nav>
          </div>
          <div className="wrap">
            <p className="footer-note">Data as of {dateText(meta.data_updated)}. For analysis and education, not financial advice.</p>
          </div>
        </footer>
        <SpeedInsights />
      </body>
    </html>
  );
}
