import { Fragment, type ReactNode } from "react";
import Link from "next/link";

/**
 * Compact, dependency-free markdown renderer for trusted first-party content
 * (cb-core legal pages). Renders to React elements — never dangerouslySetInnerHTML.
 * Handles #/##/### headings, - bullet lists, 1. ordered lists, paragraphs, and
 * inline **bold**, _italic_, `code`, and [text](url).
 */
function renderInline(text: string, keyBase: string): ReactNode[] {
  const nodes: ReactNode[] = [];
  const pattern = /(\*\*[^*]+\*\*|_[^_]+_|`[^`]+`|\[[^\]]+\]\([^)]+\))/g;
  let last = 0;
  let m: RegExpExecArray | null;
  let i = 0;
  while ((m = pattern.exec(text)) !== null) {
    if (m.index > last) nodes.push(text.slice(last, m.index));
    const tok = m[0];
    const key = `${keyBase}-${i++}`;
    if (tok.startsWith("**")) {
      nodes.push(<strong key={key}>{tok.slice(2, -2)}</strong>);
    } else if (tok.startsWith("_")) {
      nodes.push(<em key={key}>{tok.slice(1, -1)}</em>);
    } else if (tok.startsWith("`")) {
      nodes.push(
        <code key={key} className="rounded bg-sky px-1 py-0.5 text-[0.85em] text-navy dark:bg-sky-dark dark:text-slate-light">
          {tok.slice(1, -1)}
        </code>,
      );
    } else {
      const mm = /\[([^\]]+)\]\(([^)]+)\)/.exec(tok);
      if (mm) {
        const href = mm[2];
        const external = /^https?:\/\//.test(href);
        nodes.push(
          external ? (
            <a key={key} href={href} className="text-slate underline dark:text-slate-light" target="_blank" rel="noreferrer">
              {mm[1]}
            </a>
          ) : (
            <Link key={key} href={href} className="text-slate underline dark:text-slate-light">
              {mm[1]}
            </Link>
          ),
        );
      } else {
        nodes.push(tok);
      }
    }
    last = m.index + tok.length;
  }
  if (last < text.length) nodes.push(text.slice(last));
  return nodes;
}

export default function Markdown({ source }: { source: string }) {
  const lines = source.replace(/\r\n/g, "\n").split("\n");
  const blocks: ReactNode[] = [];
  let i = 0;
  let key = 0;

  while (i < lines.length) {
    const line = lines[i];

    if (line.trim() === "") {
      i++;
      continue;
    }

    if (line.startsWith("### ")) {
      blocks.push(<h3 key={key++} className="mt-8 font-display text-xl font-semibold text-navy dark:text-white">{renderInline(line.slice(4), `h3${key}`)}</h3>);
      i++;
    } else if (line.startsWith("## ")) {
      blocks.push(<h2 key={key++} className="mt-10 font-display text-2xl font-semibold text-navy dark:text-white">{renderInline(line.slice(3), `h2${key}`)}</h2>);
      i++;
    } else if (line.startsWith("# ")) {
      blocks.push(<h1 key={key++} className="font-display text-3xl font-bold text-navy dark:text-white">{renderInline(line.slice(2), `h1${key}`)}</h1>);
      i++;
    } else if (/^\s*[-*] /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*[-*] /.test(lines[i])) {
        items.push(lines[i].replace(/^\s*[-*] /, ""));
        i++;
      }
      blocks.push(
        <ul key={key++} className="mt-3 list-disc space-y-1 pl-6 text-gray-700 dark:text-gray-300">
          {items.map((it, idx) => (
            <li key={idx}>{renderInline(it, `li${key}-${idx}`)}</li>
          ))}
        </ul>,
      );
    } else if (/^\s*\d+\. /.test(line)) {
      const items: string[] = [];
      while (i < lines.length && /^\s*\d+\. /.test(lines[i])) {
        items.push(lines[i].replace(/^\s*\d+\. /, ""));
        i++;
      }
      blocks.push(
        <ol key={key++} className="mt-3 list-decimal space-y-1 pl-6 text-gray-700 dark:text-gray-300">
          {items.map((it, idx) => (
            <li key={idx}>{renderInline(it, `ol${key}-${idx}`)}</li>
          ))}
        </ol>,
      );
    } else {
      const para: string[] = [];
      while (
        i < lines.length &&
        lines[i].trim() !== "" &&
        !/^#{1,3} /.test(lines[i]) &&
        !/^\s*[-*] /.test(lines[i]) &&
        !/^\s*\d+\. /.test(lines[i])
      ) {
        para.push(lines[i]);
        i++;
      }
      blocks.push(
        <p key={key++} className="mt-4 leading-relaxed text-gray-700 dark:text-gray-300">
          {renderInline(para.join(" "), `p${key}`)}
        </p>,
      );
    }
  }

  return <Fragment>{blocks}</Fragment>;
}
