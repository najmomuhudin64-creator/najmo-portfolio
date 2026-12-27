const EMAIL = ""; // put your email between the quotes
const $ = s => document.querySelector(s);
const menu = $("#menu"), links = $("#links"), root = document.documentElement;

function setMenu(open) {
  links.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", open);
}
menu.onclick = () => setMenu(!links.classList.contains("open"));
links.onclick = () => setMenu(false);

let saved;
try { saved = localStorage.getItem("theme"); } catch {}
root.classList.toggle("dark", saved ? saved === "dark" : matchMedia("(prefers-color-scheme: dark)").matches);
$("#theme").onclick = () => {
  const dark = root.classList.toggle("dark");
  try { localStorage.setItem("theme", dark ? "dark" : "light"); } catch {}
};

document.querySelectorAll(".view").forEach(button => button.onclick = () => {
  const card = button.closest(".project"), d = $("#dialog");
  d.querySelector("h3").textContent = card.querySelector("h3").textContent;
  d.querySelector("p").textContent = card.querySelector("p").textContent;
  d.querySelector(".tech").textContent = card.querySelector(".tech").textContent;
  d.showModal();
});

$("#form").onsubmit = e => {
  e.preventDefault();
  const form = e.target, status = $("#status");
  const fields = [...form.querySelectorAll("input, textarea")];
  fields.forEach(f => f.setAttribute("aria-invalid", !f.checkValidity() || f.value.trim().length < f.minLength));
  const bad = fields.find(f => f.getAttribute("aria-invalid") === "true");
  if (bad) {
    status.textContent = "Please check the " + bad.name + " field.";
    return bad.focus();
  }
  if (!EMAIL) {
    status.textContent = "The form is valid, but no email address has been set up yet.";
    return;
  }
  const { name, email, message } = Object.fromEntries(new FormData(form));
  location.href = `mailto:${EMAIL}?subject=${encodeURIComponent("Portfolio message from " + name)}&body=${encodeURIComponent(message + "\n\n" + email)}`;
  status.textContent = "Press send in your email app to deliver the message.";
};
$("#year").textContent = new Date().getFullYear();