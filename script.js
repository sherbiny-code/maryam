// Cinematic opening sequence controls
const cinematicIntro = document.getElementById("cinematicIntro");
const enterSiteButton = document.getElementById("enterSite");
const skipIntroButton = document.getElementById("skipIntro");

function closeIntro() {
  cinematicIntro.classList.add("is-hidden");
  window.setTimeout(() => cinematicIntro.remove(), 1300);
}
enterSiteButton.addEventListener("click", closeIntro);
skipIntroButton.addEventListener("click", closeIntro);

// The opening is intentionally black for the first 30 seconds.
// The heart and letter animation play during this opening; the visitor can enter sooner.

const heartButton = document.getElementById("heartButton");
const loveMessage = document.getElementById("loveMessage");
const tapNote = document.getElementById("tapNote");
const floatingLayer = document.getElementById("floatingLayer");

let opened = false;

heartButton.addEventListener("click", () => {
  if (!opened) {
    opened = true;
    loveMessage.classList.add("show");
    tapNote.textContent = "💗 رسالة من القلب 💗";
    heartButton.setAttribute("aria-label", "تم فتح المفاجأة");
  }
  launchLove();
});

function launchLove() {
  const rect = heartButton.getBoundingClientRect();
  const centerX = rect.left + rect.width / 2;
  const centerY = rect.top + rect.height * 0.48;

  const word = document.createElement("span");
  word.className = "float-word";
  word.textContent = "I LOVE YOU ♥";
  word.style.left = `${Math.max(8, Math.min(window.innerWidth - 170, centerX - 75))}px`;
  word.style.top = `${Math.max(90, centerY)}px`;
  floatingLayer.appendChild(word);
  setTimeout(() => word.remove(), 3000);

  const hearts = ["💗", "💖", "💕", "♥"];
  for (let i = 0; i < 9; i++) {
    const heart = document.createElement("span");
    heart.className = "float-heart";
    heart.textContent = hearts[i % hearts.length];
    heart.style.left = `${centerX + (Math.random() * 180 - 90)}px`;
    heart.style.top = `${centerY + (Math.random() * 50 - 20)}px`;
    heart.style.animationDelay = `${Math.random() * 0.45}s`;
    floatingLayer.appendChild(heart);
    setTimeout(() => heart.remove(), 3000);
  }
}

const questions = [
  "لو عندك آلة زمن، تختاري الماضي ولا المستقبل؟",
  "لو تقدري تتعلمي مهارة في يوم واحد، هتكون إيه؟",
  "لو هتسافري مكان جديد، تختاري البحر ولا الجبل؟",
  "إيه أكتر حاجة بسيطة ممكن تحسّن يومك؟",
  "لو عندك يوم كامل من غير أي التزامات، هتعملي إيه؟",
  "تفضلي المفاجآت ولا التخطيط لكل حاجة؟"
];

const questionText = document.getElementById("funnyQuestion");
document.getElementById("newQuestion").addEventListener("click", () => {
  const current = questionText.textContent;
  let next = current;
  while (next === current && questions.length > 1) {
    next = questions[Math.floor(Math.random() * questions.length)];
  }
  questionText.textContent = next;
});
