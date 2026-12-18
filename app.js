const STORAGE_KEY = "java_oop_review_v1";

const app = {
  state: {
    theme: "dark",
    completedTopics: [],
    completedEssays: [],
    masteredOral: [],
    masteredFlashcards: [],
    bookmarks: [],
    bestScore: null,
    attempts: 0
  },

  currentTopicId: null,
  quiz: {
    mode: "practice", // "practice" | "exam"
    questions: [],
    answers: {},
    flagged: new Set(),
    currentIndex: 0,
    submitted: false,
    timerId: null,
    secondsLeft: 0
  },
  flashcardIndex: 0,
  currentEssayId: null,

  init() {
    this.loadState();
    this.applyTheme();
    this.bindEvents();
    this.populateTopicSelect();

    if (window.OOP_DATA.topics.length > 0) {
      this.currentTopicId = window.OOP_DATA.topics[0].id;
    }
    if (window.OOP_DATA.essays && window.OOP_DATA.essays.length > 0) {
      this.currentEssayId = window.OOP_DATA.essays[0].id;
    }

    this.renderDashboard();
    this.renderTheory();
    this.renderFlashcard();
    this.renderTraps();
    this.renderEssays();
    this.renderOral();
  },

  loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        this.state = { ...this.state, ...parsed };
      }
    } catch (e) {
      console.warn("Could not load saved state", e);
    }
  },

  saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (e) {
      console.warn("Could not save state", e);
    }
    this.renderDashboard();
  },

  bindEvents() {
    document.querySelectorAll(".nav-item").forEach((btn) => {
      btn.addEventListener("click", () => {
        this.navigate(btn.dataset.view);
        document.getElementById("sidebar").classList.remove("open");
      });
    });

    document.getElementById("themeToggle").addEventListener("click", () => this.toggleTheme());
    document.getElementById("mobileThemeToggle").addEventListener("click", () => this.toggleTheme());
    document.getElementById("menuToggle").addEventListener("click", () => {
      document.getElementById("sidebar").classList.toggle("open");
    });

    document.addEventListener("keydown", (e) => {
      const fcView = document.getElementById("view-flashcards");
      if (!fcView.classList.contains("active")) return;
      if (e.code === "Space") {
        e.preventDefault();
        this.flipFlashcard();
      } else if (e.code === "ArrowRight") {
        this.nextFlashcard();
      } else if (e.code === "ArrowLeft") {
        this.prevFlashcard();
      }
    });
  },

  navigate(viewName) {
    document.querySelectorAll(".view").forEach((v) => v.classList.remove("active"));
    document.querySelectorAll(".nav-item").forEach((n) => n.classList.remove("active"));

    const targetView = document.getElementById(`view-${viewName}`);
    const targetNav = document.querySelector(`.nav-item[data-view="${viewName}"]`);
    if (targetView) targetView.classList.add("active");
    if (targetNav) targetNav.classList.add("active");

    if (viewName === "dashboard") this.renderDashboard();
  },

  toggleTheme() {
    this.state.theme = this.state.theme === "dark" ? "light" : "dark";
    this.applyTheme();
    this.saveState();
  },

  applyTheme() {
    document.documentElement.setAttribute("data-theme", this.state.theme);
    const isDark = this.state.theme === "dark";
    document.getElementById("themeIcon").textContent = isDark ? "☀️" : "🌙";
    document.getElementById("themeLabel").textContent = isDark ? "Giao diện sáng" : "Giao diện tối";
  },

  resetProgress() {
    if (!confirm("Bạn có chắc muốn đặt lại toàn bộ tiến độ ôn tập không?")) return;
    this.state = {
      theme: this.state.theme,
      completedTopics: [],
      masteredFlashcards: [],
      bookmarks: [],
      bestScore: null,
      attempts: 0
    };
    this.saveState();
    this.renderTheory();
    this.renderFlashcard();
  },

  /* ================= DASHBOARD ================= */
  renderDashboard() {
    const topics = window.OOP_DATA.topics;
    const flashcards = window.OOP_DATA.flashcards;

    const doneTopics = this.state.completedTopics.length;
    const doneCards = this.state.masteredFlashcards.length;

    document.getElementById("statTopics").textContent = `${doneTopics} / ${topics.length}`;
    document.getElementById("statBestScore").textContent =
      this.state.bestScore !== null ? `${this.state.bestScore}%` : "--";
    document.getElementById("statAttempts").textContent =
      this.state.attempts > 0 ? `Đã thi ${this.state.attempts} lần` : "Chưa có lượt thi nào";
    document.getElementById("statFlashcards").textContent = `${doneCards} / ${flashcards.length}`;
    document.getElementById("statBookmarks").textContent = this.state.bookmarks.length;

    const totalItems = topics.length + flashcards.length;
    const pct = totalItems > 0 ? Math.round(((doneTopics + doneCards) / totalItems) * 100) : 0;
    document.getElementById("sidebarProgressPct").textContent = `${pct}%`;
    document.getElementById("sidebarProgressFill").style.width = `${pct}%`;

    const roadmapEl = document.getElementById("roadmapList");
    roadmapEl.innerHTML = topics
      .map((t) => {
        const isDone = this.state.completedTopics.includes(t.id);
        return `
          <div class="roadmap-item" onclick="app.openTopic('${t.id}')">
            <div>
              <div class="roadmap-title">${t.title}</div>
              <div class="roadmap-sub">${t.shortDesc}</div>
            </div>
            <span class="badge ${isDone ? "badge-done" : "badge-pending"}">
              ${isDone ? "✓ Đã học" : "Chưa học"}
            </span>
          </div>
        `;
      })
      .join("");
  },

  openTopic(topicId) {
    this.currentTopicId = topicId;
    this.navigate("theory");
    this.renderTheory();
  },

  /* ================= THEORY ================= */
  renderTheory() {
    const topics = window.OOP_DATA.topics;
    const tabsEl = document.getElementById("topicTabs");
    const contentEl = document.getElementById("topicContent");

    tabsEl.innerHTML = topics
      .map((t) => {
        const active = t.id === this.currentTopicId ? "active" : "";
        const done = this.state.completedTopics.includes(t.id) ? "✓" : "";
        return `
          <button class="topic-tab ${active}" onclick="app.selectTopic('${t.id}')">
            <span>${t.title}</span>
            <span>${done}</span>
          </button>
        `;
      })
      .join("");

    const topic = topics.find((t) => t.id === this.currentTopicId) || topics[0];
    const isCompleted = this.state.completedTopics.includes(topic.id);

    const sectionsHtml = topic.sections
      .map((sec, idx) => {
        let html = `<div class="topic-section"><h3>${sec.heading}</h3>`;

        if (sec.bullets) {
          html += `<ul>${sec.bullets.map((b) => `<li>${b}</li>`).join("")}</ul>`;
        }

        if (sec.table) {
          html += `
            <table class="compare-table">
              <thead><tr>${sec.table.headers.map((h) => `<th>${h}</th>`).join("")}</tr></thead>
              <tbody>
                ${sec.table.rows
                  .map((r) => `<tr>${r.map((cell) => `<td>${cell}</td>`).join("")}</tr>`)
                  .join("")}
              </tbody>
            </table>
          `;
        }

        if (sec.code) {
          const outId = `out-${topic.id}-${idx}`;
          html += `
            <div class="code-box">
              <div class="code-box-header">
                <span>${sec.codeTitle || "Example.java"}</span>
                <div class="code-actions">
                  <button class="code-btn" onclick="app.copyText(this, ${JSON.stringify(sec.code).replace(/"/g, "&quot;")})">Copy</button>
                  <button class="code-btn" onclick="app.toggleOutput('${outId}')">Xem Output & Giải thích</button>
                </div>
              </div>
              <pre><code>${this.escapeHtml(sec.code)}</code></pre>
            </div>
            <div class="output-reveal hidden" id="${outId}">
              <div><strong>Output:</strong></div>
              <pre style="margin:6px 0; font-family:'JetBrains Mono',monospace;">${this.escapeHtml(sec.output)}</pre>
              <div><strong>Giải thích:</strong> ${sec.explain}</div>
            </div>
          `;
        }

        html += `</div>`;
        return html;
      })
      .join("");

    contentEl.innerHTML = `
      <div class="topic-header">
        <div>
          <h2>${topic.title}</h2>
          <p class="subtitle">${topic.shortDesc}</p>
        </div>
        <button class="btn-success ${isCompleted ? "active" : ""}" onclick="app.toggleTopicComplete('${topic.id}')">
          ${isCompleted ? "✓ Đã hoàn thành" : "Đánh dấu đã học"}
        </button>
      </div>
      ${sectionsHtml}
    `;
  },

  selectTopic(id) {
    this.currentTopicId = id;
    this.renderTheory();
  },

  toggleTopicComplete(id) {
    const idx = this.state.completedTopics.indexOf(id);
    if (idx === -1) this.state.completedTopics.push(id);
    else this.state.completedTopics.splice(idx, 1);
    this.saveState();
    this.renderTheory();
  },

  toggleOutput(id) {
    const el = document.getElementById(id);
    if (el) el.classList.toggle("hidden");
  },

  copyText(btn, text) {
    navigator.clipboard.writeText(text).then(() => {
      const old = btn.textContent;
      btn.textContent = "Đã chép!";
      setTimeout(() => (btn.textContent = old), 1200);
    });
  },

  /* ================= QUIZ & MOCK EXAM ================= */
  populateTopicSelect() {
    const select = document.getElementById("practiceTopic");
    window.OOP_DATA.topics.forEach((t) => {
      const opt = document.createElement("option");
      opt.value = t.id;
      opt.textContent = t.title;
      select.appendChild(opt);
    });
  },

  startPractice() {
    const topic = document.getElementById("practiceTopic").value;
    const filter = document.getElementById("practiceFilter").value;
    let pool = [...window.OOP_DATA.questions];

    if (topic !== "all") {
      pool = pool.filter((q) => q.topic === topic);
    }
    if (filter === "bookmarked") {
      pool = pool.filter((q) => this.state.bookmarks.includes(q.id));
    }

    if (pool.length === 0) {
      alert("Không có câu hỏi nào phù hợp bộ lọc hiện tại.");
      return;
    }

    this.launchQuiz("practice", pool, 0);
  },

  startMockExam() {
    const shuffled = [...window.OOP_DATA.questions].sort(() => Math.random() - 0.5);
    const selected = shuffled.slice(0, Math.min(20, shuffled.length));
    this.launchQuiz("exam", selected, 25 * 60);
  },

  launchQuiz(mode, questions, seconds) {
    this.stopTimer();
    this.quiz = {
      mode,
      questions,
      answers: {},
      flagged: new Set(),
      currentIndex: 0,
      submitted: false,
      timerId: null,
      secondsLeft: seconds
    };

    document.getElementById("quizSetup").classList.add("hidden");
    document.getElementById("quizResult").classList.add("hidden");
    document.getElementById("quizRunner").classList.remove("hidden");

    if (mode === "exam") {
      this.quiz.timerId = setInterval(() => {
        this.quiz.secondsLeft--;
        const timerEl = document.getElementById("examTimer");
        if (timerEl) timerEl.textContent = this.formatTime(this.quiz.secondsLeft);
        if (this.quiz.secondsLeft <= 0) {
          this.submitQuiz();
        }
      }, 1000);
    }

    this.renderQuizRunner();
  },

  stopTimer() {
    if (this.quiz.timerId) {
      clearInterval(this.quiz.timerId);
      this.quiz.timerId = null;
    }
  },

  formatTime(sec) {
    const m = Math.floor(sec / 60);
    const s = sec % 60;
    return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
  },

  renderQuizRunner() {
    const runner = document.getElementById("quizRunner");
    const q = this.quiz.questions[this.quiz.currentIndex];
    const userAns = this.quiz.answers[q.id];
    const showFeedback = this.quiz.submitted || (this.quiz.mode === "practice" && userAns !== undefined);
    const isBookmarked = this.state.bookmarks.includes(q.id);
    const letters = ["A", "B", "C", "D"];

    const optionsHtml = q.options
      .map((opt, i) => {
        let cls = "option-btn";
        if (showFeedback) {
          if (i === q.answer) cls += " correct";
          else if (i === userAns && userAns !== q.answer) cls += " wrong";
        } else if (userAns === i) {
          cls += " selected";
        }

        const disabled = showFeedback && this.quiz.mode === "practice" ? "disabled" : this.quiz.submitted ? "disabled" : "";
        return `
          <button class="${cls}" ${disabled} onclick="app.selectOption(${q.id}, ${i})">
            <span class="option-letter">${letters[i]}.</span>
            <span>${this.escapeHtml(opt)}</span>
          </button>
        `;
      })
      .join("");

    const navDots = this.quiz.questions
      .map((item, idx) => {
        let cls = "q-dot";
        if (idx === this.quiz.currentIndex) cls += " current";
        const ans = this.quiz.answers[item.id];
        if (this.quiz.submitted || (this.quiz.mode === "practice" && ans !== undefined)) {
          if (ans === item.answer) cls += " correct";
          else if (ans !== undefined) cls += " wrong";
        } else if (ans !== undefined) {
          cls += " answered";
        }
        const flagMark = this.quiz.flagged.has(item.id) ? "⚑" : idx + 1;
        return `<button class="${cls}" onclick="app.goToQuestion(${idx})">${flagMark}</button>`;
      })
      .join("");

    runner.innerHTML = `
      <div class="quiz-topbar">
        <button class="btn-secondary" onclick="app.exitQuiz()">← Quay lại chọn chế độ</button>
        <div style="display:flex; gap:10px; align-items:center;">
          ${
            this.quiz.mode === "exam"
              ? `<span class="timer-pill" id="examTimer">${this.formatTime(this.quiz.secondsLeft)}</span>`
              : `<span class="badge badge-pending">Chế độ Luyện tập</span>`
          }
          ${
            !this.quiz.submitted
              ? `<button class="btn-primary" onclick="app.submitQuiz()">Nộp bài</button>`
              : ""
          }
        </div>
      </div>

      <div class="quiz-layout">
        <div class="card">
          <div class="question-meta">
            <span class="badge badge-pending">Câu ${this.quiz.currentIndex + 1} / ${this.quiz.questions.length}</span>
            <div style="display:flex; gap:8px;">
              <button class="btn-secondary" style="padding:6px 10px; font-size:0.82rem;" onclick="app.toggleFlag(${q.id})">
                ${this.quiz.flagged.has(q.id) ? "⚑ Đã gắn cờ" : "⚐ Gắn cờ"}
              </button>
              <button class="btn-secondary" style="padding:6px 10px; font-size:0.82rem;" onclick="app.toggleBookmark(${q.id})">
                ${isBookmarked ? "⭐ Đã lưu" : "☆ Lưu câu"}
              </button>
            </div>
          </div>

          <div class="question-text">${this.formatInlineCode(q.question)}</div>

          ${
            q.code
              ? `<div class="code-box"><pre><code>${this.escapeHtml(q.code)}</code></pre></div>`
              : ""
          }

          <div class="options-list">${optionsHtml}</div>

          ${
            showFeedback
              ? `<div class="explanation-box"><strong>Giải thích:</strong> ${this.formatInlineCode(q.explain)}</div>`
              : ""
          }

          <div class="quiz-footer-actions">
            <button class="btn-secondary" ${this.quiz.currentIndex === 0 ? "disabled" : ""} onclick="app.goToQuestion(${this.quiz.currentIndex - 1})">
              ← Câu trước
            </button>
            <button class="btn-secondary" ${this.quiz.currentIndex === this.quiz.questions.length - 1 ? "disabled" : ""} onclick="app.goToQuestion(${this.quiz.currentIndex + 1})">
              Câu tiếp →
            </button>
          </div>
        </div>

        <div class="card">
          <div style="font-weight:700; font-size:0.92rem;">Danh sách câu hỏi</div>
          <div class="quiz-nav-grid">${navDots}</div>
        </div>
      </div>
    `;
  },

  selectOption(qId, optionIdx) {
    if (this.quiz.submitted) return;
    if (this.quiz.mode === "practice" && this.quiz.answers[qId] !== undefined) return;
    this.quiz.answers[qId] = optionIdx;
    this.renderQuizRunner();
  },

  goToQuestion(idx) {
    if (idx < 0 || idx >= this.quiz.questions.length) return;
    this.quiz.currentIndex = idx;
    this.renderQuizRunner();
  },

  toggleFlag(qId) {
    if (this.quiz.flagged.has(qId)) this.quiz.flagged.delete(qId);
    else this.quiz.flagged.add(qId);
    this.renderQuizRunner();
  },

  toggleBookmark(qId) {
    const idx = this.state.bookmarks.indexOf(qId);
    if (idx === -1) this.state.bookmarks.push(qId);
    else this.state.bookmarks.splice(idx, 1);
    this.saveState();
    this.renderQuizRunner();
  },

  submitQuiz() {
    this.stopTimer();
    this.quiz.submitted = true;

    let correct = 0;
    this.quiz.questions.forEach((q) => {
      if (this.quiz.answers[q.id] === q.answer) correct++;
    });

    const pct = Math.round((correct / this.quiz.questions.length) * 100);
    if (this.quiz.mode === "exam") {
      this.state.attempts += 1;
      if (this.state.bestScore === null || pct > this.state.bestScore) {
        this.state.bestScore = pct;
      }
      this.saveState();
    }

    const resultEl = document.getElementById("quizResult");
    resultEl.classList.remove("hidden");
    resultEl.innerHTML = `
      <div class="card" style="margin-bottom:20px; border-color:var(--primary);">
        <div style="display:flex; justify-content:space-between; align-items:center; flex-wrap:wrap; gap:12px;">
          <div>
            <h2>Kết quả: ${correct} / ${this.quiz.questions.length} câu đúng (${pct}%)</h2>
            <p class="subtitle">${pct >= 80 ? "Tuyệt vời! Bạn nắm rất chắc kiến thức Java OOP." : pct >= 50 ? "Khá ổn! Hãy xem lại các câu sai và phần giải thích bên dưới." : "Cần ôn lại thêm lý thuyết và các bẫy OOP nhé!"}</p>
          </div>
          <button class="btn-primary" onclick="app.exitQuiz()">Làm bài khác</button>
        </div>
      </div>
    `;

    this.renderQuizRunner();
  },

  exitQuiz() {
    this.stopTimer();
    document.getElementById("quizRunner").classList.add("hidden");
    document.getElementById("quizResult").classList.add("hidden");
    document.getElementById("quizSetup").classList.remove("hidden");
  },

  /* ================= FLASHCARDS ================= */
  getFilteredFlashcards() {
    const filter = document.getElementById("flashcardFilter").value;
    const all = window.OOP_DATA.flashcards;
    if (filter === "mastered") {
      return all.filter((c) => this.state.masteredFlashcards.includes(c.id));
    }
    if (filter === "unmastered") {
      return all.filter((c) => !this.state.masteredFlashcards.includes(c.id));
    }
    return all;
  },

  renderFlashcard() {
    const cards = this.getFilteredFlashcards();
    const cardEl = document.getElementById("flashcardCard");
    cardEl.classList.remove("flipped");

    if (cards.length === 0) {
      document.getElementById("flashcardCounter").textContent = "0 / 0";
      document.getElementById("fcTopic").textContent = "Trống";
      document.getElementById("fcFront").textContent = "Không có thẻ nào trong bộ lọc này!";
      document.getElementById("fcBack").textContent = "Hãy đổi bộ lọc sang 'Tất cả thẻ'.";
      return;
    }

    if (this.flashcardIndex >= cards.length) this.flashcardIndex = 0;
    if (this.flashcardIndex < 0) this.flashcardIndex = cards.length - 1;

    const card = cards[this.flashcardIndex];
    const isMastered = this.state.masteredFlashcards.includes(card.id);

    document.getElementById("flashcardCounter").textContent = `${this.flashcardIndex + 1} / ${cards.length}`;
    document.getElementById("fcTopic").textContent = card.topic;
    document.getElementById("fcFront").textContent = card.front;
    document.getElementById("fcBack").innerHTML = this.escapeHtml(card.back).replace(/\n/g, "<br>");

    const btn = document.getElementById("btnMasterCard");
    btn.classList.toggle("active", isMastered);
    btn.textContent = isMastered ? "✓ Đã thuộc thẻ này" : "✓ Đánh dấu đã thuộc";
  },

  flipFlashcard() {
    document.getElementById("flashcardCard").classList.toggle("flipped");
  },

  nextFlashcard() {
    this.flashcardIndex++;
    this.renderFlashcard();
  },

  prevFlashcard() {
    this.flashcardIndex--;
    this.renderFlashcard();
  },

  toggleMasterFlashcard() {
    const cards = this.getFilteredFlashcards();
    if (cards.length === 0) return;
    const card = cards[this.flashcardIndex];
    const idx = this.state.masteredFlashcards.indexOf(card.id);
    if (idx === -1) this.state.masteredFlashcards.push(card.id);
    else this.state.masteredFlashcards.splice(idx, 1);
    this.saveState();
    this.renderFlashcard();
  },

  /* ================= TRAPS ================= */
  renderTraps() {
    const q = (document.getElementById("trapSearch").value || "").toLowerCase().trim();
    const list = window.OOP_DATA.traps.filter(
      (t) =>
        t.title.toLowerCase().includes(q) ||
        t.tag.toLowerCase().includes(q) ||
        t.desc.toLowerCase().includes(q)
    );

    const grid = document.getElementById("trapsGrid");
    if (list.length === 0) {
      grid.innerHTML = `<div class="card">Không tìm thấy mục nào khớp với "${this.escapeHtml(q)}".</div>`;
      return;
    }

    grid.innerHTML = list
      .map(
        (t) => `
        <div class="trap-card">
          <div class="trap-title">
            <span>${this.formatInlineCode(t.title)}</span>
            <span class="trap-tag">${t.tag}</span>
          </div>
          <p style="color:var(--text-muted); font-size:0.92rem;">${this.formatInlineCode(t.desc)}</p>
        </div>
      `
      )
      .join("");
  },

  /* ================= ESSAYS & TEMPLATE ================= */
  copyCodeBox(btn) {
    const codeEl = btn.closest(".code-box")?.querySelector("pre code");
    if (!codeEl) return;
    navigator.clipboard.writeText(codeEl.textContent).then(() => {
      const old = btn.textContent;
      btn.textContent = "Đã chép!";
      setTimeout(() => (btn.textContent = old), 1200);
    });
  },

  toggleEssayComplete(id) {
    if (!Array.isArray(this.state.completedEssays)) this.state.completedEssays = [];
    const idx = this.state.completedEssays.indexOf(id);
    if (idx === -1) this.state.completedEssays.push(id);
    else this.state.completedEssays.splice(idx, 1);
    this.saveState();
    this.renderEssays();
  },

  renderEssays() {
    const allEssays = window.OOP_DATA.essays || [];
    const tabsEl = document.getElementById("essayTabs");
    const contentEl = document.getElementById("essayContent");
    if (!tabsEl || !contentEl || allEssays.length === 0) return;

    const filterVal = document.getElementById("essayFilter")?.value || "all";
    const searchVal = (document.getElementById("essaySearch")?.value || "").toLowerCase().trim();
    const completedList = this.state.completedEssays || [];

    const filtered = allEssays.filter((e) => {
      if (filterVal === "goc" && !(e.id === "template" || e.id.startsWith("de-01") || e.id.startsWith("de-02"))) {
        return false;
      }
      if ((filterVal === "Số học" || filterVal === "Mảng") && e.q1Tag !== filterVal) {
        return false;
      }
      if (searchVal) {
        const hay = `${e.title} ${e.shortDesc} ${e.prompt1} ${e.prompt2}`.toLowerCase();
        if (!hay.includes(searchVal)) return false;
      }
      return true;
    });

    if (filtered.length === 0) {
      tabsEl.innerHTML = `<div class="card" style="padding:12px; font-size:0.88rem;">Không tìm thấy đề phù hợp.</div>`;
      contentEl.innerHTML = `<p class="muted">Hãy thử từ khóa khác hoặc chọn "Tất cả".</p>`;
      return;
    }

    tabsEl.innerHTML = filtered
      .map((e) => {
        const active = e.id === this.currentEssayId ? "active" : "";
        const done = completedList.includes(e.id) ? "✓" : "";
        return `
          <button class="topic-tab ${active}" onclick="app.selectEssay('${e.id}')">
            <span>${e.title}</span>
            <span>${done}</span>
          </button>
        `;
      })
      .join("");

    const item = filtered.find((e) => e.id === this.currentEssayId) || filtered[0];
    this.currentEssayId = item.id;
    const isDone = completedList.includes(item.id);

    contentEl.innerHTML = `
      <div class="topic-header">
        <div>
          <h2>${item.title}</h2>
          <p class="subtitle">${item.shortDesc}</p>
        </div>
        <button class="btn-success ${isDone ? "active" : ""}" onclick="app.toggleEssayComplete('${item.id}')">
          ${isDone ? "✓ Đã ôn đề này" : "Đánh dấu đã ôn"}
        </button>
      </div>

      <div class="topic-section">
        <h3>Câu 1</h3>
        <div class="exam-prompt" style="margin-bottom:12px; line-height:1.7;">${this.formatExamPrompt(item.prompt1)}</div>
        ${
          item.spec
            ? `<div style="margin-bottom:12px;">
                <label style="display:block; font-weight:600; font-size:0.88rem; margin-bottom:6px;">✍️ Tự viết / dán code Câu 1 để kiểm tra & chạy thử:</label>
                <textarea id="editor-q1" class="code-editor" onkeydown="app.handleEditorTab(event)" placeholder="Dán hoặc tự gõ code Java Câu 1 vào đây..."></textarea>
                <label style="display:block; font-weight:600; font-size:0.84rem; margin-top:8px;">⌨️ Input đầu vào cho Scanner (mỗi giá trị 1 dòng hoặc cách nhau khoảng trắng):</label>
                <textarea id="stdin-q1" class="stdin-editor" placeholder="Ví dụ: 6 (hoặc 4 rồi 2.5 7.1 3.0 9.8)"></textarea>
                <div style="display:flex; gap:10px; margin-top:8px; flex-wrap:wrap;">
                  <button class="btn-primary" style="padding:8px 14px; font-size:0.86rem;" onclick="app.runJavaCode(1)">▶ Chạy thử Java</button>
                  <button class="btn-success" style="padding:8px 14px; font-size:0.86rem;" onclick="app.checkUserCode(1)">✅ Kiểm tra cấu trúc</button>
                  <button class="btn-secondary" style="padding:8px 14px; font-size:0.86rem;" onclick="app.fillSampleStdin(1)">📋 Điền Input mẫu</button>
                  <button class="btn-secondary" style="padding:8px 14px; font-size:0.86rem;" onclick="app.toggleOutput('hint-q1')">💡 Gợi ý cách làm</button>
                  <button class="btn-secondary" style="padding:8px 14px; font-size:0.86rem;" onclick="app.toggleOutput('sample-q1')">👁️ Hiện / Ẩn code mẫu Câu 1</button>
                </div>
                <div id="hint-q1" class="explanation-box hidden">${item.hint1 || ""}</div>
                <div id="run-res-1" class="run-results hidden"></div>
                <div id="check-res-1" class="check-results hidden"></div>
              </div>`
            : ""
        }
        <div id="sample-q1" class="${item.spec ? "hidden" : ""}">
          <div class="code-box">
            <div class="code-box-header">
              <span>${item.code1Title}</span>
              <div class="code-actions">
                <button class="code-btn" onclick="app.copyCodeBox(this)">Copy Code</button>
              </div>
            </div>
            <pre><code>${this.escapeHtml(item.code1)}</code></pre>
          </div>
        </div>
      </div>

      <div class="topic-section">
        <h3>Câu 2</h3>
        <div class="exam-prompt" style="margin-bottom:12px; line-height:1.7;">${this.formatExamPrompt(item.prompt2)}</div>
        ${
          item.spec
            ? `<div style="margin-bottom:12px;">
                <label style="display:block; font-weight:600; font-size:0.88rem; margin-bottom:6px;">✍️ Tự viết / dán code Câu 2 (Lớp ${item.spec.cls}) để kiểm tra & chạy thử:</label>
                <textarea id="editor-q2" class="code-editor" onkeydown="app.handleEditorTab(event)" placeholder="Dán hoặc tự gõ code Java Câu 2 (class ${item.spec.cls} + Main) vào đây..."></textarea>
                <label style="display:block; font-weight:600; font-size:0.84rem; margin-top:8px;">⌨️ Input đầu vào cho 3 đối tượng (mỗi thuộc tính 1 dòng):</label>
                <textarea id="stdin-q2" class="stdin-editor" placeholder="Bấm 'Điền Input mẫu' để tự điền nhanh 12 dòng cho 3 đối tượng..."></textarea>
                <div style="display:flex; gap:10px; margin-top:8px; flex-wrap:wrap;">
                  <button class="btn-primary" style="padding:8px 14px; font-size:0.86rem;" onclick="app.runJavaCode(2)">▶ Chạy thử Java</button>
                  <button class="btn-success" style="padding:8px 14px; font-size:0.86rem;" onclick="app.checkUserCode(2)">✅ Kiểm tra cấu trúc</button>
                  <button class="btn-secondary" style="padding:8px 14px; font-size:0.86rem;" onclick="app.fillSampleStdin(2)">📋 Điền Input mẫu</button>
                  <button class="btn-secondary" style="padding:8px 14px; font-size:0.86rem;" onclick="app.toggleOutput('hint-q2')">💡 Gợi ý cách làm</button>
                  <button class="btn-secondary" style="padding:8px 14px; font-size:0.86rem;" onclick="app.toggleOutput('sample-q2')">👁️ Hiện / Ẩn code mẫu Câu 2</button>
                </div>
                <div id="hint-q2" class="explanation-box hidden">${item.hint2 || ""}</div>
                <div id="run-res-2" class="run-results hidden"></div>
                <div id="check-res-2" class="check-results hidden"></div>
              </div>`
            : ""
        }
        <div id="sample-q2" class="${item.spec ? "hidden" : ""}">
          <div class="code-box">
            <div class="code-box-header">
              <span>${item.code2Title}</span>
              <div class="code-actions">
                <button class="code-btn" onclick="app.copyCodeBox(this)">Copy Code</button>
              </div>
            </div>
            <pre><code>${this.escapeHtml(item.code2)}</code></pre>
          </div>
        </div>
      </div>
      ${item.guideHtml || ""}
    `;
  },

  formatExamPrompt(text) {
    return this.escapeHtml(text)
      .split("\n")
      .map((line) => {
        const trimmed = line.trim();
        if (trimmed.startsWith("+")) {
          return `<div style="padding-left:20px; margin:4px 0;">${trimmed}</div>`;
        }
        return `<p style="text-indent:20px; margin:6px 0;">${trimmed}</p>`;
      })
      .join("");
  },

  handleEditorTab(e) {
    if (e.key === "Tab") {
      e.preventDefault();
      const el = e.target;
      const start = el.selectionStart;
      const end = el.selectionEnd;
      el.value = el.value.substring(0, start) + "    " + el.value.substring(end);
      el.selectionStart = el.selectionEnd = start + 4;
    }
  },

  fillSampleStdin(part) {
    const item = (window.OOP_DATA.essays || []).find((e) => e.id === this.currentEssayId);
    const stdinEl = document.getElementById(`stdin-q${part}`);
    if (!item || !item.spec || !stdinEl) return;

    if (part === 1) {
      const k = item.spec.q1Key;
      if (k === "mangThuc_max" || k === "mangThuc_minDemDuong") {
        stdinEl.value = "4\n2.5\n7.8\n-1.2\n5.4";
      } else if (k === "mangNguyen_tongChanTBC" || k === "mangNguyen_chiaHet3Va5") {
        stdinEl.value = "5\n3\n10\n15\n4\n9";
      } else if (k === "doiXung_tongChuSo") {
        stdinEl.value = "121";
      } else if (k === "chinhPhuong_tongChan") {
        stdinEl.value = "16";
      } else {
        stdinEl.value = "6";
      }
    } else {
      const lines = [];
      for (let i = 1; i <= 3; i++) {
        item.spec.fields.forEach((f) => {
          if (f.type === "int") lines.push(String(20 + i * 5));
          else if (f.type === "float") lines.push(String((1.5 + i * 0.5).toFixed(1)));
          else lines.push(`${f.name}_${i}`);
        });
      }
      stdinEl.value = lines.join("\n");
    }
  },

  async runJavaCode(part) {
    const codeEl = document.getElementById(`editor-q${part}`);
    const stdinEl = document.getElementById(`stdin-q${part}`);
    const resEl = document.getElementById(`run-res-${part}`);
    if (!codeEl || !resEl) return;

    const rawCode = codeEl.value.trim();
    if (!rawCode) {
      resEl.classList.remove("hidden");
      resEl.innerHTML = `<div class="run-status-err">❌ Bạn chưa nhập code Java để chạy thử.</div>`;
      return;
    }

    // Xử lý tương thích Judge0 CE (file Main.java):
    // 1. Sửa dấu ngoặc kép thông minh (nếu copy từ Word/Zalo) & bỏ dòng package ...;
    let sourceCode = rawCode
      .replace(/[“”]/g, '"')
      .replace(/[‘’]/g, "'")
      .replace(/^\uFEFF/, "")
      .replace(/^\s*package\s+[^;]+;\s*/gm, "");

    // 2. Tự thêm import java.util.Scanner; nếu người dùng có dùng Scanner mà quên import
    if (/\bScanner\b/.test(sourceCode) && !/import\s+java\.util\.(\*|Scanner)\s*;/.test(sourceCode)) {
      sourceCode = "import java.util.Scanner;\n" + sourceCode;
    }

    // 3. Nếu chưa có class Main, giữ nguyên tên lớp & constructor gốc rồi tạo cầu nối Main.main()
    if (!/\bclass\s+Main\b/.test(sourceCode)) {
      const pubMatch = sourceCode.match(/\bpublic\s+class\s+([A-Za-z_]\w*)/);
      if (pubMatch) {
        const clsName = pubMatch[1];
        sourceCode = sourceCode.replace(/\bpublic\s+class\s+([A-Za-z_]\w*)/, "class $1");
        if (/\bpublic\s+static\s+void\s+main\s*\(/.test(sourceCode)) {
          sourceCode += `\n\npublic class Main {\n    public static void main(String[] args) {\n        ${clsName}.main(args);\n    }\n}`;
        }
      }
    }

    resEl.classList.remove("hidden");
    resEl.innerHTML = `<div>⏳ Đang biên dịch và chạy Java trên máy chủ...</div>`;

    try {
      const resp = await fetch("https://ce.judge0.com/submissions?base64_encoded=false&wait=true", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          source_code: sourceCode,
          language_id: 62,
          stdin: stdinEl ? stdinEl.value : ""
        })
      });

      if (!resp.ok) {
        throw new Error(`HTTP ${resp.status}`);
      }

      const data = await resp.json();
      const statusDesc = data.status?.description || "Unknown";
      const isOk = data.status?.id === 3;
      const timeStr = data.time ? ` (${data.time}s)` : "";

      let html = `<div class="${isOk ? "run-status-ok" : "run-status-err"}">${isOk ? "✅" : "❌"} Trạng thái: ${this.escapeHtml(statusDesc)}${timeStr}</div>`;

      if (data.compile_output) {
        html += `<div style="margin-top:6px;"><strong>Lỗi biên dịch:</strong></div><pre style="margin:4px 0; color:#fca5a5;">${this.escapeHtml(data.compile_output)}</pre>`;
      }
      if (data.stderr) {
        html += `<div style="margin-top:6px;"><strong>Lỗi khi chạy (Runtime):</strong></div><pre style="margin:4px 0; color:#fca5a5;">${this.escapeHtml(data.stderr)}</pre>`;
        if (/NoSuchElementException|InputMismatchException|NumberFormatException/.test(data.stderr)) {
          html += `<div style="margin-top:6px; color:#fbbf24;">💡 Gợi ý: Lỗi này thường do ô <strong>Input đầu vào</strong> đang trống hoặc sai kiểu dữ liệu. Hãy bấm nút <strong>"📋 Điền Input mẫu"</strong> rồi bấm chạy lại!</div>`;
        }
      }
      if (data.stdout !== null && data.stdout !== undefined && data.stdout !== "") {
        html += `<div style="margin-top:6px;"><strong>Kết quả màn hình (Output):</strong></div><pre style="margin:4px 0; color:#86efac;">${this.escapeHtml(data.stdout)}</pre>`;
      } else if (isOk) {
        html += `<div style="margin-top:6px; color:#94a3b8;">(Chương trình chạy xong nhưng không có dữ liệu in ra màn hình)</div>`;
      }

      resEl.innerHTML = html;
    } catch (err) {
      resEl.innerHTML = `<div class="run-status-err">❌ Không thể kết nối trình biên dịch online (${this.escapeHtml(err.message)}). Bạn vẫn có thể dùng nút "✅ Kiểm tra cấu trúc" offline!</div>`;
    }
  },

  checkBalancedBrackets(code) {
    const cleaned = code
      .replace(/\/\/.*$/gm, "")
      .replace(/\/\*[\s\S]*?\*\//g, "")
      .replace(/"(?:\\.|[^"\\])*"/g, '""')
      .replace(/'(?:\\.|[^'\\])*'/g, "''");
    const stack = [];
    const pairs = { ")": "(", "}": "{", "]": "[" };
    for (const ch of cleaned) {
      if (ch === "(" || ch === "{" || ch === "[") stack.push(ch);
      else if (pairs[ch]) {
        if (stack.pop() !== pairs[ch]) return false;
      }
    }
    return stack.length === 0;
  },

  checkUserCode(part) {
    const item = (window.OOP_DATA.essays || []).find((e) => e.id === this.currentEssayId);
    if (!item || !item.spec) return;
    const code = (document.getElementById(`editor-q${part}`)?.value || "").trim();
    const resEl = document.getElementById(`check-res-${part}`);
    if (!resEl) return;

    resEl.classList.remove("hidden");
    if (!code) {
      resEl.innerHTML = `<div class="check-item fail">❌ Bạn chưa nhập code để kiểm tra.</div>`;
      return;
    }

    const checks = [];
    const addCheck = (ok, okMsg, failMsg) =>
      checks.push({ status: ok ? "ok" : "fail", text: ok ? `✅ ${okMsg}` : `❌ ${failMsg}` });

    addCheck(
      this.checkBalancedBrackets(code),
      "Cân bằng ngoặc {}, (), [] hợp lệ.",
      "Lỗi cú pháp: Ngoặc {}, () hoặc [] chưa đóng/mở khớp nhau!"
    );
    addCheck(
      /Scanner/.test(code) && /System\.in/.test(code),
      "Có sử dụng Scanner(System.in) để nhập từ bàn phím.",
      "Thiếu Scanner(System.in) để nhập dữ liệu."
    );
    addCheck(
      /public\s+static\s+void\s+main\s*\(\s*String/.test(code),
      "Có hàm main chuẩn `public static void main(String[] args)`.",
      "Thiếu hàm `public static void main(String[] args)`."
    );

    if (part === 1) {
      addCheck(
        /(for|while)\s*\(/.test(code),
        "Có sử dụng vòng lặp (for / while) để xử lý.",
        "Chưa thấy vòng lặp `for` hoặc `while`."
      );
      addCheck(
        /System\.out\.print/.test(code),
        "Có lệnh hiển thị kết quả ra màn hình.",
        "Thiếu `System.out.print` / `println` hiển thị kết quả."
      );
      if (item.spec.q1Key.startsWith("mang")) {
        addCheck(
          /\[\s*\]/.test(code) && /new\s+(int|double|float)/.test(code),
          "Có khai báo và cấp phát mảng.",
          "Chưa thấy khai báo cấp phát mảng (`new int[n]` hoặc `new double[n]`)."
        );
      }
    } else {
      const cls = item.spec.cls;
      addCheck(
        new RegExp(`class\\s+${cls}\\b`).test(code),
        `Đã khai báo đúng tên lớp \`class ${cls}\`.`,
        `Chưa thấy khai báo \`class ${cls}\` đúng tên đề yêu cầu.`
      );

      const missingFields = item.spec.fields.filter((f) => !new RegExp(`\\b${f.name}\\b`).test(code));
      addCheck(
        missingFields.length === 0,
        `Có đủ 4 thuộc tính (${item.spec.fields.map((f) => f.name).join(", ")}).`,
        `Thiếu thuộc tính: ${missingFields.map((f) => f.name).join(", ")}.`
      );

      addCheck(
        /private\s+/.test(code),
        "Có dùng `private` để đóng gói thuộc tính.",
        "Nên khai báo các thuộc tính là `private` để đảm bảo tính đóng gói."
      );

      const hasEmptyCtor = new RegExp(`public\\s+${cls}\\s*\\(\\s*\\)`).test(code);
      const hasParamCtor = new RegExp(`public\\s+${cls}\\s*\\([^)]+\\)`).test(code);
      addCheck(
        hasEmptyCtor && hasParamCtor,
        "Có đủ 2 constructor (không tham số và có tham số).",
        "Thiếu 1 trong 2 constructor (rỗng hoặc có 4 tham số)."
      );

      addCheck(
        /get[A-Z]\w*\s*\(/.test(code) && /set[A-Z]\w*\s*\(/.test(code),
        "Có các phương thức Getter và Setter.",
        "Thiếu phương thức Getter hoặc Setter."
      );

      addCheck(
        new RegExp(`\\b${item.spec.calcName}\\s*\\(`).test(code),
        `Có phương thức tính toán \`${item.spec.calcName}()\`.`,
        `Chưa thấy phương thức \`${item.spec.calcName}()\`.`
      );

      addCheck(
        /\bnhap\s*\(/.test(code) && /\bhienThi\s*\(/.test(code),
        "Có phương thức `nhap()` và `hienThi()`.",
        "Thiếu phương thức `nhap()` hoặc `hienThi()`."
      );

      addCheck(
        new RegExp(`new\\s+${cls}\\s*\\[\\s*3\\s*\\]`).test(code),
        `Trong main có tạo mảng 3 đối tượng \`new ${cls}[3]\`.`,
        `Chưa thấy khai báo mảng 3 phần tử \`new ${cls}[3]\` trong main.`
      );

      if (/next(Int|Float|Double)\s*\(\s*\)/.test(code) && /nextLine\s*\(\s*\)/.test(code)) {
        checks.push({
          status: "warn",
          text: "⚠️ Cảnh báo trôi lệnh: Bạn đang dùng `nextInt()/nextFloat()` chung với `nextLine()`. Hãy dùng `Integer.parseInt(sc.nextLine())` / `Float.parseFloat(sc.nextLine())`!"
        });
      }
    }

    const total = checks.filter((c) => c.status !== "warn").length;
    const passed = checks.filter((c) => c.status === "ok").length;
    const pct = Math.round((passed / total) * 100);

    resEl.innerHTML = `
      <div style="font-weight:700; margin-bottom:10px;">
        Kết quả kiểm tra: ${passed} / ${total} tiêu chí đạt (${pct}%)
      </div>
      ${checks
        .map((c) => `<div class="check-item ${c.status}">${this.formatInlineCode(c.text)}</div>`)
        .join("")}
    `;
  },

  selectEssay(id) {
    this.currentEssayId = id;
    this.renderEssays();
  },

  /* ================= ORAL EXAM & LIVE TWEAKS ================= */
  toggleOralMaster(id) {
    if (!Array.isArray(this.state.masteredOral)) this.state.masteredOral = [];
    const idx = this.state.masteredOral.indexOf(id);
    if (idx === -1) this.state.masteredOral.push(id);
    else this.state.masteredOral.splice(idx, 1);
    this.saveState();
    this.renderOral();
  },

  toggleOralAnswer(id) {
    const el = document.getElementById(`oral-ans-${id}`);
    if (el) el.classList.toggle("hidden");
  },

  renderOral() {
    const tweaksEl = document.getElementById("liveTweaksList");
    const oralEl = document.getElementById("oralList");
    if (!tweaksEl || !oralEl) return;

    const tweaks = window.OOP_DATA.liveTweaks || [];
    tweaksEl.innerHTML = tweaks
      .map(
        (t) => `
        <div class="trap-card" style="min-width:0;">
          <div class="trap-title">${t.title}</div>
          <p class="muted" style="margin:6px 0 10px; font-size:0.86rem;">${t.desc}</p>
          <div class="code-box" style="margin:0;">
            <div class="code-box-header">
              <span>Mẫu sửa code</span>
              <button class="code-btn" onclick="app.copyCodeBox(this)">Copy</button>
            </div>
            <pre><code>${this.escapeHtml(t.code)}</code></pre>
          </div>
        </div>
      `
      )
      .join("");

    const filter = document.getElementById("oralFilter")?.value || "all";
    const questions = (window.OOP_DATA.oralQuestions || []).filter(
      (q) => filter === "all" || q.type === filter
    );
    const mastered = this.state.masteredOral || [];

    oralEl.innerHTML = questions
      .map((q, idx) => {
        const isDone = mastered.includes(q.id);
        const tag = q.type === "code" ? "Hỏi trên Code" : "Lý thuyết OOP";
        const ansHtml = this.formatInlineCode(q.answer)
          .replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>")
          .replace(/\n/g, "<br>");
        return `
          <div class="card" style="padding:16px 18px;">
            <div style="display:flex; justify-content:space-between; align-items:flex-start; gap:12px; flex-wrap:wrap;">
              <div style="flex:1; min-width:220px;">
                <span class="trap-tag" style="margin-bottom:6px; display:inline-block;">Câu ${idx + 1} • ${tag}</span>
                <div style="font-weight:700; font-size:1rem;">${this.formatInlineCode(q.question)}</div>
              </div>
              <div style="display:flex; gap:8px; flex-shrink:0;">
                <button class="btn-secondary" style="padding:7px 12px; font-size:0.84rem;" onclick="app.toggleOralAnswer('${q.id}')">
                  👁️ Xem gợi ý trả lời
                </button>
                <button class="btn-success ${isDone ? "active" : ""}" style="padding:7px 12px; font-size:0.84rem;" onclick="app.toggleOralMaster('${q.id}')">
                  ${isDone ? "✓ Đã thuộc" : "Đánh dấu thuộc"}
                </button>
              </div>
            </div>
            <div id="oral-ans-${q.id}" class="explanation-box hidden" style="margin-top:12px;">
              ${ansHtml}
            </div>
          </div>
        `;
      })
      .join("");
  },

  formatInlineCode(str) {
    return this.escapeHtml(str).replace(/`([^`]+)`/g, "<code>$1</code>");
  },

  escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }
};

document.addEventListener("DOMContentLoaded", () => app.init());
