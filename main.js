const EMAIL = "bsse1622@iit.du.ac.bd";

document.getElementById("year").textContent = new Date().getFullYear();

// Nav border on scroll + active link
const nav = document.querySelector(".nav");
const links = [...document.querySelectorAll(".nav nav a")];
addEventListener("scroll", () => nav.classList.toggle("scrolled", scrollY > 10), { passive: true });
const spy = new IntersectionObserver((entries) => {
  entries.forEach((e) => {
    if (e.isIntersecting) links.forEach((a) => a.classList.toggle("active", a.hash === "#" + e.target.id));
  });
}, { rootMargin: "-45% 0px -50% 0px" });
document.querySelectorAll("section[id]").forEach((s) => spy.observe(s));

// Reveal on scroll
const revealer = new IntersectionObserver((entries) => {
  entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); revealer.unobserve(e.target); } });
}, { threshold: 0.12 });
document.querySelectorAll(".title, .about, .bento, .card, .award, .journey > div, .contact-grid > *").forEach((el) => {
  el.classList.add("reveal");
  revealer.observe(el);
});

// Stack card spotlight follows the cursor
document.querySelectorAll(".bento").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const r = card.getBoundingClientRect();
    card.style.setProperty("--x", `${e.clientX - r.left}px`);
    card.style.setProperty("--y", `${e.clientY - r.top}px`);
  });
});

// Stat counters
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
document.querySelectorAll("[data-count]").forEach((el) => {
  const target = parseFloat(el.dataset.count), dec = +(el.dataset.dec || 0);
  if (reduce) return (el.textContent = target.toFixed(dec));
  const start = performance.now();
  const tick = (t) => {
    const p = Math.min((t - start) / 1400, 1);
    el.textContent = (target * (1 - Math.pow(1 - p, 3))).toFixed(dec);
    if (p < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
});

// Copy email
const copyBtn = document.getElementById("copy");
copyBtn.addEventListener("click", async () => {
  try { await navigator.clipboard.writeText(EMAIL); copyBtn.textContent = "Copied ✓"; }
  catch { copyBtn.textContent = "Copy failed"; }
  setTimeout(() => (copyBtn.textContent = "Copy"), 1800);
});

// Contact form -> opens visitor's mail app (no backend)
// shortcut: mailto needs a mail client on the visitor's device; swap for Formspree/Web3Forms if you want in-page sending.
const form = document.getElementById("contact-form");
const status = form.querySelector(".form-status");
const count = document.getElementById("count");
form.message.addEventListener("input", () => (count.textContent = `${form.message.value.length}/1000`));
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.name.value.trim(), email = form.email.value.trim(), msg = form.message.value.trim();
  if (!name || !msg || !form.email.checkValidity() || !email) {
    status.className = "form-status err";
    status.textContent = "Please fill in your name, a valid email and a message.";
    return;
  }
  const subject = `Portfolio inquiry from ${name}`;
  const body = `${msg}\n\n— ${name} (${email})`;
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  status.className = "form-status";
  status.textContent = "Opening your email app…";
});
