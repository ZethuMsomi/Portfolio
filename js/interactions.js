(() => {
  // Skill category filters
  const bar = document.getElementById("skill-filters");
  const cards = [...document.querySelectorAll(".skill-card")];
  ["All", ...SKILLS.map((s) => s.short)].forEach((name, i) => {
    const b = el("button", "", name);
    b.type = "button";
    b.setAttribute("aria-pressed", String(i === 0));
    b.addEventListener("click", () => {
      bar.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
      cards.forEach((c) => (c.hidden = name !== "All" && c.dataset.group !== name));
    });
    bar.append(b);
  });

  // Gentle reveal on scroll
  if (matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return;
  const io = new IntersectionObserver((entries) => entries.forEach((e) => {
    if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
  }), { threshold: 0.15 });
  document.querySelectorAll(".reveal").forEach((n) => { n.classList.add("armed"); io.observe(n); });
})();
