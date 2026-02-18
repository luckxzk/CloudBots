// CLOUD BOTS — JS puro
// Regras importantes:
// - Botão "Sign In" não existe (substituído por Discord premium).
// - Qualquer ação de contato/suporte/comprar/discord deve levar ao Discord.
// - Scroll suave + animações de entrada.

const DISCORD_INVITE = "https://discord.gg/pFDkFBrcnY";

// Ano no footer
document.getElementById("year").textContent = new Date().getFullYear();

// Mobile menu
const navToggle = document.getElementById("navToggle");
const navLinks = document.getElementById("navLinks");

navToggle?.addEventListener("click", () => {
  const open = navLinks.classList.toggle("is-open");
  navToggle.setAttribute("aria-expanded", String(open));
});

// Fecha menu ao clicar em link (mobile)
navLinks?.addEventListener("click", (e) => {
  const a = e.target.closest("a");
  if (!a) return;

  // Se for âncora interna (#planos, #comandos), deixa scroll e fecha menu
  if (a.getAttribute("href")?.startsWith("#")) {
    navLinks.classList.remove("is-open");
    navToggle.setAttribute("aria-expanded", "false");
    return;
  }

  // Se for discord, também fecha
  navLinks.classList.remove("is-open");
  navToggle.setAttribute("aria-expanded", "false");
});

// Reveal on scroll (IntersectionObserver)
const revealEls = document.querySelectorAll(".reveal");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        io.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.12 }
);

revealEls.forEach((el) => io.observe(el));

// Garantia: qualquer elemento marcado como "js-discord" abre o Discord
document.querySelectorAll(".js-discord").forEach((el) => {
  el.addEventListener("click", () => {

  });
});


function goDiscord() {
  window.open(DISCORD_INVITE, "_blank", "noopener,noreferrer");
}

document.querySelectorAll("[data-discord]").forEach((card) => {
  card.addEventListener("click", (e) => {
  
    const a = e.target.closest("a");
    if (a) return;
    goDiscord();
  });


  card.setAttribute("tabindex", "0");
  card.setAttribute("role", "link");
  card.setAttribute("aria-label", "Abrir Discord do Cloud Bots");
  card.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      goDiscord();
    }
  });
});


const navHeight = document.querySelector(".nav-wrap")?.offsetHeight || 72;
document.querySelectorAll('a[href^="#"]').forEach((a) => {
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    if (!id || id === "#") return;

    const target = document.querySelector(id);
    if (!target) return;

    e.preventDefault();
    const y = target.getBoundingClientRect().top + window.scrollY - (navHeight + 10);

    window.scrollTo({ top: y, behavior: "smooth" });

    // fecha menu mobile caso esteja aberto
    navLinks.classList.remove("is-open");
    navToggle?.setAttribute("aria-expanded", "false");
  });
});
