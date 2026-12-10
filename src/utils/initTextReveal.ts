const TEXT_SELECTOR = "main h1, main h2, main h3, main h4, main p, main li";

export function initTextReveal() {
  if (typeof window === "undefined") return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  const reveal = (el: HTMLElement) => {
    el.classList.add("tr-text-visible");
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          const el = entry.target as HTMLElement;
          reveal(el);
          observer.unobserve(el);
        }
      });
    },
    { threshold: 0, rootMargin: "140px 0px 140px 0px" },
  );

  const registerElements = () => {
    const nodes = document.querySelectorAll<HTMLElement>(TEXT_SELECTOR);
    let batchIndex = 0;
    nodes.forEach((el) => {
      if (el.dataset.trBound === "1") return;
      el.dataset.trBound = "1";

      const rect = el.getBoundingClientRect();
      const inViewport = rect.top < window.innerHeight + 120 && rect.bottom > -120;

      if (inViewport) {
        el.style.setProperty("--tr-delay", `${(batchIndex % 3) * 30}ms`);
        batchIndex += 1;
        el.classList.add("tr-text-pending");
        window.requestAnimationFrame(() => reveal(el));
      } else {
        el.style.setProperty("--tr-delay", `${(batchIndex % 4) * 35}ms`);
        batchIndex += 1;
        el.classList.add("tr-text-pending");
        observer.observe(el);
      }
    });
  };

  registerElements();

  const mutationObserver = new MutationObserver(() => {
    registerElements();
  });

  mutationObserver.observe(document.body, {
    childList: true,
    subtree: true,
  });
}
