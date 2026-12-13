const keyEl = document.getElementById("key");
const profileEl = document.getElementById("profile");
const statusEl = document.getElementById("status");

chrome.storage.sync.get(["rfpscribeKey", "rfpscribeProfile"], (d) => {
  if (d.rfpscribeKey) keyEl.value = d.rfpscribeKey;
  if (d.rfpscribeProfile) profileEl.value = d.rfpscribeProfile;
});

document.getElementById("save").addEventListener("click", () => {
  chrome.storage.sync.set(
    { rfpscribeKey: keyEl.value.trim(), rfpscribeProfile: profileEl.value.trim() },
    () => {
      statusEl.textContent = "Saved. Open a SAM.gov opportunity and click “Score with RFPScribe”.";
    },
  );
});
