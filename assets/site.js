// Heavi Service Co. — small bits of behavior for the landing page.

// ---------------------------------------------------------------
// SIGN-UP FORM SETUP
// Paste your form endpoint between the quotes below to start
// collecting emails (e.g. a Formspree URL like
// "https://formspree.io/f/abcdwxyz"). Until then, the form
// opens the visitor's email app addressed to LIST_EMAIL.
// ---------------------------------------------------------------
const FORM_ENDPOINT = "";
const LIST_EMAIL = "hello@heaviserviceco.com";

document.getElementById("yr").textContent = new Date().getFullYear();

// Tap a shirt on a phone to flip it (hover does it on desktop).
document.querySelectorAll(".tee").forEach((tee) => {
  tee.addEventListener("click", () => tee.classList.toggle("flipped"));
  tee.addEventListener("keydown", (e) => {
    if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tee.classList.toggle("flipped"); }
  });
});

// Fade sections in as you scroll to them.
const revealTargets = document.querySelectorAll(
  ".manifesto h2, .who > div, .section-head, .foreman-art, .foreman-copy, .tee, .bin figure, .ro-sheet, .list-inner"
);
if ("IntersectionObserver" in window) {
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
    });
  }, { threshold: 0.12 });
  revealTargets.forEach((el, i) => {
    el.classList.add("reveal");
    el.style.transitionDelay = (i % 4) * 70 + "ms";
    io.observe(el);
  });
}

// Sign-up form.
const form = document.getElementById("signup");
const msg = document.getElementById("form-msg");
form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const email = form.email.value.trim();
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    msg.textContent = "That email's got a loose bolt. Try again?";
    return;
  }
  if (!FORM_ENDPOINT) {
    const subject = encodeURIComponent("Put me on the Heavi Service Co. list");
    const body = encodeURIComponent("Sign me up for Drop 01: " + email);
    window.location.href = `mailto:${LIST_EMAIL}?subject=${subject}&body=${body}`;
    msg.textContent = "Opening your email app. Hit send and you're on the list.";
    return;
  }
  msg.textContent = "Torquing to spec…";
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ email }),
    });
    if (!res.ok) throw new Error(res.status);
    form.reset();
    msg.textContent = "You're on the list. We'll holler when it drops.";
  } catch {
    msg.textContent = "Something slipped a gear. Try again in a sec.";
  }
});
