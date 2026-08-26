import Guide, { frontmatter } from "@/content/collateral-assignment-life-insurance-oregon.mdx";
import { ContentPage } from "@/components/ContentPage";
import { metadataFor } from "@/lib/page-metadata";
import { getComplianceProfiles } from "@/lib/site-config";

const accepting = getComplianceProfiles().find((profile) => profile.state === "OR")?.availability === "accepting";
export const metadata = { ...metadataFor(frontmatter), robots: accepting ? undefined : { index: false, follow: false } };

export default function Page() {
  return <ContentPage frontmatter={frontmatter}><Guide /></ContentPage>;
}
