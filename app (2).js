// ── STATE ─────────────────────────────────────────────────────────
let S = {
  name:'', category:'', course:'', subjects:[], target:300,
  weeks:8, hours:3, level:2, selfAssess:{},
  scores:{}, totalAnswered:0, totalCorrect:0,
  currentQ:null, answered:false, streak:0, bestStreak:0,
  planBuilt:false
};

// ── INIT ──────────────────────────────────────────────────────────
window.addEventListener('DOMContentLoaded', () => {
  renderSyllabus();
  renderTips();
  loadQuestion();
});

function hideSplash() {
  document.getElementById('splash').style.display = 'none';
  document.getElementById('app').classList.remove('hidden');
}

// ── NAVIGATION ────────────────────────────────────────────────────
function goPage(id, btn) {
  document.querySelectorAll('.page').forEach(p => p.classList.remove('active'));
  document.querySelectorAll('.nav-btn').forEach(b => b.classList.remove('active'));
  document.getElementById('page-' + id).classList.add('active');
  if (btn) btn.classList.add('active');
  // sync all nav buttons
  document.querySelectorAll(`.nav-btn[data-page="${id}"]`).forEach(b => b.classList.add('active'));
  if (id === 'progress') updateProgress();
}

function toggleMobileMenu() {
  document.getElementById('mobile-nav').classList.toggle('open');
}
function closeMobileMenu() {
  document.getElementById('mobile-nav').classList.remove('open');
}

// ── PROFILE / SETUP ───────────────────────────────────────────────
function updateCourses() {
  const cat = document.getElementById('inp-category').value;
  const sel = document.getElementById('inp-course');
  sel.innerHTML = '<option value="">Select course</option>';
  document.getElementById('subjects-wrap').style.display = 'none';
  if (!cat) return;
  COURSES[cat].forEach(c => {
    const o = document.createElement('option');
    o.value = c.v; o.textContent = c.l;
    sel.appendChild(o);
  });
  // Show self-assess only after category chosen
  document.getElementById('assess-section').style.display = 'none';
}

function updateSubjects() {
  const cat = document.getElementById('inp-category').value;
  const cv  = document.getElementById('inp-course').value;
  if (!cat || !cv) { document.getElementById('subjects-wrap').style.display = 'none'; return; }
  const course = COURSES[cat].find(c => c.v === cv);
  if (!course) return;
  document.getElementById('subjects-wrap').style.display = 'flex';
  const chips = document.getElementById('subjects-chips');
  chips.innerHTML = course.s.map(s => `<span class="chip">${SUBJ_NAMES[s] || s}</span>`).join('');
  renderAssessGrid(course.s);
  document.getElementById('assess-section').style.display = 'block';
}

function renderAssessGrid(subjects) {
  const grid = document.getElementById('assess-grid');
  grid.innerHTML = subjects.map(s => `
    <div class="assess-item">
      <div class="assess-item-name">${SUBJ_NAMES[s] || s}</div>
      <div class="assess-btns">
        ${['Weak','Average','Good','Strong'].map((l,i) =>
          `<button class="assess-btn" id="ab-${s}-${i+1}" onclick="setAssess('${s}',${i+1})">${l}</button>`
        ).join('')}
      </div>
    </div>`).join('');
}

function setAssess(subj, level) {
  S.selfAssess[subj] = level;
  [1,2,3,4].forEach(i => {
    const b = document.getElementById(`ab-${subj}-${i}`);
    if (b) b.className = 'assess-btn' + (i === level ? ' sel' : '');
  });
}

function generateAll(e) {
  e.preventDefault();
  const name = document.getElementById('inp-name').value.trim();
  const cat  = document.getElementById('inp-category').value;
  const cv   = document.getElementById('inp-course').value;
  if (!name || !cat || !cv) { alert('Please fill in all required fields.'); return; }
  const course = COURSES[cat].find(c => c.v === cv);

  S.name = name; S.category = cat; S.course = course.l;
  S.subjects = course.s;
  S.target = +document.getElementById('inp-target').value;
  S.weeks  = +document.getElementById('inp-weeks').value;
  S.hours  = +document.getElementById('inp-hours').value;
  S.level  = +document.getElementById('inp-level').value;

  // defaults for self-assess
  course.s.forEach(s => { if (!S.selfAssess[s]) S.selfAssess[s] = S.level; });

  showProfile();
  buildStudyPlan();
  syncPracticeSubjects();
  updateProgress();
  goPage('plan', document.querySelector('[data-page="plan"]'));
}

function showProfile() {
  document.getElementById('setup-form-wrap').style.display = 'none';
  const card = document.getElementById('profile-card');
  card.style.display = 'block';

  // avatar initials
  const initials = S.name.split(' ').map(w => w[0]).join('').slice(0, 2).toUpperCase();
  document.getElementById('pf-avatar').textContent = initials;
  document.getElementById('pf-name').textContent = S.name;
  document.getElementById('pf-course').textContent =
    S.course + ' · ' + (S.category === 'science' ? 'Sciences' : S.category === 'art' ? 'Arts' : 'Commercial');
  document.getElementById('pf-chips').innerHTML =
    S.subjects.map(s => `<span class="chip">${SUBJ_NAMES[s] || s}</span>`).join('');

  // metrics
  document.getElementById('pf-metrics').innerHTML = `
    <div class="metric-box"><div class="metric-val">${S.target}+</div><div class="metric-lbl">Target</div></div>
    <div class="metric-box"><div class="metric-val">${S.weeks}w</div><div class="metric-lbl">Weeks left</div></div>
    <div class="metric-box"><div class="metric-val">${S.hours}h</div><div class="metric-lbl">Daily hours</div></div>
    <div class="metric-box"><div class="metric-val">${S.subjects.length}</div><div class="metric-lbl">Subjects</div></div>`;

  // self-assess bars
  const lvlLabels = ['','Weak','Average','Good','Strong'];
  const lvlColors = ['','#FF4D6D','#FF8C42','#FFB700','#00C896'];
  document.getElementById('pf-assess').innerHTML = `
    <div class="card-title" style="margin-bottom:14px">Your self-assessment</div>` +
    S.subjects.map(s => {
      const lv = S.selfAssess[s] || 2;
      const pct = (lv / 4) * 100;
      return `<div class="assess-subj">
        <div class="assess-name">${SUBJ_NAMES[s] || s}</div>
        <div class="assess-bar-wrap"><div class="assess-bar" style="width:${pct}%;background:${lvlColors[lv]}"></div></div>
        <div class="assess-pct">${lvlLabels[lv]}</div>
      </div>`;
    }).join('');
}

function editProfile() {
  document.getElementById('setup-form-wrap').style.display = 'block';
  document.getElementById('profile-card').style.display = 'none';
}

// ── STUDY PLAN ────────────────────────────────────────────────────
function buildStudyPlan() {
  const catLabel = S.category === 'science' ? 'Sciences' : S.category === 'art' ? 'Arts' : 'Commercial';
  document.getElementById('plan-headline').textContent =
    `${S.name}'s ${S.weeks}-week personalised plan — ${S.course} (${catLabel}) — targeting ${S.target}+`;

  const body = document.getElementById('plan-body');
  body.innerHTML = '';

  // Overview stats
  const totalHours = S.weeks * 6 * S.hours; // 6 study days/week
  const qPerDay = Math.round(S.hours * 18);
  body.innerHTML += `
    <div class="plan-overview">
      <div class="plan-stat"><div class="plan-stat-val">${S.weeks}</div><div class="plan-stat-lbl">Total weeks</div></div>
      <div class="plan-stat"><div class="plan-stat-val">${totalHours}h</div><div class="plan-stat-lbl">Total study hours</div></div>
      <div class="plan-stat"><div class="plan-stat-val">${qPerDay}</div><div class="plan-stat-lbl">Questions per day</div></div>
      <div class="plan-stat"><div class="plan-stat-val">${qPerDay * S.weeks * 6}</div><div class="plan-stat-lbl">Total questions</div></div>
    </div>`;

  // Allocate weeks per subject based on self-assessment
  const weekMap = allocateWeeks(S.subjects, S.selfAssess, S.weeks);
  const syl = SYLLABUS[S.category] || {};
  let weekNum = 1;

  S.subjects.forEach(subj => {
    const subjName = SUBJ_NAMES[subj] || subj;
    const wks = weekMap[subj];
    const lv  = S.selfAssess[subj] || 2;
    const topics = (SYLLABUS[subj] || {}).sections || [];
    const badgeClass = lv <= 1 ? 'badge-red' : lv === 2 ? 'badge-gold' : 'badge-green';
    const priority   = lv <= 1 ? 'Priority — needs most attention' : lv === 2 ? 'Moderate focus needed' : 'Maintenance mode';

    let html = `<div class="week-block">
      <div class="week-header" onclick="toggleWeek(this)">
        <div class="week-title">📘 ${subjName} — Weeks ${weekNum}–${weekNum + wks - 1}</div>
        <div>
          <span class="week-badge ${badgeClass}">${priority}</span>
          <span style="color:var(--text3);font-size:18px;margin-left:8px">▾</span>
        </div>
      </div>
      <div class="week-body">`;

    // Day-by-day plan for this subject
    const days = ['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'];
    const allTopics = topics.flatMap(sec => sec.topics.map(t => `[${sec.title}] ${t}`));
    const qTarget   = Math.round(S.hours * 18);
    const theoryH   = Math.round(S.hours * 0.45 * 10) / 10;
    const practiceH = Math.round((S.hours - theoryH) * 10) / 10;

    days.forEach((day, di) => {
      const topic = allTopics[di % allTopics.length] || 'Comprehensive revision';
      const isLast = di === 5;
      html += `<div class="day-row">
        <div class="day-label">${day}</div>
        <div class="day-task">${isLast ? '📝 Full subject mock test + review all errors from the week' : `${topic}`}</div>
        <div class="day-hours">${isLast ? `${S.hours}h mock` : `${theoryH}h theory + ${practiceH}h practice (${qTarget} Qs)`}</div>
      </div>`;
    });

    // Topic breakdown
    html += `<div style="margin-top:16px;padding-top:12px;border-top:1px solid var(--border)">
      <div style="font-size:12px;font-weight:600;color:var(--text2);text-transform:uppercase;letter-spacing:.8px;margin-bottom:10px">Syllabus topics covered</div>`;
    topics.forEach(sec => {
      const wt = sec.exam_weight;
      const wColor = wt === 'Very High' ? '#FF4D6D' : wt === 'High' ? '#FFB700' : '#6C63FF';
      html += `<div style="margin-bottom:8px">
        <div style="font-size:13px;font-weight:600;color:var(--text);display:flex;align-items:center;gap:6px;margin-bottom:4px">
          ${sec.title}
          <span style="font-size:10px;padding:2px 7px;border-radius:99px;background:${wColor}22;color:${wColor}">${wt} weight</span>
        </div>
        ${sec.topics.map(t => `<div style="font-size:12px;color:var(--text2);padding:2px 0 2px 12px;border-left:2px solid var(--border)">• ${t}</div>`).join('')}
      </div>`;
    });
    html += `</div></div></div>`;
    body.innerHTML += html;
    weekNum += wks;
  });

  // Final 2 weeks intensive
  body.innerHTML += `
    <div class="week-block">
      <div class="week-header" onclick="toggleWeek(this)">
        <div class="week-title">🏆 Final ${Math.min(2, S.weeks)} weeks — Intensive Revision & Mock Exams</div>
        <span class="week-badge badge-purple">Exam preparation</span>
      </div>
      <div class="week-body">
        ${['Monday','Tuesday','Wednesday','Thursday','Friday','Saturday'].map((day,i) => `
          <div class="day-row">
            <div class="day-label">${day}</div>
            <div class="day-task">${i < 4 ? 'Full timed mock exam (all 4 subjects · 2 hours) + mark + review every wrong answer' : i === 4 ? 'Focus on weakest subject — intensive past questions only' : 'Light revision only — no new topics. Rest and prepare mentally.'}</div>
            <div class="day-hours">${i < 4 ? '2h timed exam + 1h review' : i === 4 ? `${S.hours}h` : '1–2h light'}</div>
          </div>`).join('')}
        <div style="margin-top:14px;padding:12px;background:rgba(108,99,255,.08);border-radius:var(--radius);font-size:13px;color:var(--purple-light)">
          <b>Target:</b> Score 75%+ in every mock exam before the real JAMB. If any subject is below 70%, add extra sessions for that subject.
        </div>
      </div>
    </div>`;

  S.planBuilt = true;
}

function allocateWeeks(subjects, assess, totalWeeks) {
  const usable = Math.max(totalWeeks - 2, 2); // reserve 2 for final intensive
  const weights = subjects.map(s => 5 - (assess[s] || 2)); // weaker = more weeks
  const totalW  = weights.reduce((a, b) => a + b, 0);
  const result  = {};
  subjects.forEach((s, i) => {
    result[s] = Math.max(1, Math.round((weights[i] / totalW) * usable));
  });
  return result;
}

function toggleWeek(header) {
  const body = header.nextElementSibling;
  body.classList.toggle('open');
}

// ── PRACTICE ─────────────────────────────────────────────────────
function syncPracticeSubjects() {
  if (!S.subjects.length) return;
  const sel = document.getElementById('pq-subject');
  if (sel && S.subjects[0]) {
    sel.value = S.subjects[0];
    loadQuestion();
  }
}

function loadQuestion() {
  const subj = document.getElementById('pq-subject').value;
  const year = +document.getElementById('pq-year').value;
  let pool = (QUESTIONS[subj] || []);
  if (year) pool = pool.filter(q => !year || q.y <= year + 1);
  if (!pool.length) {
    document.getElementById('q-container').innerHTML =
      `<div class="q-card"><div class="q-text" style="text-align:center;color:var(--text2)">No questions available for this selection yet.<br/>Please choose another subject.</div></div>`;
    return;
  }

  // avoid immediate repeat
  let q;
  let attempts = 0;
  do {
    q = pool[Math.floor(Math.random() * pool.length)];
    attempts++;
  } while (S.currentQ && q.q === S.currentQ.q && attempts < 10);

  S.currentQ = q;
  S.answered = false;

  document.getElementById('q-explain').className = 'explain-box hidden';
  document.getElementById('q-explain').textContent = '';

  const total   = S.totalAnswered;
  const pct     = total ? Math.round(S.totalCorrect / total * 100) : 0;
  const subjSc  = S.scores[subj] || {total:0,correct:0};
  document.getElementById('pq-stats').textContent =
    `${total} answered · ${pct}% accuracy · ${SUBJ_NAMES[subj]||subj}: ${subjSc.correct}/${subjSc.total}`;

  const opts = q.opts.map((o, i) => `
    <div class="q-opt" id="opt-${i}" onclick="selectAnswer(${i})">
      <span class="opt-letter">${String.fromCharCode(65+i)}</span>
      ${o}
    </div>`).join('');

  document.getElementById('q-container').innerHTML = `
    <div class="q-card">
      <div class="q-meta">
        <span class="q-pill subj">${SUBJ_NAMES[subj]||subj}</span>
        <span class="q-pill year">JAMB ${q.y}</span>
      </div>
      <div class="q-text">${q.q}</div>
      <div class="q-options">${opts}</div>
    </div>`;
}

function selectAnswer(i) {
  if (S.answered) return;
  S.answered = true;

  const q    = S.currentQ;
  const subj = document.getElementById('pq-subject').value;
  if (!S.scores[subj]) S.scores[subj] = {total:0, correct:0};

  S.scores[subj].total++;
  S.totalAnswered++;

  const correct = (i === q.a);
  if (correct) {
    S.scores[subj].correct++;
    S.totalCorrect++;
    S.streak++;
    if (S.streak > S.bestStreak) S.bestStreak = S.streak;
  } else {
    S.streak = 0;
  }

  // Style options
  document.querySelectorAll('.q-opt').forEach((el, idx) => {
    el.classList.add('disabled');
    if (idx === q.a)      el.classList.add('correct');
    else if (idx === i)   el.classList.add('wrong');
  });

  // Show explanation
  const exp = document.getElementById('q-explain');
  exp.className = `explain-box ${correct ? 'correct' : 'wrong'}`;
  exp.innerHTML = `<b>${correct ? '✓ Correct!' : '✗ Wrong. Correct: ' + String.fromCharCode(65+q.a)}</b> — ${q.exp}`;

  // Update sidebar projected score
  updateSidebarScore();

  // Auto-next after delay
  setTimeout(() => { if (!S.answered || true) loadQuestion(); }, 2600);
}

// ── PROGRESS ─────────────────────────────────────────────────────
function updateProgress() {
  const total   = S.totalAnswered;
  const correct = S.totalCorrect;
  const pct     = total ? Math.round(correct / total * 100) : 0;

  document.getElementById('pr-answered').textContent = total;
  document.getElementById('pr-correct').textContent  = correct;
  document.getElementById('pr-accuracy').textContent = pct + '%';
  document.getElementById('pr-streak').textContent   = S.bestStreak + (S.bestStreak > 4 ? '🔥' : '');

  // Projected score (rough conversion: accuracy * 4 = score out of 400 scaled)
  const proj = total < 5 ? 0 : Math.min(400, Math.round(pct * 3.8));
  document.getElementById('donut-score').textContent = proj || '—';

  // Donut arc
  const arc = document.getElementById('donut-arc');
  if (arc) {
    const dashOffset = proj ? 314 - (proj / 400) * 314 : 314;
    arc.style.strokeDashoffset = dashOffset;
    arc.style.stroke = proj >= 300 ? '#00C896' : proj >= 240 ? '#FFB700' : '#FF4D6D';
  }

  updateSidebarScore();

  // Subject breakdown
  const bd = document.getElementById('subj-breakdown');
  if (bd) {
    if (Object.keys(S.scores).length === 0) {
      bd.innerHTML = `<div style="padding:16px;text-align:center;color:var(--text2);font-size:14px">No data yet — start practising to see your breakdown.</div>`;
    } else {
      bd.innerHTML = Object.entries(S.scores).map(([subj, v]) => {
        const p = v.total ? Math.round(v.correct / v.total * 100) : 0;
        const barColor = p >= 70 ? '#00C896' : p >= 50 ? '#FFB700' : '#FF4D6D';
        return `<div class="subj-row">
          <div class="subj-name">${SUBJ_NAMES[subj]||subj}</div>
          <div class="subj-bar-wrap"><div class="subj-bar" style="width:${p}%;background:${barColor}"></div></div>
          <div class="subj-pct">${v.correct}/${v.total} (${p}%)</div>
        </div>`;
      }).join('');
    }
  }

  // Weak areas
  const wa = document.getElementById('weak-areas');
  if (wa) {
    const weak = Object.entries(S.scores)
      .filter(([, v]) => v.total >= 3 && v.correct / v.total < 0.5)
      .map(([s]) => s);
    wa.innerHTML = weak.length
      ? weak.map(s => `
          <div class="weak-item">
            <div class="weak-icon">⚠️</div>
            <div class="weak-text">
              <div class="weak-name">${SUBJ_NAMES[s]||s}</div>
              <div class="weak-msg">Below 50% accuracy — needs urgent attention this week</div>
            </div>
            <button class="btn-outline weak-btn" onclick="document.getElementById('pq-subject').value='${s}';loadQuestion();goPage('practice',document.querySelector('[data-page=practice]'))">Practice ↗</button>
          </div>`)
        .join('')
      : `<div style="padding:14px;text-align:center;color:var(--text2);font-size:13px">
           ${total < 10 ? 'Answer at least 10 questions to identify weak areas.' : '✅ No weak areas detected. Keep it up!'}
         </div>`;
  }
}

function updateSidebarScore() {
  const total = S.totalAnswered;
  const pct   = total ? Math.round(S.totalCorrect / total * 100) : 0;
  const proj  = total < 5 ? 0 : Math.min(400, Math.round(pct * 3.8));
  document.getElementById('ss-projected').textContent = proj ? proj : '—';
}

// ── SYLLABUS ─────────────────────────────────────────────────────
function renderSyllabus() {
  const subj = document.getElementById('syl-subject').value;
  const data = SYLLABUS[subj];
  if (!data) { document.getElementById('syl-body').innerHTML = '<div style="color:var(--text2)">Syllabus not available for this subject yet.</div>'; return; }

  document.getElementById('syl-body').innerHTML = `
    <div style="margin-bottom:16px;padding:14px;background:rgba(108,99,255,.08);border:1px solid rgba(108,99,255,.2);border-radius:var(--radius)">
      <div style="font-size:14px;font-weight:600;color:var(--purple-light);margin-bottom:4px">${data.name}</div>
      <div style="font-size:13px;color:var(--text2)">${data.sections.length} topic sections · Click each section to expand</div>
    </div>` +
    data.sections.map((sec, i) => {
      const wt = sec.exam_weight;
      const wColor = wt === 'Very High' ? '#FF4D6D' : wt === 'High' ? '#FFB700' : '#6C63FF';
      return `<div class="syl-section">
        <div class="syl-header" onclick="toggleSyl(this)">
          <div class="syl-title">${sec.title}</div>
          <span style="font-size:11px;padding:2px 8px;border-radius:99px;background:${wColor}22;color:${wColor};margin-right:8px">${wt} weight</span>
          <div class="syl-count">${sec.topics.length} topics ▾</div>
        </div>
        <div class="syl-body ${i === 0 ? 'open' : ''}">
          ${sec.topics.map(t => `<div class="syl-topic"><div class="syl-dot"></div>${t}</div>`).join('')}
          <div class="syl-note">💡 Exam weight: <b>${wt}</b> — ${wt === 'Very High' ? 'expect 8–12 questions from this section' : wt === 'High' ? 'expect 5–8 questions from this section' : 'expect 2–4 questions from this section'}</div>
        </div>
      </div>`;
    }).join('');
}

function toggleSyl(header) {
  header.nextElementSibling.classList.toggle('open');
}

// ── TIPS ──────────────────────────────────────────────────────────
function renderTips() {
  const tips = [
    {title:"Master Use of English first",text:"Use of English is compulsory for ALL candidates. It carries 40 questions. If you score 35+, you have a strong foundation. Spend at least 20% of your study time here regardless of your course."},
    {title:"Focus on the last 10 years of past questions",text:"JAMB heavily repeats topics and question patterns from 2014–2024. Practising past questions from these years covers over 70% of what will appear in your exam."},
    {title:"Do 50 past questions every single day",text:"Consistency beats cramming every time. 50 questions daily for 8 weeks = 2,800 practice questions before your exam. This level of exposure is what separates 300+ scorers from others."},
    {title:"Learn the 90-second rule",text:"JAMB gives you 2 hours for 180 questions — that is exactly 40 seconds per question. Practise doing past questions under timed conditions. If a question takes more than 90 seconds, flag it and move on."},
    {title:"Eliminate — never guess blindly",text:"JAMB has no negative marking. Use the elimination method: cross out two obviously wrong options, then make your best choice from the remaining two. You now have a 50% chance even if unsure."},
    {title:"Read every question TWICE",text:"Most wrong answers come from misreading, not ignorance. Words like NOT, EXCEPT, LEAST LIKELY, and INCORRECT completely change the answer. Read twice before choosing."},
    {title:"Know your weak subjects early",text:"Identify your weakest subject in week 1 and allocate the most time to it. A student who scores 60/60/60/90 (total 270) loses to one who scores 75/75/75/75 (total 300). Balance matters."},
    {title:"Use the JAMB recommended textbooks",text:"JAMB sets questions from specific textbooks. For Biology: Obi & Ndu; Chemistry: Ababio; Physics: Anyakoha; Mathematics: Tuttuh-Adegun. Past questions come directly from these books."},
    {title:"Take full timed mock exams weekly",text:"In the last 4 weeks, do at least one full 4-subject timed mock exam every week. This builds your speed, stamina and exam-day composure. Mark them immediately and review every wrong answer."},
    {title:"Sleep and eat properly before exam day",text:"Your brain consolidates learning during sleep. A well-rested student outperforms a sleep-deprived one who studied more. In the last 3 days, do light revision only and prioritise 8 hours of sleep."},
  ];

  const checklist = [
    "Bring your JAMB examination slip (printed)",
    "Bring your NIN slip or National ID Card",
    "Arrive at the CBT centre at least 30 minutes early",
    "Eat a proper meal before leaving home",
    "Do NOT bring any phone or smart device into the hall",
    "Read all on-screen instructions carefully before starting",
    "Attempt Use of English first — best return on investment",
    "Flag difficult questions and return to them later",
    "Never leave any question unanswered — no negative marking",
    "Check your answers in the last 10 minutes if time allows",
  ];

  document.getElementById('tips-body').innerHTML = `
    <div class="tip-hero">
      <div class="tip-hero-title">How to score 300+ in JAMB</div>
      <div class="tip-hero-sub">10 proven strategies from students who scored above 300 in JAMB UTME</div>
    </div>

    ${tips.map((t,i) => `
      <div class="tip-card">
        <div class="tip-num">${String(i+1).padStart(2,'0')}</div>
        <div class="tip-content">
          <div class="tip-title">${t.title}</div>
          <div class="tip-text">${t.text}</div>
        </div>
      </div>`).join('')}

    <div class="section-divider"><span>Score targets to hit 300+</span></div>
    <table class="target-table">
      <thead><tr><th>Subject</th><th>Questions</th><th>Target correct</th><th>Target score</th></tr></thead>
      <tbody>
        <tr><td>Use of English</td><td>40</td><td>35+ correct</td><td>87.5%</td></tr>
        <tr><td>Subject 2</td><td>40</td><td>25+ correct</td><td>62.5%</td></tr>
        <tr><td>Subject 3</td><td>40</td><td>25+ correct</td><td>62.5%</td></tr>
        <tr><td>Subject 4</td><td>40</td><td>25+ correct</td><td>62.5%</td></tr>
        <tr><td><b>Total</b></td><td><b>160 raw</b></td><td><b>110+ correct</b></td><td><b>300+ scaled</b></td></tr>
      </tbody>
    </table>

    <div class="section-divider"><span>Exam day checklist</span></div>
    <div class="card">
      <div class="checklist">
        ${checklist.map(item => `
          <div class="check-item">
            <span class="check-icon">✅</span>
            ${item}
          </div>`).join('')}
      </div>
    </div>`;
}
