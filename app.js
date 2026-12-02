(() => {
  const PROFILES_KEY = "abp_crm_profiles_v1";
  const ACTIVE_USER_KEY = "abp_crm_active_user_v1";
  const THEME_KEY = "abp_crm_mcq_theme";
  const LETTERS = ["A", "B", "C", "D"];

  const state = {
    activeUser: null,
    mode: "section",
    activeSectionId: 1,
    filter: "all",
    shuffled: false,
    currentIndex: 0,
    answers: {},
    streak: 0,
    bestStreak: 0,
    orderedIds: []
  };

  const el = {
    switchUserBtn: document.getElementById("switchUserBtn"),
    activeUserLabel: document.getElementById("activeUserLabel"),
    themeToggle: document.getElementById("themeToggle"),
    themeIcon: document.getElementById("themeIcon"),
    themeLabel: document.getElementById("themeLabel"),
    resetProgressBtn: document.getElementById("resetProgressBtn"),
    kpiAnswered: document.getElementById("kpiAnswered"),
    kpiCorrect: document.getElementById("kpiCorrect"),
    kpiIncorrect: document.getElementById("kpiIncorrect"),
    kpiAccuracy: document.getElementById("kpiAccuracy"),
    kpiStreak: document.getElementById("kpiStreak"),
    kpiBestStreak: document.getElementById("kpiBestStreak"),
    overallProgressBar: document.getElementById("overallProgressBar"),
    totalBankBadge: document.getElementById("totalBankBadge"),
    sidebar: document.getElementById("sidebar"),
    sidebarBackdrop: document.getElementById("sidebarBackdrop"),
    mobileSectionsBtn: document.getElementById("mobileSectionsBtn"),
    closeSidebarBtn: document.getElementById("closeSidebarBtn"),
    btnAllSections: document.getElementById("btnAllSections"),
    btnMissedMode: document.getElementById("btnMissedMode"),
    metaAll: document.getElementById("meta-all"),
    metaMissed: document.getElementById("meta-missed"),
    sectionNavList: document.getElementById("sectionNavList"),
    currentSectionBadge: document.getElementById("currentSectionBadge"),
    questionCounter: document.getElementById("questionCounter"),
    filterSelect: document.getElementById("filterSelect"),
    shuffleBtn: document.getElementById("shuffleBtn"),
    quizCard: document.getElementById("quizCard"),
    emptyState: document.getElementById("emptyState"),
    questionDifficulty: document.getElementById("questionDifficulty"),
    questionIdTag: document.getElementById("questionIdTag"),
    questionText: document.getElementById("questionText"),
    optionsContainer: document.getElementById("optionsContainer"),
    explanationBox: document.getElementById("explanationBox"),
    resultStatusBadge: document.getElementById("resultStatusBadge"),
    correctOptionCallout: document.getElementById("correctOptionCallout"),
    explanationText: document.getElementById("explanationText"),
    prevBtn: document.getElementById("prevBtn"),
    nextBtn: document.getElementById("nextBtn"),
    userModal: document.getElementById("userModal"),
    userProfileForm: document.getElementById("userProfileForm"),
    usernameInput: document.getElementById("usernameInput"),
    continueGuestBtn: document.getElementById("continueGuestBtn"),
    closeModalBtn: document.getElementById("closeModalBtn"),
    savedProfilesSection: document.getElementById("savedProfilesSection"),
    savedProfilesList: document.getElementById("savedProfilesList")
  };

  function openSidebar() {
    el.sidebar.classList.add("mobile-open");
    el.sidebarBackdrop.classList.remove("hidden");
  }

  function closeSidebar() {
    el.sidebar.classList.remove("mobile-open");
    el.sidebarBackdrop.classList.add("hidden");
  }

  function getUserStorageKey(name) {
    return "abp_crm_mcq_state_v2_" + encodeURIComponent(name.trim().toLowerCase());
  }

  function getSavedProfiles() {
    try {
      const raw = localStorage.getItem(PROFILES_KEY);
      const list = raw ? JSON.parse(raw) : [];
      return Array.isArray(list) ? list : [];
    } catch (_) {
      return [];
    }
  }

  function saveProfileName(name) {
    const clean = name.trim();
    if (!clean) return;
    const profiles = getSavedProfiles();
    const exists = profiles.some(p => p.toLowerCase() === clean.toLowerCase());
    if (!exists) {
      profiles.push(clean);
      localStorage.setItem(PROFILES_KEY, JSON.stringify(profiles));
    }
  }

  function initTheme() {
    const saved = localStorage.getItem(THEME_KEY) || "light";
    applyTheme(saved);
  }

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem(THEME_KEY, theme);
    if (theme === "dark") {
      el.themeIcon.textContent = "☀️";
      el.themeLabel.textContent = "Light";
    } else {
      el.themeIcon.textContent = "🌙";
      el.themeLabel.textContent = "Dark";
    }
  }

  function resetInMemoryState() {
    state.mode = "section";
    state.activeSectionId = 1;
    state.filter = "all";
    state.shuffled = false;
    state.currentIndex = 0;
    state.answers = {};
    state.streak = 0;
    state.bestStreak = 0;
    el.filterSelect.value = "all";
    el.shuffleBtn.textContent = "Shuffle";
  }

  function loadUserState(name) {
    resetInMemoryState();
    state.activeUser = name;
    localStorage.setItem(ACTIVE_USER_KEY, name);
    saveProfileName(name);
    el.activeUserLabel.textContent = name;

    try {
      const raw = localStorage.getItem(getUserStorageKey(name));
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed.answers) state.answers = parsed.answers;
        if (typeof parsed.streak === "number") state.streak = parsed.streak;
        if (typeof parsed.bestStreak === "number") state.bestStreak = parsed.bestStreak;
        if (parsed.mode) state.mode = parsed.mode;
        if (parsed.activeSectionId) state.activeSectionId = parsed.activeSectionId;
      }
    } catch (_) {
      // Ignore corrupt storage
    }

    rebuildOrder(false);
    renderAll();
  }

  function saveState() {
    if (!state.activeUser) return;
    localStorage.setItem(getUserStorageKey(state.activeUser), JSON.stringify({
      answers: state.answers,
      streak: state.streak,
      bestStreak: state.bestStreak,
      mode: state.mode,
      activeSectionId: state.activeSectionId
    }));
  }

  function openUserModal() {
    const profiles = getSavedProfiles();
    el.savedProfilesList.innerHTML = "";
    if (profiles.length > 0) {
      el.savedProfilesSection.classList.remove("hidden");
      profiles.forEach(p => {
        const chip = document.createElement("button");
        chip.type = "button";
        chip.className = "profile-chip" + (state.activeUser && p.toLowerCase() === state.activeUser.toLowerCase() ? " active" : "");
        chip.textContent = p;
        chip.addEventListener("click", () => {
          closeUserModal();
          loadUserState(p);
        });
        el.savedProfilesList.appendChild(chip);
      });
    } else {
      el.savedProfilesSection.classList.add("hidden");
    }

    el.usernameInput.value = "";
    el.userModal.classList.remove("hidden");
    setTimeout(() => el.usernameInput.focus(), 50);
  }

  function closeUserModal() {
    el.userModal.classList.add("hidden");
  }

  function getFilteredQuestions() {
    let list = QUESTIONS;
    if (state.mode === "section") {
      list = list.filter(q => q.section === state.activeSectionId);
    } else if (state.mode === "missed") {
      list = list.filter(q => state.answers[q.id] !== undefined && state.answers[q.id] !== q.a);
    }

    if (state.filter === "unanswered") {
      list = list.filter(q => state.answers[q.id] === undefined);
    } else if (state.filter === "incorrect") {
      list = list.filter(q => state.answers[q.id] !== undefined && state.answers[q.id] !== q.a);
    }

    return list;
  }

  function rebuildOrder(shouldShuffle = false) {
    const list = getFilteredQuestions();
    let ids = list.map(q => q.id);
    if (shouldShuffle) {
      for (let i = ids.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [ids[i], ids[j]] = [ids[j], ids[i]];
      }
    }
    state.orderedIds = ids;
    state.currentIndex = 0;
  }

  function getActiveQuestions() {
    const map = new Map(QUESTIONS.map(q => [q.id, q]));
    return state.orderedIds.map(id => map.get(id)).filter(Boolean);
  }

  function updateKPIs() {
    const total = QUESTIONS.length;
    const answeredIds = Object.keys(state.answers).filter(id => QUESTIONS.some(q => q.id === id));
    const answeredCount = answeredIds.length;
    let correctCount = 0;
    let incorrectCount = 0;

    for (const id of answeredIds) {
      const q = QUESTIONS.find(item => item.id === id);
      if (q && state.answers[id] === q.a) correctCount++;
      else incorrectCount++;
    }

    const accuracy = answeredCount > 0 ? Math.round((correctCount / answeredCount) * 100) : 0;
    const pct = total > 0 ? Math.round((answeredCount / total) * 100) : 0;

    el.kpiAnswered.textContent = `${answeredCount} / ${total}`;
    el.kpiCorrect.textContent = `${correctCount}`;
    el.kpiIncorrect.textContent = `${incorrectCount} incorrect`;
    el.kpiAccuracy.textContent = `${accuracy}%`;
    el.kpiStreak.textContent = `${state.streak}`;
    el.kpiBestStreak.textContent = `Best: ${state.bestStreak}`;
    el.overallProgressBar.style.width = `${pct}%`;
    el.totalBankBadge.textContent = `${total} Qs`;
    el.metaAll.textContent = `${answeredCount}/${total}`;
    el.metaMissed.textContent = `${incorrectCount}`;
  }

  function renderSidebar() {
    el.btnAllSections.classList.toggle("active", state.mode === "all");
    el.btnMissedMode.classList.toggle("active", state.mode === "missed");

    el.sectionNavList.innerHTML = "";
    SECTIONS.forEach(sec => {
      const secQs = QUESTIONS.filter(q => q.section === sec.id);
      const answered = secQs.filter(q => state.answers[q.id] !== undefined).length;
      const correct = secQs.filter(q => state.answers[q.id] === q.a).length;

      const btn = document.createElement("button");
      btn.className = "nav-item" + (state.mode === "section" && state.activeSectionId === sec.id ? " active" : "");
      btn.innerHTML = `
        <div class="nav-title">${sec.id}. ${sec.title}</div>
        <div class="nav-meta">${answered}/${secQs.length}${answered > 0 ? ` (${Math.round((correct / answered) * 100)}%)` : ""}</div>
      `;
      btn.addEventListener("click", () => {
        state.mode = "section";
        state.activeSectionId = sec.id;
        state.shuffled = false;
        el.shuffleBtn.textContent = "Shuffle";
        rebuildOrder(false);
        saveState();
        closeSidebar();
        renderAll();
      });
      el.sectionNavList.appendChild(btn);
    });
  }

  function renderQuestion() {
    const activeList = getActiveQuestions();
    if (activeList.length === 0) {
      el.quizCard.classList.add("hidden");
      el.emptyState.classList.remove("hidden");
      el.questionCounter.textContent = "0 / 0";
      const secObj = SECTIONS.find(s => s.id === state.activeSectionId);
      el.currentSectionBadge.textContent =
        state.mode === "all" ? "All Sections" :
        state.mode === "missed" ? "Missed" :
        `Section ${secObj ? secObj.id : ""}`;
      return;
    }

    el.quizCard.classList.remove("hidden");
    el.emptyState.classList.add("hidden");

    if (state.currentIndex >= activeList.length) state.currentIndex = activeList.length - 1;
    if (state.currentIndex < 0) state.currentIndex = 0;

    const q = activeList[state.currentIndex];
    const secObj = SECTIONS.find(s => s.id === q.section);
    el.currentSectionBadge.textContent = `Sec ${q.section}: ${secObj ? secObj.title : ""}`;
    el.questionCounter.textContent = `${state.currentIndex + 1} / ${activeList.length}`;
    el.questionDifficulty.textContent = q.diff || "HARD";
    el.questionIdTag.textContent = q.id.toUpperCase();
    el.questionText.textContent = q.q;

    const chosenIdx = state.answers[q.id];
    const isAnswered = chosenIdx !== undefined;

    el.optionsContainer.innerHTML = "";
    q.o.forEach((optText, idx) => {
      const btn = document.createElement("button");
      btn.className = "option-btn";
      btn.disabled = isAnswered;

      if (isAnswered) {
        if (idx === q.a) btn.classList.add("correct");
        else if (idx === chosenIdx) btn.classList.add("incorrect");
      }

      btn.innerHTML = `
        <span class="option-letter">${LETTERS[idx]}</span>
        <span>${optText}</span>
      `;
      btn.addEventListener("click", () => selectAnswer(q, idx));
      el.optionsContainer.appendChild(btn);
    });

    if (isAnswered) {
      const isCorrect = chosenIdx === q.a;
      el.explanationBox.classList.remove("hidden", "is-correct", "is-incorrect");
      el.explanationBox.classList.add(isCorrect ? "is-correct" : "is-incorrect");

      el.resultStatusBadge.className = "result-badge " + (isCorrect ? "pass" : "fail");
      el.resultStatusBadge.textContent = isCorrect ? "Correct" : "Incorrect";
      el.correctOptionCallout.textContent = `Correct Answer: Option ${LETTERS[q.a]}`;
      el.explanationText.textContent = q.e;
    } else {
      el.explanationBox.classList.add("hidden");
    }

    el.prevBtn.disabled = state.currentIndex === 0;
    el.nextBtn.disabled = state.currentIndex >= activeList.length - 1;
  }

  function selectAnswer(question, idx) {
    if (state.answers[question.id] !== undefined) return;
    state.answers[question.id] = idx;

    if (idx === question.a) {
      state.streak += 1;
      if (state.streak > state.bestStreak) state.bestStreak = state.streak;
    } else {
      state.streak = 0;
    }

    saveState();
    updateKPIs();
    renderSidebar();
    renderQuestion();
  }

  function renderAll() {
    updateKPIs();
    renderSidebar();
    renderQuestion();
  }

  // Event Listeners
  el.mobileSectionsBtn.addEventListener("click", openSidebar);
  el.closeSidebarBtn.addEventListener("click", closeSidebar);
  el.sidebarBackdrop.addEventListener("click", closeSidebar);

  el.switchUserBtn.addEventListener("click", openUserModal);

  el.userProfileForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const entered = el.usernameInput.value.trim();
    if (!entered) return;
    closeUserModal();
    loadUserState(entered);
  });

  el.continueGuestBtn.addEventListener("click", () => {
    closeUserModal();
    loadUserState("Guest");
  });

  el.closeModalBtn.addEventListener("click", () => {
    closeUserModal();
    if (!state.activeUser) loadUserState("Guest");
  });

  el.themeToggle.addEventListener("click", () => {
    const current = document.documentElement.getAttribute("data-theme");
    applyTheme(current === "dark" ? "light" : "dark");
  });

  el.resetProgressBtn.addEventListener("click", () => {
    if (!confirm(`Reset all progress for "${state.activeUser}"?`)) return;
    state.answers = {};
    state.streak = 0;
    state.bestStreak = 0;
    saveState();
    rebuildOrder(state.shuffled);
    renderAll();
  });

  el.btnAllSections.addEventListener("click", () => {
    state.mode = "all";
    rebuildOrder(state.shuffled);
    saveState();
    closeSidebar();
    renderAll();
  });

  el.btnMissedMode.addEventListener("click", () => {
    state.mode = "missed";
    state.filter = "all";
    el.filterSelect.value = "all";
    rebuildOrder(false);
    saveState();
    closeSidebar();
    renderAll();
  });

  el.filterSelect.addEventListener("change", (e) => {
    state.filter = e.target.value;
    rebuildOrder(state.shuffled);
    renderAll();
  });

  el.shuffleBtn.addEventListener("click", () => {
    state.shuffled = !state.shuffled;
    el.shuffleBtn.textContent = state.shuffled ? "Shuffled ✓" : "Shuffle";
    rebuildOrder(state.shuffled);
    renderQuestion();
  });

  el.prevBtn.addEventListener("click", () => {
    if (state.currentIndex > 0) {
      state.currentIndex--;
      renderQuestion();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  el.nextBtn.addEventListener("click", () => {
    const activeList = getActiveQuestions();
    if (state.currentIndex < activeList.length - 1) {
      state.currentIndex++;
      renderQuestion();
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && el.sidebar.classList.contains("mobile-open")) {
      closeSidebar();
      return;
    }
    if (!el.userModal.classList.contains("hidden")) return;
    if (e.target.tagName === "SELECT" || e.target.tagName === "INPUT") return;

    const activeList = getActiveQuestions();
    if (activeList.length === 0) return;

    const key = e.key.toUpperCase();
    const mapKey = { A: 0, B: 1, C: 2, D: 3, "1": 0, "2": 1, "3": 2, "4": 3 };
    if (key in mapKey) {
      const q = activeList[state.currentIndex];
      selectAnswer(q, mapKey[key]);
    } else if (e.key === "ArrowRight") {
      if (state.currentIndex < activeList.length - 1) {
        state.currentIndex++;
        renderQuestion();
      }
    } else if (e.key === "ArrowLeft") {
      if (state.currentIndex > 0) {
        state.currentIndex--;
        renderQuestion();
      }
    }
  });

  // Boot
  initTheme();
  const savedActiveUser = localStorage.getItem(ACTIVE_USER_KEY);
  if (savedActiveUser) {
    loadUserState(savedActiveUser);
  } else {
    loadUserState("Guest");
    openUserModal();
  }
})();
