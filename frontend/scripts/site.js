const byId = (id) => document.getElementById(id);
const dialog = byId("detail");
const carousel = byId("credential-list");
const create = (tag, text, className) => {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
};

function showDetail(title, description, meta, links, preview, previewAlt) {
  const heading = create("h2", title);
  heading.id = "detail-title";
  const body = byId("detail-body");
  body.replaceChildren(heading, create("p", description), create("p", meta));
  if (preview) {
    const image = create("img");
    image.src = preview;
    image.alt = previewAlt || "Certificate for " + title;
    body.append(image);
  }
  const actions = create("div", "", "detail-links");
  for (const [label, href] of links) {
    if (!href) continue;
    const link = create("a", label);
    link.href = href;
    link.target = "_blank";
    link.rel = "noopener noreferrer";
    actions.append(link);
  }
  if (actions.childElementCount) body.append(actions);
  dialog.showModal();
}
function showProject(project) {
  const asset = projectPreviews[project.name];
  const demo = asset.demo === undefined ? project.demo : asset.demo;
  const repo = asset.repo === undefined ? project.repo : asset.repo;
  const meta = [project.stack, project.status].filter(Boolean).join(" · ");
  showDetail(project.name, project.description, meta, [
    ["Live demo", demo], ["GitHub repository", repo]
  ], asset.src, (asset.concept ? "Illustrated concept for " : "Project preview for ") + project.name);
  const image = byId("detail-body").querySelector("img");
  if (asset.concept && image) image.after(create("small", "Illustrative preview", "preview-caption"));
  if (!demo || !repo) {
    const unavailable = [!demo && "Live demo", !repo && "Public repository"].filter(Boolean);
    byId("detail-body").append(create("small", unavailable.join(" and ") + " unavailable", "preview-caption"));
  }
}
byId("close").addEventListener("click", () => dialog.close());
function closeOnBackdrop(modal) {
  modal.addEventListener("click", (event) => {
    if (event.target !== modal) return;
    const box = modal.getBoundingClientRect();
    if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) modal.close();
  });
}
closeOnBackdrop(dialog);
function setMenu(open) {
  byId("menu-toggle").setAttribute("aria-expanded", open);
  byId("menu-links").hidden = !open;
  byId("menu-label").textContent = open ? "CLOSE" : "MENU";
}
byId("menu-toggle").addEventListener("click", (event) => setMenu(event.currentTarget.getAttribute("aria-expanded") === "false"));
byId("menu-links").addEventListener("click", (event) => {
  if (event.target.closest("a")) setMenu(false);
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && !byId("menu-links").hidden) {
    setMenu(false);
    byId("menu-toggle").focus();
  }
});
document.querySelectorAll("[data-project]").forEach((button) => {
  button.addEventListener("click", () => showProject(projects.find(({name}) => name === button.dataset.project)));
});

function projectButton(project, featured = false) {
  const button = create("button", "", featured ? "project" : "");
  const title = create("strong", project.name);
  if (featured) {
    const visual = create("div", "", "project-art");
    const image = create("img", "", "cover");
    image.src = projectPreviews[project.name].src;
    image.alt = "";
    image.loading = "lazy";
    visual.append(image);
    const copy = create("div", "", "project-copy");
    copy.append(title, create("span", project.status || project.category));
    button.append(visual, copy);
  } else {
    button.append(title, create("span", project.status || project.category));
  }
  button.addEventListener("click", () => showProject(project));
  return button;
}
["Vaani","Heuristiq","Vasati","VaultEdge"].map(name => projects.find(project => project.name === name)).forEach((project) => byId("featured").append(projectButton(project, true)));
projects.filter(({ category }) => category === "Algorithms").forEach((project) => byId("experiment-items").append(projectButton(project)));
const category = byId("category");
const roleSections = {
  "Full stack": "Full-stack developer",
  "Backend": "Backend engineer",
  "AI": "AI / ML engineer",
  "Developer tools": "Developer tools engineer",
  "Algorithms": "Algorithms & competitive programming"
};
for (const label of Object.values(roleSections)) category.append(create("option", label));
function renderArchive() {
  const groups = [];
  for (const [key,label] of Object.entries(roleSections)) {
    if (category.selectedIndex && category.value !== label) continue;
    const items = projects.filter(project => project.category === key);
    if (!items.length) continue;
    const section = create("section", "", "role-group");
    const heading = create("h3", label);
    heading.append(create("small", String(items.length)));
    const grid = create("div", "", "project-grid");
    grid.append(...items.map(project => projectButton(project, true)));
    section.append(heading,grid);
    groups.push(section);
  }
  byId("archive-items").replaceChildren(...groups);
}
category.addEventListener("change", renderArchive);
renderArchive();

function certificateCard(item) {
  const button = create("button", "", "project certificate-card");
  const visual = create("div", "", "project-art");
  const image = create("img", "", "certificate-art");
  image.src = "assets/credentials/" + item.thumbnail;
  image.loading = "lazy";
  image.alt = "";
  visual.append(image);
  const copy = create("div","","certificate-copy");
  copy.append(create("strong", item.name), create("small", item.issuer));
  button.append(visual, copy);
  button.onclick = () => showDetail(item.name, item.issuer, item.detail,
    [["Open credential", "assets/credentials/" + item.file]], "assets/credentials/" + item.preview);
  return button;
}
const featuredCredentials = ["summer-analytics.png", "conversational-analytics.pdf", "coding-blocks.webp"];
for (const file of featuredCredentials) {
  const item = credentials.find(credential => credential.file === file);
  if (item) byId("featured-credentials").append(certificateCard(item));
}
byId("credential-count").textContent = credentials.length + " credentials";
for (const group of new Set(credentials.map(item => item.group))) {
  const items = credentials.filter(item => item.group === group);
  const section = create("details", "", "cert-section");
  section.open = carousel.childElementCount === 0;
  const summary = create("summary",group);
  summary.append(create("small", String(items.length)));
  const grid = create("div","","project-grid");
  grid.append(...items.map(certificateCard));
  section.append(summary,grid); carousel.append(section);
}

const india = new Intl.DateTimeFormat("en", { hour:"numeric", minute:"2-digit", timeZone:"Asia/Kolkata" });
const local = new Intl.DateTimeFormat("en", { hour:"numeric", minute:"2-digit", timeZoneName:"short" });
function updateClock() {
  const now = new Date();
  byId("india-time").textContent = india.format(now) + " in India";
  byId("local-time").textContent = "Your local time is " + local.format(now);
}
updateClock();
setInterval(updateClock, 15000);


document.querySelectorAll("[data-library]").forEach(button => {
  const library = byId(button.dataset.library);
  closeOnBackdrop(library);
  button.setAttribute("aria-haspopup", "dialog");
  button.setAttribute("aria-controls", library.id);
  button.onclick = () => {
    library.showModal();
    (library.querySelector(".library-body") || library).scrollTop = 0;
  };
});
