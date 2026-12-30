(() => {
  const dialog = document.getElementById("chat");
  const launch = document.getElementById("chat-launch");
  if (!dialog?.showModal || location.protocol === "file:") return;
  const localServer = ["localhost", "127.0.0.1"].includes(location.hostname);
  if (localServer) document.getElementById("chat-provider").textContent = "Powered by DeepSeek";

  const welcome = document.getElementById("chat-welcome");
  const log = document.getElementById("chat-log");
  const form = document.getElementById("chat-form");
  const input = document.getElementById("chat-input");
  const send = document.getElementById("chat-send");
  const viewport = window.visualViewport;
  let id;
  let pending;
  let guide;

  function fitViewport() {
    if (!viewport) return;
    dialog.style.setProperty("--visible-height", viewport.height + "px");
    dialog.style.setProperty("--keyboard-top", viewport.offsetTop + "px");
    dialog.style.setProperty("--keyboard-bottom", Math.max(0, innerHeight - viewport.height - viewport.offsetTop) + "px");
  }

  function syncInput() {
    input.style.height = "";
    if (input.value) input.style.height = input.scrollHeight + "px";
    send.disabled = !pending && !input.value.trim();
    send.classList.toggle("stop", !!pending);
    send.setAttribute("aria-label", pending ? "Stop response" : "Send message");
  }

  launch.hidden = false;
  function openChat() {
    if (dialog.open) return;
    if (localServer) id = crypto.randomUUID();
    fitViewport();
    viewport?.addEventListener("resize", fitViewport);
    viewport?.addEventListener("scroll", fitViewport);
    dialog.showModal();
  }
  launch.addEventListener("click", openChat);
  if (location.hash === "#rannie") {
    history.replaceState(history.state, "", location.pathname + location.search);
    openChat();
  }
  document.getElementById("chat-close").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => {
    if (event.target !== dialog) return;
    const box = dialog.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right ||
        event.clientY < box.top || event.clientY > box.bottom) dialog.close();
  });

  function clearChat() {
    viewport?.removeEventListener("resize", fitViewport);
    viewport?.removeEventListener("scroll", fitViewport);
    pending?.abort();
    pending = null;
    if (id && log.childElementCount) {
      fetch("/api/chat", { method: "DELETE", headers: { "X-Chat-Id": id }, keepalive: true }).catch(() => {});
    }
    id = null;
    guide = null;
    log.replaceChildren();
    log.hidden = true;
    welcome.hidden = false;
    input.value = "";
    syncInput();
  }
  dialog.addEventListener("close", clearChat);
  window.addEventListener("pagehide", () => {
    if (dialog.open) {
      dialog.close();
      clearChat();
    }
  });

  function message(kind, text) {
    const row = document.createElement("p");
    row.className = kind;
    row.textContent = text;
    log.append(row);
    return row;
  }

  // Only the two predefined actions are interactive. All reply text stays plain.
  function linkReply(row, action) {
    if (!action) return;
    const isMotto = action === "motto";
    const label = isMotto ? "German motto" : "lizr.phys@gmail.com";
    const parts = row.textContent.split(label);
    if (parts.length !== 2) return;
    const link = document.createElement(isMotto ? "button" : "a");
    link.textContent = label;
    if (isMotto) {
      link.type = "button";
      link.addEventListener("click", () => {
        dialog.close();
        const motto = [...document.querySelectorAll("[data-textbook-access]")].find(el => el.offsetWidth);
        motto?.click();
      });
    } else {
      link.href = "mailto:" + label;
    }
    row.replaceChildren(parts[0], link, parts[1]);
  }

  async function submit(question) {
    const request = new AbortController();
    pending = request;
    input.value = "";
    syncInput();
    input.focus({ preventScroll: true });
    welcome.hidden = true;
    log.hidden = false;
    message("question", question);
    const answer = message("answer pending", "");
    answer.setAttribute("aria-busy", "true");
    log.scrollTop = log.scrollHeight;
    try {
      if (!localServer) {
        if (!guide) {
          const { createGuide } = await import("./guide.js?v=20261230-interests");
          if (request.signal.aborted) return;
          const address = document.querySelector('.profile-links a[href$="@163.com"]');
          const interests = document.getElementById("research-interests").textContent.trim();
          guide = createGuide(address?.textContent.trim().split("@")[0], interests);
        }
        const { reply, action } = guide(question);
        answer.textContent = reply;
        answer.classList.remove("pending");
        linkReply(answer, action);
        log.scrollTop = log.scrollHeight;
        return;
      }
      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "X-Chat-Id": id },
        body: question,
        signal: request.signal
      });
      if (!response.ok) throw new Error("Unavailable");
      const reader = response.body.pipeThrough(new TextDecoderStream()).getReader();
      const text = document.createTextNode("");
      answer.append(text);
      while (true) {
        const { done, value } = await reader.read();
        if (done) break;
        const follow = log.scrollHeight - log.clientHeight - log.scrollTop < 32;
        answer.classList.remove("pending");
        text.appendData(value);
        if (follow) log.scrollTop = log.scrollHeight;
      }
      linkReply(answer, response.headers.get("X-Chat-Action"));
    } catch {
      if (request.signal.aborted) {
        if (!answer.textContent) answer.textContent = "Stopped.";
      } else {
        answer.textContent = "I couldn’t finish that reply. ";
        const retry = document.createElement("button");
        retry.type = "button";
        retry.textContent = "Try again";
        retry.addEventListener("click", () => {
          if (pending || input.value.trim()) return;
          input.value = question;
          syncInput();
          form.requestSubmit();
        });
        answer.append(retry);
      }
    } finally {
      answer.classList.remove("pending");
      answer.removeAttribute("aria-busy");
      if (pending === request) {
        pending = null;
        syncInput();
      }
    }
  }

  input.addEventListener("input", syncInput);
  input.addEventListener("keydown", event => {
    if (event.key !== "Enter" || event.shiftKey || event.isComposing || event.keyCode === 229) return;
    event.preventDefault();
    if (!pending) form.requestSubmit();
  });
  form.addEventListener("submit", event => {
    event.preventDefault();
    if (pending) return pending.abort();
    if (input.value.trim()) submit(input.value.trim());
  });
})();
