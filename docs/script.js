// ===== TEXTOS EM INGLÊS =====
// O texto em português fica direto no index.html.
// Aqui ficam só as traduções (a "chave" é o data-i18n do HTML).
const EN = {
  "role": "Graphic & UX/UI Designer",
  "tagline": "I turn ideas into creative visuals and easy-to-use interfaces.",
  "nav.sobre": "About",
  "nav.experiencia": "Experience",
  "nav.projetos": "Projects",
  "nav.contato": "Contact",
  "title.sobre": "About",
  "title.experiencia": "Experience",
  "title.projetos": "Projects",
  "title.contato": "Contact",
  "about.p1": "I'm a graphic designer who graduated from Anhembi Morumbi University, and I'm currently studying UX/UI Design at EBAC. I design logos, social media content, websites, and interactive, responsive interfaces, always focused on the experience of the people who use them.",
  "about.p2": "I'm also an illustrator, with experience in marketing and administration. I'm communicative and transparent, and I put care into everything I deliver. In my free time, I enjoy watching movies, playing online games, drawing, and reading a good book.",
  "about.tools": "Tools",
  "tag.office": "Microsoft Office",
  "exp1.date": "Sep 2025 — Sep 2026",
  "exp1.title": "Design Intern",
  "exp1.desc": "I created stories, carousels, posts, and announcements for the company's social media and communications, as well as artwork for internal events, projects, and presentations. I also planned content across different media and recorded videos at events.",
  "exp2.title": "Administrative Apprentice",
  "exp2.desc": "I prepared and updated administrative spreadsheets, approved and adjusted employee timesheets, set up and managed the company's electronic equipment, and handled incoming products and deliveries.",
  "exp3.date": "Oct 2021 — Dec 2022",
  "exp3.title": "Administrative Apprentice",
  "exp3.desc": "As a young apprentice through CAMP SBC, I organized spreadsheets with production data, set up the company's iPads, and helped onboard and train new apprentices on the department's platforms.",
  "tag.design": "Graphic design",
  "tag.video": "Video",
  "tag.conteudo": "Content planning",
  "tag.planilhas": "Spreadsheets",
  "tag.rotinas": "Administrative routines",
  "tag.ti": "IT equipment",
  "tag.dados": "Production data",
  "tag.treinamento": "Training",
  "resume": "View full résumé",
  "edu.label": "Education",
  "edu1.date": "Jan 2025 — Dec 2026",
  "edu1.title": "Graphic Design",
  "edu2.date": "Jan 2025 — Present",
  "edu3.title": "Business Administration",
  "proj.jotarte.desc": "Commission page for my illustrations (JOJO_HTML), in Portuguese and English. It shows prices in reais and US dollars, the terms of service, a gallery with an image viewer, and the order form.",
  "proj.jotarte.tech": "HTML • CSS • JavaScript • Illustration",
  "proj2.desc": "Authentication interface built in React with form validation, user feedback, and state management. Focused on user experience and component organization.",
  "proj.jotafolio.desc": "My editorial and corporate design portfolio, in Portuguese and English. It has light and dark modes with a Figma-style grid and six case studies, from internal newsletters and presentations to social media posts and brand identities.",
  "proj.jotafolio.tech": "HTML • CSS • JavaScript • Editorial design",
  "contact.text": "I'm based in Diadema, São Paulo, and open to new opportunities, projects, and collaborations. Want to talk? Just send me a message."
};
const TITLE_EN = "João Oliveira | Graphic & UX/UI Designer";

// Guarda os textos em português que já estão no HTML
const PT = {};
document.querySelectorAll("[data-i18n]").forEach((el) => {
  PT[el.dataset.i18n] = el.textContent;
});
const TITLE_PT = document.title;

// Links que mudam com o idioma (ex.: currículo em PT ou em EN)
const langLinks = document.querySelectorAll("[data-href-en]");
langLinks.forEach((el) => {
  el.dataset.hrefPt = el.getAttribute("href");
});

// ===== BOTÃO PT / EN =====
function setLang(lang) {
  const dict = lang === "en" ? EN : PT;
  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const text = dict[el.dataset.i18n];
    if (text !== undefined) el.textContent = text;
  });
  langLinks.forEach((el) => {
    el.setAttribute("href", lang === "en" ? el.dataset.hrefEn : el.dataset.hrefPt);
  });
  document.title = lang === "en" ? TITLE_EN : TITLE_PT;
  document.documentElement.lang = lang === "en" ? "en" : "pt-BR";
  document.querySelectorAll(".lang button").forEach((btn) => {
    btn.classList.toggle("active", btn.dataset.lang === lang);
  });
  try { localStorage.setItem("lang", lang); } catch (e) { /* ignora */ }
}

document.querySelectorAll(".lang button").forEach((btn) => {
  btn.addEventListener("click", () => setLang(btn.dataset.lang));
});

let savedLang = "pt";
try { savedLang = localStorage.getItem("lang") || "pt"; } catch (e) { /* ignora */ }
setLang(savedLang);

// ===== MENU QUE ACOMPANHA A ROLAGEM =====
const sections = Array.from(document.querySelectorAll("main section"));
const navLinks = Array.from(document.querySelectorAll(".nav a"));

function updateActive() {
  const marker = window.innerHeight * 0.4;
  let current = sections[0].id;
  sections.forEach((section) => {
    if (section.getBoundingClientRect().top <= marker) current = section.id;
  });
  const atBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2;
  if (atBottom) current = sections[sections.length - 1].id;
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === "#" + current);
  });
}

window.addEventListener("scroll", updateActive, { passive: true });
window.addEventListener("resize", updateActive);
updateActive();
