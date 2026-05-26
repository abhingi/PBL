const qa = [
  { keys: ["architecture", "stack", "tech"], text: "Architecture uses MVC with Node.js + Express backend, EJS/JS frontend, JWT + cookies authentication, MongoDB/Mongoose, and Multer for image uploads." },
  { keys: ["completed", "done", "progress"], text: "Around 95% is completed. Finished modules include authentication, blog CRUD, comments, image uploads, profile management, responsive UI, and fitness module integration." },
  { keys: ["pending", "left", "in progress"], text: "Pending tasks: deployment (Render/Vercel), security optimization, final UI polish, and final performance testing/bug fixes." },
  { keys: ["deliverables", "outcome"], text: "Core deliverables: secure auth system, CRUD blogging engine, comment management, image upload, profile management, MongoDB integration, responsive frontend." }
];

const log = document.getElementById("chat-log");
const form = document.getElementById("chat-form");
const input = document.getElementById("chat-input");

function addBubble(text, who = "ai") {
  const b = document.createElement("div");
  b.className = `bubble ${who}`;
  b.textContent = text;
  log.appendChild(b);
  log.scrollTop = log.scrollHeight;
}
addBubble("Hi! I am FIT-X-STETICS AI. Ask about architecture, progress, deliverables, or pending tasks.");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const q = input.value.trim();
  if (!q) return;
  addBubble(q, "user");
  input.value = "";

  const lower = q.toLowerCase();
  const found = qa.find((x) => x.keys.some((k) => lower.includes(k)));
  const res = found ? found.text : "This project is a fullstack fitness + blogging platform. Try asking about architecture, progress, pending tasks, or deliverables.";
  setTimeout(() => addBubble(res, "ai"), 280);
});

gsap.from(".site-header", { y: -60, opacity: 0, duration: 1.1, ease: "power3.out" });
gsap.from(".reveal", {
  scrollTrigger: undefined,
  y: 35,
  opacity: 0,
  duration: 0.9,
  stagger: 0.14,
  ease: "power2.out"
});

gsap.to("#meter-fill", { width: "95%", duration: 1.8, delay: 0.4, ease: "power2.inOut" });

const c = document.getElementById("bg-canvas");
const ctx = c.getContext("2d");
let dots = [];
function resize() {
  c.width = innerWidth;
  c.height = innerHeight;
  dots = Array.from({ length: Math.min(120, Math.floor(innerWidth / 14)) }, () => ({
    x: Math.random() * c.width,
    y: Math.random() * c.height,
    vx: (Math.random() - 0.5) * 0.6,
    vy: (Math.random() - 0.5) * 0.6,
    r: Math.random() * 1.7 + 0.4
  }));
}
function tick() {
  ctx.clearRect(0, 0, c.width, c.height);
  dots.forEach((d) => {
    d.x += d.vx; d.y += d.vy;
    if (d.x < 0 || d.x > c.width) d.vx *= -1;
    if (d.y < 0 || d.y > c.height) d.vy *= -1;
    ctx.beginPath(); ctx.arc(d.x, d.y, d.r, 0, Math.PI * 2);
    ctx.fillStyle = "rgba(170,220,255,.55)"; ctx.fill();
  });
  requestAnimationFrame(tick);
}
addEventListener("resize", resize); resize(); tick();
