// =============================================
//  NIHONGO YOMI — APP LOGIC
// =============================================

document.addEventListener("DOMContentLoaded", () => {

  /* ---- BACKGROUND BUBBLES ---- */
  const bubbleContainer = document.getElementById("bgBubbles");
  const bubbleColors = ["#87A987", "#A8C3A8", "#B88E6D", "#F4EFE6", "#D2E2D2"];
  if(bubbleContainer) {
    for (let i = 0; i < 12; i++) {
      const b = document.createElement("div");
      b.className = "bubble";
      const size = 40 + Math.random() * 70;
      b.style.cssText = `
        width:${size}px; height:${size}px;
        left:${Math.random()*100}%;
        background:${bubbleColors[Math.floor(Math.random()*bubbleColors.length)]};
        animation-duration:${10 + Math.random()*15}s;
        animation-delay:${Math.random()*8}s;
      `;
      bubbleContainer.appendChild(b);
    }
  }

  /* ---- NAVIGATION ---- */
  const navBtns   = document.querySelectorAll(".nav-btn");
  const sections  = document.querySelectorAll(".section");
  const heroBtns  = document.querySelectorAll("[data-section]");

  function showSection(id) {
    sections.forEach(s => s.classList.remove("active"));
    const targetSection = document.getElementById("section-" + id);
    if(targetSection) targetSection.classList.add("active");
    
    navBtns.forEach(b => {
      b.classList.toggle("active", b.dataset.section === id);
    });
    if (id === "home") randomEduQuote();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  navBtns.forEach(b => b.addEventListener("click", () => showSection(b.dataset.section)));
  heroBtns.forEach(b => {
    if (b.dataset.section) b.addEventListener("click", () => showSection(b.dataset.section));
  });

  // Info cards navigation
  document.querySelectorAll(".info-card").forEach((card, i) => {
    const targets = ["hiragana","katakana","quiz","hiragana"];
    card.addEventListener("click", () => showSection(targets[i]));
  });

  /* ---- EDUCATIONAL QUOTE SYSTEM ---- */
  const eduQuoteBubble = document.getElementById("eduQuoteBubble");
  function randomEduQuote() {
    if(!eduQuoteBubble || typeof EDU_MESSAGES === 'undefined') return;
    const msg = EDU_MESSAGES[Math.floor(Math.random() * EDU_MESSAGES.length)];
    eduQuoteBubble.innerHTML = msg;
  }
  if(eduQuoteBubble) setInterval(randomEduQuote, 5000);

  /* ---- BUILD CHARACTER GRIDS ---- */
  function buildGrid(data, containerId, type) {
    const container = document.getElementById(containerId);
    if(!container || !data) return;
    container.innerHTML = "";
    data.forEach((item) => {
      const card = document.createElement("div");
      card.className = "char-card";
      card.dataset.group = item.group;
      card.innerHTML = `
        <span class="char-jp">${item.char}</span>
        <span class="char-roma">${item.roma}</span>
      `;
      card.addEventListener("click", () => openPopup(item, type));
      container.appendChild(card);
    });
  }

  if(typeof HIRAGANA !== 'undefined') buildGrid(HIRAGANA, "hiraganaGrid", "Hiragana");
  if(typeof KATAKANA !== 'undefined') buildGrid(KATAKANA, "katakanaGrid", "Katakana");

  /* ---- FILTER TABS ---- */
  function setupFilter(filterId, gridId, data) {
    const filterEl = document.getElementById(filterId);
    if(!filterEl || !data) return;
    filterEl.querySelectorAll(".filter-btn").forEach(btn => {
      btn.addEventListener("click", () => {
        filterEl.querySelectorAll(".filter-btn").forEach(b => b.classList.remove("active"));
        btn.classList.add("active");
        const group = btn.dataset.group;
        const grid  = document.getElementById(gridId);
        if(!grid) return;
        grid.querySelectorAll(".char-card").forEach((card, i) => {
          const item = data[i];
          if(item) {
            card.style.display = (group === "all" || item.group === group) ? "" : "none";
          }
        });
      });
    });
  }

  if(typeof HIRAGANA !== 'undefined') setupFilter("hiraganaFilter", "hiraganaGrid", HIRAGANA);
  if(typeof KATAKANA !== 'undefined') setupFilter("katakanaFilter", "katakanaGrid", KATAKANA);

  /* ---- POPUP CARD ---- */
  const popup        = document.getElementById("cardPopup");
  const popupOverlay = document.getElementById("popupOverlay");
  const popupClose   = document.getElementById("popupClose");
  const popupChar    = document.getElementById("popupChar");
  const popupRoma    = document.getElementById("popupRoma");
  const popupType    = document.getElementById("popupType");
  const popupExample = document.getElementById("popupExample");
  const popupSound   = document.getElementById("popupSound");

  function openPopup(item, type) {
    if(!popup) return;
    popupChar.textContent    = item.char;
    popupRoma.textContent    = item.roma;
    popupType.textContent    = type;
    popupExample.textContent = item.example || "";
    popup.classList.remove("hidden");
    popupOverlay?.classList.remove("hidden");
  }

  function closePopup() {
    popup?.classList.add("hidden");
    popupOverlay?.classList.add("hidden");
  }

  popupClose?.addEventListener("click", closePopup);
  popupOverlay?.addEventListener("click", closePopup);

  popupSound?.addEventListener("click", () => {
    speakJapanese(popupChar.textContent);
    popupSound.textContent = "🔊 ...";
    setTimeout(() => popupSound.textContent = "🔊 Dengarkan Pelafalan", 1200);
  });

  /* ---- TEXT-TO-SPEECH (Suara Pelafalan asli ja-JP) ---- */
  function speakJapanese(text) {
    if (!window.speechSynthesis) return;
    window.speechSynthesis.cancel(); // Menghentikan audio antrean sebelumnya
    const utter = new SpeechSynthesisUtterance(text);
    utter.lang = "ja-JP";
    utter.rate = 0.8;
    const voices = window.speechSynthesis.getVoices();
    const jpVoice = voices.find(v => v.lang.startsWith("ja") || v.lang.includes("JP"));
    if (jpVoice) utter.voice = jpVoice;
    window.speechSynthesis.speak(utter);
  }

  if (window.speechSynthesis) {
    window.speechSynthesis.onvoiceschanged = () => window.speechSynthesis.getVoices();
  }

  /* ---- FLASHCARDS — HIRAGANA ---- */
  let hIndex   = 0;
  let hFlipped = false;

  function updateHFlashcard() {
    if(!document.getElementById("hFlashChar") || typeof HIRAGANA === 'undefined') return;
    const item = HIRAGANA[hIndex];
    if(!item) return;
    document.getElementById("hFlashChar").textContent  = item.char;
    document.getElementById("hFlashRoma").textContent  = item.roma;
    document.getElementById("hFlashMeaning").textContent = item.example || "";
    document.getElementById("hCounter").textContent = `${hIndex+1} / ${HIRAGANA.length}`;
    document.getElementById("hFlashcard").classList.remove("flipped");
    hFlipped = false;
  }

  if(document.getElementById("hFlip")) {
    document.getElementById("hFlip").addEventListener("click", () => {
      hFlipped = !hFlipped;
      document.getElementById("hFlashcard").classList.toggle("flipped", hFlipped);
    });
    document.getElementById("hFlashcard").addEventListener("click", () => {
      hFlipped = !hFlipped;
      document.getElementById("hFlashcard").classList.toggle("flipped", hFlipped);
    });
    document.getElementById("hNext").addEventListener("click", () => {
      hIndex = (hIndex + 1) % HIRAGANA.length;
      updateHFlashcard();
    });
    document.getElementById("hPrev").addEventListener("click", () => {
      hIndex = (hIndex - 1 + HIRAGANA.length) % HIRAGANA.length;
      updateHFlashcard();
    });
    updateHFlashcard();
  }

  /* ---- FLASHCARDS — KATAKANA ---- */
  let kIndex   = 0;
  let kFlipped = false;

  function updateKFlashcard() {
    if(!document.getElementById("kFlashChar") || typeof KATAKANA === 'undefined') return;
    const item = KATAKANA[kIndex];
    if(!item) return;
    document.getElementById("kFlashChar").textContent = item.char;
    document.getElementById("kFlashRoma").textContent = item.roma;
    document.getElementById("kCounter").textContent   = `${kIndex+1} / ${KATAKANA.length}`;
    document.getElementById("kFlashcard").classList.remove("flipped");
    kFlipped = false;
  }

  if(document.getElementById("kFlip")) {
    document.getElementById("kFlip").addEventListener("click", () => {
      kFlipped = !kFlipped;
      document.getElementById("kFlashcard").classList.toggle("flipped", kFlipped);
    });
    document.getElementById("kFlashcard").addEventListener("click", () => {
      kFlipped = !kFlipped;
      document.getElementById("kFlashcard").classList.toggle("flipped", kFlipped);
    });
    document.getElementById("kNext").addEventListener("click", () => {
      kIndex = (kIndex + 1) % KATAKANA.length;
      updateKFlashcard();
    });
    document.getElementById("kPrev").addEventListener("click", () => {
      kIndex = (kIndex - 1 + KATAKANA.length) % KATAKANA.length;
      updateKFlashcard();
    });
    updateKFlashcard();
  }

  /* ---- FITUR QUIZ ENGINE ---- */
  let quizQuestions = [];
  let quizCurrentIndex = 0;
  let quizScore    = 0;
  let quizWrong    = 0;
  let quizMode     = "";  
  let quizAnswered = false;

  const quizSetupEl   = document.getElementById("quizSetup");
  const quizGameEl    = document.getElementById("quizGame");
  const quizResultEl  = document.getElementById("quizResult");
  const startQuizBtn  = document.getElementById("startQuiz");
  const retryBtn      = document.getElementById("retryQuiz");
  const backSetupBtn  = document.getElementById("backToSetup");
  const eduFeedbackEl = document.getElementById("eduFeedback");

  function getQuizConfig() {
    const type  = document.querySelector('[name="quizType"]:checked').value;
    const mode  = document.querySelector('[name="quizMode"]:checked').value;
    const count = parseInt(document.querySelector('[name="quizCount"]:checked').value);

    let pool = [];
    if (type === "hiragana" && typeof HIRAGANA !== 'undefined')  pool = [...HIRAGANA];
    else if (type === "katakana" && typeof KATAKANA !== 'undefined') pool = [...KATAKANA];
    else pool = [...(typeof HIRAGANA !== 'undefined' ? HIRAGANA : []), ...(typeof KATAKANA !== 'undefined' ? KATAKANA : [])];

    pool = pool.sort(() => Math.random() - 0.5).slice(0, Math.min(count, pool.length));
    return { pool, mode };
  }

  function shuffle(arr) { return arr.sort(() => Math.random() - 0.5); }

  function buildChoices(correct, pool) {
    const others = pool.filter(p => p.roma !== correct.roma).sort(() => Math.random() - 0.5).slice(0, 3);
    return shuffle([correct, ...others]);
  }

  function showQuizQuestion() {
    if(quizQuestions.length === 0) return;
    const q     = quizQuestions[quizCurrentIndex];
    const fill  = (quizCurrentIndex / quizQuestions.length) * 100;
    document.getElementById("quizFill").style.width = fill + "%";
    document.getElementById("quizProgress").textContent = `Pertanyaan ${quizCurrentIndex+1}/${quizQuestions.length}`;
    document.getElementById("quizScore").textContent   = `✅ ${quizScore} | ❌ ${quizWrong}`;
    eduFeedbackEl?.classList.add("hidden");
    quizAnswered = false;

    const choicesEl = document.getElementById("quizChoices");
    if(!choicesEl) return;
    choicesEl.innerHTML = "";

    if (quizMode === "charToRoma") {
      document.getElementById("quizQuestion").style.fontFamily = "var(--font-jp)";
      document.getElementById("quizQuestion").style.fontSize = "5.5rem";
      document.getElementById("quizQuestion").textContent = q.char;
      document.getElementById("quizLabel").textContent = "Apa penilaian romaji dari karakter ini?";

      const choices = buildChoices(q, quizQuestions);
      choices.forEach(choice => {
        const btn = document.createElement("button");
        btn.className = "choice-btn";
        btn.textContent = choice.roma;
        btn.addEventListener("click", () => checkAnswer(btn, choice.roma === q.roma, q.roma));
        choicesEl.appendChild(btn);
      });

    } else {
      document.getElementById("quizQuestion").style.fontFamily = "var(--font-main)";
      document.getElementById("quizQuestion").style.fontSize = "3rem";
      document.getElementById("quizQuestion").textContent = q.roma;
      document.getElementById("quizLabel").textContent = "Pilih karakter Jepang yang sesuai!";

      const choices = buildChoices(q, quizQuestions);
      choices.forEach(choice => {
        const btn = document.createElement("button");
        btn.className = "choice-btn";
        btn.style.fontFamily = "var(--font-jp)";
        btn.style.fontSize = "2.2rem";
        btn.textContent = choice.char;
        btn.addEventListener("click", () => checkAnswer(btn, choice.char === q.char, q.char));
        choicesEl.appendChild(btn);
      });
    }
  }

  function checkAnswer(clickedBtn, isCorrect, correctAnswer) {
    if (quizAnswered) return;
    quizAnswered = true;

    const allBtns = document.querySelectorAll(".choice-btn");
    allBtns.forEach(b => {
      b.disabled = true;
      if (b.textContent === correctAnswer) b.classList.add("correct");
    });

    if (isCorrect) {
      clickedBtn.classList.add("correct");
      quizScore++;
      if(typeof QUIZ_FEEDBACK_CORRECT !== 'undefined') {
        const fb = QUIZ_FEEDBACK_CORRECT[Math.floor(Math.random()*QUIZ_FEEDBACK_CORRECT.length)];
        showFeedback(fb.icon, fb.msg);
      }
      speakJapanese(quizQuestions[quizCurrentIndex].char);
    } else {
      clickedBtn.classList.add("wrong");
      quizWrong++;
      if(typeof QUIZ_FEEDBACK_WRONG !== 'undefined') {
        const fb = QUIZ_FEEDBACK_WRONG[Math.floor(Math.random()*QUIZ_FEEDBACK_WRONG.length)];
        showFeedback(fb.icon, fb.msg);
      }
    }

    setTimeout(() => {
      quizCurrentIndex++;
      if (quizCurrentIndex >= quizQuestions.length) {
        showResult();
      } else {
        showQuizQuestion();
      }
    }, 1500);
  }

  function showFeedback(icon, msg) {
    if(!eduFeedbackEl) return;
    document.getElementById("feedbackIcon").textContent = icon;
    document.getElementById("feedbackMsg").textContent  = msg;
    eduFeedbackEl.classList.remove("hidden");
  }

  function showResult() {
    quizGameEl?.classList.add("hidden");
    quizResultEl?.classList.remove("hidden");

    const total   = quizScore + quizWrong;
    const percent = Math.round((quizScore / total) * 100);

    document.getElementById("resultScore").textContent   = `${quizScore}/${total}`;
    document.getElementById("resultPercent").textContent = `${percent}%`;

    let icon, title, msg;
    if (percent === 100) { icon = "🏛️"; title = "Hasil Sempurna!"; msg = "Luar biasa! Pemahaman aksara Jepang Anda telah teruji maksimal. よくできました！"; }
    else if (percent >= 80) { icon = "📜"; title = "Sangat Baik"; msg = "Kemampuan membaca Anda sangat kuat. Terus pertahankan! がんばったね！"; }
    else if (percent >= 60) { icon = "✍️"; title = "Cukup Bagus"; msg = "Latihan konsisten akan membuat Anda menguasai seluruh aspek aksara."; }
    else { icon = "🌱"; title = "Terus Evaluasi"; msg = "Membaca bahasa asing butuh waktu. Mari pelajari kembali tabel flashcard."; }

    document.getElementById("resultIcon").textContent = icon;
    document.getElementById("resultTitle").textContent = title;
    document.getElementById("resultMsg").textContent   = msg;
    document.getElementById("quizFill").style.width    = "100%";
  }

  if(startQuizBtn) {
    startQuizBtn.addEventListener("click", () => {
      const cfg       = getQuizConfig();
      quizQuestions   = cfg.pool;
      quizMode        = cfg.mode;
      if(quizQuestions.length === 0) { alert("Data huruf tidak ditemukan!"); return; }
      quizCurrentIndex = 0;
      quizScore       = 0;
      quizWrong       = 0;

      quizSetupEl.classList.add("hidden");
      quizResultEl?.classList.add("hidden");
      quizGameEl.classList.remove("hidden");
      showQuizQuestion();
    });

    retryBtn?.addEventListener("click", () => {
      quizResultEl.classList.add("hidden");
      quizGameEl.classList.remove("hidden");
      quizQuestions   = quizQuestions.sort(() => Math.random() - 0.5);
      quizCurrentIndex = 0;
      quizScore       = 0;
      quizWrong       = 0;
      document.getElementById("quizFill").style.width = "0%";
      showQuizQuestion();
    });

    backSetupBtn?.addEventListener("click", () => {
      quizResultEl.classList.add("hidden");
      quizSetupEl.classList.remove("hidden");
    });
  }

  /* ---- TOAST ---- */
  function showToast(msg, duration = 2500) {
    const toast = document.getElementById("toast");
    if(!toast) return;
    toast.textContent = msg;
    toast.classList.remove("hidden");
    clearTimeout(showToast._t);
    showToast._t = setTimeout(() => toast.classList.add("hidden"), duration);
  }

  /* ---- KEYBOARD SHORTCUTS ---- */
  document.addEventListener("keydown", (e) => {
    const activeSection = document.querySelector(".section.active")?.id;

    if (activeSection === "section-hiragana") {
      if (e.key === "ArrowRight") document.getElementById("hNext")?.click();
      if (e.key === "ArrowLeft")  document.getElementById("hPrev")?.click();
      if (e.key === " ")          { e.preventDefault(); document.getElementById("hFlip")?.click(); }
    }
    if (activeSection === "section-katakana") {
      if (e.key === "ArrowRight") document.getElementById("kNext")?.click();
      if (e.key === "ArrowLeft")  document.getElementById("kPrev")?.click();
      if (e.key === " ")          { e.preventDefault(); document.getElementById("kFlip")?.click(); }
    }
    if (e.key === "Escape") closePopup();
  });
});