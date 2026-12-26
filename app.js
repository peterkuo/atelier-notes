'use strict';

// Atelier Notes — minimal sketchbook-card deck with full-cycle Fisher-Yates shuffle,
// discipline filtering (in Help), local bookmarks, #id deep linking, warm page-turn audio,
// and 18-language interface shell.
const STORAGE_KEY = 'atelier-notes:state:v1';
const SCHEMA_VERSION = 1;
const DISCIPLINES = ['all', 'painting', 'architecture', 'music', 'film', 'design'];
const NOTES = typeof ATELIER_NOTES !== 'undefined' ? ATELIER_NOTES : [];
const NOTE_BY_ID = new Map(NOTES.map(n => [n.id, n]));

let state = {
  schemaVersion: SCHEMA_VERSION,
  lang: '',
  sound: true,
  bilingual: false,
  discipline: 'all',
  deck: [],
  cursor: 0,
  bookmarks: []
};

const MAX_HISTORY = 30;
let currentLang = 'en';
let activeNoteId = '';
let hasSavedDeck = false;
let historyStack = [];
let audioCtx = null;
let toastTimer = null;
let turnTimer = null;
let undoAction = null;

function readStorage() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw);
    if (!parsed || typeof parsed !== 'object' || Array.isArray(parsed)) return null;
    return parsed;
  } catch {
    return null;
  }
}

function writeStorage() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota or restricted private browsing failures.
  }
}

function clearStorage() {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch {
    // Ignore storage access errors.
  }
}

function poolForDiscipline(discipline) {
  if (!discipline || discipline === 'all') return NOTES;
  return NOTES.filter(n => n.discipline === discipline);
}

function shuffledIds(discipline, avoidFirstId) {
  const arr = poolForDiscipline(discipline).map(n => n.id);
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  if (avoidFirstId && arr.length > 1 && arr[0] === avoidFirstId) {
    const swap = 1 + Math.floor(Math.random() * (arr.length - 1));
    [arr[0], arr[swap]] = [arr[swap], arr[0]];
  }
  return arr;
}

function sanitizeDeck(deck, discipline) {
  const pool = poolForDiscipline(discipline);
  if (!Array.isArray(deck) || deck.length !== pool.length) return null;
  const allowed = new Set(pool.map(n => n.id));
  const seen = new Set();
  for (const id of deck) {
    if (!allowed.has(id) || seen.has(id)) return null;
    seen.add(id);
  }
  return deck.slice();
}

function loadState() {
  const saved = readStorage();
  if (saved) {
    if (typeof saved.lang === 'string' && (!saved.lang || Object.hasOwn(messages, saved.lang))) {
      state.lang = saved.lang;
    }
    if (typeof saved.sound === 'boolean') state.sound = saved.sound;
    if (typeof saved.bilingual === 'boolean') state.bilingual = saved.bilingual;
    if (typeof saved.discipline === 'string' && DISCIPLINES.includes(saved.discipline)) {
      state.discipline = saved.discipline;
    }
    if (Array.isArray(saved.bookmarks)) {
      const unique = [];
      const seen = new Set();
      for (const id of saved.bookmarks) {
        if (typeof id === 'string' && NOTE_BY_ID.has(id) && !seen.has(id)) {
          seen.add(id);
          unique.push(id);
        }
      }
      state.bookmarks = unique;
    }
    const cleanDeck = sanitizeDeck(saved.deck, state.discipline);
    if (cleanDeck) {
      hasSavedDeck = true;
      state.deck = cleanDeck;
      if (Number.isInteger(saved.cursor) && saved.cursor >= 0 && saved.cursor < cleanDeck.length) {
        state.cursor = saved.cursor;
      }
    }
  }
  if (!state.deck.length && NOTES.length) {
    state.deck = shuffledIds(state.discipline);
    state.cursor = 0;
  }
}

function resolveLanguage() {
  const params = new URLSearchParams(location.search);
  const urlLang = matchLanguage(params.get('lang'));
  if (urlLang) return urlLang;
  if (state.lang && Object.hasOwn(messages, state.lang)) return state.lang;
  return detectLanguage(navigator.languages, navigator.language);
}

function glossKey(lang) {
  return lang === 'zh-TW' || lang === 'zh-CN' ? 'zh' : 'en';
}

function pad4(n) {
  return String(n).padStart(4, '0');
}

function hideToast(toast) {
  if (!toast) return;
  try {
    if (typeof toast.hidePopover === 'function' && toast.matches(':popover-open')) {
      toast.hidePopover();
    }
  } catch {}
  toast.hidden = true;
}

function showToast(text, onUndo) {
  const toast = document.getElementById('toast');
  const toastText = document.getElementById('toastText');
  const undoBtn = document.getElementById('toastUndo');
  if (!toast || !toastText) return;
  if (toastTimer) clearTimeout(toastTimer);
  toastText.textContent = text;
  undoAction = typeof onUndo === 'function' ? onUndo : null;
  if (undoBtn) {
    undoBtn.hidden = !undoAction;
    undoBtn.textContent = messages[currentLang].bookmarkUndo;
  }
  toast.hidden = false;
  try {
    if (typeof toast.showPopover === 'function' && !toast.matches(':popover-open')) {
      toast.showPopover();
    }
  } catch {}
  toastTimer = setTimeout(() => {
    hideToast(toast);
    undoAction = null;
  }, undoAction ? 3600 : 1900);
}

// Synthesize a warm, matte sketchbook page turn (lower bandpass sweep than cotton flashcard).
function playPageSound() {
  if (!state.sound) return;
  const Ctx = window.AudioContext || window.webkitAudioContext;
  if (!Ctx) return;
  try {
    if (!audioCtx) audioCtx = new Ctx();
    if (audioCtx.state === 'suspended') {
      audioCtx.resume().catch(() => {});
    }
    const now = audioCtx.currentTime;
    const duration = 0.125;
    const sampleRate = audioCtx.sampleRate;
    const frameCount = Math.max(1, Math.floor(sampleRate * duration));
    const buffer = audioCtx.createBuffer(1, frameCount, sampleRate);
    const data = buffer.getChannelData(0);
    for (let i = 0; i < frameCount; i++) {
      const p = i / frameCount;
      const env = Math.pow(Math.sin(Math.PI * p), 1.35);
      data[i] = (Math.random() * 2 - 1) * env * 0.24;
    }
    const source = audioCtx.createBufferSource();
    source.buffer = buffer;

    const filter = audioCtx.createBiquadFilter();
    filter.type = 'bandpass';
    filter.frequency.setValueAtTime(860, now);
    filter.frequency.exponentialRampToValueAtTime(1420, now + duration * 0.72);
    filter.Q.value = 0.75;

    const gain = audioCtx.createGain();
    gain.gain.setValueAtTime(0.001, now);
    gain.gain.linearRampToValueAtTime(0.14, now + 0.024);
    gain.gain.exponentialRampToValueAtTime(0.001, now + duration);

    source.connect(filter);
    filter.connect(gain);
    gain.connect(audioCtx.destination);
    source.start(now);
    source.stop(now + duration + 0.01);
  } catch {
    // Softly ignore autoplay or audio hardware errors.
  }
}

function closeAudioQuietly() {
  if (!audioCtx) return;
  try {
    if (audioCtx.state !== 'closed') audioCtx.close().catch(() => {});
  } catch {}
  audioCtx = null;
}

function updateFeedbackLink() {
  const feedback = document.getElementById('feedback');
  if (!feedback) return;
  const rel = typeof RELEASE === 'string' ? RELEASE : 'v003';
  feedback.setAttribute('href', 'https://peterkuo.github.io/webApps/feedback/?app=atelier-notes&v=' +
    encodeURIComponent(rel) + '&lang=' + encodeURIComponent(currentLang));
}

function updatePrevButton() {
  const prevBtn = document.getElementById('prevBtn');
  if (!prevBtn) return;
  const t = messages[currentLang];
  prevBtn.disabled = historyStack.length === 0;
  prevBtn.setAttribute('aria-label', t.prevCard);
  prevBtn.setAttribute('title', t.prevCard);
}

function pushHistory(id) {
  if (!id || !NOTE_BY_ID.has(id)) return;
  if (historyStack[historyStack.length - 1] === id) return;
  historyStack.push(id);
  if (historyStack.length > MAX_HISTORY) historyStack.shift();
  updatePrevButton();
}

function renderCard(note, animate) {
  if (!note) return;
  const card = document.getElementById('card');
  const apply = () => {
    activeNoteId = note.id;
    const t = messages[currentLang];
    const gk = glossKey(currentLang);
    const altKey = gk === 'zh' ? 'en' : 'zh';
    const deckPos = state.deck.indexOf(note.id);
    const idxNum = deckPos >= 0 ? deckPos + 1 : Math.max(1, NOTES.findIndex(n => n.id === note.id) + 1);
    const total = deckPos >= 0 ? (state.deck.length || NOTES.length) : NOTES.length;

    document.getElementById('cardIndex').textContent = pad4(idxNum) + ' / ' + pad4(total);
    document.getElementById('cardTag').textContent = t['disc_' + note.discipline] || '';
    document.getElementById('noteQuote').textContent = note.quote[gk];

    const altEl = document.getElementById('noteQuoteAlt');
    if (state.bilingual) {
      altEl.textContent = note.quote[altKey];
      altEl.hidden = false;
    } else {
      altEl.hidden = true;
      altEl.textContent = '';
    }

    document.getElementById('noteAuthor').textContent = note.author[gk];
    document.getElementById('noteMeta').textContent = note.years + ' · ' + note.role[gk];
    document.getElementById('noteSource').textContent = t.sourcePrefix + note.source[gk];
    document.getElementById('noteContext').textContent = note.context[gk] || '';

    const searchBtn = document.getElementById('searchBtn');
    if (searchBtn) {
      searchBtn.setAttribute('href', 'https://www.google.com/search?q=' + encodeURIComponent(note.query));
    }

    const isSaved = state.bookmarks.includes(note.id);
    const bmBtn = document.getElementById('bookmarkBtn');
    if (bmBtn) {
      bmBtn.setAttribute('aria-pressed', String(isSaved));
      bmBtn.setAttribute('aria-label', isSaved ? t.bookmarkRemove : t.bookmarkAdd);
    }
  };

  const reduceMotion = typeof matchMedia === 'function' &&
    matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (!animate || !card || reduceMotion) {
    apply();
    return;
  }
  if (turnTimer) clearTimeout(turnTimer);
  card.classList.add('is-turning');
  turnTimer = setTimeout(() => {
    apply();
    card.classList.remove('is-turning');
  }, 115);
}

function renderBookmarks() {
  const list = document.getElementById('bookmarkList');
  const empty = document.getElementById('bookmarkEmpty');
  const count = document.getElementById('bookmarkCount');
  if (!list || !empty || !count) return;

  const t = messages[currentLang];
  const gk = glossKey(currentLang);
  count.textContent = String(state.bookmarks.length);
  empty.hidden = state.bookmarks.length > 0;
  list.replaceChildren();

  for (const id of state.bookmarks) {
    const note = NOTE_BY_ID.get(id);
    if (!note) continue;
    const li = document.createElement('li');
    li.className = 'bookmark-item';

    const jump = document.createElement('button');
    jump.type = 'button';
    jump.className = 'bookmark-jump';
    const title = document.createElement('strong');
    title.textContent = note.author[gk] + ' · ' + (t['disc_' + note.discipline] || '');
    const sub = document.createElement('span');
    sub.textContent = note.quote[gk];
    jump.append(title, sub);
    jump.addEventListener('click', () => {
      openNoteById(id, true);
      const dlg = document.getElementById('helpDialog');
      if (dlg?.open) dlg.close();
    });

    const del = document.createElement('button');
    del.type = 'button';
    del.className = 'bookmark-del';
    del.textContent = '×';
    del.setAttribute('aria-label', t.bookmarkRemoveLabel + ' ' + note.author[gk]);
    del.addEventListener('click', () => removeBookmark(id));

    li.append(jump, del);
    list.append(li);
  }
}

function openNoteById(id, animate) {
  const note = NOTE_BY_ID.get(id);
  if (!note) return;
  if (activeNoteId && activeNoteId !== id) {
    pushHistory(activeNoteId);
  }
  const idx = state.deck.indexOf(id);
  if (idx >= 0) {
    state.cursor = idx;
    writeStorage();
  }
  renderCard(note, animate);
  updateHash(id);
}

function populateDisciplineSelect() {
  const select = document.getElementById('disciplineFilter');
  if (!select) return;
  const t = messages[currentLang];
  select.replaceChildren();
  for (const d of DISCIPLINES) {
    const opt = document.createElement('option');
    opt.value = d;
    const count = poolForDiscipline(d).length;
    opt.textContent = (d === 'all' ? t.disc_all : t['disc_' + d]) + ' (' + count + ')';
    select.append(opt);
  }
  select.value = state.discipline;
  select.setAttribute('aria-label', t.disciplineLabel);
}

function updatePrefsUI() {
  const t = messages[currentLang];
  const soundBtn = document.getElementById('soundToggle');
  if (soundBtn) {
    soundBtn.setAttribute('aria-pressed', String(state.sound));
    soundBtn.textContent = state.sound ? t.soundOn : t.soundOff;
  }
  const biBtn = document.getElementById('bilingualToggle');
  if (biBtn) {
    biBtn.setAttribute('aria-pressed', String(state.bilingual));
    biBtn.textContent = state.bilingual ? t.bilingualBoth : t.bilingualSingle;
  }
  populateDisciplineSelect();
}

function applyLanguage(lang) {
  currentLang = Object.hasOwn(messages, lang) ? lang : 'en';
  const t = messages[currentLang];
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === 'ar' ? 'rtl' : 'ltr';
  document.title = t.appName;

  const titleEl = document.getElementById('appTitle');
  if (titleEl) titleEl.textContent = t.appName;

  const versionEl = document.getElementById('version');
  if (versionEl && typeof RELEASE === 'string') {
    versionEl.textContent = RELEASE + ' · Beta';
  }

  for (const el of document.querySelectorAll('[data-text]')) {
    const key = el.dataset.text;
    if (key && Object.hasOwn(t, key)) {
      el.textContent = t[key];
    }
  }

  const langSelect = document.getElementById('language');
  if (langSelect) {
    langSelect.setAttribute('aria-label', t.language);
    langSelect.value = state.lang;
  }
  const helpBtn = document.getElementById('help');
  if (helpBtn) helpBtn.setAttribute('aria-label', t.help);
  const closeBtn = document.getElementById('close');
  if (closeBtn) closeBtn.setAttribute('aria-label', t.close);
  const otherApps = document.getElementById('otherApps');
  if (otherApps) otherApps.setAttribute('aria-label', t.otherAppsAria);

  updateFeedbackLink();
  updatePrevButton();
  updatePrefsUI();
  renderBookmarks();

  const currentNote = NOTE_BY_ID.get(activeNoteId) || NOTE_BY_ID.get(state.deck[state.cursor]) || NOTES[0];
  renderCard(currentNote, false);
}

function populateLanguageSelect() {
  const select = document.getElementById('language');
  if (!select) return;
  select.replaceChildren();
  const autoOpt = document.createElement('option');
  autoOpt.value = '';
  autoOpt.dataset.text = 'auto';
  autoOpt.textContent = messages[currentLang].auto;
  select.append(autoOpt);
  for (const [code, dict] of Object.entries(messages)) {
    const opt = document.createElement('option');
    opt.value = code;
    opt.textContent = dict.name;
    select.append(opt);
  }
}

function updateHash(id) {
  if (!id || !NOTE_BY_ID.has(id)) return;
  try {
    if (location.protocol !== 'file:') {
      history.replaceState(history.state, '', '#' + encodeURIComponent(id));
    } else {
      location.hash = encodeURIComponent(id);
    }
  } catch {
    // Ignore history restrictions.
  }
}

function drawPrev() {
  if (!historyStack.length) return;
  const prevId = historyStack.pop();
  updatePrevButton();
  const prevNote = NOTE_BY_ID.get(prevId);
  if (!prevNote) return;
  const idx = state.deck.indexOf(prevId);
  if (idx >= 0) {
    state.cursor = idx;
    writeStorage();
  }
  playPageSound();
  renderCard(prevNote, true);
  updateHash(prevNote.id);
}

function drawNext() {
  if (!state.deck.length) return;
  const lastId = activeNoteId || state.deck[state.cursor];
  pushHistory(lastId);
  const inDeck = state.deck.indexOf(lastId);
  let nextCursor;
  if (inDeck < 0) {
    nextCursor = state.cursor;
  } else {
    nextCursor = state.cursor + 1;
    if (nextCursor >= state.deck.length) {
      state.deck = shuffledIds(state.discipline, lastId);
      nextCursor = 0;
      showToast(messages[currentLang].cycleDone);
    }
  }
  state.cursor = nextCursor;
  const nextNote = NOTE_BY_ID.get(state.deck[state.cursor]) || NOTES[0];
  writeStorage();
  playPageSound();
  renderCard(nextNote, true);
  updateHash(nextNote.id);
}

function setDiscipline(nextDiscipline) {
  if (!DISCIPLINES.includes(nextDiscipline)) return;
  if (activeNoteId) pushHistory(activeNoteId);
  state.discipline = nextDiscipline;
  state.deck = shuffledIds(nextDiscipline);
  state.cursor = 0;
  writeStorage();
  const nextNote = NOTE_BY_ID.get(state.deck[0]) || NOTES[0];
  playPageSound();
  renderCard(nextNote, false);
  updateHash(nextNote.id);
  const statusEl = document.getElementById('disciplineStatus');
  if (statusEl) {
    const t = messages[currentLang];
    const label = nextDiscipline === 'all' ? t.disc_all : t['disc_' + nextDiscipline];
    statusEl.textContent = t.disciplineSwitched + label + ' (' + state.deck.length + ')';
    statusEl.hidden = false;
  }
}

function toggleBookmark() {
  if (!activeNoteId || !NOTE_BY_ID.has(activeNoteId)) return;
  const idx = state.bookmarks.indexOf(activeNoteId);
  if (idx >= 0) {
    removeBookmark(activeNoteId);
  } else {
    state.bookmarks.unshift(activeNoteId);
    writeStorage();
    renderBookmarks();
    renderCard(NOTE_BY_ID.get(activeNoteId), false);
    showToast(messages[currentLang].savedBookmark);
  }
}

function removeBookmark(id) {
  const idx = state.bookmarks.indexOf(id);
  if (idx < 0) return;
  state.bookmarks.splice(idx, 1);
  writeStorage();
  renderBookmarks();
  if (activeNoteId === id) {
    renderCard(NOTE_BY_ID.get(activeNoteId), false);
  }
  showToast(messages[currentLang].removedBookmark, () => {
    if (!state.bookmarks.includes(id) && NOTE_BY_ID.has(id)) {
      state.bookmarks.splice(Math.min(idx, state.bookmarks.length), 0, id);
      writeStorage();
      renderBookmarks();
      if (activeNoteId === id) {
        renderCard(NOTE_BY_ID.get(activeNoteId), false);
      }
    }
  });
}

function copyFallback(text) {
  try {
    const area = document.createElement('textarea');
    area.value = text;
    area.setAttribute('readonly', '');
    area.style.position = 'fixed';
    area.style.opacity = '0';
    document.body.append(area);
    area.select();
    const ok = document.execCommand('copy');
    area.remove();
    return ok;
  } catch {
    return false;
  }
}

function buildShareURL(note) {
  if (location.protocol === 'http:' || location.protocol === 'https:') {
    const url = new URL(location.href);
    url.hash = encodeURIComponent(note.id);
    return url.href;
  }
  return 'https://peterkuo.github.io/atelier-notes/#' + encodeURIComponent(note.id);
}

async function shareCurrentCard() {
  const note = NOTE_BY_ID.get(activeNoteId);
  if (!note) return;
  updateHash(note.id);
  const url = buildShareURL(note);
  const gk = glossKey(currentLang);
  const text = gk === 'zh'
    ? '「' + note.quote.zh + '」\n—— ' + note.author.zh + '｜' + note.source.zh
    : '“' + note.quote.en + '”\n— ' + note.author.en + ' | ' + note.source.en;
  const copyPayload = text + '\n' + url;

  if (navigator.share) {
    try {
      await navigator.share({ title: messages[currentLang].appName, text, url });
      return;
    } catch (err) {
      if (err && err.name === 'AbortError') return;
    }
  }
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(copyPayload);
      showToast(messages[currentLang].copied);
      return;
    } catch {
      // Fall through to execCommand fallback.
    }
  }
  if (copyFallback(copyPayload)) {
    showToast(messages[currentLang].copied);
  } else {
    showToast(messages[currentLang].shareFailed);
  }
}

function readHashNote() {
  try {
    const raw = decodeURIComponent((location.hash || '').replace(/^#/, '')).trim();
    if (raw && NOTE_BY_ID.has(raw)) return NOTE_BY_ID.get(raw);
  } catch {
    // Ignore malformed hash.
  }
  return null;
}

function showErrorEscape() {
  const banner = document.getElementById('errorBanner');
  if (banner) banner.hidden = false;
}

function bindEvents() {
  document.getElementById('prevBtn')?.addEventListener('click', drawPrev);
  document.getElementById('nextBtn')?.addEventListener('click', drawNext);
  document.getElementById('shareBtn')?.addEventListener('click', shareCurrentCard);
  document.getElementById('bookmarkBtn')?.addEventListener('click', toggleBookmark);
  document.getElementById('searchBtn')?.addEventListener('click', event => {
    if (navigator.onLine === false) {
      event.preventDefault();
      showToast(messages[currentLang].offlineSearchNotice);
    }
  });

  document.getElementById('help')?.addEventListener('click', () => {
    renderBookmarks();
    populateDisciplineSelect();
    const statusEl = document.getElementById('disciplineStatus');
    if (statusEl) { statusEl.hidden = true; statusEl.textContent = ''; }
    const dlg = document.getElementById('helpDialog');
    if (dlg && !dlg.open) dlg.showModal();
  });

  document.getElementById('helpDialog')?.addEventListener('click', event => {
    const dlg = event.currentTarget;
    if (event.target === dlg) dlg.close();
  });

  document.getElementById('language')?.addEventListener('change', event => {
    const chosen = event.currentTarget.value;
    state.lang = chosen && Object.hasOwn(messages, chosen) ? chosen : '';
    writeStorage();
    applyLanguage(resolveLanguage());
  });

  document.getElementById('disciplineFilter')?.addEventListener('change', event => {
    setDiscipline(event.currentTarget.value);
  });

  document.getElementById('soundToggle')?.addEventListener('click', () => {
    state.sound = !state.sound;
    writeStorage();
    updatePrefsUI();
    if (state.sound) playPageSound();
  });

  document.getElementById('bilingualToggle')?.addEventListener('click', () => {
    state.bilingual = !state.bilingual;
    writeStorage();
    updatePrefsUI();
    const note = NOTE_BY_ID.get(activeNoteId);
    if (note) renderCard(note, false);
  });

  document.getElementById('toastUndo')?.addEventListener('click', () => {
    if (typeof undoAction === 'function') {
      const fn = undoAction;
      undoAction = null;
      if (toastTimer) clearTimeout(toastTimer);
      hideToast(document.getElementById('toast'));
      fn();
    }
  });

  document.getElementById('errorReload')?.addEventListener('click', () => location.assign(location.href));
  document.getElementById('errorReset')?.addEventListener('click', () => {
    clearStorage();
    location.assign(location.href);
  });

  window.addEventListener('hashchange', () => {
    const target = readHashNote();
    if (target && target.id !== activeNoteId) {
      openNoteById(target.id, true);
    }
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'hidden' && audioCtx && audioCtx.state === 'running') {
      audioCtx.suspend().catch(() => {});
    }
  });

  window.addEventListener('pagehide', closeAudioQuietly);

  document.addEventListener('keydown', event => {
    if (event.defaultPrevented || event.ctrlKey || event.metaKey || event.altKey) return;
    const tag = event.target?.tagName;
    if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') return;
    const dlg = document.getElementById('helpDialog');

    if (event.key === '?' || (event.shiftKey && event.key === '/')) {
      event.preventDefault();
      if (dlg?.open) dlg.close();
      else { renderBookmarks(); populateDisciplineSelect(); dlg?.showModal(); }
      return;
    }
    if (dlg?.open) return;

    if (event.key === 'ArrowRight' || event.key === ' ') {
      if (tag === 'BUTTON' || tag === 'A') return;
      event.preventDefault();
      drawNext();
    } else if (event.key === 'ArrowLeft') {
      if (tag === 'BUTTON' || tag === 'A') return;
      event.preventDefault();
      drawPrev();
    } else if (event.key === 'n' || event.key === 'N') {
      event.preventDefault();
      drawNext();
    } else if (event.key === 'b' || event.key === 'B') {
      event.preventDefault();
      toggleBookmark();
    } else if (event.key === 's' || event.key === 'S') {
      event.preventDefault();
      shareCurrentCard();
    }
  });

  window.addEventListener('error', showErrorEscape);
  window.addEventListener('unhandledrejection', showErrorEscape);
}

function init() {
  loadState();
  currentLang = resolveLanguage();
  populateLanguageSelect();

  const hashed = readHashNote();
  if (hashed) {
    activeNoteId = hashed.id;
    if (!hasSavedDeck) {
      const idx = state.deck.indexOf(hashed.id);
      if (idx > 0) {
        state.deck.splice(idx, 1);
        state.deck.unshift(hashed.id);
      } else if (idx < 0) {
        state.discipline = 'all';
        state.deck = shuffledIds('all');
        const newIdx = state.deck.indexOf(hashed.id);
        if (newIdx > 0) {
          state.deck.splice(newIdx, 1);
          state.deck.unshift(hashed.id);
        }
      }
      state.cursor = 0;
      writeStorage();
    } else {
      const idx = state.deck.indexOf(hashed.id);
      if (idx >= 0) {
        state.cursor = idx;
        writeStorage();
      }
    }
  } else {
    activeNoteId = state.deck[state.cursor] || NOTES[0]?.id || '';
  }

  applyLanguage(currentLang);
  bindEvents();
}

init();
