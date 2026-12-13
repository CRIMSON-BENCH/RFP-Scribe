// RFPScribe SAM.gov content script. Adds a floating "Score with RFPScribe"
// button to sam.gov pages; calls the keyed, metered RFPScribe API.
(function () {
  const API = "https://www.rfpscribe.com/api/v1/tools/opportunities";

  function makeButton() {
    const btn = document.createElement("button");
    btn.textContent = "Score with RFPScribe";
    Object.assign(btn.style, {
      position: "fixed",
      right: "20px",
      bottom: "20px",
      zIndex: "99999",
      background: "#1A2744",
      color: "#fff",
      border: "none",
      borderRadius: "10px",
      padding: "12px 18px",
      fontWeight: "600",
      fontFamily: "system-ui, sans-serif",
      cursor: "pointer",
      boxShadow: "0 6px 20px rgba(0,0,0,.25)",
    });
    btn.addEventListener("click", run);
    return btn;
  }

  function panel(html) {
    let p = document.getElementById("rfpscribe-panel");
    if (!p) {
      p = document.createElement("div");
      p.id = "rfpscribe-panel";
      Object.assign(p.style, {
        position: "fixed",
        right: "20px",
        bottom: "76px",
        zIndex: "99999",
        width: "360px",
        maxHeight: "60vh",
        overflow: "auto",
        background: "#fff",
        color: "#1A2744",
        border: "1px solid #E2E0DB",
        borderRadius: "12px",
        padding: "16px",
        fontFamily: "system-ui, sans-serif",
        fontSize: "13px",
        lineHeight: "1.5",
        boxShadow: "0 10px 30px rgba(0,0,0,.25)",
        whiteSpace: "pre-wrap",
      });
      document.body.appendChild(p);
    }
    p.innerHTML = html;
  }

  async function run() {
    const { rfpscribeKey, rfpscribeProfile } = await chrome.storage.sync.get([
      "rfpscribeKey",
      "rfpscribeProfile",
    ]);
    if (!rfpscribeKey) {
      panel("Add your RFPScribe API key in the extension popup first. Create one at rfpscribe.com/account.");
      return;
    }
    panel("Scoring this opportunity…");
    const opportunity = (document.title + "\n\n" + document.body.innerText).slice(0, 6000);
    try {
      const res = await fetch(API, {
        method: "POST",
        headers: { "content-type": "application/json", authorization: "Bearer " + rfpscribeKey },
        body: JSON.stringify({ opportunity, profile: rfpscribeProfile || "" }),
      });
      const data = await res.json();
      if (!res.ok) {
        panel("Error: " + (data.message || data.error || res.status));
        return;
      }
      const text = data.mode === "ai" ? data.text : (data.note || "") + "\n\n" + (data.preview || "");
      panel(text + '\n\n— Open in RFPScribe: https://www.rfpscribe.com/studio/opportunities');
    } catch (e) {
      panel("Error: " + e.message);
    }
  }

  if (!document.getElementById("rfpscribe-btn")) {
    const b = makeButton();
    b.id = "rfpscribe-btn";
    document.body.appendChild(b);
  }
})();
