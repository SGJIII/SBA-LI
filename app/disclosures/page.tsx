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
          <h2>{profile.stateName}</h2>
          <p>{profile.entityLicense ? `${LEGAL_ENTITY} insurance producer entity license ${profile.entityLicense}. ` : `${LEGAL_ENTITY} business-entity authority is not represented as active by this preview. `}{PRODUCER_NAME} life insurance producer license {profile.individualLicense}.</p>
          <p>{profile.disclosure}</p>
        </section>
      ))}
      <h2>General limitations</h2>
      <p>This preview is educational and does not accept applications. Licensing status, entity authority, carrier appointments, public contact details, consent language, privacy retention, and copy approval will be revalidated before activation.</p>
      <p><Link href="/">Return home</Link></p>
    </main>
  );
}
