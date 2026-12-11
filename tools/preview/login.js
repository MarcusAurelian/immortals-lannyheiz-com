(() => {
  const form = document.getElementById("access-form");
  const password = form.querySelector("input");
  const button = form.querySelector("button");
  const status = document.getElementById("status");
  let worker;

  function openPreview() {
    const target = location.pathname.startsWith("/preview-access/") ? new URL("/", location.origin).href : location.href;
    // A new document navigation honours the requested fragment after leaving the form.
    history.replaceState(null, "", "/preview-access/locked.html");
    location.replace(target);
  }

  async function connect() {
    if (!window.isSecureContext || !navigator.serviceWorker) {
      throw new Error("Open this link in Safari or Chrome to unlock the preview.");
    }
    await navigator.serviceWorker.register("/preview-worker.js", { scope: "/", updateViaCache: "none" });
    const registration = await navigator.serviceWorker.ready;
    worker = registration.active;
  }

  function request(message) {
    return new Promise((resolve, reject) => {
      const channel = new MessageChannel();
      const timeout = setTimeout(() => {
        channel.port1.close();
        reject(new Error("The preview took too long to respond. Please try again."));
      }, 20000);
      channel.port1.onmessage = ({ data }) => {
        clearTimeout(timeout);
        channel.port1.close();
        resolve(data);
      };
      (navigator.serviceWorker.controller || worker).postMessage(message, [channel.port2]);
    });
  }

  form.addEventListener("submit", async event => {
    event.preventDefault();
    if (button.disabled) return;
    button.disabled = true;
    status.textContent = "";
    password.removeAttribute("aria-invalid");
    try {
      const result = await request({ type: "unlock", password: password.value });
      if (result === "open") {
        password.value = "";
        openPreview();
        return;
      }
      if (result === "locked") {
        status.textContent = "Incorrect password. Try again.";
        password.setAttribute("aria-invalid", "true");
        password.focus();
        password.select();
      } else {
        status.textContent = "The preview could not be loaded. Please try again.";
      }
    } catch {
      status.textContent = "The preview could not be loaded. Please try again.";
    }
    button.disabled = false;
  });

  connect().then(async () => {
    if (await request({ type: "status" }) === "open") openPreview();
    else button.disabled = false;
  }).catch(error => {
    status.textContent = error.message || "Open this link in Safari or Chrome to unlock the preview.";
  });
})();
