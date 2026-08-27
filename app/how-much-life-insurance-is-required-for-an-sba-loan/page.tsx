import Guide, { frontmatter } from "@/content/how-much-life-insurance-is-required-for-an-sba-loan.mdx";
import { ContentPage } from "@/components/ContentPage";
import { metadataFor } from "@/lib/page-metadata";

export const metadata = metadataFor(frontmatter);

export default function Page() {
  return <ContentPage frontmatter={frontmatter}><Guide /></ContentPage>;
}
