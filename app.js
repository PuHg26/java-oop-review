const STORAGE_KEY = "java_oop_review_v1";

const app = {
  state: {
    theme: "dark",
    completedTopics: [],
    completedEssays: [],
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

          <div class="question-text">${this.escapeHtml(q.question)}</div>

          ${
            q.code
              ? `<div class="code-box"><pre><code>${this.escapeHtml(q.code)}</code></pre></div>`
              : ""
          }

          <div class="options-list">${optionsHtml}</div>

          ${
            showFeedback
              ? `<div class="explanation-box"><strong>Giải thích:</strong> ${q.explain}</div>`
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
            <span>${t.title}</span>
            <span class="trap-tag">${t.tag}</span>
          </div>
          <p style="color:var(--text-muted); font-size:0.92rem;">${t.desc}</p>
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
        <p style="margin-bottom:10px;">${this.escapeHtml(item.prompt1)}</p>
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

      <div class="topic-section">
        <h3>Câu 2</h3>
        <p style="margin-bottom:10px;">${this.escapeHtml(item.prompt2)}</p>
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
    `;
  },

  selectEssay(id) {
    this.currentEssayId = id;
    this.renderEssays();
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
