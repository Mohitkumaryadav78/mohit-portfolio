
const $ = id => document.getElementById(id);

$("year").textContent = new Date().getFullYear();

// Dark and light mode
$("themeBtn").onclick = () => {
  document.body.classList.toggle("light");
  localStorage.setItem(
    "theme",
    document.body.classList.contains("light") ? "light" : "dark"
  );
};

if (localStorage.getItem("theme") === "light") {
  document.body.classList.add("light");
}

// Mobile menu
$("menuBtn").onclick = () => {
  $("nav").classList.toggle("open");
};

document.querySelectorAll("nav a").forEach(link => {
  link.onclick = () => $("nav").classList.remove("open");
});

// Skill progress animation
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.width = entry.target.dataset.level + "%";
      observer.unobserve(entry.target);
    }
  });
});

document.querySelectorAll("[data-level]").forEach(bar => {
  observer.observe(bar);
});

// Contact form
$("contactForm").onsubmit = e => {
  e.preventDefault();

  const data = new FormData(e.target);
  const subject = encodeURIComponent(data.get("subject"));
  const body = encodeURIComponent(
    `Name: ${data.get("name")}\nEmail: ${data.get("email")}\n\n${data.get("message")}`
  );

  location.href =
    `mailto:mohityadav787843@gmail.com?subject=${subject}&body=${body}`;
};

// Chat assistant
const messages = $("messages");
const history = [];

function addMessage(text, type) {
  const p = document.createElement("p");
  p.className = type;
  p.textContent = text;
  messages.appendChild(p);
  messages.scrollTop = messages.scrollHeight;
}

$("chatForm").onsubmit = async e => {
  e.preventDefault();

  const question = $("question").value.trim();
  if (!question) return;

  addMessage(question, "user");
  history.push({ role: "user", content: question });
  $("question").value = "";

  try {
    // Replace with your deployed backend URL.
    const API_BASE = "";

    if (!API_BASE) throw new Error("AI backend is not connected");

    const response = await fetch(`${API_BASE}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages: history.slice(-12) })
    });

    if (!response.ok) throw new Error("AI service error");

    const data = await response.json();
    addMessage(data.answer, "bot");
    history.push({ role: "assistant", content: data.answer });

  } catch (error) {
    addMessage(
      "AI backend is not connected yet. Please complete the backend setup to enable live answers.",
      "bot"
    );
  }
};

// Animated background
const canvas = $("particles");
const ctx = canvas.getContext("2d");
let points = [];

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;

  points = Array.from({ length: 55 }, () => ({
    x: Math.random() * canvas.width,
    y: Math.random() * canvas.height,
    vx: (Math.random() - .5) * .5,
    vy: (Math.random() - .5) * .5
  }));
}

function animate() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  points.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;

    if (p.x < 0 || p.x > canvas.width) p.vx *= -1;
    if (p.y < 0 || p.y > canvas.height) p.vy *= -1;

    ctx.fillStyle = "#36b9ff";
    ctx.fillRect(p.x, p.y, 2, 2);
  });

  requestAnimationFrame(animate);
}

resize();
window.addEventListener("resize", resize);
animate();

// Back to top
window.onscroll = () => {
  $("topBtn").style.display =
    window.scrollY > 400 ? "block" : "none";
};

$("topBtn").onclick = () => {
  window.scrollTo({ top: 0, behavior: "smooth" });
};

// Custom cursor effect on desktop
if (matchMedia("(hover:hover) and (pointer:fine)").matches) {
  const cursor = document.createElement("div");
  cursor.className = "custom-cursor";
  document.body.appendChild(cursor);

  document.addEventListener("mousemove", e => {
    cursor.style.left = e.clientX + "px";
    cursor.style.top = e.clientY + "px";
  });
}
