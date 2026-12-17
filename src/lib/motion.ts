const TARGETS = [
  "main .section h2",
  "main .section .lead",
  "main .card",
  "main .fact",
  "main .location",
  "main .bench li",
  "main .steps li",
  "main .policy-row",
  "main .faq details",
].join(",");

function count(node: Element) {
  const text = node.firstChild;
  const final = text?.nodeValue;
  if (!text || !final) return;
  const end = Number(final.replace(/,/g, ""));
  if (!end) return;
  const locale = node.classList.contains("score") ? "en-US" : "en-IN";
  const start = performance.now();
  const tick = (now: number) => {
    const t = Math.min((now - start) / 900, 1);
    text.nodeValue =
      t < 1 ? Math.round(end * (1 - (1 - t) ** 3)).toLocaleString(locale) : final;
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

export function reveal() {
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return () => {};

  function show(el: Element) {
    el.classList.add("in");
    const n = el.querySelector("[data-count]");
    if (n) count(n);
  }

  const observer = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        show(entry.target);
      }
    },
    { threshold: 0.15 },
  );

  const elements = [...document.querySelectorAll(TARGETS)].filter(
    (el) => el.getBoundingClientRect().top > window.innerHeight,
  );
  for (const el of elements) {
    el.classList.add("reveal");
    observer.observe(el);
  }

  return () => {
    observer.disconnect();
    for (const el of elements) el.classList.remove("reveal", "in");
  };
}
