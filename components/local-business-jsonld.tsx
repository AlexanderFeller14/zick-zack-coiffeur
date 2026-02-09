import { buildLocalBusinessJsonLd } from "@/data/site";

export function LocalBusinessJsonLd({ path }: { path?: string }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(buildLocalBusinessJsonLd(path)) }}
    />
  );
}
