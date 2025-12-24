const $ = (id) => document.getElementById(id);

function setStatus(msg) {
  $("status").textContent = msg;
}

async function loadSettings() {
  const { webhookUrl } = await chrome.storage.sync.get(["webhookUrl"]);
  if (webhookUrl) $("webhookUrl").value = webhookUrl;
}

async function saveSettings() {
  await chrome.storage.sync.set({
    webhookUrl: $("webhookUrl").value.trim()
  });
}

$("grabSelection").onclick = async () => {
  const [tab] = await chrome.tabs.query({ active: true, currentWindow: true });
  const [{ result }] = await chrome.scripting.executeScript({
    target: { tabId: tab.id },
    func: () => window.getSelection().toString()
  });
  $("jobText").value = result || "";
};

$("submit").onclick = async () => {
  await saveSettings();

  const url = $("webhookUrl").value.trim();
  const job_text = $("jobText").value.trim();
  const language = $("lang").value;

  if (!url || !job_text) {
    setStatus("Missing webhook URL or job text");
    return;
  }

  setStatus("Sending...");

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ job_text, language })
    });
    setStatus(`Success ${res.status}`);
  } catch (e) {
    setStatus("Failed: " + e.message);
  }
};

loadSettings();
