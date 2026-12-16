import type { Metadata } from "next";
import Link from "next/link";
import { getComplianceProfiles, LEGAL_ENTITY, PRODUCER_NAME, siteConfig } from "@/lib/site-config";

export const metadata: Metadata = { title: "Insurance and advertising disclosures", description: "Licensing and advertising disclosures for Shoreline Brokerage Services LLC.", alternates: { canonical: "/disclosures" } };

export default function DisclosuresPage() {
  const profiles = getComplianceProfiles();
  return (
    <main className="legal-page">
      <p className="eyebrow">Licensing transparency</p>
      <h1>Insurance and advertising disclosures</h1>
      <p><strong>Filed business name:</strong> {LEGAL_ENTITY}. <strong>Domicile:</strong> Washington. <strong>Principal place of business:</strong> {siteConfig.publicAddress || "To be approved and published before public lead intake."}</p>
      {profiles.map((profile) => (
        <section key={profile.state}>
          <h2>{profile.stateName} — {profile.authorityApproved ? "license references" : "inquiries unavailable"}</h2>
          <p>{profile.entityLicense ? `${LEGAL_ENTITY} insurance producer entity license ${profile.entityLicense}. ` : `${LEGAL_ENTITY} does not represent that its business-entity authority is active in this state. `}{PRODUCER_NAME} life insurance producer license {profile.individualLicense}.</p>
          <p>{profile.disclosure}</p>
        </section>
      ))}
      <h2>Premium financing</h2>
      <p>Financing requires separate underwriting and approval from each lender. Borrowers pay interest and fees, may have to provide additional collateral and risk losing pledged property. A lender may decline to renew. Repayment may reduce the proceeds available to beneficiaries. Shoreline does not offer credit, issue letters of credit or appraise property.</p>
      <h2>General limitations</h2>
      <p>{siteConfig.leadIntakeEnabled ? "This site accepts only an initial inquiry, not an insurance application. State availability is shown above and is revalidated before any state is activated." : siteConfig.indexable ? "Online inquiries are paused. Carrier and product access depend on the case." : "This preview is educational and does not accept applications or inquiries. Licensing status, entity authority, carrier readiness, public contact details, consent language, privacy retention, and copy approval will be revalidated before activation."}</p>
      <p><Link href="/">Return home</Link></p>
    </main>
  );
}
