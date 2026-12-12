/**
 * Template product license / EULA (BUILD-SPEC §3.6, legal architecture).
 * The 260,970 downloadable templates are free, so this governs USAGE RIGHTS,
 * not price: a single-business-use license with no resale or redistribution.
 * Mirrors Crimson Bench's /legal/license pattern, rendered at RFPScribe's
 * top-level legal-route convention (/license), and aligned to the LICENSE.txt
 * bundled inside every download ZIP.
 *
 * The "not advice" / "no award guarantee" clauses here are OPERATIVE protective
 * terms of the product's own license (they shield the business) — not review
 * hedges addressed to the owner.
 */
import { APP_NAME, COMPANY, DOMAIN } from "./app";

/** Bump when the license terms change. */
export const LICENSE_VERSION = "2026-12-04";
export const LICENSE_UPDATED = "December 2026";
export const LICENSE_HREF = "/license";
export const LEGAL_ENTITY = `${COMPANY} LLC`;
export const LICENSE_EMAIL = `legal@${DOMAIN}`;

/** One-line usage-rights summary for inline notices on product pages. */
export const LICENSE_SUMMARY =
  "Free for single-business use — edit for your own bids. No resale or redistribution.";

export function licenseMarkdown(): string {
  return `# ${APP_NAME} Template License Agreement

Last updated: ${LICENSE_UPDATED} · Version ${LICENSE_VERSION}

These License Terms govern your use of the templates, checklists, forms, capability statements, compliance kits, and any related files you download from ${APP_NAME} (the "Templates"). The Templates are provided free of charge; this license sets out your rights to use them. The Templates are the property of ${LEGAL_ENTITY}.

## License granted

Subject to your compliance with these terms, ${LEGAL_ENTITY} grants you a **non-exclusive, non-transferable, perpetual license** to use the Templates for your own business, or that of your employer or client ("single-business use"). You may:

- Prepare unlimited proposals, applications, and responses for that single business
- Edit, adapt, and rebrand the Templates to reflect your own facts and capabilities
- Share the Templates internally within your organization for review and editing

## You may not

- Resell, sublicense, redistribute, or give away the Templates or any derivative of them, whether modified or not
- Publish the Templates to a public repository, template marketplace, or file-sharing service
- Use the Templates to build or train a competing library or product of templates for distribution
- Represent the Templates, or any AI output generated from them, as certified legal, financial, or regulatory advice, or as a guarantee of a contract award, grant, or certification
- Remove ${APP_NAME} or ${LEGAL_ENTITY} attribution or license notices, except where you are rebranding for permitted internal use

## Teams, agencies & white-label

Single-business use covers your organization's internal use across unlimited bids. If you are an agency, consultancy, or advisor who wishes to use the Templates across multiple client engagements, to deliver adapted versions to clients, or to resell or white-label them, you need a multi-client or white-label license — available on the Agency plan or by contacting [${LICENSE_EMAIL}](mailto:${LICENSE_EMAIL}).

## Ownership

${LEGAL_ENTITY} retains all intellectual-property rights in the Templates. This is a license, not a sale of the underlying work. Your rights are limited to those expressly granted here.

## No warranty; not advice; no award guarantee

The Templates are writing aids, provided "as is" for drafting and decision-support. They are **not legal, financial, or regulatory advice**, and they do **not guarantee** a contract award, grant, or certification approval. You are responsible for ensuring your submissions meet all applicable requirements. See the [Terms](/terms) and [Acceptable Use](/acceptable-use) policy.

## Each download carries this license

Every Template download includes a LICENSE.txt naming the product and its SKU. That notice and this page together govern your use of that download.

## Termination

This license terminates automatically if you breach these terms. On termination you must stop using and delete any redistributed copies of the Templates. Files you downloaded for legitimate single-business use may be retained, subject to these terms.

Questions about licensing: [${LICENSE_EMAIL}](mailto:${LICENSE_EMAIL}) · ${LEGAL_ENTITY}.`;
}
