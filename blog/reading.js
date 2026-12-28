(() => {
  const article = document.querySelector(".article-content");
  const bar = document.querySelector(".topbar");
  if (!article || !bar) return;

  // Offscreen formulas and the collapsible contents can change the page height.
  const root = document.documentElement;
  let frame;
  function updateProgress() {
    frame = 0;
    const range = root.scrollHeight - root.clientHeight;
    const fraction = range > 0 ? Math.min(1, Math.max(0, window.scrollY / range)) : 0;
    bar.style.setProperty("--read", `${(100 * fraction).toFixed(2)}%`);
  }

  function scheduleProgress() {
    if (!frame) frame = requestAnimationFrame(updateProgress);
  }

  bar.classList.add("reading-bar");
  updateProgress();
  new ResizeObserver(scheduleProgress).observe(document.body);
  window.addEventListener("scroll", scheduleProgress, { passive: true });
  window.addEventListener("resize", scheduleProgress);
  window.addEventListener("pageshow", scheduleProgress);

  const references = article.querySelectorAll('.post-content a[href^="#equation-"]:not(.equation-number)');
  if (!references.length) return;

  const preview = document.createElement("div");
  preview.className = "equation-preview";
  preview.id = "equation-preview";
  preview.setAttribute("role", "tooltip");
  preview.hidden = true;
  article.append(preview);
  let active;
  let pendingFocus;
  let timer;

  function dismiss() {
    clearTimeout(timer);
    pendingFocus = null;
    if (!active) return;
    active.removeAttribute("aria-describedby");
    active = null;
    preview.hidden = true;
    preview.replaceChildren();
  }

  function show(link) {
    pendingFocus = null;
    const target = document.getElementById(link.hash.slice(1));
    const math = target?.querySelector(".katex-display");
    if (!math) return;

    const gap = 10;
    const edge = 16;
    const rect = link.getBoundingClientRect();
    const headerBottom = bar.getBoundingClientRect().bottom;
    const above = rect.top - headerBottom - gap - edge;
    const below = root.clientHeight - rect.bottom - gap - edge;
    if (rect.bottom <= headerBottom || rect.top >= root.clientHeight || Math.max(above, below) < 64) return;

    // Reuse the rendered formula without duplicating the original target or its link.
    preview.replaceChildren(math.cloneNode(true));
    const number = target.querySelector(".equation-number");
    if (number) {
      const tag = document.createElement("span");
      tag.className = "preview-number";
      tag.textContent = number.textContent;
      preview.append(tag);
    }
    preview.style.maxHeight = `${Math.max(above, below)}px`;
    preview.hidden = false;
    preview.scrollTop = preview.scrollLeft = 0;
    const { width, height } = preview.getBoundingClientRect();
    const left = rect.left + (rect.width - width) / 2;
    const top = above >= height || above > below ? rect.top - gap - height : rect.bottom + gap;
    preview.style.left = `${Math.max(edge, Math.min(left, root.clientWidth - edge - width))}px`;
    preview.style.top = `${top}px`;
    active = link;
    link.setAttribute("aria-describedby", preview.id);
  }

  function schedule(link, keyboard = false) {
    clearTimeout(timer);
    if (active === link) return;
    dismiss();
    if (keyboard) pendingFocus = link;
    timer = setTimeout(() => show(link), keyboard ? 90 : 160);
  }

  function leave() {
    if (pendingFocus) return;
    clearTimeout(timer);
    // Give the pointer time to cross the small gap to the formula.
    if (active) timer = setTimeout(dismiss, 140);
  }

  for (const link of references) {
    link.addEventListener("pointerenter", (event) => {
      if (event.pointerType === "mouse" && !pendingFocus) schedule(link);
    });
    link.addEventListener("pointerleave", leave);
    link.addEventListener("focus", () => {
      if (link.matches(":focus-visible")) schedule(link, true);
    });
    link.addEventListener("blur", dismiss);
    link.addEventListener("click", dismiss);
  }
  preview.addEventListener("pointerenter", () => clearTimeout(timer));
  preview.addEventListener("pointerleave", leave);
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") dismiss();
  });
  // A keyboard jump can scroll for several frames before the link is in view.
  window.addEventListener("scroll", () => {
    if (pendingFocus) schedule(pendingFocus, true);
    else dismiss();
  }, { passive: true });
  window.addEventListener("resize", dismiss);
  window.addEventListener("pagehide", dismiss);
})();
