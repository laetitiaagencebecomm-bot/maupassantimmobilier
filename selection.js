const el = (id) => document.getElementById(id);
const sheet = el("rebberg"),
  chat = el("chat"),
  feather = el("feather");
function filter() {
  const found =
    el("area").selectedIndex < 2 &&
    el("kind").selectedIndex < 2 &&
    (!el("budget").value || el("budget").valueAsNumber >= 780000);
  el("card").hidden = !found;
  el("count").textContent = found
    ? "1 bien dans la sélection"
    : "Aucun bien dans cette sélection. Essayez un autre secteur ou élargissez votre budget.";
}
el("filters").onsubmit = (e) => {
  e.preventDefault();
  filter();
  location.hash = "biens";
};
el("filters").onreset = () => setTimeout(filter);
el("filters").oninput = filter;
function showSheet(visit = false) {
  sheet.showModal();
  sheet.scrollTop = 0;
  if (visit) el("visit").querySelector("input").focus();
}
el("card").onclick = (e) => {
  e.preventDefault();
  showSheet();
};
sheet.querySelector(".close").onclick = () => sheet.close();
sheet.onclose = () => {
  el("visit").reset();
  el("receipt").textContent = "Démonstration : aucune donnée transmise.";
};
el("visit").onsubmit = (e) => {
  e.preventDefault();
  e.target.reset();
  el("receipt").textContent =
    "Simulation terminée. Démonstration : aucune donnée transmise.";
  el("receipt").scrollIntoView({ block: "nearest" });
};
function toggleChat(open) {
  chat.hidden = !open;
  feather.setAttribute("aria-expanded", open);
  if (open) chat.querySelector("input").focus();
  else feather.focus({ preventScroll: true });
}
feather.onclick = () => toggleChat(chat.hidden);
chat.querySelector(".close").onclick = () => toggleChat(false);
document.addEventListener("keydown", (e) => {
  if (e.key === "Escape" && !chat.hidden) toggleChat(false);
});
chat.querySelectorAll("[data-action]").forEach(
  (button) =>
    (button.onclick = () => {
      toggleChat(false);
      if (button.dataset.action === "visit") showSheet(true);
      else location.hash = button.dataset.action;
    }),
);
el("ask").onsubmit = (e) => {
  e.preventDefault();
  const q = e.target
    .querySelector("input")
    .value.toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
  el("answer").textContent = /visit|dispo|vendu/.test(q)
    ? "Un compromis est signé. Choisissez « Demander une visite » pour simuler une demande de suivi."
    : /prix|budget|combien|cout/.test(q)
      ? "Le prix affiché est de 780 000 €, honoraires à la charge du vendeur."
      : /surface|chambre|terrain|maison/.test(q)
        ? "La demeure du Rebberg offre 270 m², cinq chambres et un terrain de 2 361 m²."
        : /contact|tel|adresse|mail|agence/.test(q)
          ? "44 rue des Carrières, Mulhouse · 07 68 09 68 68 · contact@maupassant-immobilier.com"
          : /estim|vendre/.test(q)
            ? "Choisissez « Estimer mon bien » pour essayer le formulaire en trois étapes."
            : "Je peux vous renseigner sur le prix, les surfaces, les visites ou les coordonnées de l’agence.";
  e.target.reset();
  chat.scrollTop = chat.scrollHeight;
};
const inquiry = el("inquiry"),
  reason = el("reason");
const note = inquiry.querySelector("textarea"),
  receipt = inquiry.querySelector("[role=status]");
const initialMessage = receipt.textContent;
const hints = [
  note.placeholder,
  "Où se trouve votre bien et quand souhaitez-vous le vendre ?",
  "Indiquez la commune, le type de bien et sa surface approximative.",
  "Quels secteurs, quel budget et combien de chambres recherchez-vous ?",
  "Quel est votre budget et quel type d’investissement envisagez-vous ?",
  "Quel bien vous intéresse et quelles sont vos disponibilités ?",
  "Quelle question aimeriez-vous me poser ?",
];
reason.onchange = () => (note.placeholder = hints[reason.selectedIndex]);
inquiry.oninput = () => {
  receipt.textContent = initialMessage;
  note.setCustomValidity("");
};
inquiry.onsubmit = (e) => {
  e.preventDefault();
  if (!note.value.trim()) {
    note.setCustomValidity("Précisez votre demande.");
    note.reportValidity();
    return;
  }
  inquiry.reset();
  reason.onchange();
  receipt.textContent =
    "Simulation terminée. Démonstration : aucune donnée transmise.";
  receipt.focus();
};
const topBars = [...document.querySelectorAll("body > aside, body > header")];
const sizeHero = () =>
  document.documentElement.style.setProperty(
    "--top",
    topBars.reduce(
      (height, bar) => height + bar.getBoundingClientRect().height,
      0,
    ) + "px",
  );
sizeHero();
const watchBars = new ResizeObserver(sizeHero);
topBars.forEach((bar) => watchBars.observe(bar));
