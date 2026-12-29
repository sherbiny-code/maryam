
let score = 0;
let currentQuestion = 0;
let currentGame = [];

const quizQuestions = [
  {
    q: "ما هو الكوكب المعروف بالكوكب الأحمر؟",
    a: ["الأرض", "المريخ", "الزهرة"],
    correct: 1
  },
  {
    q: "كم عدد أيام السنة العادية؟",
    a: ["300", "365", "400"],
    correct: 1
  },
  {
    q: "ما هو أكبر محيط في العالم؟",
    a: ["الهادئ", "الأطلسي", "الهندي"],
    correct: 0
  },
  {
    q: "كم ضلعاً للمثلث؟",
    a: ["ثلاثة", "أربعة", "خمسة"],
    correct: 0
  }
];

const funnyQuestions = [
  "لو بقيتي غير مرئية لمدة يوم، هتعملي إيه؟ 😂",
  "لو عندك آلة زمن، هتروحي للماضي ولا المستقبل؟",
  "لو بقيتي مديرة العالم ليوم واحد، أول قرار هيكون إيه؟",
  "لو الحيوانات بتتكلم، تحبي تتكلمي مع أنهي حيوان؟",
  "لو كسبتي مليون جنيه، أول حاجة هتعمليها إيه؟"
];

function showSection(id) {
  document.querySelectorAll(".section").forEach(section => {
    section.classList.remove("active");
  });

  const target = document.getElementById(id);

  if (target) {
    target.classList.add("active");
    target.scrollIntoView({
      behavior: "smooth",
      block: "center"
    });
  }
}

function startQuiz() {
  currentQuestion = 0;
  currentGame = quizQuestions;
  showSection("quiz");
  showQuestion();
}

function showQuestion() {
  const container = document.getElementById("quizContent");

  if (currentQuestion >= currentGame.length) {
    container.innerHTML = `
      <h3>🎉 خلصتي الاختبار!</h3>
      <p>إجاباتك الصحيحة في الاختبار: 
      ${currentGame.filter((q, i) => q.userCorrect).length}
      من ${currentGame.length}</p>
      <button onclick="startQuiz()">إعادة اللعب 🔄</button>
    `;
    return;
  }

  const q = currentGame[currentQuestion];

  container.innerHTML = `
    <p>السؤال ${currentQuestion + 1} من ${currentGame.length}</p>
    <div class="question">${q.q}</div>
    ${q.a.map((answer, index) => `
      <button class="answer" onclick="checkAnswer(${index})">
        ${answer}
      </button>
    `).join("")}
  `;
}

function checkAnswer(index) {
  const q = currentGame[currentQuestion];
  const buttons = document.querySelectorAll("#quizContent .answer");

  buttons.forEach(button => button.disabled = true);

  if (index === q.correct) {
    q.userCorrect = true;
    score++;
    document.getElementById("score").textContent = score;
    buttons[index].classList.add("correct");
  } else {
    q.userCorrect = false;
    buttons[index].classList.add("wrong");
    buttons[q.correct].classList.add("correct");
  }

  const next = document.createElement("button");
  next.textContent = "السؤال التالي ←";
  next.onclick = () => {
    currentQuestion++;
    showQuestion();
  };

  document.getElementById("quizContent").appendChild(next);
}

function startFunny() {
  showSection("funny");

  const content = document.getElementById("funnyContent");
  const question = funnyQuestions[
    Math.floor(Math.random() * funnyQuestions.length)
  ];

  content.innerHTML = `
    <div class="question">${question}</div>
    <p>فكري في إجابتك وقوليها بصوت عالي 😄</p>
    <button onclick="startFunny()">سؤال تاني 😂</button>
  `;
}

const gifts = [
  "مبروك يا مريم! كسبتي لقب نجمة اليوم ⭐",
  "مفاجأة! يومك النهارده لازم يكون مليان ضحك 🌸",
  "تحدي ليكي: اضحكي لمدة 10 ثواني من غير سبب 😂",
  "أنتِ بطلة الألعاب النهارده! 🏆",
  "مهمتك الجديدة: اختاري أغنية بتحبيها واسمعيها 🎵"
];

function openGift() {
  const result = document.getElementById("giftResult");

  const gift = gifts[
    Math.floor(Math.random() * gifts.length)
  ];

  result.textContent = gift;
  result.style.fontSize = "19px";
  result.style.marginTop = "20px";
}
