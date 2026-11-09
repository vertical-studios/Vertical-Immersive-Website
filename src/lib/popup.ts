// Hover, tap and focus popups for the weekSchedule and costCompare graphics.
// Each trigger holds its own .tip. This keeps the open popup inside the
// viewport (flips it below the trigger when the sticky header or the top of the
// screen would cover it, and nudges it sideways off the screen edges), lets
// Escape dismiss it even while hovered or focused (WCAG 1.4.13), and closes a
// tapped popup when the visitor taps anywhere else.
export function initPopups(root: HTMLElement, triggerSelector: string) {
  const triggers = [...root.querySelectorAll<HTMLElement>(triggerSelector)];
  if (!triggers.length) return;
  let active: HTMLElement | null = null;

  const place = (el: HTMLElement) => {
    const tip = el.querySelector<HTMLElement>(".tip");
    if (!tip) return;
    active = el;
    tip.style.setProperty("--tip-x", "0px");
    el.classList.remove("tip-below");
    const header = document.querySelector(".site-header")?.getBoundingClientRect().bottom ?? 0;
    const t = el.getBoundingClientRect();
    const h = tip.offsetHeight + 16;
    if (t.top - h < Math.max(0, header) + 8 && t.bottom + h < window.innerHeight) el.classList.add("tip-below");
    const r = tip.getBoundingClientRect();
    const vw = document.documentElement.clientWidth;
    const pad = 8;
    let dx = 0;
    if (r.left < pad) dx = pad - r.left;
    else if (r.right > vw - pad) dx = vw - pad - r.right;
    tip.style.setProperty("--tip-x", `${Math.round(dx)}px`);
  };
  const closeAll = () => triggers.forEach((t) => t.classList.remove("is-open"));

  triggers.forEach((el) => {
    el.addEventListener("mouseenter", () => place(el));
    el.addEventListener("focus", () => place(el));
    el.addEventListener("mouseleave", () => el.classList.remove("tip-off"));
    el.addEventListener("blur", () => { el.classList.remove("tip-off", "is-open"); });
    el.addEventListener("click", (e) => {
      const was = el.classList.contains("is-open");
      closeAll();
      el.classList.remove("tip-off");
      if (!was) { el.classList.add("is-open"); place(el); }
      e.stopPropagation();
    });
  });
  document.addEventListener("click", closeAll);
  document.addEventListener("keydown", (e) => {
    if (e.key !== "Escape") return;
    closeAll();
    triggers.forEach((t) => { if (t.matches(":hover, :focus")) t.classList.add("tip-off"); });
  });
  // An open popup follows its trigger while the page scrolls.
  let raf = 0;
  window.addEventListener("scroll", () => {
    if (!active || raf) return;
    raf = requestAnimationFrame(() => {
      raf = 0;
      if (active && active.matches(".is-open, :hover, :focus")) place(active);
    });
  }, { passive: true });
}

// Runs once when a graphic is meaningfully on screen: 35% of it is visible, or
// the visible part fills half the viewport (tall graphics on short screens,
// such as a phone held sideways, would otherwise never reach 35%).
export function onReveal(el: HTMLElement, run: () => void) {
  const io = new IntersectionObserver((entries) => {
    const e = entries[0];
    if (!e.isIntersecting) return;
    if (e.intersectionRatio >= 0.35 || e.intersectionRect.height >= window.innerHeight * 0.5) {
      io.disconnect();
      run();
    }
  }, { threshold: Array.from({ length: 11 }, (_, i) => i / 20) });
  io.observe(el);
}
