// Loaded in <head> so the saved theme applies before the page paints.
(() => {
  const themes = ["soft-bloom", "rose-garden", "lavender-haze"];
  let current = themes[0];
  try {
    const saved = localStorage.getItem("zethu-theme");
    if (themes.includes(saved)) current = saved;
  } catch (e) { /* storage unavailable */ }

  const apply = (name) => {
    document.documentElement.dataset.theme = name;
    document.querySelectorAll("[data-set-theme]").forEach((b) =>
      b.setAttribute("aria-pressed", String(b.dataset.setTheme === name)));
  };
  apply(current);

  document.addEventListener("DOMContentLoaded", () => {
    apply(current);
    document.querySelectorAll("[data-set-theme]").forEach((b) =>
      b.addEventListener("click", () => {
        current = b.dataset.setTheme;
        apply(current);
        try { localStorage.setItem("zethu-theme", current); } catch (e) {}
      }));
  });
})();
