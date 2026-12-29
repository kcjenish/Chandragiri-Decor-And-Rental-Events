const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector("#nav");
toggle.addEventListener("click", () => {
  const open = nav.classList.toggle("open");
  toggle.setAttribute("aria-expanded", String(open));
});
nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => nav.classList.remove("open")));
document.querySelector("#year").textContent = new Date().getFullYear();

document.querySelector("#booking-form").addEventListener("submit", (event) => {
  event.preventDefault();
  const data = new FormData(event.currentTarget);
  const details = [
    ["Name", data.get("name")],
    ["Customer phone", data.get("phone")],
    ["Service", data.get("event")],
    ["Event date", data.get("date") || "Not specified"],
    ["Venue / location", data.get("location") || "Not specified"],
    ["Approx. guests", data.get("guests") || "Not specified"],
    ["Budget", data.get("budget") || "Not specified"],
    ["Details / theme", data.get("message") || "Not specified"]
  ];
  const message = "Namaste Chandragiri Decor and Events Rental! I would like to enquire / book your service.\n\n" +
    details.map(([label, value]) => `${label}: ${value}`).join("\n");
  const url = "https://wa.me/9779860672122?text=" + encodeURIComponent(message);
  window.open(url, "_blank", "noopener");
});