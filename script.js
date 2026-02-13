
/* AWS CCP Quiz - Vanilla JS
   Features:
   - Practice & Exam modes
   - Domain filters
   - Load questions from questions.json
   - Persist progress with localStorage
   - Per-question timer (practice) & global exam timer
   - Review screen + CSV export
   - Basic accessibility (keyboard focus)
*/

const els = {
  startScreen: document.getElementById('startScreen'),
  modeText: document.getElementById('modeText'),
  progressText: document.getElementById('progressText'),
  scoreText: document.getElementById('scoreText'),
  timerText: document.getElementById('timerText'),

  // start controls
  modePractice: document.getElementById('modePractice'),
  modeExam: document.getElementById('modeExam'),
  examOptions: document.getElementById('examOptions'),
  examCount: document.getElementById('examCount'),
  examMinutes: document.getElementById('examMinutes'),
  resumeToggle: document.getElementById('resumeToggle'),
  domainFilters: document.getElementById('domainFilters'),
  startBtn: document.getElementById('startBtn'),
  loadSampleBtn: document.getElementById('loadSampleBtn'),

  // quiz
  quizScreen: document.getElementById('quizScreen'),
  domainTitle: document.getElementById('domainTitle'),
  questionText: document.getElementById('questionText'),
  answersList: document.getElementById('answersList'),
  explanationBox: document.getElementById('explanationBox'),
  explanationText: document.getElementById('explanationText'),
  prevBtn: document.getElementById('prevBtn'),
  nextBtn: document.getElementById('nextBtn'),
  finishBtn: document.getElementById('finishBtn'),
  questionCounter: document.getElementById('questionCounter'),

  // results
  resultScreen: document.getElementById('resultScreen'),
  finalScore: document.getElementById('finalScore'),
  accuracy: document.getElementById('accuracy'),
  timeTaken: document.getElementById('timeTaken'),
  reviewContainer: document.getElementById('reviewContainer'),
  retryBtn: document.getElementById('retryBtn'),
  clearProgressBtn: document.getElementById('clearProgressBtn'),
  exportCsvBtn: document.getElementById('exportCsvBtn'),
};

const LS_KEY = 'aws_ccp_quiz_state_v2';

let allQuestions = [];

let state = {
  mode: 'practice', // 'practice' or 'exam'
  questions: [],
  currentIndex: 0,
  selectedAnswers: {}, // questionId -> selectedIndex
  score: 0,
  startTimestamp: null,
  // timers
  perQuestionSeconds: 60, // practice mode
  examTotalSeconds: 0,
  countdownId: null,
  // options (populated dynamically from loaded questions)
  filters: [],
};

// ===== Initialization =====
allQuestions = QUESTIONS_DATA;
buildDomainFilters();
attachEvents();
updateMeta();

function buildDomainFilters(){
  const domains = [...new Set(allQuestions.map(q => q.domain))];
  state.filters = [...domains]; // default: all checked
  els.domainFilters.innerHTML = '';
  domains.forEach(d => {
    const label = document.createElement('label');
    const cb = document.createElement('input');
    cb.type = 'checkbox';
    cb.value = d;
    cb.checked = true;
    label.appendChild(cb);
    label.appendChild(document.createTextNode(' ' + d));
    els.domainFilters.appendChild(label);
  });
}

function attachEvents(){
  els.modePractice.addEventListener('change', onModeChange);
  els.modeExam.addEventListener('change', onModeChange);
  els.startBtn.addEventListener('click', handleStart);
  els.loadSampleBtn.addEventListener('click', () => {
    // convenience: start practice immediately with default filters
    els.modePractice.checked = true; els.modeExam.checked = false; onModeChange(); handleStart();
  });

  els.prevBtn.addEventListener('click', () => goTo(state.currentIndex - 1));
  els.nextBtn.addEventListener('click', () => goTo(state.currentIndex + 1));
  els.finishBtn.addEventListener('click', finishQuiz);
  els.retryBtn.addEventListener('click', resetAll);
  els.clearProgressBtn.addEventListener('click', () => { localStorage.removeItem(LS_KEY); alert('Saved progress cleared.'); });
  els.exportCsvBtn.addEventListener('click', exportCsv);

  els.domainFilters.querySelectorAll('input[type="checkbox"]').forEach(cb => {
    cb.addEventListener('change', () => {
      const selected = Array.from(els.domainFilters.querySelectorAll('input[type="checkbox"]:checked')).map(c => c.value);
      state.filters = selected.length ? selected : [];
    });
  });
}

function onModeChange(){
  if(els.modeExam.checked){
    state.mode = 'exam';
    els.examOptions.classList.remove('hidden');
    els.modeText.textContent = 'Mode: Exam';
  } else {
    state.mode = 'practice';
    els.examOptions.classList.add('hidden');
    els.modeText.textContent = 'Mode: Practice';
  }
}

function handleStart(){
  const saved = loadSavedState();
  if(saved && els.resumeToggle.checked){
    state = { ...state, ...saved, selectedAnswers: { ...saved.selectedAnswers }, questions: [...saved.questions] };
  } else {
    // filter questions first
    const filtered = allQuestions.filter(q => state.filters.includes(q.domain));
    let chosen = filtered;
    if(state.mode === 'exam'){
      const count = Math.min(parseInt(els.examCount.value || '30', 10), filtered.length);
      chosen = shuffle([...filtered]).slice(0, count);
      const minutes = Math.max(15, Math.min(parseInt(els.examMinutes.value || '60', 10), 120));
      state.examTotalSeconds = minutes * 60;
    }

    if(chosen.length === 0){
      alert('No questions match your filters. Select at least one domain.');
      return;
    }
    state.questions = chosen;
    state.currentIndex = 0;
    state.selectedAnswers = {};
    state.score = 0;
    state.startTimestamp = Date.now();
  }

  els.startScreen.classList.add('hidden');
  els.quizScreen.classList.remove('hidden');
  renderQuestion();
  startCountdown();
}

function goTo(idx){
  if(idx < 0 || idx >= state.questions.length) return;
  state.currentIndex = idx;
  renderQuestion();
  restartCountdown();
  saveState();
}

function renderQuestion(){
  const q = state.questions[state.currentIndex];
  els.domainTitle.textContent = q.domain;
  els.questionText.textContent = q.question;
  els.questionCounter.textContent = `${state.currentIndex+1} / ${state.questions.length}`;

  // answers
  els.answersList.innerHTML = '';
  q.answers.forEach((ans, i) => {
    const li = document.createElement('li');
    li.className = 'answerItem';
    li.tabIndex = 0; // keyboard focusable
    li.setAttribute('role', 'option');
    li.textContent = ans;
    li.addEventListener('click', () => onAnswerSelected(q, i));
    li.addEventListener('keydown', (ev) => { if(ev.key === 'Enter' || ev.key === ' ') onAnswerSelected(q, i); });

    // show feedback in practice mode immediately; in exam mode, only mark selection visually
    const sel = state.selectedAnswers[q.id];
    li.setAttribute('aria-selected', sel === i ? 'true' : 'false');
    if(sel !== undefined){
      if(state.mode === 'practice'){
        if(i === q.correctIndex) li.classList.add('correct');
        if(i === sel && sel !== q.correctIndex) li.classList.add('wrong');
      }
      if(i === sel) li.classList.add('selected');
    }

    els.answersList.appendChild(li);
  });

  // Explanation visibility
  const answered = state.selectedAnswers[q.id] !== undefined;
  if(state.mode === 'practice'){
    els.explanationBox.open = answered;
  } else {
    els.explanationBox.open = false; // exam mode: only at end
  }
  els.explanationText.textContent = q.explanation;

  // controls
  els.prevBtn.disabled = state.currentIndex === 0;
  els.nextBtn.disabled = state.currentIndex === state.questions.length - 1;

  updateMeta();
}

function onAnswerSelected(q, selectedIndex){
  const was = state.selectedAnswers[q.id];
  const firstTime = was === undefined;
  state.selectedAnswers[q.id] = selectedIndex;

  if(state.mode === 'practice'){
    // visual feedback
    Array.from(els.answersList.children).forEach((li, i) => {
      li.classList.remove('selected','correct','wrong');
      if(i === q.correctIndex) li.classList.add('correct');
      if(i === selectedIndex && selectedIndex !== q.correctIndex) li.classList.add('wrong');
      if(i === selectedIndex) li.classList.add('selected');
    });
    // scoring
    if(firstTime && selectedIndex === q.correctIndex) state.score += 1;
    if(!firstTime){
      const wasCorrect = was === q.correctIndex;
      const nowCorrect = selectedIndex === q.correctIndex;
      if(!wasCorrect && nowCorrect) state.score += 1;
      if(wasCorrect && !nowCorrect) state.score -= 1;
    }
    state.score = Math.max(0, state.score);
    els.explanationBox.open = true;
  } else {
    // exam mode: mark selection only; scoring deferred until finish
    Array.from(els.answersList.children).forEach((li, i) => {
      li.classList.remove('selected');
      if(i === selectedIndex) li.classList.add('selected');
    });
  }

  updateMeta();
  saveState();
}

function updateMeta(){
  const total = state.questions.length;
  const answeredCount = Object.keys(state.selectedAnswers).length;
  els.progressText.textContent = `Progress: ${state.currentIndex+1}/${total}`;
  if(state.mode === 'practice'){
    els.scoreText.textContent = `Score: ${state.score}`;
  } else {
    els.scoreText.textContent = `Answered: ${answeredCount}/${total}`;
  }
}

function finishQuiz(){
  const unanswered = state.questions.length - Object.keys(state.selectedAnswers).length;
  if(unanswered > 0){
    if(!confirm(`You have ${unanswered} unanswered question(s). Finish anyway?`)) return;
  }
  clearInterval(state.countdownId);

  if(state.mode === 'exam'){
    // compute score at finish
    state.score = state.questions.reduce((acc,q) => {
      const sel = state.selectedAnswers[q.id];
      return acc + ((sel === q.correctIndex) ? 1 : 0);
    }, 0);
  }

  els.quizScreen.classList.add('hidden');
  els.resultScreen.classList.remove('hidden');

  const total = state.questions.length;
  const percent = total ? Math.round((state.score / total) * 100) : 0;
  const seconds = Math.floor((Date.now() - state.startTimestamp) / 1000);

  els.finalScore.textContent = `Final Score: ${state.score} / ${total}`;
  els.accuracy.textContent = `Accuracy: ${percent}%`;
  const mins = Math.floor(seconds / 60);
  const secs = seconds % 60;
  els.timeTaken.textContent = `Time Taken: ${mins}m ${secs}s`;

  // Build review (using textContent to avoid XSS)
  els.reviewContainer.innerHTML = '';
  state.questions.forEach(q => {
    const div = document.createElement('div');
    div.className = 'card sub';
    const sel = state.selectedAnswers[q.id];
    const selText = sel !== undefined ? q.answers[sel] : '(no answer)';

    const h4 = document.createElement('h4');
    h4.textContent = `${q.domain}: ${q.question}`;

    const pAnswer = document.createElement('p');
    const strongAnswer = document.createElement('strong');
    strongAnswer.textContent = 'Your answer: ';
    pAnswer.appendChild(strongAnswer);
    pAnswer.appendChild(document.createTextNode(selText));

    const pCorrect = document.createElement('p');
    const strongCorrect = document.createElement('strong');
    strongCorrect.textContent = 'Correct: ';
    pCorrect.appendChild(strongCorrect);
    pCorrect.appendChild(document.createTextNode(q.answers[q.correctIndex]));

    const details = document.createElement('details');
    const summary = document.createElement('summary');
    summary.textContent = 'Explanation';
    const pExplanation = document.createElement('p');
    pExplanation.textContent = q.explanation;
    details.appendChild(summary);
    details.appendChild(pExplanation);

    div.appendChild(h4);
    div.appendChild(pAnswer);
    div.appendChild(pCorrect);
    div.appendChild(details);
    els.reviewContainer.appendChild(div);
  });

  saveState();
}

function resetAll(){
  localStorage.removeItem(LS_KEY);
  state.currentIndex = 0;
  state.selectedAnswers = {};
  state.score = 0;
  state.startTimestamp = Date.now();
  clearInterval(state.countdownId);
  els.timerText.textContent = '';
  els.resultScreen.classList.add('hidden');
  els.startScreen.classList.remove('hidden');
}

function startCountdown(){
  clearInterval(state.countdownId);
  if(state.mode === 'practice'){
    let remaining = state.perQuestionSeconds;
    els.timerText.textContent = `⏱ ${remaining}s`;
    state.countdownId = setInterval(() => {
      remaining -= 1;
      els.timerText.textContent = `⏱ ${remaining}s`;
      if(remaining <= 0){
        clearInterval(state.countdownId);
        if(state.currentIndex < state.questions.length - 1){
          goTo(state.currentIndex + 1);
        } else {
          finishQuiz();
        }
      }
    }, 1000);
  } else {
    // Compute remaining from elapsed time so navigation never resets the clock
    const elapsed = Math.floor((Date.now() - state.startTimestamp) / 1000);
    let remaining = Math.max(0, state.examTotalSeconds - elapsed);
    const update = () => {
      const m = Math.floor(remaining/60);
      const s = ('0'+(remaining%60)).slice(-2);
      els.timerText.textContent = `⏱ ${m}:${s}`;
    };
    update();
    if(remaining <= 0){ finishQuiz(); return; }
    state.countdownId = setInterval(() => {
      remaining -= 1;
      update();
      if(remaining <= 0){ clearInterval(state.countdownId); finishQuiz(); }
    }, 1000);
  }
}

function restartCountdown(){
  // Only restart per-question timer in practice mode; exam timer is global
  clearInterval(state.countdownId);
  startCountdown();
}

function shuffle(arr){
  for(let i=arr.length-1;i>0;i--){
    const j = Math.floor(Math.random()*(i+1));
    [arr[i],arr[j]] = [arr[j],arr[i]];
  }
  return arr;
}

function saveState(){
  const toSave = {
    mode: state.mode,
    questions: state.questions,
    currentIndex: state.currentIndex,
    selectedAnswers: state.selectedAnswers,
    score: state.score,
    startTimestamp: state.startTimestamp,
    examTotalSeconds: state.examTotalSeconds,
    filters: state.filters,
  };
  localStorage.setItem(LS_KEY, JSON.stringify(toSave));
}

function loadSavedState(){
  try {
    const raw = localStorage.getItem(LS_KEY);
    if(!raw) return null;
    const saved = JSON.parse(raw);
    return saved;
  } catch(e){
    console.warn('Failed to parse saved state', e);
    return null;
  }
}

function exportCsv(){
  const rows = [['Question ID','Domain','Question','Your Answer','Correct Answer','Is Correct']];
  state.questions.forEach(q => {
    const sel = state.selectedAnswers[q.id];
    const selText = sel !== undefined ? q.answers[sel] : '';
    const corText = q.answers[q.correctIndex];
    const isCorrect = sel === q.correctIndex ? 'Yes' : 'No';
    rows.push([q.id, q.domain, q.question, selText, corText, isCorrect]);
  });
  const csv = rows.map(r => r.map(v => '"'+String(v).replace(/"/g,'""')+'"').join(',')).join('\n');
  const blob = new Blob([csv], {type: 'text/csv'});
  const url = URL.createObjectURL(blob);
  const a = document.createElement('a');
  a.href = url;
  a.download = 'aws_ccp_quiz_results.csv';
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
