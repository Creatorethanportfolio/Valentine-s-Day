const envelope = document.getElementById("envelope");
const modal = document.getElementById("modal");
const modalYes = document.getElementById("modalYes");
const modalNo = document.getElementById("modalNo");
const btnArea = document.getElementById("btnArea");
const today = document.getElementById("today");
const heartLayer = document.getElementById("heartLayer");

// date
const now = new Date();
today.textContent = now.toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" });

// ====== Falling hearts (single type) ======
function createHeart() {
  const heart = document.createElement("div");
  heart.className = "heart";
  heart.textContent = "💗"; // one kind of heart only

  const size = 12 + Math.random() * 14;      // 12~26px
  const left = Math.random() * window.innerWidth;
  const duration = 4 + Math.random() * 3.5;  // 4~7.5s

  heart.style.left = `${left}px`;
  heart.style.fontSize = `${size}px`;
  heart.style.animationDuration = `${duration}s`;

  heartLayer.appendChild(heart);
  setTimeout(() => heart.remove(), (duration + 0.5) * 1000);
}
setInterval(createHeart, 260);

// ====== Modal ======
function openModal() {
  modal.classList.add("show");
  modal.setAttribute("aria-hidden", "false");
}

function closeModal() {
  modal.classList.remove("show");
  modal.setAttribute("aria-hidden", "true");
}

// click envelope -> modal
envelope.addEventListener("click", openModal);
envelope.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") openModal();
});

// ====== No escapes + shrinks, Yes grows ======
let noScale = 1;
let yesScale = 1;

function moveNoButton() {
  const areaRect = btnArea.getBoundingClientRect();
  const btnRect = modalNo.getBoundingClientRect();
  const pad = 10;

  const maxX = areaRect.width - btnRect.width - pad;
  const maxY = areaRect.height - btnRect.height - pad;

  const x = pad + Math.random() * Math.max(0, maxX);
  const y = pad + Math.random() * Math.max(0, maxY);

  modalNo.style.position = "absolute";
  modalNo.style.left = `${x}px`;
  modalNo.style.top = `${y}px`;
}

function updateScales() {
  modalNo.style.transform = `scale(${noScale})`;
  modalYes.style.transform = `scale(${yesScale})`;
}

function noEscape() {
  noScale *= 0.85;
  yesScale *= 1.18;

  if (noScale < 0.18) noScale = 0.18;
  if (yesScale > 6) yesScale = 6;

  moveNoButton();
  updateScales();

  if (yesScale >= 5.2) {
    modalYes.classList.add("fullscreen");
    modalYes.style.transform = "translate(-50%,-50%) scale(1)";
  }
}

modalNo.addEventListener("mouseover", noEscape);
modalNo.addEventListener("focus", noEscape);

// ====== YES click: open envelope + pull paper out, then show paper ======
modalYes.addEventListener("click", () => {
  closeModal();

  // flap opens
  envelope.classList.add("opening");

  // reveal paper (content becomes visible only now)
  setTimeout(() => {
    envelope.classList.add("reveal");
    document.getElementById("paper").setAttribute("aria-hidden", "false");
  }, 240);
});

// lock modal (clicking outside does nothing)
modal.addEventListener("click", (e) => {
  if (e.target === modal) {
    // do nothing
  }
});

// init
updateScales();