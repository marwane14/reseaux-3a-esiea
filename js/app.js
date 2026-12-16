/* ==========================================================================
   MOTEUR PRINCIPAL — RÉSEAUX 3A ESIEA
   Examen Blanc 100 Q · Entraînement & Quiz (Explications) · Drill · Fiche A4 .md
   ========================================================================== */

(function () {
  const TOPICS = [
    { id: 'ch1', name: 'Chapitre 1 — Intro, Topologies & IPv4', group: 'cours' },
    { id: 'ch2', name: 'Chapitre 2 — OSI, Physique, Liaison & Switch', group: 'cours' },
    { id: 'ch3', name: 'Chapitre 3 — Réseau, Routage, FLSM & VLSM', group: 'cours' },
    { id: 'ch4', name: 'Chapitre 4 — Paquet/Trame, DNS, ARP, ICMP, DHCP', group: 'cours' },
    { id: 'tp1', name: 'TP 1 — Config IP, Hub/Switch, Telnet/SSH, ICMP', group: 'tp' },
    { id: 'tp2', name: 'TP 2 — Cisco 4321, Console, Passerelle & Câbles', group: 'tp' },
    { id: 'tp3', name: 'TP 3 — Routage Linux, Netcat, iptables & NAT', group: 'tp' },
    { id: 'tp4', name: 'TP 4 + Activité — VLSM, ARP, tcpdump & arpspoof', group: 'tp' },
    { id: 'tp5', name: 'TP 5 — Packet Tracer, Routage Statique & 0.0.0.0/0', group: 'tp' },
    { id: 'tp6', name: 'TP 6 + 4321 — Modes IOS, Sécurité, SSH & Reset', group: 'tp' },
    { id: 'tp7', name: 'TP 7 — DHCP Cisco, PAT Overload & tracert', group: 'tp' },
    { id: 'tp8', name: 'TP 8 — Infra Municipale (VLSM, DNS, Web, Triangle)', group: 'tp' }
  ];

  const TOPIC_MAP = Object.fromEntries(TOPICS.map((t) => [t.id, t]));
  const STORAGE_KEY = 'esiea_reseaux_3a_v1';

  const STATIC_BANK = [...(window.COURS_QUESTIONS || []), ...(window.TP_QUESTIONS || [])];

  // ==================== PERSISTENCE ====================
  function loadState() {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) return JSON.parse(raw);
    } catch (_) {}
    return {
      theme: 'dark',
      stats: { totalAnswered: 0, totalCorrect: 0, byTopic: {} },
      mistakes: [], // array of static question IDs or stored procedural snapshots
      examHistory: [],
      fiche: {
        nom: '',
        prenom: '',
        uid: '',
        items: [] // { key, topic, title, note }
      }
    };
  }

  let appState = loadState();
  function saveState() {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(appState)); } catch (_) {}
  }

  // ==================== SESSION STATE ====================
  let session = null;
  let timerInterval = null;
  let currentDrill = null;
  let drillStats = { streak: 0, ok: 0, total: 0, cat: 'mix' };

  // ==================== HELPERS ====================
  const $ = (sel) => document.querySelector(sel);
  const $$ = (sel) => Array.from(document.querySelectorAll(sel));

  function esc(str) {
    return String(str ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function showToast(msg) {
    const t = $('#toast');
    t.textContent = msg;
    t.classList.remove('hidden');
    clearTimeout(t._timer);
    t._timer = setTimeout(() => t.classList.add('hidden'), 2600);
  }

  function normStr(s) {
    return String(s ?? '').trim().replace(/\s+/g, ' ').toLowerCase();
  }

  function normStrictToken(s) {
    return String(s ?? '').trim().replace(/\s+/g, '').toLowerCase();
  }

  function typeGroupOf(q) {
    if (q.type === 'single' || q.type === 'multi') return 'multichoice';
    if (q.type === 'tf') return 'truefalse';
    if (q.type === 'match' || q.type === 'gap') return 'match';
    if (q.type === 'num' || q.type === 'short') return 'calc';
    if (q.type === 'multiinput') return 'multianswer';
    return 'other';
  }

  function diffLabel(d) {
    return d === 1 ? 'Fondamental' : d === 3 ? 'Piège / Avancé' : 'Niveau Examen';
  }

  function ficheKeyForQuestion(q) {
    return q.ficheTitle ? `ft_${q.topic}_${q.ficheTitle}` : `qid_${q.id}`;
  }

  function isOnFiche(key) {
    return appState.fiche.items.some((it) => it.key === key);
  }

  function toggleQuestionOnFiche(q) {
    const key = ficheKeyForQuestion(q);
    const idx = appState.fiche.items.findIndex((it) => it.key === key);
    if (idx >= 0) {
      appState.fiche.items.splice(idx, 1);
      saveState();
      updateFicheBadges();
      showToast('Retiré de votre Fiche A4');
      return false;
    }
    const topicLabel = TOPIC_MAP[q.topic] ? TOPIC_MAP[q.topic].name.split('—')[0].trim() : q.topic.toUpperCase();
    appState.fiche.items.push({
      key,
      topic: topicLabel,
      title: q.ficheTitle || q.prompt.slice(0, 70),
      note: q.ficheNote || q.explanation
    });
    saveState();
    updateFicheBadges();
    showToast('Ajouté à votre Fiche A4');
    return true;
  }

  function updateFicheBadges() {
    const n = appState.fiche.items.length;
    $('#fiche-nav-count').textContent = n;
    $('#stat-fiche-count').textContent = n;
    if ($('#fiche-items-count')) $('#fiche-items-count').textContent = n;
  }

  // ==================== NAVIGATION & THEME ====================
  const ICON_SUN = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="4"/><path d="M12 2v2"/><path d="M12 20v2"/><path d="m4.93 4.93 1.41 1.41"/><path d="m17.66 17.66 1.41 1.41"/><path d="M2 12h2"/><path d="M20 12h2"/><path d="m6.34 17.66-1.41 1.41"/><path d="m19.07 4.93-1.41 1.41"/></svg>';
  const ICON_MOON = '<svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z"/></svg>';

  function setTheme(theme) {
    appState.theme = theme;
    document.documentElement.setAttribute('data-theme', theme);
    $('#theme-icon').innerHTML = theme === 'dark' ? ICON_SUN : ICON_MOON;
    saveState();
  }

  function switchView(viewId) {
    if (session && session.mode === 'exam' && !session.finished && viewId !== 'quiz') {
      if (!confirm('Un Examen Blanc est en cours. Voulez-vous vraiment le quitter ?')) return;
      stopTimer();
      session = null;
      setExamLockUI(false);
    }

    $$('.view').forEach((v) => v.classList.remove('active'));
    const target = $(`#view-${viewId}`);
    if (target) target.classList.add('active');

    $$('.nav-tab').forEach((btn) => {
      btn.classList.toggle('active', btn.dataset.view === viewId);
    });

    if (viewId === 'home') renderDashboard();
    if (viewId === 'fiche') renderFicheView();
    if (viewId === 'memo') renderMemoView();
    if (viewId === 'drill' && !currentDrill) loadNextDrill();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }

  function setExamLockUI(locked) {
    const memoBtn = $('#nav-memo-btn');
    memoBtn.classList.toggle('disabled-exam', locked);
    memoBtn.disabled = locked;
    $('#exam-timer-pill').classList.toggle('hidden', !locked);
  }

  // ==================== DASHBOARD ====================
  function renderDashboard() {
    $('#stat-total-bank').textContent = `${STATIC_BANK.length}+`;
    $('#stat-answered').textContent = appState.stats.totalAnswered;
    const acc = appState.stats.totalAnswered > 0
      ? `${Math.round((appState.stats.totalCorrect / appState.stats.totalAnswered) * 100)}%`
      : '—';
    $('#stat-accuracy').textContent = acc;
    $('#home-mistakes-count').textContent = appState.mistakes.length;
    updateFicheBadges();

    const grid = $('#mastery-grid');
    grid.innerHTML = TOPICS.map((t) => {
      const st = appState.stats.byTopic[t.id] || { answered: 0, correct: 0 };
      const pct = st.answered > 0 ? Math.round((st.correct / st.answered) * 100) : 0;
      const staticCnt = STATIC_BANK.filter((q) => q.topic === t.id).length;
      const tagClass = t.group === 'cours' ? 'tag-cours' : 'tag-tp';
      const tagLabel = t.group === 'cours' ? 'COURS' : 'TP';
      return `<div class="mastery-card">
        <div class="mastery-top">
          <span class="mastery-tag ${tagClass}">${tagLabel}</span>
          <span class="mono small muted">${st.answered > 0 ? `${pct}% (${st.correct}/${st.answered})` : 'Pas encore testé'}</span>
        </div>
        <div class="mastery-title">${esc(t.name)}</div>
        <div class="mastery-bar"><div class="mastery-bar-fill" style="width:${pct}%"></div></div>
        <div class="mastery-bottom">
          <span>${staticCnt} Q${t.group === 'cours' || t.id === 'tp3' || t.id === 'tp4' ? ' + procédural' : ''}</span>
          <button class="btn btn-xs btn-ghost" data-quick-topic="${t.id}">Réviser</button>
        </div>
      </div>`;
    }).join('');

    grid.querySelectorAll('[data-quick-topic]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const tid = btn.dataset.quickTopic;
        startTrainingSession({
          topics: [tid],
          count: 20,
          typeGroup: 'all',
          diff: 'all',
          showExpected: true,
          includeProcedural: true,
          onlyMistakes: false
        });
      });
    });

    const histBox = $('#exam-history-box');
    if (!appState.examHistory.length) {
      histBox.innerHTML = '<p class="muted">Aucun examen blanc terminé pour l’instant. Lancez votre première simulation de 100 questions !</p>';
    } else {
      histBox.innerHTML = appState.examHistory.slice(0, 10).map((h) => `
        <div class="history-row">
          <div><strong>${esc(h.profileLabel)}</strong> · <span class="muted">${esc(h.date)}</span></div>
          <div class="mono"><strong>${h.note20} / 20</strong> (${h.correct}/${h.total} · ${h.pct}%)</div>
        </div>`).join('');
    }
  }

  // ==================== BUILD QUESTION SETS ====================
  function buildExamQuestions(count, profile) {
    const coursStatic = shuffle(STATIC_BANK.filter((q) => q.topic.startsWith('ch')));
    const tpStatic = shuffle(STATIC_BANK.filter((q) => q.topic.startsWith('tp')));

    let targetTp = Math.round(count * 0.25);
    let targetCoursStatic = Math.round(count * 0.25);
    let targetProc = count - targetTp - targetCoursStatic;

    if (profile === 'moodle') {
      targetTp = Math.round(count * 0.08);
      targetCoursStatic = Math.round(count * 0.30);
      targetProc = count - targetTp - targetCoursStatic;
    } else if (profile === 'tp-heavy') {
      targetTp = Math.min(tpStatic.length, Math.round(count * 0.45));
      targetCoursStatic = Math.round(count * 0.20);
      targetProc = count - targetTp - targetCoursStatic;
    } else if (profile === 'hard') {
      const hardStatic = shuffle(STATIC_BANK.filter((q) => q.diff >= 2));
      const pickedStatic = hardStatic.slice(0, Math.min(hardStatic.length, Math.round(count * 0.45)));
      const proc = [];
      while (proc.length < count - pickedStatic.length) {
        proc.push(
          window.Generators.genVLSMWithSVG(),
          window.Generators.genPacketFrameSVG('remote-hop1'),
          window.Generators.genPacketFrameSVG('remote-hop2'),
          window.Generators.genLongestPrefixMatch('binaryLPM'),
          window.Generators.genLongestPrefixMatch('cidrMatch'),
          window.Generators.genSubnetAudit(true),
          window.Generators.genSwitchMAC('seq3Frames'),
          window.Generators.genARPScenario('remoteTarget'),
          window.Generators.genCrossTrapQCM()
        );
      }
      return shuffle([...pickedStatic, ...proc.slice(0, count - pickedStatic.length)]);
    }

    const pickedTp = tpStatic.slice(0, Math.min(tpStatic.length, targetTp));
    const pickedCours = coursStatic.slice(0, Math.min(coursStatic.length, targetCoursStatic));
    const rem = count - pickedTp.length - pickedCours.length;
    const procBatch = window.Generators.generateBatch(Math.max(0, rem), null, 'all');
    return shuffle([...pickedTp, ...pickedCours, ...procBatch]);
  }

  function startExamSession() {
    const count = parseInt($('#exam-count-chips .chip.active').dataset.val, 10);
    const minutes = parseInt($('#exam-time-chips .chip.active').dataset.val, 10);
    const profile = $('#exam-profile-chips .chip.active').dataset.val;
    const profileLabel = $('#exam-profile-chips .chip.active').textContent.trim();
    const showExpected = $('#exam-show-expected').checked;

    const questions = buildExamQuestions(count, profile);
    launchSession({
      mode: 'exam',
      profileLabel: `Examen Blanc ${count} Q (${profileLabel})`,
      questions,
      showExpected,
      durationSec: minutes * 60
    });
  }

  function startTrainingSession(opts) {
    let pool = [];
    if (opts.onlyMistakes) {
      appState.mistakes.forEach((m) => {
        if (typeof m === 'string') {
          const found = STATIC_BANK.find((q) => q.id === m);
          if (found) pool.push(found);
        } else if (m && m.prompt) {
          pool.push(m);
        }
      });
      if (!pool.length) {
        showToast('Aucune erreur enregistrée ! Faites un quiz d’abord.');
        return;
      }
    } else {
      const staticFiltered = STATIC_BANK.filter((q) => {
        const topicOk = opts.topics.includes(q.topic);
        const typeOk = opts.typeGroup === 'all' || typeGroupOf(q) === opts.typeGroup;
        const diffOk = opts.diff === 'all' || String(q.diff) === String(opts.diff);
        return topicOk && typeOk && diffOk;
      });

      pool = shuffle(staticFiltered);
      const wanted = opts.count === 'all' ? Math.max(pool.length, 30) : parseInt(opts.count, 10);

      if (opts.includeProcedural || opts.topics.includes('proc')) {
        const needProc = opts.topics.includes('proc') && staticFiltered.length === 0
          ? wanted
          : Math.max(wanted - pool.length, Math.round(wanted * 0.35));
        const procQs = window.Generators.generateBatch(needProc, opts.topics, opts.typeGroup)
          .filter((q) => opts.diff === 'all' || String(q.diff) === String(opts.diff));
        pool = shuffle([...pool, ...procQs]);
      }

      if (!pool.length) {
        showToast('Aucune question ne correspond à ces filtres. Élargissez votre sélection.');
        return;
      }
      if (opts.count !== 'all') {
        pool = pool.slice(0, wanted);
      }
    }

    launchSession({
      mode: 'train',
      profileLabel: opts.onlyMistakes ? 'Révision de mes erreurs' : 'Entraînement & Quiz',
      questions: pool,
      showExpected: opts.showExpected,
      durationSec: 0
    });
  }

  function launchSession({ mode, profileLabel, questions, showExpected, durationSec }) {
    stopTimer();
    session = {
      mode,
      profileLabel,
      questions,
      showExpected,
      index: 0,
      answers: {},       // qIdx -> user answer
      validated: {},     // qIdx -> { ok: boolean, detail: any }
      flagged: {},       // qIdx -> boolean
      expOpen: {},       // qIdx -> boolean
      startedAt: Date.now(),
      remainingSec: durationSec,
      finished: false
    };

    if (mode === 'exam') {
      setExamLockUI(true);
      if (durationSec > 0) startTimer();
      else $('#exam-timer-display').textContent = 'Libre';
    } else {
      setExamLockUI(false);
    }

    switchView('quiz');
    renderCurrentQuestion();
    renderPalette();
  }

  // ==================== TIMER ====================
  function startTimer() {
    updateTimerDisplay();
    timerInterval = setInterval(() => {
      if (!session || session.finished) { stopTimer(); return; }
      session.remainingSec--;
      updateTimerDisplay();
      if (session.remainingSec <= 0) {
        stopTimer();
        showToast('Temps écoulé — correction automatique de l’examen.');
        finishSession();
      }
    }, 1000);
  }

  function stopTimer() {
    if (timerInterval) { clearInterval(timerInterval); timerInterval = null; }
  }

  function updateTimerDisplay() {
    const s = Math.max(0, session.remainingSec);
    const hh = String(Math.floor(s / 3600)).padStart(2, '0');
    const mm = String(Math.floor((s % 3600) / 60)).padStart(2, '0');
    const ss = String(s % 60).padStart(2, '0');
    $('#exam-timer-display').textContent = `${hh}:${mm}:${ss}`;
  }

  // ==================== GRADING ENGINE (STRICT MOODLE TOUT-OU-RIEN) ====================
  function evaluateQuestion(q, ans) {
    if (ans === undefined || ans === null) return { ok: false, empty: true };

    if (q.type === 'single') {
      return { ok: ans === q.answer };
    }
    if (q.type === 'multi') {
      if (!Array.isArray(ans) || ans.length === 0) return { ok: false, empty: true };
      const aSorted = [...ans].sort((x, y) => x - y);
      const expSorted = [...q.answers].sort((x, y) => x - y);
      const ok = aSorted.length === expSorted.length && aSorted.every((v, i) => v === expSorted[i]);
      return { ok };
    }
    if (q.type === 'tf') {
      return { ok: ans === q.answer };
    }
    if (q.type === 'gap') {
      return { ok: ans === q.answer };
    }
    if (q.type === 'match') {
      if (!Array.isArray(ans)) return { ok: false, empty: true };
      const perRow = q.rows.map((r, i) => ans[i] === r.answer);
      const ok = perRow.every(Boolean);
      return { ok, perRow };
    }
    if (q.type === 'num') {
      const cleaned = String(ans).trim().replace(',', '.').replace(/\s+/g, '');
      if (cleaned === '') return { ok: false, empty: true };
      const numVal = Number(cleaned);
      return { ok: !Number.isNaN(numVal) && Math.abs(numVal - q.answer) < 1e-6 };
    }
    if (q.type === 'short') {
      const userN = normStr(ans);
      const userS = normStrictToken(ans);
      if (!userN) return { ok: false, empty: true };
      const ok = q.answers.some((acc) => normStr(acc) === userN || normStrictToken(acc) === userS);
      return { ok };
    }
    if (q.type === 'multiinput') {
      if (!Array.isArray(ans)) return { ok: false, empty: true };
      const perField = q.fields.map((f, i) => {
        const uN = normStr(ans[i]);
        const uS = normStrictToken(ans[i]);
        if (!uN) return false;
        return f.answers.some((acc) => normStr(acc) === uN || normStrictToken(acc) === uS);
      });
      return { ok: perField.every(Boolean), perField };
    }
    return { ok: false };
  }

  function formatCorrectAnswer(q) {
    if (q.type === 'single') return q.options[q.answer];
    if (q.type === 'multi') return q.answers.map((i) => `• ${q.options[i]}`).join('\n');
    if (q.type === 'tf') return q.answer ? 'Vrai' : 'Faux';
    if (q.type === 'gap') return q.answer;
    if (q.type === 'match') return q.rows.map((r) => `${r.label} → ${r.answer}`).join('\n');
    if (q.type === 'num') return String(q.answer);
    if (q.type === 'short') return q.displayAnswer || q.answers[0];
    if (q.type === 'multiinput') return q.fields.map((f) => `${f.label} : ${f.displayAnswer}`).join('\n');
    return '';
  }

  function formatUserAnswer(q, ans) {
    if (ans === undefined || ans === null || ans === '' || (Array.isArray(ans) && ans.every((x) => !x && x !== 0))) {
      return '(Non répondu)';
    }
    if (q.type === 'single') return q.options[ans] ?? '(Non répondu)';
    if (q.type === 'multi') return ans.length ? ans.map((i) => `• ${q.options[i]}`).join('\n') : '(Non répondu)';
    if (q.type === 'tf') return ans ? 'Vrai' : 'Faux';
    if (q.type === 'gap') return ans;
    if (q.type === 'match') return q.rows.map((r, i) => `${r.label} → ${ans[i] || '—'}`).join('\n');
    if (q.type === 'num' || q.type === 'short') return String(ans);
    if (q.type === 'multiinput') return q.fields.map((f, i) => `${f.label} : ${ans[i] || '—'}`).join('\n');
    return '';
  }

  // ==================== RENDER CURRENT QUESTION ====================
  function renderCurrentQuestion() {
    const idx = session.index;
    const q = session.questions[idx];
    const total = session.questions.length;
    const isExam = session.mode === 'exam';
    const valRes = session.validated[idx];
    const userAns = session.answers[idx];

    const modeBadge = $('#quiz-mode-badge');
    modeBadge.textContent = isExam ? 'EXAMEN BLANC' : 'ENTRAÎNEMENT';
    modeBadge.classList.toggle('exam-mode', isExam);

    $('#quiz-topic-badge').textContent = TOPIC_MAP[q.topic] ? TOPIC_MAP[q.topic].name.split('—')[0].trim() : q.topic.toUpperCase();
    $('#quiz-diff-badge').textContent = `${diffLabel(q.diff)}${q.proc ? ' · Procédural' : ''}`;
    $('#quiz-counter').textContent = `${idx + 1} / ${total}`;
    $('#quiz-progress-fill').style.width = `${((idx + 1) / total) * 100}%`;

    const flagBtn = $('#btn-flag-question');
    flagBtn.classList.toggle('active-flag', !!session.flagged[idx]);
    flagBtn.textContent = session.flagged[idx] ? 'Marquée' : 'À revoir';

    updateFicheBtnState($('#btn-add-fiche-current'), q);
    updateFicheBtnState($('#btn-add-fiche-from-exp'), q);

    // Format Hint
    let hint = '';
    if (q.type === 'single') hint = 'QCM — 1 seule réponse attendue';
    else if (q.type === 'multi') {
      hint = session.showExpected
        ? `QCM Multiple (Tout-ou-rien) — ${q.answers.length} réponses attendues`
        : 'QCM Multiple (Tout-ou-rien) — Sélectionnez toutes les réponses exactes';
    }
    else if (q.type === 'tf') hint = 'Vrai ou Faux';
    else if (q.type === 'gap') hint = 'Texte à trous — Menu déroulant';
    else if (q.type === 'match') hint = 'Appariement — Associez chaque ligne (Tout-ou-rien)';
    else if (q.type === 'num') hint = 'Réponse numérique — Sans calculatrice, sans unité';
    else if (q.type === 'short') hint = `Réponse courte${q.formatHint ? ` — ${q.formatHint}` : ''}`;
    else if (q.type === 'multiinput') hint = 'Problème multi-champs (Style Cloze Moodle)';
    $('#q-format-hint').textContent = hint;

    $('#q-prompt').textContent = q.prompt;

    // SVG Visual
    const vis = $('#q-visual');
    if (q.svg) { vis.innerHTML = q.svg; vis.classList.remove('hidden'); }
    else { vis.innerHTML = ''; vis.classList.add('hidden'); }

    // Table
    const tbl = $('#q-table');
    if (q.table) {
      tbl.innerHTML = `<table class="data-table">
        <thead><tr>${q.table.headers.map((h) => `<th>${esc(h)}</th>`).join('')}</tr></thead>
        <tbody>${q.table.rows.map((r) => `<tr>${r.map((c) => `<td class="mono-cell">${esc(c)}</td>`).join('')}</tr>`).join('')}</tbody>
      </table>`;
      tbl.classList.remove('hidden');
    } else {
      tbl.innerHTML = ''; tbl.classList.add('hidden');
    }

    // Inputs
    const inp = $('#q-inputs');
    inp.innerHTML = '';
    const locked = !!valRes && !isExam;

    if (q.type === 'single') {
      const letters = 'abcdefg';
      inp.innerHTML = `<div class="options-list">${q.options.map((opt, i) => {
        const sel = userAns === i;
        let cls = sel ? 'selected' : '';
        if (locked) {
          if (i === q.answer) cls = 'correct';
          else if (sel) cls = 'wrong';
        }
        return `<label class="option-item ${cls}">
          <input type="radio" name="q_single" value="${i}" ${sel ? 'checked' : ''} ${locked ? 'disabled' : ''}>
          <span class="option-letter">${letters[i]}.</span>
          <span>${esc(opt)}</span>
        </label>`;
      }).join('')}</div>`;
      inp.querySelectorAll('input[type="radio"]').forEach((el) => {
        el.addEventListener('change', () => {
          session.answers[idx] = parseInt(el.value, 10);
          renderCurrentQuestion();
          renderPalette();
        });
      });
    } else if (q.type === 'multi') {
      const cur = Array.isArray(userAns) ? userAns : [];
      const letters = 'abcdefgh';
      inp.innerHTML = `<div class="options-list">${q.options.map((opt, i) => {
        const sel = cur.includes(i);
        let cls = sel ? 'selected' : '';
        if (locked) {
          const isTrue = q.answers.includes(i);
          if (sel && isTrue) cls = 'correct';
          else if (sel && !isTrue) cls = 'wrong';
          else if (!sel && isTrue) cls = 'missed';
        }
        return `<label class="option-item ${cls}">
          <input type="checkbox" value="${i}" ${sel ? 'checked' : ''} ${locked ? 'disabled' : ''}>
          <span class="option-letter">${letters[i]}.</span>
          <span>${esc(opt)}</span>
        </label>`;
      }).join('')}</div>`;
      inp.querySelectorAll('input[type="checkbox"]').forEach((el) => {
        el.addEventListener('change', () => {
          const v = parseInt(el.value, 10);
          const arr = Array.isArray(session.answers[idx]) ? session.answers[idx].slice() : [];
          if (el.checked && !arr.includes(v)) arr.push(v);
          if (!el.checked) { const p = arr.indexOf(v); if (p >= 0) arr.splice(p, 1); }
          session.answers[idx] = arr;
          renderCurrentQuestion();
          renderPalette();
        });
      });
    } else if (q.type === 'tf') {
      const opts = [{ val: true, label: 'Vrai' }, { val: false, label: 'Faux' }];
      inp.innerHTML = `<div class="options-list">${opts.map((o) => {
        const sel = userAns === o.val;
        let cls = sel ? 'selected' : '';
        if (locked) {
          if (o.val === q.answer) cls = 'correct';
          else if (sel) cls = 'wrong';
        }
        return `<label class="option-item ${cls}">
          <input type="radio" name="q_tf" value="${o.val}" ${sel ? 'checked' : ''} ${locked ? 'disabled' : ''}>
          <span><strong>${o.label}</strong></span>
        </label>`;
      }).join('')}</div>`;
      inp.querySelectorAll('input').forEach((el) => {
        el.addEventListener('change', () => {
          session.answers[idx] = el.value === 'true';
          renderCurrentQuestion();
          renderPalette();
        });
      });
    } else if (q.type === 'gap') {
      let cls = '';
      if (locked) cls = userAns === q.answer ? 'input-ok' : 'input-ko';
      inp.innerHTML = `<div class="gap-sentence">
        ${esc(q.before)}
        <select class="select-input ${cls}" id="gap-select" ${locked ? 'disabled' : ''}>
          <option value="">Choisir…</option>
          ${q.options.map((o) => `<option value="${esc(o)}" ${userAns === o ? 'selected' : ''}>${esc(o)}</option>`).join('')}
        </select>
        ${esc(q.after)}
        ${locked && userAns !== q.answer ? `<div class="field-correction">Bonne réponse : ${esc(q.answer)}</div>` : ''}
      </div>`;
      $('#gap-select').addEventListener('change', (e) => {
        session.answers[idx] = e.target.value;
        renderPalette();
      });
    } else if (q.type === 'match') {
      const cur = Array.isArray(userAns) ? userAns : q.rows.map(() => '');
      inp.innerHTML = `<div class="match-rows">${q.rows.map((r, i) => {
        let cls = '';
        if (locked) cls = cur[i] === r.answer ? 'input-ok' : 'input-ko';
        return `<div class="match-row">
          <div>${esc(r.label)}</div>
          <div>
            <select class="select-input full-width ${cls}" data-match-idx="${i}" ${locked ? 'disabled' : ''}>
              <option value="">Choisir…</option>
              ${q.choices.map((c) => `<option value="${esc(c)}" ${cur[i] === c ? 'selected' : ''}>${esc(c)}</option>`).join('')}
            </select>
            ${locked && cur[i] !== r.answer ? `<div class="field-correction">→ ${esc(r.answer)}</div>` : ''}
          </div>
        </div>`;
      }).join('')}</div>`;
      inp.querySelectorAll('[data-match-idx]').forEach((el) => {
        el.addEventListener('change', () => {
          const arr = Array.isArray(session.answers[idx]) ? session.answers[idx].slice() : q.rows.map(() => '');
          arr[parseInt(el.dataset.matchIdx, 10)] = el.value;
          session.answers[idx] = arr;
          renderPalette();
        });
      });
    } else if (q.type === 'num' || q.type === 'short') {
      let cls = '';
      if (locked) cls = valRes.ok ? 'input-ok' : 'input-ko';
      inp.innerHTML = `
        <input type="text" id="q-single-text" class="text-input mono ${cls}" value="${esc(userAns ?? '')}"
          placeholder="${esc(q.formatHint || 'Votre réponse...')}" autocomplete="off" ${locked ? 'disabled' : ''}>
        ${locked && !valRes.ok ? `<div class="field-correction">Réponse attendue : ${esc(formatCorrectAnswer(q))}</div>` : ''}`;
      const el = $('#q-single-text');
      el.addEventListener('input', () => {
        session.answers[idx] = el.value;
        renderPalette();
      });
      if (!locked) setTimeout(() => el.focus(), 30);
    } else if (q.type === 'multiinput') {
      const cur = Array.isArray(userAns) ? userAns : q.fields.map(() => '');
      inp.innerHTML = `<div class="multi-fields">${q.fields.map((f, i) => {
        let cls = '';
        if (locked) cls = (valRes.perField && valRes.perField[i]) ? 'input-ok' : 'input-ko';
        return `<div class="multi-field-row">
          <div class="multi-field-label">${esc(f.label)}</div>
          <div>
            <input type="text" class="text-input mono ${cls}" data-mi-idx="${i}" value="${esc(cur[i] ?? '')}"
              placeholder="${esc(f.placeholder || '')}" autocomplete="off" ${locked ? 'disabled' : ''}>
            ${locked && !(valRes.perField && valRes.perField[i]) ? `<div class="field-correction">→ ${esc(f.displayAnswer)}</div>` : ''}
          </div>
        </div>`;
      }).join('')}</div>`;
      inp.querySelectorAll('[data-mi-idx]').forEach((el) => {
        el.addEventListener('input', () => {
          const arr = Array.isArray(session.answers[idx]) ? session.answers[idx].slice() : q.fields.map(() => '');
          arr[parseInt(el.dataset.miIdx, 10)] = el.value;
          session.answers[idx] = arr;
          renderPalette();
        });
      });
    }

    // Buttons visibility
    $('#btn-prev-q').disabled = idx === 0;
    $('#btn-next-q').textContent = idx === total - 1 ? 'Terminer' : 'Suivante';

    const btnVal = $('#btn-validate-q');
    const btnExp = $('#btn-toggle-explanation');
    const fb = $('#q-feedback-banner');
    const expBox = $('#q-explanation-box');

    if (isExam) {
      btnVal.classList.add('hidden');
      btnExp.classList.add('hidden');
      fb.classList.add('hidden');
      expBox.classList.add('hidden');
    } else {
      btnVal.classList.toggle('hidden', !!valRes);
      btnExp.classList.remove('hidden');
      btnExp.textContent = session.expOpen[idx] ? 'Masquer l’explication' : 'Explication';

      if (valRes) {
        fb.classList.remove('hidden', 'ok', 'ko');
        fb.classList.add(valRes.ok ? 'ok' : 'ko');
        fb.textContent = valRes.ok
          ? 'Bonne réponse.'
          : `Réponse incorrecte.${q.type === 'multi' ? ' (Notation tout-ou-rien sur les QCM multiples.)' : ''}`;
      } else {
        fb.classList.add('hidden');
      }

      if (session.expOpen[idx]) {
        $('#q-explanation-body').textContent = q.explanation;
        expBox.classList.remove('hidden');
      } else {
        expBox.classList.add('hidden');
      }
    }
  }

  function updateFicheBtnState(btn, q) {
    if (!btn) return;
    const added = isOnFiche(ficheKeyForQuestion(q));
    btn.classList.toggle('added', added);
    btn.textContent = added ? 'Sur ma Fiche A4' : '+ Fiche A4';
  }

  function validateCurrentTrainQuestion() {
    if (!session || session.mode === 'exam') return;
    const idx = session.index;
    const q = session.questions[idx];
    const res = evaluateQuestion(q, session.answers[idx]);
    session.validated[idx] = res;
    recordStat(q, res.ok);
    renderCurrentQuestion();
    renderPalette();
  }

  function recordStat(q, ok) {
    appState.stats.totalAnswered++;
    if (ok) appState.stats.totalCorrect++;
    if (!appState.stats.byTopic[q.topic]) appState.stats.byTopic[q.topic] = { answered: 0, correct: 0 };
    appState.stats.byTopic[q.topic].answered++;
    if (ok) appState.stats.byTopic[q.topic].correct++;

    if (!ok) {
      if (!q.proc) {
        if (!appState.mistakes.includes(q.id)) appState.mistakes.push(q.id);
      } else {
        // Keep last 40 procedural mistakes
        appState.mistakes.push(q);
        if (appState.mistakes.length > 100) appState.mistakes.shift();
      }
    } else if (!q.proc) {
      appState.mistakes = appState.mistakes.filter((m) => m !== q.id);
    }
    saveState();
  }

  function isQuestionAnswered(idx) {
    const a = session.answers[idx];
    if (a === undefined || a === null || a === '') return false;
    if (Array.isArray(a)) return a.some((x) => x !== '' && x !== undefined && x !== null);
    return true;
  }

  function renderPalette() {
    if (!session) return;
    const total = session.questions.length;
    let answeredCnt = 0;
    const html = session.questions.map((_, i) => {
      const ans = isQuestionAnswered(i);
      if (ans) answeredCnt++;
      const v = session.validated[i];
      let cls = '';
      if (v) cls = v.ok ? 'correct' : 'wrong';
      else if (ans) cls = 'answered';
      if (i === session.index) cls += ' current';
      if (session.flagged[i]) cls += ' flagged';
      return `<button class="pal-btn ${cls}" data-pal-idx="${i}">${i + 1}</button>`;
    }).join('');
    $('#quiz-palette').innerHTML = html;
    $('#sidebar-answered-count').textContent = `${answeredCnt}/${total} répondues`;
    $('#quiz-palette').querySelectorAll('.pal-btn').forEach((btn) => {
      btn.addEventListener('click', () => {
        session.index = parseInt(btn.dataset.palIdx, 10);
        renderCurrentQuestion();
        renderPalette();
      });
    });
  }

  // ==================== FINISH SESSION & RESULTS ====================
  function finishSession() {
    if (!session) return;
    stopTimer();
    session.finished = true;
    setExamLockUI(false);

    let correct = 0;
    const byTopic = {};
    const wrongQuestions = [];

    session.questions.forEach((q, i) => {
      let res = session.validated[i];
      if (!res) {
        res = evaluateQuestion(q, session.answers[i]);
        session.validated[i] = res;
        recordStat(q, res.ok);
      }
      if (!byTopic[q.topic]) byTopic[q.topic] = { ok: 0, total: 0 };
      byTopic[q.topic].total++;
      if (res.ok) {
        correct++;
        byTopic[q.topic].ok++;
      } else {
        wrongQuestions.push(q);
      }
    });

    const total = session.questions.length;
    const pct = Math.round((correct / total) * 100);
    const note20 = ((correct / total) * 20).toFixed(2);
    const elapsedMin = Math.max(1, Math.round((Date.now() - session.startedAt) / 60000));

    if (session.mode === 'exam') {
      appState.examHistory.unshift({
        profileLabel: session.profileLabel,
        date: new Date().toLocaleString('fr-FR', { dateStyle: 'short', timeStyle: 'short' }),
        correct,
        total,
        pct,
        note20
      });
      if (appState.examHistory.length > 20) appState.examHistory.pop();
      saveState();
    }

    const circle = $('#res-score-circle');
    circle.classList.remove('good', 'mid', 'low');
    circle.classList.add(pct >= 70 ? 'good' : pct >= 50 ? 'mid' : 'low');
    $('#res-note20').textContent = note20;
    $('#res-title').textContent = session.profileLabel;
    $('#res-subtitle').textContent = pct >= 80
      ? 'Excellent niveau ! Vous êtes prêt(e) pour le partiel.'
      : pct >= 55
        ? 'Bon socle ! Ajoutez vos points faibles sur votre Fiche A4 et retravaillez vos erreurs.'
        : 'Continuez l’entraînement ciblé et mettez les notions ratées sur votre Fiche A4 !';

    $('#res-pills').innerHTML = `
      <span class="res-pill">${correct} / ${total} justes (${pct} %)</span>
      <span class="res-pill">${total - correct} erreurs</span>
      <span class="res-pill">${elapsedMin} min</span>
    `;

    $('#res-breakdown').innerHTML = Object.entries(byTopic).map(([tid, st]) => {
      const p = Math.round((st.ok / st.total) * 100);
      const name = TOPIC_MAP[tid] ? TOPIC_MAP[tid].name : tid.toUpperCase();
      return `<div class="mastery-card">
        <div class="mastery-title">${esc(name)}</div>
        <div class="mastery-bar"><div class="mastery-bar-fill" style="width:${p}%"></div></div>
        <div class="mastery-bottom"><span>${st.ok} / ${st.total}</span><strong>${p}%</strong></div>
      </div>`;
    }).join('');

    session._wrongQuestions = wrongQuestions;
    renderReviewList('all');
    switchView('results');
  }

  function renderReviewList(filter) {
    const list = $('#review-list');
    const items = session.questions.map((q, i) => ({ q, i, res: session.validated[i], ans: session.answers[i], flag: session.flagged[i] }))
      .filter((x) => {
        if (filter === 'wrong') return !x.res.ok;
        if (filter === 'flagged') return !!x.flag;
        return true;
      });

    if (!items.length) {
      list.innerHTML = '<div class="card"><p class="muted small">Aucune question dans ce filtre.</p></div>';
      return;
    }

    list.innerHTML = items.map(({ q, i, res, ans, flag }) => {
      const added = isOnFiche(ficheKeyForQuestion(q));
      const topicShort = TOPIC_MAP[q.topic] ? TOPIC_MAP[q.topic].name.split('—')[0].trim() : q.topic;
      return `<div class="review-card ${res.ok ? 'is-ok' : 'is-ko'}">
        <div class="review-head">
          <div style="display:flex;align-items:center;gap:0.4rem;flex-wrap:wrap;">
            <span class="mono small" style="font-weight:600;">#${i + 1}</span>
            <span class="status-tag ${res.ok ? 'ok' : 'ko'}">${res.ok ? 'JUSTE' : 'FAUX'}</span>
            <span class="topic-badge">${esc(topicShort)}</span>
            ${flag ? '<span class="topic-badge">Marquée</span>' : ''}
          </div>
          <div style="display:flex;gap:0.35rem;flex-wrap:wrap;">
            <button class="btn btn-xs btn-outline" data-rev-exp="${i}">Explication</button>
            <button class="btn btn-xs btn-fiche ${added ? 'added' : ''}" data-rev-fiche="${i}">
              ${added ? 'Sur ma Fiche A4' : '+ Fiche A4'}
            </button>
          </div>
        </div>
        <div style="font-weight:600;white-space:pre-line;">${esc(q.prompt)}</div>
        ${q.svg ? `<div class="question-visual" style="margin-top:0.6rem;">${q.svg}</div>` : ''}
        <div class="review-ans-grid">
          <div class="review-ans-box">
            <div class="muted small">Votre réponse :</div>
            <div class="mono" style="white-space:pre-line;">${esc(formatUserAnswer(q, ans))}</div>
          </div>
          <div class="review-ans-box">
            <div class="muted small">Réponse attendue :</div>
            <div class="mono" style="white-space:pre-line;color:var(--success);">${esc(formatCorrectAnswer(q))}</div>
          </div>
        </div>
        <div class="explanation-box hidden" id="rev-exp-box-${i}">
          <div class="explanation-body">${esc(q.explanation)}</div>
        </div>
      </div>`;
    }).join('');

    list.querySelectorAll('[data-rev-exp]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const box = $(`#rev-exp-box-${btn.dataset.revExp}`);
        box.classList.toggle('hidden');
      });
    });

    list.querySelectorAll('[data-rev-fiche]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const q = session.questions[parseInt(btn.dataset.revFiche, 10)];
        const added = toggleQuestionOnFiche(q);
        btn.classList.toggle('added', added);
        btn.textContent = added ? 'Sur ma Fiche A4' : '+ Fiche A4';
      });
    });
  }

  // ==================== DRILL CALCUL MENTAL ====================
  function loadNextDrill() {
    currentDrill = window.Generators.generateDrill(drillStats.cat);
    $('#drill-tag').textContent = currentDrill.tag;
    $('#drill-question').textContent = currentDrill.prompt;
    const inp = $('#drill-input');
    inp.value = '';
    inp.classList.remove('input-ok', 'input-ko');
    inp.focus();
    $('#drill-feedback').classList.add('hidden');
    $('#drill-explanation').classList.add('hidden');
    $('#btn-drill-check').textContent = 'Valider (Entrée)';
    currentDrill._checked = false;
  }

  function checkDrill() {
    if (!currentDrill) return;
    if (currentDrill._checked) { loadNextDrill(); return; }

    const val = normStrictToken($('#drill-input').value);
    const ok = currentDrill.answers.some((a) => normStrictToken(a) === val);
    drillStats.total++;
    if (ok) { drillStats.ok++; drillStats.streak++; }
    else drillStats.streak = 0;

    $('#drill-streak').textContent = drillStats.streak;
    $('#drill-score').textContent = `${drillStats.ok} / ${drillStats.total}`;

    const fb = $('#drill-feedback');
    fb.classList.remove('hidden', 'ok', 'ko');
    fb.classList.add(ok ? 'ok' : 'ko');
    fb.textContent = ok
      ? `Exact (${currentDrill.displayAnswer}) — Entrée pour continuer`
      : `Incorrect. Réponse attendue : ${currentDrill.displayAnswer} — Entrée pour continuer`;

    $('#drill-input').classList.add(ok ? 'input-ok' : 'input-ko');
    $('#btn-drill-check').textContent = 'Suivante';
    currentDrill._checked = true;
  }

  // ==================== MA FICHE A4 GENERATOR & .MD EXPORT ====================
  function buildFicheMarkdown() {
    const nom = appState.fiche.nom.trim() || 'NOM';
    const prenom = appState.fiche.prenom.trim() || 'Prénom';
    const uidVal = appState.fiche.uid.trim() || 'UID';
    const includePrompt = $('#fiche-include-ai-prompt').checked;
    const items = appState.fiche.items;

    let md = '';
    if (includePrompt) {
      md += `# Prompt pour générer ma Feuille A4 Manuscrite — Partiel Réseaux 3A (ESIEA)\n\n`;
      md += `> **Instruction à l'IA** : À partir de la liste personnalisée ci-dessous (qui regroupe UNIQUEMENT les notions, formules, pièges et commandes que je ne maîtrise pas encore), génère-moi un modèle de **feuille A4 recto-verso** ultra-structuré, lisible, condensé et prêt à être **recopié à la main** (format HTML imprimable A4 recto-verso ou Markdown en 2 pages : Page 1 = RECTO, Page 2 = VERSO).\n\n`;
      md += `## Contraintes officielles de l'examen à respecter IMPÉRATIVEMENT\n`;
      md += `- **Format autorisé** : **1 seule feuille A4 MANUSCRITE recto-verso** (strictement personnelle, aucun autre document).\n`;
      md += `- **Mention obligatoire sur les DEUX faces (Recto ET Verso)** : \`Nom : ${nom} | Prénom : ${prenom} | UID : ${uidVal}\` de manière parfaitement lisible en haut de chaque page.\n`;
      md += `- **Calculatrice STRICTEMENT INTERDITE** : privilégier des tableaux de valeurs directes, astuces de calcul mental et formules rapides sans calculatrice.\n`;
      md += `- **Objectif visuel** : découpage clair en 2 faces (Recto = tableaux/calculs/commandes critiques ; Verso = définitions/pièges/protocoles), phrases ultra-courtes faciles à recopier au stylo fin, aucune redondance.\n\n`;
      md += `---\n\n`;
    }

    md += `# Contenu personnalisé de ma Fiche A4 (${nom} ${prenom} — UID ${uidVal})\n\n`;
    if (!items.length) {
      md += `_Aucune notion ajoutée pour l'instant. Cliquez sur « + Fiche A4 » pendant vos quiz ou dans le Mémo pour inclure uniquement ce que vous ne maîtrisez pas._\n`;
      return md;
    }

    // Group by topic
    const groups = {};
    items.forEach((it) => {
      const cat = it.topic || 'Divers';
      if (!groups[cat]) groups[cat] = [];
      groups[cat].push(it);
    });

    Object.entries(groups).forEach(([cat, arr]) => {
      md += `## ${cat}\n`;
      arr.forEach((it) => {
        md += `- **${it.title}** : ${it.note.replace(/\n/g, ' ')}\n`;
      });
      md += `\n`;
    });

    return md;
  }

  function renderFicheView() {
    $('#fiche-nom').value = appState.fiche.nom;
    $('#fiche-prenom').value = appState.fiche.prenom;
    $('#fiche-uid').value = appState.fiche.uid;
    updateFicheBadges();

    const list = $('#fiche-items-list');
    if (!appState.fiche.items.length) {
      list.innerHTML = `<div class="notice-box">Votre Fiche A4 est vide pour le moment. Pendant vos entraînements ou lors d'une correction, cliquez sur <strong>+ Fiche A4</strong> sur les notions que vous souhaitez recopier sur votre feuille.</div>`;
    } else {
      list.innerHTML = appState.fiche.items.map((it, i) => `
        <div class="fiche-item-card">
          <div class="fiche-item-head">
            <div>
              <span class="topic-badge">${esc(it.topic)}</span>
              <span class="fiche-item-title"> ${esc(it.title)}</span>
            </div>
            <button class="btn btn-xs btn-danger-ghost" data-del-fiche="${i}" title="Supprimer">✕</button>
          </div>
          <div class="fiche-item-note">${esc(it.note)}</div>
        </div>`).join('');

      list.querySelectorAll('[data-del-fiche]').forEach((btn) => {
        btn.addEventListener('click', () => {
          appState.fiche.items.splice(parseInt(btn.dataset.delFiche, 10), 1);
          saveState();
          renderFicheView();
          showToast('Notion retirée de la Fiche A4');
        });
      });
    }

    $('#fiche-md-preview').value = buildFicheMarkdown();
  }

  function openPrintableFicheA4() {
    const nom = esc(appState.fiche.nom || 'NOM');
    const prenom = esc(appState.fiche.prenom || 'Prénom');
    const uidVal = esc(appState.fiche.uid || 'UID');
    const items = appState.fiche.items;
    const mid = Math.ceil(items.length / 2);
    const recto = items.slice(0, mid);
    const verso = items.slice(mid);

    const renderList = (arr) => arr.length
      ? arr.map((it) => `<div class="blk"><strong>[${esc(it.topic)}] ${esc(it.title)}</strong> : ${esc(it.note).replace(/\n/g, '<br>')}</div>`).join('')
      : '<p style="color:#666;">(Vide — ajoutez des notions depuis vos quiz)</p>';

    const win = window.open('', '_blank');
    if (!win) { showToast('Autorisez les pop-ups pour ouvrir l’aperçu A4.'); return; }
    win.document.write(`<!DOCTYPE html><html lang="fr"><head><meta charset="UTF-8">
      <title>Ma Fiche A4 Manuscrite — ${nom} ${prenom} (UID ${uidVal})</title>
      <style>
        @page { size: A4 portrait; margin: 7mm; }
        body { font-family: Arial, sans-serif; font-size: 9.5px; color: #111; background: #eee; margin: 0; }
        .bar { background: #111; color: #fff; padding: 8px 14px; display: flex; justify-content: space-between; font-size: 12px; }
        .bar button { padding: 4px 12px; font-weight: 700; cursor: pointer; }
        .sheet { width: 210mm; min-height: 297mm; margin: 10px auto; padding: 7mm; background: #fff; box-shadow: 0 2px 10px rgba(0,0,0,.2); page-break-after: always; box-sizing: border-box; }
        .id { border: 1.5px solid #111; padding: 4px 8px; font-weight: 700; font-size: 11px; display: flex; justify-content: space-between; margin-bottom: 6px; background: #f3f3f3; }
        .cols { column-count: 2; column-gap: 6mm; }
        .blk { break-inside: avoid; border: 1px solid #bbb; padding: 4px 6px; margin-bottom: 5px; line-height: 1.32; }
        @media print { body{background:#fff;} .bar{display:none;} .sheet{margin:0;box-shadow:none;width:auto;min-height:auto;padding:0;} }
      </style></head><body>
      <div class="bar"><span>Modèle personnalisé à recopier À LA MAIN (feuille A4 manuscrite recto-verso)</span><button onclick="window.print()">Imprimer / PDF</button></div>
      <section class="sheet">
        <div class="id"><span>Nom : ${nom} | Prénom : ${prenom} | UID : ${uidVal}</span><span>RECTO (1/2)</span></div>
        <div class="cols">${renderList(recto)}</div>
      </section>
      <section class="sheet">
        <div class="id"><span>Nom : ${nom} | Prénom : ${prenom} | UID : ${uidVal}</span><span>VERSO (2/2)</span></div>
        <div class="cols">${renderList(verso)}</div>
      </section>
    </body></html>`);
    win.document.close();
  }

  // ==================== MEMO VIEW ====================
  function renderMemoView(filterCat = 'all') {
    const grid = $('#memo-grid');
    const blocks = (window.MEMO_BLOCKS || []).filter((b) => filterCat === 'all' || b.cat === filterCat);
    grid.innerHTML = blocks.map((b) => {
      const key = `memo_${b.id}`;
      const added = isOnFiche(key);
      return `<div class="memo-card">
        <div class="memo-card-head">
          <strong>${esc(b.title)}</strong>
          <button class="btn btn-xs btn-fiche ${added ? 'added' : ''}" data-memo-fiche="${b.id}">
            ${added ? 'Sur Fiche A4' : '+ Fiche A4'}
          </button>
        </div>
        <div class="memo-card-body">${b.html}</div>
      </div>`;
    }).join('');

    grid.querySelectorAll('[data-memo-fiche]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const b = window.MEMO_BLOCKS.find((x) => x.id === btn.dataset.memoFiche);
        if (!b) return;
        const key = `memo_${b.id}`;
        const idx = appState.fiche.items.findIndex((it) => it.key === key);
        if (idx >= 0) {
          appState.fiche.items.splice(idx, 1);
          showToast('Bloc retiré de votre Fiche A4');
        } else {
          appState.fiche.items.push({ key, topic: 'Mémo Essentiel', title: b.title, note: b.ficheNote });
          showToast('Bloc ajouté à votre Fiche A4');
        }
        saveState();
        updateFicheBadges();
        renderMemoView(filterCat);
      });
    });
  }

  // ==================== SETUP TOPICS CHECKBOXES ====================
  function initTrainingSetupUI() {
    const grid = $('#train-topics-grid');
    grid.innerHTML = TOPICS.map((t) => `
      <label class="topic-check-item">
        <input type="checkbox" value="${t.id}" checked>
        <span><strong>${esc(t.name.split('—')[0].trim())}</strong><br><span class="muted small">${esc(t.name.split('—')[1] || '')}</span></span>
      </label>`).join('') + `
      <label class="topic-check-item">
        <input type="checkbox" value="proc" checked>
        <span><strong>Exercices procéduraux</strong><br><span class="muted small">Subnetting, VLSM, Switch, LPM, Paquet/Trame</span></span>
      </label>`;
  }

  function wireChipGroup(selector, onChange) {
    const grp = $(selector);
    if (!grp) return;
    grp.querySelectorAll('.chip').forEach((chip) => {
      chip.addEventListener('click', () => {
        grp.querySelectorAll('.chip').forEach((c) => c.classList.remove('active'));
        chip.classList.add('active');
        if (onChange) onChange(chip);
      });
    });
  }

  // ==================== INIT & EVENT LISTENERS ====================
  function init() {
    setTheme(appState.theme || 'dark');
    initTrainingSetupUI();

    // Topbar & Nav
    $('#btn-go-home').addEventListener('click', () => switchView('home'));
    $$('.nav-tab').forEach((btn) => btn.addEventListener('click', () => switchView(btn.dataset.view)));
    $('#btn-theme-toggle').addEventListener('click', () => setTheme(appState.theme === 'dark' ? 'light' : 'dark'));

    // Home quick actions
    $('#home-start-exam').addEventListener('click', () => switchView('exam-setup'));
    $('#home-start-train').addEventListener('click', () => switchView('train-setup'));
    $('#home-start-tp').addEventListener('click', () => {
      startTrainingSession({
        topics: ['tp1', 'tp2', 'tp3', 'tp4', 'tp5', 'tp6', 'tp7', 'tp8'],
        count: 'all',
        typeGroup: 'all',
        diff: 'all',
        showExpected: true,
        includeProcedural: false,
        onlyMistakes: false
      });
    });
    $('#home-start-mistakes').addEventListener('click', () => {
      startTrainingSession({ topics: [], count: 'all', typeGroup: 'all', diff: 'all', showExpected: true, includeProcedural: false, onlyMistakes: true });
    });
    $('#btn-reset-stats').addEventListener('click', () => {
      if (!confirm('Réinitialiser vos statistiques et votre historique (votre Fiche A4 sera conservée) ?')) return;
      appState.stats = { totalAnswered: 0, totalCorrect: 0, byTopic: {} };
      appState.mistakes = [];
      appState.examHistory = [];
      saveState();
      renderDashboard();
      showToast('Statistiques réinitialisées');
    });

    // Exam Setup
    wireChipGroup('#exam-count-chips');
    wireChipGroup('#exam-time-chips');
    wireChipGroup('#exam-profile-chips');
    $('#btn-launch-exam').addEventListener('click', startExamSession);

    // Training Setup
    wireChipGroup('#train-count-chips');
    wireChipGroup('#train-type-chips');
    wireChipGroup('#train-diff-chips');
    $('#btn-topics-all').addEventListener('click', () => $$('#train-topics-grid input').forEach((i) => i.checked = true));
    $('#btn-topics-none').addEventListener('click', () => $$('#train-topics-grid input').forEach((i) => i.checked = false));
    $('#btn-topics-cours').addEventListener('click', () => $$('#train-topics-grid input').forEach((i) => i.checked = i.value.startsWith('ch')));
    $('#btn-topics-tp').addEventListener('click', () => $$('#train-topics-grid input').forEach((i) => i.checked = i.value.startsWith('tp')));
    $('#btn-topics-proc').addEventListener('click', () => $$('#train-topics-grid input').forEach((i) => i.checked = i.value === 'proc'));

    $('#btn-launch-train').addEventListener('click', () => {
      const topics = $$('#train-topics-grid input:checked').map((i) => i.value);
      const onlyMistakes = $('#train-only-mistakes').checked;
      if (!onlyMistakes && !topics.length) { showToast('Sélectionnez au moins un thème.'); return; }
      startTrainingSession({
        topics,
        count: $('#train-count-chips .chip.active').dataset.val,
        typeGroup: $('#train-type-chips .chip.active').dataset.val,
        diff: $('#train-diff-chips .chip.active').dataset.val,
        showExpected: $('#train-show-expected').checked,
        includeProcedural: $('#train-include-procedural').checked,
        onlyMistakes
      });
    });

    // Active Quiz Controls
    $('#btn-prev-q').addEventListener('click', () => {
      if (session && session.index > 0) { session.index--; renderCurrentQuestion(); renderPalette(); }
    });
    $('#btn-next-q').addEventListener('click', () => {
      if (!session) return;
      if (session.index < session.questions.length - 1) {
        session.index++; renderCurrentQuestion(); renderPalette();
      } else {
        finishSession();
      }
    });
    $('#btn-validate-q').addEventListener('click', validateCurrentTrainQuestion);
    $('#btn-toggle-explanation').addEventListener('click', () => {
      if (!session || session.mode === 'exam') return;
      session.expOpen[session.index] = !session.expOpen[session.index];
      renderCurrentQuestion();
    });
    $('#btn-flag-question').addEventListener('click', () => {
      if (!session) return;
      session.flagged[session.index] = !session.flagged[session.index];
      renderCurrentQuestion();
      renderPalette();
    });
    const addCurrentToFiche = () => {
      if (!session) return;
      const q = session.questions[session.index];
      toggleQuestionOnFiche(q);
      updateFicheBtnState($('#btn-add-fiche-current'), q);
      updateFicheBtnState($('#btn-add-fiche-from-exp'), q);
    };
    $('#btn-add-fiche-current').addEventListener('click', addCurrentToFiche);
    $('#btn-add-fiche-from-exp').addEventListener('click', addCurrentToFiche);

    $('#btn-finish-quiz').addEventListener('click', () => {
      if (!session) return;
      const unanswered = session.questions.filter((_, i) => !isQuestionAnswered(i)).length;
      if (unanswered > 0 && !confirm(`Il reste ${unanswered} question(s) sans réponse. Terminer et corriger maintenant ?`)) return;
      finishSession();
    });
    $('#btn-quit-quiz').addEventListener('click', () => switchView('home'));

    // Results Controls
    wireChipGroup('#review-filter-chips', (chip) => renderReviewList(chip.dataset.filter));
    $('#btn-res-home').addEventListener('click', () => switchView('home'));
    $('#btn-retry-errors').addEventListener('click', () => {
      if (!session || !session._wrongQuestions || !session._wrongQuestions.length) {
        showToast('Aucune erreur à refaire.');
        return;
      }
      launchSession({
        mode: 'train',
        profileLabel: 'Correction de mes erreurs',
        questions: shuffle(session._wrongQuestions),
        showExpected: true,
        durationSec: 0
      });
    });
    $('#btn-add-all-errors-fiche').addEventListener('click', () => {
      if (!session || !session._wrongQuestions || !session._wrongQuestions.length) {
        showToast('Aucune erreur à ajouter !');
        return;
      }
      let addedCount = 0;
      session._wrongQuestions.forEach((q) => {
        const key = ficheKeyForQuestion(q);
        if (!isOnFiche(key)) {
          const topicLabel = TOPIC_MAP[q.topic] ? TOPIC_MAP[q.topic].name.split('—')[0].trim() : q.topic.toUpperCase();
          appState.fiche.items.push({
            key,
            topic: topicLabel,
            title: q.ficheTitle || q.prompt.slice(0, 70),
            note: q.ficheNote || q.explanation
          });
          addedCount++;
        }
      });
      saveState();
      updateFicheBadges();
      renderReviewList($('#review-filter-chips .chip.active').dataset.filter);
      showToast(`${addedCount} notion(s) ajoutée(s) à votre Fiche A4`);
    });

    // Drill Controls
    wireChipGroup('#drill-cat-chips', (chip) => { drillStats.cat = chip.dataset.cat; loadNextDrill(); });
    $('#btn-drill-check').addEventListener('click', checkDrill);
    $('#drill-input').addEventListener('keydown', (e) => { if (e.key === 'Enter') checkDrill(); });
    $('#btn-drill-explain').addEventListener('click', () => {
      if (!currentDrill) return;
      const box = $('#drill-explanation');
      box.innerHTML = `<div class="explanation-body">${esc(currentDrill.explanation)}</div>`;
      box.classList.toggle('hidden');
    });
    $('#btn-drill-fiche').addEventListener('click', () => {
      if (!currentDrill) return;
      toggleQuestionOnFiche({
        id: 'drill_' + currentDrill.tag,
        topic: 'ch3',
        prompt: currentDrill.prompt,
        explanation: currentDrill.explanation,
        ficheTitle: currentDrill.ficheTitle,
        ficheNote: currentDrill.ficheNote
      });
    });

    // Fiche A4 Controls
    ['fiche-nom', 'fiche-prenom', 'fiche-uid'].forEach((id) => {
      $(`#${id}`).addEventListener('input', () => {
        appState.fiche.nom = $('#fiche-nom').value;
        appState.fiche.prenom = $('#fiche-prenom').value;
        appState.fiche.uid = $('#fiche-uid').value;
        saveState();
        $('#fiche-md-preview').value = buildFicheMarkdown();
      });
    });
    $('#fiche-include-ai-prompt').addEventListener('change', () => {
      $('#fiche-md-preview').value = buildFicheMarkdown();
    });
    $$('[data-quick-fiche]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const b = (window.MEMO_BLOCKS || []).find((x) => x.quickKey === btn.dataset.quickFiche);
        if (!b) return;
        const key = `memo_${b.id}`;
        if (!isOnFiche(key)) {
          appState.fiche.items.push({ key, topic: 'Essentiel', title: b.title, note: b.ficheNote });
          saveState();
          renderFicheView();
          showToast(`Ajouté : ${b.title}`);
        } else {
          showToast('Déjà présent sur votre Fiche A4.');
        }
      });
    });
    $('#btn-manual-fiche-add').addEventListener('click', () => {
      const cat = $('#manual-fiche-cat').value.trim() || 'Note perso';
      const title = $('#manual-fiche-title').value.trim();
      const note = $('#manual-fiche-content').value.trim();
      if (!title || !note) { showToast('Remplissez un titre et une note.'); return; }
      appState.fiche.items.push({ key: `custom_${Date.now()}`, topic: cat, title, note });
      saveState();
      $('#manual-fiche-title').value = '';
      $('#manual-fiche-content').value = '';
      renderFicheView();
      showToast('Note personnelle ajoutée');
    });
    $('#btn-fiche-clear').addEventListener('click', () => {
      if (!appState.fiche.items.length || !confirm('Vider toute votre Fiche A4 ?')) return;
      appState.fiche.items = [];
      saveState();
      renderFicheView();
      showToast('Fiche A4 vidée');
    });
    $('#btn-copy-fiche-md').addEventListener('click', async () => {
      const md = buildFicheMarkdown();
      try {
        await navigator.clipboard.writeText(md);
        showToast('Markdown (.md) copié dans le presse-papiers');
      } catch (_) {
        $('#fiche-md-preview').select();
        document.execCommand('copy');
        showToast('Markdown (.md) copié');
      }
    });
    $('#btn-download-fiche-md').addEventListener('click', () => {
      const md = buildFicheMarkdown();
      const blob = new Blob([md], { type: 'text/markdown;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      const a = document.createElement('a');
      a.href = url;
      a.download = `Ma_Fiche_A4_Reseaux_${(appState.fiche.nom || 'UID' + appState.fiche.uid).replace(/\s+/g, '_')}.md`;
      a.click();
      URL.revokeObjectURL(url);
      showToast('Fichier .md téléchargé');
    });
    $('#btn-print-fiche-html').addEventListener('click', openPrintableFicheA4);

    // Memo Filters
    wireChipGroup('#memo-filter-chips', (chip) => renderMemoView(chip.dataset.memo));

    // Keyboard shortcuts inside quiz
    document.addEventListener('keydown', (e) => {
      const quizActive = $('#view-quiz').classList.contains('active');
      if (!quizActive || !session) return;
      const tag = document.activeElement.tagName;
      if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
        if (e.key === 'Enter' && tag === 'INPUT' && session.mode === 'train') {
          e.preventDefault();
          if (!session.validated[session.index]) validateCurrentTrainQuestion();
          else $('#btn-next-q').click();
        }
        return;
      }
      if (e.key.toLowerCase() === 'f') { e.preventDefault(); $('#btn-flag-question').click(); }
      else if (e.key === 'ArrowRight') { e.preventDefault(); $('#btn-next-q').click(); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); $('#btn-prev-q').click(); }
      else if (e.key === 'Enter' && session.mode === 'train') {
        e.preventDefault();
        if (!session.validated[session.index]) validateCurrentTrainQuestion();
        else $('#btn-next-q').click();
      }
    });

    renderDashboard();
  }

  document.addEventListener('DOMContentLoaded', init);
})();
