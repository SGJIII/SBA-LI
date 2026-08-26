import Requirements, { frontmatter } from "@/content/sba-7a-life-insurance-requirements.mdx";
import { ContentPage } from "@/components/ContentPage";
import { metadataFor } from "@/lib/page-metadata";

export const metadata = metadataFor(frontmatter);

export default function Page() {
  return <ContentPage frontmatter={frontmatter}><Requirements /></ContentPage>;
}
