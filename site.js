const $ = (selector) => document.querySelector(selector);
const arrow =
  '<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M5 19 19 5M6 5h13v13"/></svg>';
function element(tag, parent, text, className = "") {
  const el = document.createElement(tag);
  el.textContent = text;
  el.className = className;
  parent.append(el);
  return el;
}
function links(parent, items, style) {
  parent.replaceChildren();
  for (const [name, url] of Object.entries(items)) {
    const a = element("a", parent, name, style);
    a.href = url;
    a.target = "_blank";
    a.rel = "noopener";
    a.insertAdjacentHTML("beforeend", arrow);
  }
}
document.title = profile.name + " | " + profile.role;
document
  .querySelectorAll("[data-key]")
  .forEach((el) => (el.textContent = profile[el.dataset.key]));
$(".email").href = "mailto:" + profile.email;
$(".email").insertAdjacentHTML("beforeend", arrow);
$(".resume").href = profile.resume;
$(".external").innerHTML = arrow;
profile.skills.forEach((skill) => element("span", $(".skills"), skill));
links($(".social"), profile.socials);

const dialog = $("dialog");
const video = $("video");
function preview(project) {
  $("#projectTitle").textContent = project.title;
  $(".info").textContent =
    project.categories.join(" + ") + " / " + project.type;
  $("dialog p").textContent = project.contribution;
  links($("dialog .actions"), project.links, "btn");
  video.poster = "Assets/" + project.media + ".jpg";
  video.src = "Assets/" + project.media + ".mp4";
  dialog.showModal();
  if (!matchMedia("(prefers-reduced-motion: reduce)").matches)
    video.play().catch(() => {});
}
$(".close").onclick = () => dialog.close();
dialog.onclick = (e) => {
  if (e.target === dialog && !dialog.matches(":hover")) dialog.close();
};
dialog.onclose = () => {
  video.pause();
  video.removeAttribute("src");
  video.load();
};

function render(filter) {
  $(".grid").replaceChildren();
  for (const p of projects) {
    if (filter !== "All" && !p.categories.includes(filter)) continue;
    const card = element("button", $(".grid"), "", "card");
    card.setAttribute("aria-haspopup", "dialog");
    const cover = element("span", card, "", "cover");
    const image = element("img", cover, "");
    image.alt = "";
    image.loading = "lazy";
    image.src = "Assets/" + p.media + ".jpg";
    element("span", cover, "", "play");
    element("span", card, p.categories.join(" + "), "label");
    element("span", card, p.title, "title").insertAdjacentHTML(
      "beforeend",
      arrow,
    );
    element("span", card, p.contribution, "summary");
    card.onclick = () => preview(p);
  }
}
for (const name of ["All", ...new Set(projects.flatMap((p) => p.categories))]) {
  const button = element("button", $(".filters"), name);
  button.setAttribute("aria-pressed", name === "All");
  button.onclick = () => {
    for (const b of $(".filters").children)
      b.setAttribute("aria-pressed", b === button);
    render(name);
  };
}
render("All");
function menu(open) {
  $(".toggle").setAttribute("aria-expanded", open);
  $("nav").classList.toggle("open", open);
}
$(".toggle").onclick = () => {
  const open = !$("nav").classList.contains("open");
  menu(open);
  if (open) $("nav a").focus({ preventScroll: true });
};
document.addEventListener("click", (e) => {
  if (!e.target.closest(".toggle")) menu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && $("nav").classList.contains("open")) {
    menu(false);
    $(".toggle").focus();
  }
});
function active() {
  for (const a of $("nav").children)
    a.classList.toggle("active", a.hash === (location.hash || "#home"));
}
window.addEventListener("hashchange", active);
active();
