const observer = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.2 }
);

const targets = document.querySelectorAll(
  ".section-head, .snapshot-card, .capability, .stack-card, .highlight, .contact-card, .hero-card"
);

targets.forEach((target) => {
  target.classList.add("reveal");
  observer.observe(target);
});
