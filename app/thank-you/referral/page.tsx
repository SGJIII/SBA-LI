import type { Metadata } from "next";
import Link from "next/link";
import { siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { title: "State availability", robots: { index: false, follow: false } };

export default async function ReferralThankYou({ searchParams }: PageProps<"/thank-you/referral">) {
  const params = await searchParams;
  const declined = params.declined === "1";
  return (
    <main className="thank-you-page">
      <p className="eyebrow">State availability</p>
      <h1>{declined ? "No contact information was requested." : siteConfig.leadIntakeEnabled ? "Your referral preference was recorded." : "This is the referral-path preview."}</h1>
      <p>{declined ? "Shoreline is not accepting this case directly in your state, and no information was submitted." : siteConfig.leadIntakeEnabled ? "Your inquiry will not be shared unless Shoreline establishes an approved referral relationship with an appropriately licensed broker." : "No information was submitted or shared. Referral intake remains disabled during review."}</p>
      <Link className="button-link" href="/">Return home</Link>
    </main>
  );
}
