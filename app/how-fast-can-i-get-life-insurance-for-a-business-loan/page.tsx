import Guide, { frontmatter } from "@/content/how-fast-can-i-get-life-insurance-for-a-business-loan.mdx";
import { ContentPage } from "@/components/ContentPage";
import { metadataFor } from "@/lib/page-metadata";

export const metadata = metadataFor(frontmatter);

export default function Page() {
  return <ContentPage frontmatter={frontmatter}><Guide /></ContentPage>;
}
