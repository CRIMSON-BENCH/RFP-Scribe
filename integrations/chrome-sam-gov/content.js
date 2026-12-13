/**
 * RFPScribe for SAM.gov — injects an "Analyze in RFPScribe" button on
 * opportunity pages. It scrapes the notice's title, NAICS, and agency from the
 * page and opens RFPScribe's win-probability studio prefilled via query params
 * (see StudioRunner's deep-link prefill). No API key needed — the user runs the
 * tool in their signed-in RFPScribe session.
 */
(function () {
  "use strict";
  const APP = "https://rfpscribe.com";

  function textNear(labelRegex) {
    const el = Array.from(document.querySelectorAll("dt, th, strong, span, label")).find((n) =>
      labelRegex.test((n.textContent || "").trim()),
    );
    if (!el) return "";
    const sib = el.nextElementSibling;
    return (sib?.textContent || el.parentElement?.textContent || "").trim();
  }

  function scrape() {
    const title =
      document.querySelector("h1")?.textContent?.trim() ||
      document.title.replace(/\s*\|\s*SAM\.gov.*/i, "").trim();
    const bodyText = document.body.innerText || "";
    const naics = (bodyText.match(/NAICS[^0-9]{0,12}(\d{6})/i) || [])[1] || "";
    const agency = textNear(/department|agency|sub-?tier|office/i).split("\n")[0]?.slice(0, 80) || "";
    return { title, naics, agency };
  }

  function openInRfpscribe() {
    const { title, naics, agency } = scrape();
    const url = new URL(APP + "/studio/win-probability");
    const opportunity = [title, naics && `NAICS ${naics}`, agency].filter(Boolean).join(" — ");
    if (opportunity) url.searchParams.set("opportunity", opportunity);
    if (naics) url.searchParams.set("naics", naics);
    if (agency) url.searchParams.set("agency", agency);
    window.open(url.toString(), "_blank", "noopener");
  }

  function mountButton() {
    if (document.getElementById("rfpscribe-analyze")) return;
    const btn = document.createElement("button");
    btn.id = "rfpscribe-analyze";
    btn.textContent = "Analyze in RFPScribe";
    btn.style.cssText =
      "position:fixed;bottom:20px;right:20px;z-index:2147483647;background:#0b2545;color:#fff;" +
      "border:none;border-radius:8px;padding:12px 16px;font:600 14px system-ui,sans-serif;" +
      "cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.25)";
    btn.addEventListener("click", openInRfpscribe);
    document.body.appendChild(btn);
  }

  mountButton();
  // SAM.gov is a SPA; re-mount on navigation.
  let last = location.href;
  setInterval(() => {
    if (location.href !== last) {
      last = location.href;
      mountButton();
    }
  }, 1500);
})();
