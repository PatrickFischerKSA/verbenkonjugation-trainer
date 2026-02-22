const TASKS_PER_SET = 10;

const PERSONS = {
  '1s': { person: '1', number: 'Singular', label: '1. Person Singular', pronoun: 'ich' },
  '2s': { person: '2', number: 'Singular', label: '2. Person Singular', pronoun: 'du' },
  '3s': { person: '3', number: 'Singular', label: '3. Person Singular', pronoun: 'er/sie/es' },
  '1p': { person: '1', number: 'Plural', label: '1. Person Plural', pronoun: 'wir' },
  '2p': { person: '2', number: 'Plural', label: '2. Person Plural', pronoun: 'ihr' },
  '3p': { person: '3', number: 'Plural', label: '3. Person Plural', pronoun: 'sie' }
};

const MODES = ['Indikativ', 'Konjunktiv I', 'Konjunktiv II', 'Imperativ'];
const TENSES = ['Praesens', 'Praeteritum', 'Perfekt', 'Plusquamperfekt', 'Futur I', 'Futur II'];
const CLASSES = ['stark', 'schwach', 'gemischt'];
const TENSE_LABELS = {
  Praesens: 'Präsens',
  Praeteritum: 'Präteritum',
  Perfekt: 'Perfekt',
  Plusquamperfekt: 'Plusquamperfekt',
  'Futur I': 'Futur I',
  'Futur II': 'Futur II'
};

const AUX = {
  haben: {
    indikativ: {
      Praesens: { '1s': 'habe', '2s': 'hast', '3s': 'hat', '1p': 'haben', '2p': 'habt', '3p': 'haben' },
      Praeteritum: { '1s': 'hatte', '2s': 'hattest', '3s': 'hatte', '1p': 'hatten', '2p': 'hattet', '3p': 'hatten' }
    },
    konj1: {
      Praesens: { '1s': 'habe', '2s': 'habest', '3s': 'habe', '1p': 'haben', '2p': 'habet', '3p': 'haben' }
    },
    konj2: {
      Praesens: { '1s': 'haette', '2s': 'haettest', '3s': 'haette', '1p': 'haetten', '2p': 'haettet', '3p': 'haetten' }
    }
  },
  sein: {
    indikativ: {
      Praesens: { '1s': 'bin', '2s': 'bist', '3s': 'ist', '1p': 'sind', '2p': 'seid', '3p': 'sind' },
      Praeteritum: { '1s': 'war', '2s': 'warst', '3s': 'war', '1p': 'waren', '2p': 'wart', '3p': 'waren' }
    },
    konj1: {
      Praesens: { '1s': 'sei', '2s': 'seiest', '3s': 'sei', '1p': 'seien', '2p': 'seiet', '3p': 'seien' }
    },
    konj2: {
      Praesens: { '1s': 'waere', '2s': 'waerest', '3s': 'waere', '1p': 'waeren', '2p': 'waeret', '3p': 'waeren' }
    }
  },
  werden: {
    indikativ: {
      Praesens: { '1s': 'werde', '2s': 'wirst', '3s': 'wird', '1p': 'werden', '2p': 'werdet', '3p': 'werden' },
      Praeteritum: { '1s': 'wurde', '2s': 'wurdest', '3s': 'wurde', '1p': 'wurden', '2p': 'wurdet', '3p': 'wurden' }
    },
    konj1: {
      Praesens: { '1s': 'werde', '2s': 'werdest', '3s': 'werde', '1p': 'werden', '2p': 'werdet', '3p': 'werden' }
    },
    konj2: {
      Praesens: { '1s': 'wuerde', '2s': 'wuerdest', '3s': 'wuerde', '1p': 'wuerden', '2p': 'wuerdet', '3p': 'wuerden' }
    }
  }
};

const VERBS = [
  {
    infinitive: 'singen',
    classType: 'stark',
    aux: 'haben',
    participleII: 'gesungen',
    stem: 'sing',
    praeteritumStem: 'sang',
    konj2Stem: 'saeng',
    imperativeDu: ['sing'],
    imperativeIhr: 'singt',
    irregularPresent: {}
  },
  {
    infinitive: 'fahren',
    classType: 'stark',
    aux: 'sein',
    participleII: 'gefahren',
    stem: 'fahr',
    praeteritumStem: 'fuhr',
    konj2Stem: 'fuehr',
    imperativeDu: ['fahr', 'fahre'],
    imperativeIhr: 'fahrt',
    irregularPresent: { '2s': 'faehrst', '3s': 'faehrt' }
  },
  {
    infinitive: 'nehmen',
    classType: 'stark',
    aux: 'haben',
    participleII: 'genommen',
    stem: 'nehm',
    praeteritumStem: 'nahm',
    konj2Stem: 'naehm',
    imperativeDu: ['nimm'],
    imperativeIhr: 'nehmt',
    irregularPresent: { '2s': 'nimmst', '3s': 'nimmt' }
  },
  {
    infinitive: 'schreiben',
    classType: 'stark',
    aux: 'haben',
    participleII: 'geschrieben',
    stem: 'schreib',
    praeteritumStem: 'schrieb',
    konj2Stem: 'schrieb',
    imperativeDu: ['schreib', 'schreibe'],
    imperativeIhr: 'schreibt',
    irregularPresent: {}
  },
  {
    infinitive: 'lesen',
    classType: 'stark',
    aux: 'haben',
    participleII: 'gelesen',
    stem: 'les',
    praeteritumStem: 'las',
    konj2Stem: 'laes',
    imperativeDu: ['lies'],
    imperativeIhr: 'lest',
    irregularPresent: { '2s': 'liest', '3s': 'liest' }
  },
  {
    infinitive: 'geben',
    classType: 'stark',
    aux: 'haben',
    participleII: 'gegeben',
    stem: 'geb',
    praeteritumStem: 'gab',
    konj2Stem: 'gaeb',
    imperativeDu: ['gib'],
    imperativeIhr: 'gebt',
    irregularPresent: { '2s': 'gibst', '3s': 'gibt' }
  },
  {
    infinitive: 'kommen',
    classType: 'stark',
    aux: 'sein',
    participleII: 'gekommen',
    stem: 'komm',
    praeteritumStem: 'kam',
    konj2Stem: 'kaem',
    imperativeDu: ['komm', 'komme'],
    imperativeIhr: 'kommt',
    irregularPresent: {}
  },
  {
    infinitive: 'sehen',
    classType: 'stark',
    aux: 'haben',
    participleII: 'gesehen',
    stem: 'seh',
    praeteritumStem: 'sah',
    konj2Stem: 'saeh',
    imperativeDu: ['sieh'],
    imperativeIhr: 'seht',
    irregularPresent: { '2s': 'siehst', '3s': 'sieht' }
  },
  {
    infinitive: 'machen',
    classType: 'schwach',
    aux: 'haben',
    participleII: 'gemacht',
    stem: 'mach',
    imperativeDu: ['mach', 'mache'],
    imperativeIhr: 'macht',
    irregularPresent: {}
  },
  {
    infinitive: 'lernen',
    classType: 'schwach',
    aux: 'haben',
    participleII: 'gelernt',
    stem: 'lern',
    imperativeDu: ['lern', 'lerne'],
    imperativeIhr: 'lernt',
    irregularPresent: {}
  },
  {
    infinitive: 'spielen',
    classType: 'schwach',
    aux: 'haben',
    participleII: 'gespielt',
    stem: 'spiel',
    imperativeDu: ['spiel', 'spiele'],
    imperativeIhr: 'spielt',
    irregularPresent: {}
  },
  {
    infinitive: 'fragen',
    classType: 'schwach',
    aux: 'haben',
    participleII: 'gefragt',
    stem: 'frag',
    imperativeDu: ['frag', 'frage'],
    imperativeIhr: 'fragt',
    irregularPresent: {}
  },
  {
    infinitive: 'arbeiten',
    classType: 'schwach',
    aux: 'haben',
    participleII: 'gearbeitet',
    stem: 'arbeit',
    imperativeDu: ['arbeite'],
    imperativeIhr: 'arbeitet',
    irregularPresent: {}
  },
  {
    infinitive: 'wohnen',
    classType: 'schwach',
    aux: 'haben',
    participleII: 'gewohnt',
    stem: 'wohn',
    imperativeDu: ['wohn', 'wohne'],
    imperativeIhr: 'wohnt',
    irregularPresent: {}
  },
  {
    infinitive: 'bringen',
    classType: 'gemischt',
    aux: 'haben',
    participleII: 'gebracht',
    stem: 'bring',
    weakStem: 'brach',
    praeteritumStem: 'brach',
    konj2Stem: 'braech',
    imperativeDu: ['bring', 'bringe'],
    imperativeIhr: 'bringt',
    irregularPresent: {}
  },
  {
    infinitive: 'denken',
    classType: 'gemischt',
    aux: 'haben',
    participleII: 'gedacht',
    stem: 'denk',
    weakStem: 'dach',
    praeteritumStem: 'dach',
    konj2Stem: 'daech',
    imperativeDu: ['denk', 'denke'],
    imperativeIhr: 'denkt',
    irregularPresent: {}
  }
];

const state = {
  setNumber: 1,
  inSetDone: 0,
  correctTotal: 0,
  currentTask: null,
  locked: false
};

const els = {
  setNumber: document.getElementById('setNumber'),
  taskInSet: document.getElementById('taskInSet'),
  correctTotal: document.getElementById('correctTotal'),
  levelHint: document.getElementById('levelHint'),
  taskTypeLabel: document.getElementById('taskTypeLabel'),
  taskTitle: document.getElementById('taskTitle'),
  promptArea: document.getElementById('promptArea'),
  answerForm: document.getElementById('answerForm'),
  textAnswerWrap: document.getElementById('textAnswerWrap'),
  selectAnswerWrap: document.getElementById('selectAnswerWrap'),
  textAnswer: document.getElementById('textAnswer'),
  selMode: document.getElementById('selMode'),
  selTense: document.getElementById('selTense'),
  selPerson: document.getElementById('selPerson'),
  selNumber: document.getElementById('selNumber'),
  selClass: document.getElementById('selClass'),
  checkBtn: document.getElementById('checkBtn'),
  nextBtn: document.getElementById('nextBtn'),
  feedback: document.getElementById('feedback'),
  unlockCard: document.getElementById('unlockCard'),
  unlockBtn: document.getElementById('unlockBtn'),
  resetBtn: document.getElementById('resetBtn')
};

function loadState() {
  try {
    const raw = localStorage.getItem('verbTrainerState');
    if (!raw) return;
    const parsed = JSON.parse(raw);
    if (Number.isInteger(parsed.setNumber)) state.setNumber = Math.max(1, parsed.setNumber);
    if (Number.isInteger(parsed.inSetDone)) state.inSetDone = Math.max(0, Math.min(TASKS_PER_SET, parsed.inSetDone));
    if (Number.isInteger(parsed.correctTotal)) state.correctTotal = Math.max(0, parsed.correctTotal);
    if (parsed.locked === true || parsed.locked === false) state.locked = parsed.locked;
  } catch (_err) {
    // ignore invalid local storage
  }
}

function saveState() {
  const payload = {
    setNumber: state.setNumber,
    inSetDone: state.inSetDone,
    correctTotal: state.correctTotal,
    locked: state.locked
  };
  localStorage.setItem('verbTrainerState', JSON.stringify(payload));
}

function toAsciiGerman(value) {
  return value
    .toLowerCase()
    .replace(/[.!?,;:]/g, '')
    .replace(/\s+/g, ' ')
    .trim()
    .replace(/ae/g, 'ae')
    .replace(/oe/g, 'oe')
    .replace(/ue/g, 'ue')
    .replace(/a\u0308/g, 'ae')
    .replace(/o\u0308/g, 'oe')
    .replace(/u\u0308/g, 'ue')
    .replace(/ä/g, 'ae')
    .replace(/ö/g, 'oe')
    .replace(/ü/g, 'ue')
    .replace(/ß/g, 'ss');
}

function toHumanGerman(value) {
  return value
    .replace(/ae/g, 'ä')
    .replace(/oe/g, 'ö')
    .replace(/ue/g, 'ü');
}

function isDtStem(stem) {
  return /[dt]$/.test(stem);
}

function presentRegular(stem, personKey) {
  const endings = { '1s': 'e', '2s': 'st', '3s': 't', '1p': 'en', '2p': 't', '3p': 'en' };
  if (['2s', '3s', '2p'].includes(personKey) && isDtStem(stem)) {
    return `${stem}e${endings[personKey]}`;
  }
  return `${stem}${endings[personKey]}`;
}

function praeteritumWeak(baseStem, personKey) {
  const endings = {
    '1s': 'te',
    '2s': 'test',
    '3s': 'te',
    '1p': 'ten',
    '2p': 'tet',
    '3p': 'ten'
  };
  return `${baseStem}${endings[personKey]}`;
}

function praeteritumStrong(baseStem, personKey) {
  const endings = { '1s': '', '2s': 'st', '3s': '', '1p': 'en', '2p': 't', '3p': 'en' };
  return `${baseStem}${endings[personKey]}`;
}

function konjunktivI(stem, personKey) {
  const endings = { '1s': 'e', '2s': 'est', '3s': 'e', '1p': 'en', '2p': 'et', '3p': 'en' };
  if (['2s', '3s', '2p'].includes(personKey) && isDtStem(stem)) {
    return `${stem}e${endings[personKey]}`;
  }
  return `${stem}${endings[personKey]}`;
}

function getPersonLabel(personKey) {
  return PERSONS[personKey].label;
}

function getPronoun(personKey) {
  if (personKey === '3s') return 'er/sie/es';
  return PERSONS[personKey].pronoun;
}

function finiteVerb(verb, mode, tense, personKey) {
  if (mode === 'Indikativ' && tense === 'Praesens') {
    if (verb.irregularPresent[personKey]) return verb.irregularPresent[personKey];
    return presentRegular(verb.stem, personKey);
  }

  if (mode === 'Indikativ' && tense === 'Praeteritum') {
    if (verb.classType === 'stark') {
      return praeteritumStrong(verb.praeteritumStem, personKey);
    }
    if (verb.classType === 'gemischt') {
      return praeteritumWeak(verb.weakStem, personKey);
    }
    return praeteritumWeak(verb.stem, personKey);
  }

  if (mode === 'Konjunktiv I' && tense === 'Praesens') {
    return konjunktivI(verb.stem, personKey);
  }

  if (mode === 'Konjunktiv II' && tense === 'Praesens') {
    if (verb.classType === 'stark') {
      return konjunktivI(verb.konj2Stem, personKey);
    }
    if (verb.classType === 'gemischt') {
      return konjunktivI(verb.konj2Stem, personKey);
    }
    return praeteritumWeak(verb.stem, personKey);
  }

  return '';
}

function getAux(auxName, mode, tense, personKey) {
  if (mode === 'Indikativ' && AUX[auxName].indikativ[tense]) {
    return AUX[auxName].indikativ[tense][personKey];
  }
  if (mode === 'Konjunktiv I' && AUX[auxName].konj1[tense]) {
    return AUX[auxName].konj1[tense][personKey];
  }
  if (mode === 'Konjunktiv II' && AUX[auxName].konj2[tense]) {
    return AUX[auxName].konj2[tense][personKey];
  }
  return '';
}

function buildForm(verb, mode, tense, personKey) {
  const pronoun = getPronoun(personKey);

  if (mode === 'Imperativ') {
    if (personKey === '2s') {
      return { main: `${verb.imperativeDu[0]}!`, alternatives: verb.imperativeDu.map((x) => `${x}!`) };
    }
    if (personKey === '2p') {
      return { main: `${verb.imperativeIhr}!`, alternatives: [`${verb.imperativeIhr}!`] };
    }
    return { main: `${verb.infinitive} Sie!`, alternatives: [`${verb.infinitive} Sie!`] };
  }

  if (mode === 'Indikativ' && ['Praesens', 'Praeteritum'].includes(tense)) {
    return { main: `${pronoun} ${finiteVerb(verb, mode, tense, personKey)}`, alternatives: [] };
  }

  if (mode === 'Indikativ' && tense === 'Perfekt') {
    const aux = getAux(verb.aux, 'Indikativ', 'Praesens', personKey);
    return { main: `${pronoun} ${aux} ${verb.participleII}`, alternatives: [] };
  }

  if (mode === 'Indikativ' && tense === 'Plusquamperfekt') {
    const aux = getAux(verb.aux, 'Indikativ', 'Praeteritum', personKey);
    return { main: `${pronoun} ${aux} ${verb.participleII}`, alternatives: [] };
  }

  if (mode === 'Indikativ' && tense === 'Futur I') {
    const aux = getAux('werden', 'Indikativ', 'Praesens', personKey);
    return { main: `${pronoun} ${aux} ${verb.infinitive}`, alternatives: [] };
  }

  if (mode === 'Indikativ' && tense === 'Futur II') {
    const aux = getAux('werden', 'Indikativ', 'Praesens', personKey);
    return { main: `${pronoun} ${aux} ${verb.participleII} ${verb.aux}`, alternatives: [] };
  }

  if (mode === 'Konjunktiv I' && tense === 'Praesens') {
    return { main: `${pronoun} ${finiteVerb(verb, mode, tense, personKey)}`, alternatives: [] };
  }

  if (mode === 'Konjunktiv I' && tense === 'Perfekt') {
    const aux = getAux(verb.aux, 'Konjunktiv I', 'Praesens', personKey);
    return { main: `${pronoun} ${aux} ${verb.participleII}`, alternatives: [] };
  }

  if (mode === 'Konjunktiv I' && tense === 'Futur I') {
    const aux = getAux('werden', 'Konjunktiv I', 'Praesens', personKey);
    return { main: `${pronoun} ${aux} ${verb.infinitive}`, alternatives: [] };
  }

  if (mode === 'Konjunktiv I' && tense === 'Futur II') {
    const aux = getAux('werden', 'Konjunktiv I', 'Praesens', personKey);
    return { main: `${pronoun} ${aux} ${verb.participleII} ${verb.aux}`, alternatives: [] };
  }

  if (mode === 'Konjunktiv II' && tense === 'Praesens') {
    return { main: `${pronoun} ${finiteVerb(verb, mode, tense, personKey)}`, alternatives: [] };
  }

  if (mode === 'Konjunktiv II' && tense === 'Plusquamperfekt') {
    const aux = getAux(verb.aux, 'Konjunktiv II', 'Praesens', personKey);
    return { main: `${pronoun} ${aux} ${verb.participleII}`, alternatives: [] };
  }

  if (mode === 'Konjunktiv II' && tense === 'Futur I') {
    const aux = getAux('werden', 'Konjunktiv II', 'Praesens', personKey);
    return { main: `${pronoun} ${aux} ${verb.infinitive}`, alternatives: [] };
  }

  return { main: '-', alternatives: [] };
}

function randomPick(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function levelHint(setNumber) {
  if (setNumber === 1) return 'Set 1: Indikativ-Grundlagen und erste Perfektformen.';
  if (setNumber === 2) return 'Set 2: Plusquamperfekt und Futurformen im Indikativ.';
  if (setNumber === 3) return 'Set 3: Konjunktiv I wird zugemischt.';
  if (setNumber === 4) return 'Set 4: Konjunktiv II in Praesens, Plusquamperfekt und Futur I.';
  return 'Set 5+: alle Modi und Zeiten gemischt inklusive Imperativ.';
}

function combosForSet(setNumber) {
  const combos = [
    { mode: 'Indikativ', tense: 'Praesens', persons: ['1s', '2s', '3s', '1p', '2p', '3p'] },
    { mode: 'Indikativ', tense: 'Praeteritum', persons: ['1s', '2s', '3s', '1p', '2p', '3p'] },
    { mode: 'Indikativ', tense: 'Perfekt', persons: ['1s', '2s', '3s', '1p', '2p', '3p'] }
  ];

  if (setNumber >= 2) {
    combos.push(
      { mode: 'Indikativ', tense: 'Plusquamperfekt', persons: ['1s', '2s', '3s', '1p', '2p', '3p'] },
      { mode: 'Indikativ', tense: 'Futur I', persons: ['1s', '2s', '3s', '1p', '2p', '3p'] },
      { mode: 'Indikativ', tense: 'Futur II', persons: ['1s', '2s', '3s', '1p', '2p', '3p'] }
    );
  }

  if (setNumber >= 3) {
    combos.push(
      { mode: 'Konjunktiv I', tense: 'Praesens', persons: ['1s', '2s', '3s', '1p', '2p', '3p'] },
      { mode: 'Konjunktiv I', tense: 'Perfekt', persons: ['1s', '2s', '3s', '1p', '2p', '3p'] },
      { mode: 'Konjunktiv I', tense: 'Futur I', persons: ['1s', '2s', '3s', '1p', '2p', '3p'] }
    );
  }

  if (setNumber >= 4) {
    combos.push(
      { mode: 'Konjunktiv I', tense: 'Futur II', persons: ['1s', '2s', '3s', '1p', '2p', '3p'] },
      { mode: 'Konjunktiv II', tense: 'Praesens', persons: ['1s', '2s', '3s', '1p', '2p', '3p'] },
      { mode: 'Konjunktiv II', tense: 'Plusquamperfekt', persons: ['1s', '2s', '3s', '1p', '2p', '3p'] },
      { mode: 'Konjunktiv II', tense: 'Futur I', persons: ['1s', '2s', '3s', '1p', '2p', '3p'] }
    );
  }

  if (setNumber >= 5) {
    combos.push({ mode: 'Imperativ', tense: 'Praesens', persons: ['2s', '2p', '3p'] });
  }

  return combos;
}

function generateTask() {
  const verb = randomPick(VERBS);
  const combo = randomPick(combosForSet(state.setNumber));
  const personKey = randomPick(combo.persons);
  const built = buildForm(verb, combo.mode, combo.tense, personKey);
  const questionType = Math.random() < 0.5 ? 'build' : 'identify';

  return {
    verb,
    mode: combo.mode,
    tense: combo.tense,
    personKey,
    formMain: built.main,
    formAlternatives: built.alternatives,
    questionType
  };
}

function fillSelect(select, entries) {
  select.innerHTML = '';
  entries.forEach((item) => {
    const opt = document.createElement('option');
    opt.value = item.value;
    opt.textContent = item.label;
    select.appendChild(opt);
  });
}

function renderStatus() {
  els.setNumber.textContent = String(state.setNumber);
  els.taskInSet.textContent = String(Math.min(state.inSetDone + 1, TASKS_PER_SET));
  els.correctTotal.textContent = String(state.correctTotal);
  els.levelHint.textContent = levelHint(state.setNumber);

  if (state.locked) {
    els.unlockCard.classList.remove('hidden');
    els.checkBtn.disabled = true;
  } else {
    els.unlockCard.classList.add('hidden');
    els.checkBtn.disabled = false;
  }
}

function showBuildTask(task) {
  els.taskTypeLabel.textContent = 'Bestimmung -> Form';
  els.taskTitle.textContent = 'Bilde die korrekte Verbform.';
  const person = getPersonLabel(task.personKey);
  const html = [
    `<p><strong>Infinitiv:</strong> ${task.verb.infinitive}</p>`,
    `<p><strong>Modus:</strong> ${task.mode}</p>`,
    `<p><strong>Zeit:</strong> ${TENSE_LABELS[task.tense] || task.tense}</p>`,
    `<p><strong>Person:</strong> ${person}</p>`,
    `<p><strong>Verbklasse:</strong> ${task.verb.classType}</p>`
  ].join('');
  els.promptArea.innerHTML = html;

  els.textAnswerWrap.classList.remove('hidden');
  els.selectAnswerWrap.classList.add('hidden');
  els.textAnswer.value = '';
  els.textAnswer.focus();
}

function showIdentifyTask(task) {
  els.taskTypeLabel.textContent = 'Form -> Bestimmung';
  els.taskTitle.textContent = 'Bestimme Modus, Zeit, Person und Verbklasse.';
  els.promptArea.innerHTML = [
    `<p><strong>Form:</strong> ${toHumanGerman(task.formMain)}</p>`,
    `<p><strong>Infinitiv:</strong> ${task.verb.infinitive}</p>`
  ].join('');

  fillSelect(els.selMode, MODES.map((x) => ({ value: x, label: x })));
  fillSelect(els.selTense, TENSES.map((x) => ({ value: x, label: TENSE_LABELS[x] || x })));
  fillSelect(els.selPerson, [
    { value: '1', label: '1. Person' },
    { value: '2', label: '2. Person' },
    { value: '3', label: '3. Person' }
  ]);
  fillSelect(els.selNumber, [
    { value: 'Singular', label: 'Singular' },
    { value: 'Plural', label: 'Plural' }
  ]);
  fillSelect(els.selClass, CLASSES.map((x) => ({ value: x, label: x })));

  els.textAnswerWrap.classList.add('hidden');
  els.selectAnswerWrap.classList.remove('hidden');
}

function showTask(task) {
  state.currentTask = task;
  els.feedback.textContent = '';
  els.feedback.className = 'feedback';
  els.nextBtn.classList.add('hidden');

  if (task.questionType === 'build') {
    showBuildTask(task);
  } else {
    showIdentifyTask(task);
  }
}

function evaluateBuild(task) {
  const user = toAsciiGerman(els.textAnswer.value);
  const expected = [task.formMain, ...task.formAlternatives].map((x) => toAsciiGerman(x));
  const ok = expected.includes(user);
  return {
    ok,
    correction: toHumanGerman(task.formMain)
  };
}

function evaluateIdentify(task) {
  const pMeta = PERSONS[task.personKey];
  const modeOk = els.selMode.value === task.mode;
  const tenseOk = els.selTense.value === task.tense;
  const personOk = els.selPerson.value === pMeta.person;
  const numberOk = els.selNumber.value === pMeta.number;
  const classOk = els.selClass.value === task.verb.classType;
  const ok = modeOk && tenseOk && personOk && numberOk && classOk;

  return {
    ok,
    correction: `${task.mode}, ${TENSE_LABELS[task.tense] || task.tense}, ${pMeta.label}, ${task.verb.classType}`
  };
}

function afterAnswer(wasCorrect) {
  state.inSetDone += 1;
  if (wasCorrect) state.correctTotal += 1;

  if (state.inSetDone >= TASKS_PER_SET) {
    state.locked = true;
  }

  saveState();
  renderStatus();
}

function checkCurrentTask() {
  if (!state.currentTask || state.locked) return;

  const result = state.currentTask.questionType === 'build'
    ? evaluateBuild(state.currentTask)
    : evaluateIdentify(state.currentTask);

  if (result.ok) {
    els.feedback.textContent = 'Richtig. Weiter zur naechsten Aufgabe...';
    els.feedback.className = 'feedback ok';
    afterAnswer(true);

    if (!state.locked) {
      setTimeout(() => {
        showTask(generateTask());
        renderStatus();
      }, 650);
      return;
    }
  } else {
    els.feedback.textContent = `Falsch. Korrekte Loesung: ${result.correction}`;
    els.feedback.className = 'feedback bad';
    afterAnswer(false);
  }

  if (!state.locked) {
    els.nextBtn.classList.remove('hidden');
  }
}

function nextTask() {
  if (state.locked) return;
  showTask(generateTask());
  renderStatus();
}

function unlockNextSet() {
  if (!state.locked) return;
  state.setNumber += 1;
  state.inSetDone = 0;
  state.locked = false;
  saveState();
  renderStatus();
  showTask(generateTask());
}

function resetProgress() {
  state.setNumber = 1;
  state.inSetDone = 0;
  state.correctTotal = 0;
  state.locked = false;
  saveState();
  renderStatus();
  showTask(generateTask());
}

els.answerForm.addEventListener('submit', (event) => {
  event.preventDefault();
  checkCurrentTask();
});

els.nextBtn.addEventListener('click', () => {
  nextTask();
});

els.unlockBtn.addEventListener('click', () => {
  unlockNextSet();
});

els.resetBtn.addEventListener('click', () => {
  resetProgress();
});

loadState();
renderStatus();
if (!state.locked) {
  showTask(generateTask());
} else {
  els.taskTypeLabel.textContent = 'Set abgeschlossen';
  els.taskTitle.textContent = 'Freischaltung erforderlich';
  els.promptArea.innerHTML = '<p>Du hast 10 Aufgaben geloest. Schalte das naechste Set frei.</p>';
}
