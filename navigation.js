(() => {
  const root = document.documentElement;
  const nav = document.querySelector(".section-nav .nav-links");
  if (!nav) return;
  const links = [...nav.querySelectorAll('a[href^="#"]')];
  const sections = links.map((link) => document.getElementById(link.hash.slice(1)));
  const line = document.createElement("span");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const scrollKeys = new Set(["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "]);
  let activeLink = nav.querySelector('[aria-current="page"]');
  let previewLink;
  let displayedLink;
  let slide;
  let layoutChanged = true;
  let readLine;
  let frame = 0;
  let jumpIndex = null;
  let jumpTimer;
  let leaveTimer;

  line.className = "nav-section-line";
  line.setAttribute("aria-hidden", "true");

  function sectionAtScroll() {
    let index = 0;
    for (let i = 1; i < sections.length; i++) {
      if (sections[i].getBoundingClientRect().top > readLine) break;
      index = i;
    }

    const maxScroll = root.scrollHeight - root.clientHeight;
    if (maxScroll > 0 && window.scrollY >= maxScroll - 1) {
      // Some sections near the end cannot scroll as high as their anchor offset.
      const target = links.findIndex((link) => link.hash === location.hash);
      if (target >= index && sections[target].getBoundingClientRect().top >= readLine - 2) index = target;
      else index = sections.length - 1;
    }

    return index;
  }

  function update() {
    frame = 0;
    if (layoutChanged) readLine = parseFloat(getComputedStyle(root).scrollPaddingTop) + 1;
    // Previewing a link must not change the location reported to screen readers.
    if (sections.length) {
      const current = links[jumpIndex ?? sectionAtScroll()];
      if (current !== activeLink) {
        activeLink?.removeAttribute("aria-current");
        current.setAttribute("aria-current", "location");
        activeLink = current;
      }
    }
    const link = previewLink || activeLink;
    if (!link || (link === displayedLink && !layoutChanged)) return;

    // Start at the visible position even when a second click interrupts a slide.
    const from = !layoutChanged && !reducedMotion.matches ? line.getBoundingClientRect() : null;
    const label = (link.querySelector(".nav-label") || link).getBoundingClientRect();
    const target = {
      left: label.left,
      width: label.width,
      top: label.top + (label.height + parseFloat(getComputedStyle(link).lineHeight)) / 2 - 2
    };
    const bounds = nav.getBoundingClientRect();
    const position = (rect) => `translate(${rect.left - bounds.left}px, ${Math.round(rect.top - bounds.top)}px)`;
    const end = position(target);
    layoutChanged = false;

    displayedLink = link;
    const opacity = slide?.playState === "running" ? Number(getComputedStyle(line).opacity) : 1;
    slide?.cancel();
    line.style.width = `${target.width}px`;
    line.style.transform = end;
    if (!from || !target.width) return;

    const start = `${position(from)} scaleX(${from.width / target.width})`;
    if (Math.abs(from.top - target.top) < 2) {
      slide = line.animate([{ transform: start, opacity }, { transform: end, opacity: 1 }], {
        duration: Math.min(240, 150 + Math.abs(from.left - target.left) * 0.25),
        easing: "cubic-bezier(0.22, 1, 0.36, 1)"
      });
    } else {
      // Change rows only while invisible so the rule never crosses a label.
      slide = line.animate([
        { transform: start, opacity },
        { transform: start, opacity: 0, offset: 0.4 },
        { transform: end, opacity: 0, offset: 0.4 },
        { transform: end, opacity: 1 }
      ], 180);
    }
  }

  function scheduleUpdate() {
    if (!frame) frame = requestAnimationFrame(update);
  }

  function refreshLayout() {
    layoutChanged = true;
    scheduleUpdate();
  }

  function finishJump() {
    if (jumpIndex === null) return;
    jumpIndex = null;
    clearTimeout(jumpTimer);
    scheduleUpdate();
  }

  function restartJumpTimer() {
    clearTimeout(jumpTimer);
    jumpTimer = setTimeout(finishJump, 160);
  }

  function interruptJump() {
    // Ignore incidental scroll events caused by a reflow or by focusing a link.
    preview(null);
    if (jumpIndex === null) return;
    // End the anchor's smooth scroll before handling manual scrolling.
    window.scrollTo({ top: window.scrollY, behavior: "instant" });
    finishJump();
  }

  update();
  nav.append(line);

  function preview(link) {
    clearTimeout(leaveTimer);
    if (previewLink === link) return;
    previewLink = link;
    scheduleUpdate();
  }

  // A stationary mouse should not override scrolling, history or a touch tap.
  nav.addEventListener("pointermove", (event) => {
    if (event.pointerType === "touch") return;
    const link = event.target.closest("a");
    if (link) preview(link);
    else if (previewLink) {
      // Allow the pointer to cross the gap between two labels without a detour.
      clearTimeout(leaveTimer);
      leaveTimer = setTimeout(restoreLine, 80);
    }
  });
  function restoreLine() {
    preview(nav.querySelector("a:focus-visible"));
  }
  nav.addEventListener("pointerleave", restoreLine);
  nav.addEventListener("focusin", (event) => {
    if (event.target.matches("a:focus-visible")) preview(event.target);
  });
  nav.addEventListener("focusout", () => preview(null));
  window.addEventListener("resize", refreshLayout);
  window.addEventListener("pageshow", (event) => {
    if (event.persisted) finishJump();
    previewLink = null;
    refreshLayout();
  });
  new ResizeObserver(refreshLayout).observe(nav);

  if (!sections.length) return;
  nav.addEventListener("click", (event) => {
    if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
    const index = links.findIndex((link) => link.contains(event.target));
    if (index < 0) return;
    previewLink = null;
    jumpIndex = index;
    restartJumpTimer();
    scheduleUpdate();
  });
  window.addEventListener("scroll", () => {
    if (jumpIndex === null) scheduleUpdate();
    else restartJumpTimer();
  }, { passive: true });
  window.addEventListener("wheel", interruptJump, { passive: true });
  window.addEventListener("touchmove", interruptJump, { passive: true });
  window.addEventListener("keydown", (event) => {
    if (!event.defaultPrevented && scrollKeys.has(event.key)) interruptJump();
  });
  window.addEventListener("hashchange", () => {
    previewLink = null;
    if (jumpIndex !== null && links[jumpIndex].hash !== location.hash) finishJump();
    scheduleUpdate();
  });
})();
