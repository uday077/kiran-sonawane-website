const menu = document.querySelector(".menu");
const nav = document.querySelector("nav");
const links = [...nav.querySelectorAll("a")];
const sections = links.map((link) => document.querySelector(link.hash));

function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu
    .querySelector("use")
    .setAttribute("href", "assets/icons.svg#" + (open ? "x" : "menu"));
}
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
document.addEventListener("click", (e) => {
  if (nav.classList.contains("open") && !menu.contains(e.target))
    setMenu(false);
});
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && nav.classList.contains("open")) {
    setMenu(false);
    menu.focus();
  }
});

function highlightSection() {
  const bottom =
    window.scrollY + window.innerHeight >=
    document.documentElement.scrollHeight - 3;
  const active = bottom
    ? sections.at(-1)
    : sections
        .filter((section) => section.getBoundingClientRect().top <= 120)
        .pop();
  links.forEach((link, index) => {
    const current = sections[index] === active;
    link.classList.toggle("active", current);
    if (current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", highlightSection, { passive: true });
highlightSection();

const modal = document.querySelector("dialog");
function openLinkedProject() {
  const item = document.getElementById(location.hash.slice(1));
  if (item?.matches("details.project")) item.open = true;
}
window.addEventListener("hashchange", openLinkedProject);
openLinkedProject();
document.querySelectorAll(".case-link").forEach((link) => {
  link.onclick = (event) => {
    if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey)
      return;
    event.preventDefault();
    const content = document.getElementById(link.hash.slice(1)).cloneNode(true);
    const heading = document.createElement("h3");
    heading.id = "case-title";
    heading.textContent = content.querySelector("summary").textContent;
    content.querySelector("summary").remove();
    modal.querySelector("div").replaceChildren(heading, ...content.children);
    const source = document.createElement("a");
    source.href = link.hash;
    source.textContent = "See in work experience →";
    source.className = "source";
    source.onclick = () => {
      modal.close();
      document.getElementById(link.hash.slice(1)).open = true;
    };
    modal.querySelector("div").append(source);
    modal.showModal();
    modal.scrollTop = 0;
  };
});
modal.querySelector("button").onclick = () => modal.close();
modal.onclick = (e) => {
  const r = modal.getBoundingClientRect();
  if (
    e.clientX < r.left ||
    e.clientX > r.right ||
    e.clientY < r.top ||
    e.clientY > r.bottom
  )
    modal.close();
};

document.querySelector("form").onsubmit = (e) => {
  e.preventDefault();
  const data = new FormData(e.target);
  const body =
    data.get("message") + "\n\n" + data.get("name") + "\n" + data.get("email");
  location.href =
    document.querySelector(".email").href +
    "?subject=" +
    encodeURIComponent(data.get("subject")) +
    "&body=" +
    encodeURIComponent(body);
};
