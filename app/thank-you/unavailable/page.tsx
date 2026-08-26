import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = { title: "State availability", robots: { index: false, follow: false } };

export default function UnavailableThankYou() {
  return (
    <main className="thank-you-page">
      <p className="eyebrow">State availability</p>
      <h1>No contact information was requested.</h1>
      <p>Shoreline is not accepting inquiries in your state, and no information was submitted or retained. Please check again as additional states are approved.</p>
      <Link className="button-link" href="/">Return home</Link>
    </main>
  );
}
