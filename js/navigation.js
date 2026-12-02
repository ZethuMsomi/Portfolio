(() => {
  const btn = document.querySelector(".menu-btn");
  const nav = document.getElementById("nav");
  const links = [...nav.querySelectorAll("a")];
  const setOpen = (open) => {
    nav.classList.toggle("open", open);
    btn.setAttribute("aria-expanded", String(open));
    btn.textContent = open ? "Close" : "Menu";
  };
  btn.addEventListener("click", () => setOpen(!nav.classList.contains("open")));
  links.forEach((a) => a.addEventListener("click", () => setOpen(false)));
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && nav.classList.contains("open")) { setOpen(false); btn.focus(); }
  });

  // Highlight the section currently in view.
  const sections = links.map((a) => document.querySelector(a.hash));
  const update = () => {
    let active = 0;
    sections.forEach((s, i) => { if (s.getBoundingClientRect().top <= innerHeight * 0.4) active = i; });
    if (innerHeight + scrollY >= document.body.scrollHeight - 4) active = sections.length - 1;
    links.forEach((a, i) => i === active ? a.setAttribute("aria-current", "true") : a.removeAttribute("aria-current"));
  };
  addEventListener("scroll", update, { passive: true });
  addEventListener("resize", update);
  update();
})();
