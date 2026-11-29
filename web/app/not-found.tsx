// Shown for any address that doesn't exist: says so plainly and lists every page
import Link from "next/link";

export const metadata = { title: "Page not found · UPI Merchant Discount Rate (MDR) Impact Simulator" };

export default function NotFound() {
  return (
    <>
      <h1>Page not found</h1>
      <p className="lead">This address doesn&apos;t exist. The page may have moved, or the link has a typo. Every page on the site:</p>
      <section className="section">
        <ul>
          <li><Link href="/">Overview</Link>: Fee calculator for one payment, the national fee pool, payment-size split, monthly UPI trend and every rule with its status</li>
          <li><Link href="/scenario">Scenario lab</Link>: Sliders for start date, rate, exempt share and caps; totals and the split between players update instantly</li>
          <li><Link href="/ask">Ask the data</Link>: Plain-English questions answered only from this project&apos;s data, with citations</li>
          <li><Link href="/method">Method</Link>: Data sources, assumptions and how every number is calculated</li>
        </ul>
      </section>
    </>
  );
}
