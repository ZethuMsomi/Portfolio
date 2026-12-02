// Builds the data-driven sections.
const el = (tag, cls, text) => {
  const node = document.createElement(tag);
  if (cls) node.className = cls;
  if (text) node.textContent = text;
  return node;
};
const list = (cls, items) => {
  const ul = el("ul", cls);
  items.forEach((i) => ul.append(el("li", "", i)));
  return ul;
};

SKILLS.forEach((group) => {
  const card = el("article", "skill-card");
  card.dataset.group = group.short;
  const icon = el("span", "icon", group.icon);
  icon.setAttribute("aria-hidden", "true");
  card.append(icon, el("h3", "", group.name), list("tags", group.items));
  document.getElementById("skill-groups").append(card);
});

PROJECTS.forEach((p, i) => {
  const card = el("article", `project p${(i % 4) + 1}`);
  const cover = el("div", "cover");
  if (p.image) {
    const img = el("img");
    img.src = p.image; img.alt = `Screenshot of ${p.title}`; img.loading = "lazy";
    cover.append(img);
  } else {
    const mark = el("span", "monogram", p.title.charAt(0));
    mark.setAttribute("aria-hidden", "true");
    cover.append(mark, el("span", "cover-label", "Screenshot coming soon"));
  }
  const body = el("div", "project-body");
  const more = el("details");
  more.append(el("summary", "", "Peek inside"), el("h4", "", "Technology stack"), list("tags", p.stack));
  const links = el("p", "links");
  [["GitHub repository", p.repo], ["Live demo", p.demo]].forEach(([label, url]) => {
    if (url) {
      const a = el("a", "", `${label} ↗`);
      a.href = url; a.target = "_blank"; a.rel = "noopener";
      links.append(a);
    } else links.append(el("span", "pending", `${label}: link to come`));
  });
  more.append(links);
  body.append(el("p", "state", `Status: ${p.status}`), el("h3", "", p.title), el("p", "", p.description), more);
  card.append(cover, body);
  document.getElementById("project-list").append(card);
});

JOURNEY.forEach((column) => {
  const wrap = el("div");
  const ol = el("ol", "timeline");
  column.items.forEach((item) => {
    const li = el("li", "reveal");
    if (item.date) li.append(el("span", "date", item.date));
    if (item.tag) li.append(el("span", "badge", item.tag));
    li.append(el("h4", "", item.title), el("p", "", item.text));
    ol.append(li);
  });
  wrap.append(el("h3", "", column.heading), ol);
  document.getElementById("timeline").append(wrap);
});

document.getElementById("year").textContent = new Date().getFullYear();
