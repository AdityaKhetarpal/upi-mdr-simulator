// Web app manifest: name, colours and icon used when the site is saved to a phone's home screen
export const dynamic = "force-static";
import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "UPI Merchant Discount Rate (MDR) Impact Simulator",
    short_name: "UPI MDR",
    description: "What India's new UPI Merchant Discount Rate (MDR) costs each payment, how much it raises in total, and who gets the money.",
    start_url: "/",
    display: "standalone",
    background_color: "#f3f5f8",
    theme_color: "#152033",
    icons: [{"src": "/icon.svg", "sizes": "any", "type": "image/svg+xml"}, {"src": "/apple-icon.png", "sizes": "180x180", "type": "image/png"}],
  };
}
