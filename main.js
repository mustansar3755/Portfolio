const d = portfolioData;
const $ = (s) => document.querySelector(s);
const list = (arr, fn) => arr.map(fn).join("");

// Image na milay to placeholder dikhao
function fallback(img, label) {
  img.onerror = () => {
    img.onerror = null;
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="400" height="300"><rect width="100%" height="100%" fill="#394070"/><text x="50%" y="50%" fill="#fff" font-size="28" text-anchor="middle">${label}</text></svg>`;
    img.src = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(svg);
  };
}

document.title = d.name + " | Portfolio";
document.querySelectorAll("[data-name]").forEach((el) => (el.textContent = d.name));
$("#tagline").textContent = d.tagline;
$("#aboutText").textContent = d.about;
fallback($("#profile"), "Profile photo");
$("#profile").src = d.profileImage;
$("#profile").alt = d.name;
$("#roles").innerHTML = list(d.roles, (r) => `<li>${r}</li>`);
$("#skills").innerHTML = list(d.skills, (s) => `<li>${s}</li>`);
$("#info").innerHTML = list(Object.entries(d.info).filter(([, v]) => v), ([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`);

const rows = (arr) => list(arr, (x) => `
  <div class="row">
    <div><h3>${x.title}</h3><p class="muted">${x.place}</p></div>
    <p>${x.year}${x.link ? ` <a href="${x.link}" target="_blank" rel="noopener">View certificate</a>` : ""}</p>
  </div>`);
$("#eduList").innerHTML = rows(d.education);
$("#certList").innerHTML = rows(d.certificates);
if (!d.education.length) $("#education").hidden = true;
if (!d.certificates.length) $("#certificates").hidden = true;

$("#links").innerHTML = list(Object.entries(d.links).filter(([, url]) => url),
  ([name, url]) => `<a href="${url}" target="_blank" rel="noopener">${name}</a>`);

const animate = window.gsap && !matchMedia("(prefers-reduced-motion: reduce)").matches;

function showProjects(category) {
  const items = d.projects.filter((p) => category === "All" || p.category === category);
  $("#projects").innerHTML = list(items, (p) => `
    <article class="card">
      <div class="thumb"><img src="${p.image}" alt="${p.title}"></div>
      <div class="body">
        <h3>${p.title}</h3>
        <p class="muted">${p.text}</p>
        ${p.link ? `<a href="${p.link}" target="_blank" rel="noopener">View project</a>` : ""}
      </div>
    </article>`);
  document.querySelectorAll(".card img").forEach((img) => {
    fallback(img, "Project image");
    img.src = img.getAttribute("src");
  });
  if (animate) gsap.from(".card", { opacity: 0, scale: 0.92, duration: 0.4, stagger: 0.08 });
  if (window.ScrollTrigger) ScrollTrigger.refresh();
}

["All", ...new Set(d.projects.map((p) => p.category))].forEach((c, i) => {
  const b = document.createElement("button");
  b.textContent = c;
  if (i === 0) b.className = "active";
  b.onclick = () => {
    document.querySelectorAll("#filters button").forEach((x) => x.classList.toggle("active", x === b));
    showProjects(c);
  };
  $("#filters").appendChild(b);
});
showProjects("All");

if (animate) {
  gsap.registerPlugin(ScrollTrigger);
  gsap.timeline()
    .from("h1", { y: 40, opacity: 0, duration: 0.7 })
    .from("#roles li", { x: -20, opacity: 0, stagger: 0.12 }, "-=0.3")
    .from(".frame", { scale: 0.85, opacity: 0, duration: 0.6 }, "-=0.5")
    .from(".frame i", { scale: 0, stagger: 0.08, ease: "back.out(3)" });
  gsap.utils.toArray("main h2").forEach((h) =>
    gsap.from(h, { x: -40, opacity: 0, duration: 0.6, scrollTrigger: { trigger: h, start: "top 85%" } }));
}
