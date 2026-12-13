import { NextResponse, type NextRequest } from "next/server";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

/**
 * Export any tool output to a Word-openable document (BUILD-SPEC document
 * round-trip). Dependency-free: Word opens an HTML document served as
 * application/msword, so we wrap the already-rendered output HTML in a Word
 * shell. Closes the biggest competitor gap (Loopio et al.): respond in Word.
 */
function wordDoc(title: string, bodyHtml: string): string {
  return `<html xmlns:o="urn:schemas-microsoft-com:office:office" xmlns:w="urn:schemas-microsoft-com:office:word" xmlns="http://www.w3.org/TR/REC-html40"><head><meta charset="utf-8"><title>${title}</title><style>
body{font-family:Calibri,Arial,sans-serif;font-size:11pt;color:#111;line-height:1.4}
h1{font-size:18pt;margin:0 0 8pt}h2{font-size:14pt;margin:14pt 0 6pt}h3{font-size:12pt;margin:12pt 0 4pt}
table{border-collapse:collapse;width:100%;margin:8pt 0}td,th{border:1px solid #999;padding:4pt 8pt;font-size:10pt;text-align:left;vertical-align:top}
code{font-family:Consolas,monospace;font-size:10pt}ul,ol{margin:6pt 0 6pt 18pt}
</style></head><body>${bodyHtml}</body></html>`;
}

export async function POST(req: NextRequest) {
  const body = (await req.json().catch(() => ({}))) as { title?: string; html?: string };
  if (!body.html || typeof body.html !== "string") {
    return NextResponse.json({ error: "missing_html" }, { status: 400 });
  }
  const safeTitle =
    (typeof body.title === "string" ? body.title : "").replace(/[^a-z0-9\- _]/gi, "").trim().slice(0, 80) ||
    "RFPScribe document";
  const doc = wordDoc(safeTitle, body.html);
  return new NextResponse(doc, {
    status: 200,
    headers: {
      "content-type": "application/msword",
      "content-disposition": `attachment; filename="${safeTitle.replace(/\s+/g, "-")}.doc"`,
      "cache-control": "no-store",
    },
  });
}
