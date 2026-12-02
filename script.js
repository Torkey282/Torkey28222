/* =====================================================================
   1. CONFIG — EDIT EVERYTHING HERE (names, photos, captions, messages)
   ===================================================================== */
const CONFIG = {
  friendName: "[Marko0o]", // <- put your friend's name here
  music: "music.mp3", // <- optional; add this file to play music
  signoff: "Made with love, by your friend Minaa.",

  // Photos: change "src" to your own file name (files live in the images folder)
  photos: [
    {
      src: "memory-1.jpg",
      label: "Memory 1",
      caption: "Always with us",
    },
    {
      src: "memory-2.jpg",
      label: "Memory 2",
      caption: "Elf5ama kolha.",
    },
    {
      src: "memory-3.jpg",
      label: "Memory 3",
      caption: "This picture says everything.",
    },
    {
      src: "memory-4.jpg",
      label: "Memory 4",
      caption: "A memory I'll never forget.",
    },
    {
      src: "memory-5.jpg",
      label: "Memory 5",
      caption: "We look so happy here.",
    },
    {
      src: "memory-6.jpg",
      label: "Memory 6",
      caption: "Still laughing about this one.",
    },
  ],

  // Flip cards: "front" is the title, "back" is the message
  cards: [
    { front: "Always there", back: "Thanks for always being there." },
    { front: "Ordinary days", back: "You make ordinary days unforgettable." },
    { front: "Better together", back: "Life is better with you around." },
    { front: "Stupid jokes", back: "Thanks for all the stupid jokes." },
    { front: "Friends", back: "I'm glad we became friends." },
  ],

  // Letter: each item is one paragraph
  letter: [
    "Happy Birthday, my friend!",
    "I may not always say it, but I'm genuinely glad you're part of my life.",
    "Thank you for all the memories, the laughs, the random conversations, and the moments that made ordinary days special.",
    "I hope this year brings you everything you've been wishing for.",
    "And I hope we keep making memories that we'll laugh about years from now.",
    "Happy Birthday, and here's to many more adventures together!",
  ],
};

/* =====================================================================
   2. HELPERS
   ===================================================================== */
const $ = (sel) => document.querySelector(sel);
const reduceMotion = window.matchMedia(
  "(prefers-reduced-motion: reduce)",
).matches;
const ICON =
  '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" aria-hidden="true"><rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="8.5" cy="10.5" r="1.6"/><path d="M21 16l-5-5-8 8"/></svg>';

// Builds a photo box. If the image file is missing, a styled placeholder shows instead.
function makePhoto(src, label) {
  const box = document.createElement("div");
  box.className = "photo";
  const img = new Image();
  img.alt = label;
  img.loading = "lazy";
  img.onerror = () => box.classList.add("missing"); // file not found -> show placeholder
  img.src = src;
  const ph = document.createElement("div");
  ph.className = "ph";
  ph.innerHTML = `${ICON}<span>Add Your Photo Here</span><small>${src.replace("images/", "")}</small>`;
  box.append(img, ph);
  return box;
}

/* =====================================================================
   3. FILL IN CONTENT FROM CONFIG
   ===================================================================== */
document
  .querySelectorAll("[data-name]")
  .forEach((el) => (el.textContent = CONFIG.friendName));
$(".signoff").textContent = CONFIG.signoff;

// Gallery (Polaroids with alternating tilts)
const tilts = [-4, 3, -2, 4, -3, 2];
CONFIG.photos.forEach((p, i) => {
  const btn = document.createElement("button");
  btn.className = "polaroid";
  btn.style.setProperty("--rot", tilts[i % tilts.length] + "deg");
  btn.setAttribute("aria-label", `Open photo: ${p.caption}`);
  btn.append(makePhoto(p.src, p.label));
  const cap = document.createElement("span");
  cap.className = "caption";
  cap.textContent = p.caption;
  btn.append(cap);
  btn.addEventListener("click", () => openLightbox(i));
  $("#polaroids").append(btn);
});

// Flip cards
CONFIG.cards.forEach((c) => {
  const b = document.createElement("button");
  b.className = "flip";
  b.setAttribute("aria-pressed", "false");
  b.innerHTML = `<span class="flip-inner"><span class="face front"></span><span class="face back"></span></span>`;
  b.querySelector(".front").textContent = c.front;
  b.querySelector(".back").textContent = c.back;
  b.addEventListener("click", () => {
    const on = b.classList.toggle("flipped");
    b.setAttribute("aria-pressed", on);
  });
  $("#cards").append(b);
});

// Letter paragraphs
CONFIG.letter.forEach((line) => {
  const p = document.createElement("p");
  p.textContent = line;
  $("#letter").append(p);
});

/* =====================================================================
   4. FLOATING STARS (background canvas)
   ===================================================================== */
const starCanvas = $("#stars"),
  sctx = starCanvas.getContext("2d");
let stars = [];
function sizeStars() {
  starCanvas.width = innerWidth;
  starCanvas.height = innerHeight;
  const count = Math.min(90, Math.floor(innerWidth / 12));
  stars = Array.from({ length: count }, () => ({
    x: Math.random() * innerWidth,
    y: Math.random() * innerHeight,
    r: Math.random() * 1.6 + 0.4,
    v: Math.random() * 0.25 + 0.05,
    t: Math.random() * 6.28,
    c: Math.random() > 0.6 ? "255,179,209" : "253,248,255",
  }));
}
function drawStars() {
  sctx.clearRect(0, 0, starCanvas.width, starCanvas.height);
  stars.forEach((s) => {
    s.t += 0.02;
    s.y -= reduceMotion ? 0 : s.v;
    if (s.y < -5) {
      s.y = innerHeight + 5;
      s.x = Math.random() * innerWidth;
    }
    sctx.fillStyle = `rgba(${s.c},${0.35 + Math.sin(s.t) * 0.3})`; // twinkle
    sctx.beginPath();
    sctx.arc(s.x, s.y, s.r, 0, 6.283);
    sctx.fill();
  });
  requestAnimationFrame(drawStars);
}
addEventListener("resize", sizeStars);
sizeStars();
drawStars();

/* =====================================================================
   5. CONFETTI
   ===================================================================== */
const cCanvas = $("#confetti"),
  cctx = cCanvas.getContext("2d");
let bits = [],
  confettiRunning = false;
const COLORS = ["#ffb3d1", "#ff7eb6", "#b07cff", "#7a2c8f", "#fdf8ff"];
function sizeConfetti() {
  cCanvas.width = innerWidth;
  cCanvas.height = innerHeight;
}
addEventListener("resize", sizeConfetti);
sizeConfetti();

function burst(amount = 140) {
  if (reduceMotion) amount = 30;
  for (let i = 0; i < amount; i++) {
    bits.push({
      x: innerWidth / 2 + (Math.random() - 0.5) * 200,
      y: innerHeight * 0.55,
      vx: (Math.random() - 0.5) * 14,
      vy: -Math.random() * 14 - 4,
      w: Math.random() * 8 + 5,
      h: Math.random() * 5 + 3,
      a: Math.random() * 6.28,
      spin: (Math.random() - 0.5) * 0.3,
      c: COLORS[(Math.random() * COLORS.length) | 0],
      life: 1,
    });
  }
  if (!confettiRunning) {
    confettiRunning = true;
    stepConfetti();
  }
}
function stepConfetti() {
  cctx.clearRect(0, 0, cCanvas.width, cCanvas.height);
  bits.forEach((b) => {
    b.vy += 0.3;
    b.vx *= 0.99;
    b.x += b.vx;
    b.y += b.vy;
    b.a += b.spin;
    b.life -= 0.006;
    cctx.save();
    cctx.globalAlpha = Math.max(b.life, 0);
    cctx.translate(b.x, b.y);
    cctx.rotate(b.a);
    cctx.fillStyle = b.c;
    cctx.fillRect(-b.w / 2, -b.h / 2, b.w, b.h);
    cctx.restore();
  });
  bits = bits.filter((b) => b.life > 0 && b.y < innerHeight + 30);
  if (bits.length) requestAnimationFrame(stepConfetti);
  else {
    confettiRunning = false;
    cctx.clearRect(0, 0, cCanvas.width, cCanvas.height);
  }
}

/* =====================================================================
   6. OPEN THE SURPRISE
   ===================================================================== */
$("#openBtn").addEventListener("click", () => {
  $("#welcome").classList.add("leaving");
  document.body.classList.remove("locked");
  $("#main").hidden = false;
  $("#musicBtn").hidden = false;
  burst(120);
  setupReveal();
  window.scrollTo({ top: 0 });
  setTimeout(() => ($("#welcome").hidden = true), 1000);
});

/* =====================================================================
   7. SCROLL EFFECTS: reveal on view + progress bar
   ===================================================================== */
function setupReveal() {
  const io = new IntersectionObserver(
    (entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("in");
          io.unobserve(e.target);
        }
      });
    },
    { threshold: 0.15 },
  );
  document.querySelectorAll(".panel > *").forEach((el) => {
    el.classList.add("reveal");
    io.observe(el);
  });
}
function updateProgress() {
  const max = document.documentElement.scrollHeight - innerHeight;
  $("#progressBar").style.width =
    (max > 0 ? Math.min(100, (scrollY / max) * 100) : 0) + "%";
}
addEventListener("scroll", updateProgress, { passive: true });

/* =====================================================================
   8. LIGHTBOX
   ===================================================================== */
const lb = $("#lightbox");
let lbIndex = 0,
  lastFocus = null;
function showLightbox() {
  const p = CONFIG.photos[lbIndex];
  $("#lbPhoto").replaceChildren(makePhoto(p.src, p.label));
  $("#lbCaption").textContent = p.caption;
}
function openLightbox(i) {
  lastFocus = document.activeElement;
  lbIndex = i;
  showLightbox();
  lb.hidden = false;
  $(".lb-close").focus();
}
function closeLightbox() {
  lb.hidden = true;
  if (lastFocus) lastFocus.focus();
}
function stepLightbox(d) {
  lbIndex = (lbIndex + d + CONFIG.photos.length) % CONFIG.photos.length;
  showLightbox();
}
$(".lb-close").addEventListener("click", closeLightbox);
$(".lb-prev").addEventListener("click", () => stepLightbox(-1));
$(".lb-next").addEventListener("click", () => stepLightbox(1));
lb.addEventListener("click", (e) => {
  if (e.target === lb) closeLightbox();
});
addEventListener("keydown", (e) => {
  if (lb.hidden) return;
  if (e.key === "Escape") closeLightbox();
  if (e.key === "ArrowLeft") stepLightbox(-1);
  if (e.key === "ArrowRight") stepLightbox(1);
});

/* =====================================================================
   9. ENVELOPE, LETTER, WISH
   ===================================================================== */
$("#letterBtn").addEventListener("click", (e) => {
  e.currentTarget.disabled = true;
  $("#envelope").classList.add("open");
  setTimeout(() => {
    $("#letter").classList.add("show");
    $("#letter").scrollIntoView({
      behavior: reduceMotion ? "auto" : "smooth",
      block: "center",
    });
  }, 700);
  setTimeout(() => {
    burst(200);
    $("#ending").hidden = false;
    $("#ending").classList.add("reveal", "in");
  }, 2200);
});
$("#wishBtn").addEventListener("click", (e) => {
  e.currentTarget.textContent = "Wish made ✨";
  e.currentTarget.disabled = true;
  $("#wishText").hidden = false;
  burst(160);
});

/* =====================================================================
   10. MUSIC (optional: put a file at audio/music.mp3)
   ===================================================================== */
const bgm = $("#bgm"),
  musicBtn = $("#musicBtn");
bgm.src = CONFIG.music;
function setMusicUI(playing) {
  musicBtn.setAttribute("aria-pressed", playing);
  musicBtn.setAttribute("aria-label", playing ? "Pause music" : "Play music");
  musicBtn.textContent = playing ? "❚❚" : "♪";
}
musicBtn.addEventListener("click", () => {
  if (bgm.paused)
    bgm
      .play()
      .then(() => setMusicUI(true))
      .catch(() => (musicBtn.title = "Add audio/music.mp3 to play music"));
  else {
    bgm.pause();
    setMusicUI(false);
  }
});
// Try to start music when the surprise opens (browsers allow it after a click)
$("#openBtn").addEventListener("click", () =>
  bgm
    .play()
    .then(() => setMusicUI(true))
    .catch(() => {}),
);
