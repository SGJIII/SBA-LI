import Link from "next/link";
import { BrandMark } from "@/components/BrandMark";
import { getComplianceProfiles, LEGAL_ENTITY, PRODUCER_NAME, siteConfig } from "@/lib/site-config";

export function SiteFooter() {
  const profiles = getComplianceProfiles();

  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div>
          <div className="footer-brand-lockup">
            <BrandMark className="footer-brand-mark" />
            <p className="footer-brand">{LEGAL_ENTITY}</p>
          </div>
          <p className="footer-copy">
            Life insurance for families, collectors and business owners.
          </p>
        </div>
        <nav aria-label="Footer navigation">
          <Link href="/premium-financing">Premium financing</Link>
          <Link href="/#contact">Contact</Link>
          <Link href="/sba-life-insurance-closing-planner">SBA planner</Link>
          <Link href="/resources">Resources</Link>
          <Link href="/about">About</Link>
          <Link href="/privacy">Privacy</Link>
          <Link href="/terms">Terms</Link>
          <Link href="/disclosures">Disclosures</Link>
        </nav>
      </div>

      <div className="license-grid" aria-label="Insurance license disclosures">
        {profiles.map((profile) => (
          <section key={profile.state} aria-labelledby={`license-${profile.state}`}>
            <p id={`license-${profile.state}`} className="license-state">{profile.stateName} · {profile.authorityApproved ? "License references" : "Inquiries unavailable"}</p>
            <p>{profile.entityLicense ? `${LEGAL_ENTITY} · Entity license ${profile.entityLicense}` : `${LEGAL_ENTITY} · Entity authority pending verification`}</p>
            <p>{PRODUCER_NAME} · Life insurance producer license {profile.individualLicense}</p>
          </section>
        ))}
      </div>

      <div className="footer-legal">
        <p>
          Domiciled in Washington. {siteConfig.publicAddress
            ? `Principal place of business in ${siteConfig.publicAddress}.`
            : "Principal place of business will be published before lead intake is activated."}
        </p>
        <p>
          Shoreline provides insurance services only. We do not lend or give legal, tax or investment advice. Shoreline is independent of lenders and the U.S. Small Business Administration. Neither endorses our services.
          Coverage, eligibility, underwriting, timing, and collateral assignment are determined by the applicable carrier and lender.
        </p>
        <p>© {new Date().getFullYear()} {LEGAL_ENTITY}. {siteConfig.leadIntakeEnabled ? `Direct inquiries are accepted only in ${siteConfig.acceptingStates.join(", ")}.` : siteConfig.indexable ? "Washington educational service is live; online intake is temporarily paused." : "Review preview; applications are not being accepted."}</p>
      </div>
    </footer>
  );
}
