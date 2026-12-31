// Bilingual content (EN default, FR). Missing keys fall back to the English in the HTML.
const FR = {
  "nav.projects": "Projets", "nav.experience": "Expérience", "nav.skills": "Compétences", "nav.contact": "Contact",
  "hero.eyebrow": "Développeuse d'applications web et mobiles",
  "hero.lead": "Je développe des applications mobiles avec React Native, Android et iOS, et des applications web avec Laravel et React. Plus de 8 ans d'expérience en TI au Maroc et aux Émirats arabes unis. Bientôt au Manitoba.",
  "hero.cta1": "Voir mes projets", "hero.cta2": "Télécharger mon CV",
  "hero.l1": "Arabe : langue maternelle", "hero.l2": "Français : TCF Canada B2 / B1", "hero.l3": "Anglais : niveau de travail",
  "projects.title": "Projets",
  "projects.p1": "Une liste d'étapes mobile, utilisable hors ligne, pour les nouveaux arrivants au Manitoba, en anglais, français et arabe. Elle suit les étapes avant et après l'arrivée, avec échéances et progression.",
  "projects.code": "Code sur GitHub", "projects.soon": "En cours",
  "projects.p2title": "Stock Desk",
  "projects.p2": "Une application web bilingue pour commerces et bureaux : stock, fournisseurs et livraisons, avec alertes de réapprovisionnement et export CSV. Elle s'appuie sur mon expérience en achats.",
  "projects.p3title": "Invoice Desk",
  "projects.p3": "Une application de bureau pour travailleurs autonomes et petites entreprises du Manitoba : factures bilingues avec TPS et TVD, conservées hors ligne et exportées en PDF.",
  "projects.p4title": "Field Desk",
  "projects.p4": "Un outil de reportage pour une salle de rédaction : le journaliste écrit depuis son téléphone et joint photos et vidéos, la rédaction révise, demande des changements, approuve et publie. Démonstration avec des données fictives.",
  "projects.p5title": "Pulse Desk",
  "projects.p5": "Un tableau de bord pour téléphone destiné aux responsables de rédaction : lecteurs en direct et approbation des alertes de dernière heure, avec des règles plus strictes hors des heures de bureau. Démonstration avec des données simulées.",
  "exp.title": "Expérience",
  "exp.d0": "Mars 2024 – aujourd'hui", "exp.t0": "Préparation à l'immigration et perfectionnement professionnel",
  "exp.d1": "Août 2022 – janv. 2024", "exp.t1": "Programmeuse d'applications mobiles · Fhamtouna Media, Mohammedia",
  "exp.b1": "Amélioration de la stabilité des applications de 15 % grâce à un débogage ciblé. Mise en place de tests automatisés et participation aux choix d'architecture.",
  "exp.d2": "Janv. 2015 – mars 2021", "exp.t2": "Technicienne informatique et développeuse web · Rawaat Elemran General Contracting, Abu Dhabi",
  "exp.b2": "Gestion et maintenance des systèmes informatiques, mise en place de nouveaux systèmes et recommandations d'amélioration.",
  "exp.d3": "Mai 2012 – janv. 2015", "exp.t3": "Technicienne informatique et développeuse web · Siadah Business Center, Abu Dhabi",
  "exp.b3": "Analyse des besoins et développement de programmes, tests de pré-production et formation des utilisateurs.",
  "edu.title": "Formation",
  "edu.e1": "Licence professionnelle en ingénierie des applications mobiles, Université Hassan 1er, 2022 (évaluée par WES)",
  "edu.e2": "Diplôme de technicienne spécialisée en développement informatique, 2007 (évalué par WES)",
  "skills.title": "Compétences", "skills.db": "Bases de données", "skills.tools": "Outils et cloud", "skills.design": "UX web et mobile, conception graphique",
  "contact.title": "Contact", "contact.lead": "Ouverte aux postes de développeuse web et mobile au Manitoba.", "contact.mail": "M'écrire"
};
const EN = {};
document.querySelectorAll("[data-i18n]").forEach(el => { EN[el.dataset.i18n] = el.textContent; });

function setLang(lang) {
  const dict = lang === "fr" ? FR : EN;
  document.querySelectorAll("[data-i18n]").forEach(el => {
    const v = dict[el.dataset.i18n];
    if (v) el.textContent = v;
  });
  document.documentElement.lang = lang;
  document.getElementById("langToggle").textContent = lang === "fr" ? "EN" : "FR";
  const cv = document.getElementById("cvLink");
  if (cv) cv.setAttribute("href", lang === "fr" ? "assets/Hind_Bakal_CV_FR.pdf" : "assets/Hind_Bakal_CV_EN.pdf");
  try { localStorage.setItem("lang", lang); } catch (e) {}
}

const saved = (() => { try { return localStorage.getItem("lang"); } catch (e) { return null; } })();
const start = saved || ((navigator.language || "en").toLowerCase().startsWith("fr") ? "fr" : "en");
setLang(start);
document.getElementById("langToggle").addEventListener("click", () => {
  setLang(document.documentElement.lang === "fr" ? "en" : "fr");
});
