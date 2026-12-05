const byId = (id) => document.getElementById(id);
const root = document.documentElement;
function preference(key) {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
}
function remember(key, value) {
  try {
    localStorage.setItem(key, value);
  } catch {
    
  }
}
let lang = preference("language") === "en" ? 1 : 0;
const t = (key) => copy[key][lang];
const nav = byId("nav");
const menu = byId("menu");
const audio = byId("audio");
audio.volume = 0.25;
const href = (url, label) => '<a href="' + url + '">' + label + "</a>";
const arrow = ' <span aria-hidden="true">↗</span>';

function projectArticle(project) {
  const url = project.demo;
  const image =
    '<img src="assets/' +
    project.repo +
    '.jpg" width="1360" height="850" loading="lazy" alt="' +
    t("screenshot") +
    " " +
    project.name +
    '">';
  return (
    '<article class="project"><div class="shot">' +
    image +
    "</div>" +
    '<p class="meta">' +
    project.category[lang] +
    " / " +
    project.status[lang] +
    "</p><h3>" +
    project.name +
    "</h3>" +
    "<p>" +
    project.description[lang] +
    '</p><p class="stack">' +
    project.stack.join(" · ") +
    "</p>" +
    '<div class="project-links">' +
    (url ? href(url, t("demo") + arrow) : "") +
    href("https://github.com/pixelbarz/" + project.repo, t("source") + arrow) +
    "</div></article>"
  );
}
function updateCurrent() {
  const marker = window.innerHeight * 0.33;
  let active = navigation[0][0];
  for (const [id] of navigation) {
    if (byId(id).getBoundingClientRect().top <= marker) active = id;
  }
  if (
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 3
  )
    active = "contato";
  for (const link of nav.children) {
    if (link.hash === "#" + active)
      link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
function updateTheme() {
  const dark = root.dataset.theme === "dark";
  byId("theme").setAttribute("aria-label", t("dark"));
  byId("theme").setAttribute("aria-pressed", String(dark));
  byId("theme").innerHTML =
    '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6">' +
    (dark
      ? '<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>'
      : '<path d="M20 15a8.7 8.7 0 0 1-11-11 9 9 0 1 0 11 11Z"/>') +
    "</svg>";
  document.querySelector('meta[name="theme-color"]').content = dark
    ? "#1c1c1b"
    : "#faf9f6";
}
function updateSound() {
  byId("sound").textContent = "♫ " + t(audio.paused ? "off" : "on");
  byId("sound").setAttribute("aria-pressed", String(!audio.paused));
}
function render() {
  root.lang = lang ? "en" : "pt-BR";
  document.title =
    "José Braz · PixelBarz — " + (lang ? "Portfolio" : "Portfólio");
  document
    .querySelectorAll("[data-t]")
    .forEach((el) => (el.textContent = t(el.dataset.t)));
  nav.innerHTML = navigation
    .map(([id, key]) => href("#" + id, t(key)))
    .join("");
  nav.setAttribute("aria-label", t("navigation"));
  const hour = new Date().getHours();
  byId("greet").textContent = t(
    hour < 5 || hour >= 18 ? "evening" : hour < 12 ? "morning" : "afternoon",
  );
  byId("lang").innerHTML = lang
    ? "<span>PT /</span> <b>EN</b>"
    : "<b>PT</b> <span>/ EN</span>";
  byId("lang").setAttribute(
    "aria-label",
    lang ? "Mudar para português" : "Switch to English",
  );
  byId("avatar").alt = t("avatar");
  byId("social").innerHTML = contacts
    .slice(0, 2)
    .map((c) =>
      href(
        c.url,
        '<img alt="" src="assets/icons/' +
          c.icon +
          '.svg">' +
          c.label[lang] +
          arrow,
      ),
    )
    .join("");
  byId("channels").innerHTML = contacts
    .map((c) => href(c.url, c.label[lang] + arrow))
    .join("");
  byId("featured").innerHTML = projects
    .slice(0, 2)
    .map(projectArticle)
    .join("");
  byId("others").innerHTML = projects.slice(2).map(projectArticle).join("");
  byId("tools").innerHTML = technologies
    .map(
      ([icon, name]) =>
        '<li><img src="assets/icons/' +
        icon +
        '.svg" alt="" loading="lazy">' +
        name +
        "</li>",
    )
    .join("");
  const dateFormat = new Intl.DateTimeFormat(root.lang, {
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  });
  byId("timeline").innerHTML = journey
    .map(
      (item) =>
        '<li><time datetime="' +
        item.date +
        '">' +
        dateFormat.format(new Date(item.date + "-01T12:00:00Z")) +
        "</time><div><h3>" +
        item.title[lang] +
        "</h3><p>" +
        item.body[lang] +
        "</p></div></li>",
    )
    .join("");
  byId("notes").innerHTML = studies
    .map(
      (item) =>
        '<article class="note"><h3>' +
        item.title[lang] +
        "</h3><p>" +
        item.body[lang] +
        "</p></article>",
    )
    .join("");
  updateTheme();
  updateSound();
  updateCurrent();
}
function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.addEventListener("click", (e) => {
  if (!e.target.hash) return;
  setMenu(false);
  const target = byId(e.target.hash.slice(1));
  target.tabIndex = -1;
  target.focus({ preventScroll: true });
});
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});
nav.addEventListener("keydown", (event) => {
  const links = [...nav.children];
  const legacy = ["inicio", "perfil", "projetos", "contato"];
  let target;
  if (/^[1-4]$/.test(event.key))
    target = links.find(
      (link) => link.hash === "#" + legacy[Number(event.key) - 1],
    );
  if (event.key === "ArrowRight" || event.key === "ArrowLeft")
    target =
      links[
        (links.indexOf(event.target) +
          (event.key === "ArrowRight" ? 1 : -1) +
          links.length) %
          links.length
      ];
  if (target && !event.ctrlKey && !event.altKey && !event.metaKey) {
    event.preventDefault();
    target.focus();
    if (/^[1-4]$/.test(event.key)) target.click();
  }
});
byId("lang").addEventListener("click", () => {
  lang = 1 - lang;
  remember("language", lang ? "en" : "pt");
  render();
});
byId("theme").addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  remember("theme", root.dataset.theme);
  updateTheme();
});
byId("sound").addEventListener("click", async () => {
  try {
    if (audio.paused) await audio.play();
    else audio.pause();
    updateSound();
  } catch {
    byId("sound").textContent = t("unavailable");
  }
});
matchMedia("(max-width:930px)").addEventListener("change", () =>
  setMenu(false),
);
window.addEventListener("scroll", updateCurrent, { passive: true });
byId("year").textContent = new Date().getFullYear();
render();
