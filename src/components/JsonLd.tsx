import { jsonLdString, type JsonLd as JsonLdObj } from "@/lib/seo";

/** Embed one or more JSON-LD blocks safely (BUILD-SPEC §3.8). */
export default function JsonLd({ data }: { data: JsonLdObj | JsonLdObj[] }) {
  const blocks = Array.isArray(data) ? data : [data];
  return (
    <>
      {blocks.map((block, i) => (
        <script
          key={i}
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: jsonLdString(block) }}
        />
      ))}
    </>
  );
}
