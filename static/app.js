const state = {
  source: "",
  editing: localStorage.getItem("nplus-editing") === "1",
  query: "",
  tree: null,
  sectionData: null,
  chapterData: null,
  error: "",
  modal: null,
  drafts: {},
  quizKey: "",
  quizTermsAll: [],
  quizMode: "term",
  quizRun: null,
  flashSession: null,
  flashDeckKey: "all",
  termSort: localStorage.getItem("nplus-term-sort") === "appearance" ? "appearance" : "alpha",
  acronymBank: null,
  practiceTest: null,
  practiceTestCache: null,
  practiceTestBank: "1",
  practiceSetupUnit: 0,
  practiceSetupObjective: "",
  practiceRun: null,
  simSession: null,
  methodologyLab: null,
  causeQuizRun: null,
  cidrDrillRun: null,
  lastCidrDrillConfig: null,
  symptomsGuideBundle: null,
  symptomsGuideMaskCauses: false,
  symptomsGuideRevealedIds: null,
};

const app = document.getElementById("app");
const lightbox = document.getElementById("lightbox");
const toastEl = document.getElementById("toast");
let loadToken = 0;
let toastTimer = 0;

function esc(value) {
  return String(value ?? "")
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function safeUrl(value) {
  try {
    const url = new URL(String(value || "").trim());
    if (url.protocol === "http:" || url.protocol === "https:") return url.href;
  } catch {
    return "";
  }
  return "";
}

function staticAssetPrefix() {
  if (typeof document === "undefined") return "static/";
  return document.querySelector('script[src^="static/"], script[src*="/static/"]') ? "static/" : "";
}

function resolveImageUrl(value) {
  const raw = String(value || "").trim();
  if (!raw) return "";
  const remote = safeUrl(raw);
  if (remote) return remote;
  if (/[\s<>"]/.test(raw) || raw.includes("://")) return "";
  if (/\.(webp|png|jpe?g|gif|jfif)(\?.*)?$/i.test(raw)) {
    const path = raw.replace(/^\.\//, "").replace(/^static\//, "");
    if (
      path.startsWith("troubleshoot-images/")
      || path.startsWith("review-images/")
      || path.startsWith("cidr-images/")
      || path.startsWith("exam-highlight-images/")
    ) {
      return `${staticAssetPrefix()}${path}`;
    }
    return raw.replace(/^\.\//, "");
  }
  return "";
}

function termImageUrl(term, options = {}) {
  if (!term) return "";
  if (options.troubleshoot) {
    const local = window.TROUBLESHOOT_TERM_IMAGES && window.TROUBLESHOOT_TERM_IMAGES[String(term.id)];
    if (local) return resolveImageUrl(local);
    return "";
  }
  return resolveImageUrl(term.image_url);
}

function renderTermVisual(term, caption = term?.name, options = {}) {
  const image = termImageUrl(term, options);
  if (!image) return options.troubleshoot ? "" : `<div class="visual empty">No image</div>`;
  return `<button class="visual" type="button" data-action="zoom" data-src="${esc(image)}" data-caption="${esc(caption)}" aria-label="View larger image"><img src="${esc(image)}" alt="" referrerpolicy="no-referrer"></button>`;
}

function formatInline(text) {
  return esc(text).replace(/\*\*([\s\S]+?)\*\*/g, "<strong>$1</strong>");
}

function richText(text) {
  return formatInline(text).replace(/\n/g, "<br>");
}

function paragraphs(text) {
  const blocks = String(text || "").split(/\n{2,}/).filter((part) => part.trim());
  if (!blocks.length) return "";
  return blocks.map((part) => `<p>${richText(part)}</p>`).join("");
}

function acronymExpansion(definition) {
  const match = String(definition || "").match(/^\*\*([^*]+)\*\*\.?/);
  return match ? match[1].trim() : "";
}

function isAcronymTerm(term) {
  if (term?.section_code === "6.1") return true;
  const name = String(term?.name || "").trim();
  if (!name || name.length > 24) return false;
  return /^[A-Z0-9][A-Z0-9+\-/ ]*[A-Z0-9+]?$/.test(name);
}

/** Remove spelled-out titles and the answer word from quiz stems and choice text. */
function scrubDefinition(definition, termName = "") {
  let text = String(definition || "").trim();
  text = text.replace(/^\*\*([^*]+)\*\*\.?\s*(?:\r?\n\r?\n|\r?\n|$)/, "").trim();
  if (!termName) return text || String(definition || "").trim();
  const tokens = [...new Set([termName, ...termName.split(/[\s/]+/)].filter((part) => part.length > 1))];
  for (const token of tokens) {
    const pattern = new RegExp(`(^|[^A-Za-z0-9])${token.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")}([^A-Za-z0-9]|$)`, "gi");
    text = text.replace(pattern, "$1…$2");
  }
  text = text.replace(/…+/g, "…").replace(/\s+/g, " ").trim();
  return text;
}

function quizDefinitionStem(definition, termName = "") {
  const scrubbed = scrubDefinition(definition, termName);
  return scrubbed || "Use what you know about this topic.";
}

function toggleBold(field) {
  const start = field.selectionStart ?? 0;
  const end = field.selectionEnd ?? 0;
  const value = field.value;
  const selected = value.slice(start, end);
  const before = value.slice(Math.max(0, start - 2), start);
  const after = value.slice(end, end + 2);
  let next = value;
  let cursorStart = start;
  let cursorEnd = end;
  if (before === "**" && after === "**") {
    next = value.slice(0, start - 2) + selected + value.slice(end + 2);
    cursorStart = start - 2;
    cursorEnd = end - 2;
  } else if (selected.length >= 4 && selected.startsWith("**") && selected.endsWith("**")) {
    const inner = selected.slice(2, -2);
    next = value.slice(0, start) + inner + value.slice(end);
    cursorStart = start;
    cursorEnd = start + inner.length;
  } else {
    next = `${value.slice(0, start)}**${selected}**${value.slice(end)}`;
    cursorStart = start + 2;
    cursorEnd = end + 2;
  }
  const scroll = field.scrollTop;
  field.value = next;
  field.focus();
  field.setSelectionRange(cursorStart, cursorEnd);
  field.scrollTop = scroll;
  field.dispatchEvent(new Event("input", { bubbles: true }));
}

function termCountLabel(count) {
  if (!count) return "No terms yet";
  if (count === 1) return "1 term";
  return `${count} terms`;
}

function categoryCountLabel(section) {
  const count = (section.categories || []).filter((category) => !category.parent_id).length;
  if (!count) return "";
  if (count === 1) return " · 1 category";
  return ` · ${count} categories`;
}

function parseHash() {
  const parts = (location.hash.replace(/^#/, "") || "/").split("/").filter(Boolean);
  if (parts[0] === "s" && parts[1] && /^\d+$/.test(parts[1])) {
    if (parts[2] === "quiz") return { name: "quiz", scope: "section", id: Number(parts[1]) };
    if (parts[2] === "flashcards") return { name: "flashcards", scope: "section", id: Number(parts[1]) };
    if (parts[2] === "sim" && (parts[3] === "software" || parts[3] === "device")) {
      return { name: "sim", id: Number(parts[1]), mode: parts[3] };
    }
    if (parts[2] === "lab" && parts[3] === "order") return { name: "lab-order", id: Number(parts[1]) };
    if (parts[2] === "lab" && parts[3] === "cause") return { name: "lab-cause", id: Number(parts[1]) };
    if (parts[2] === "guide" && parts[3] === "symptoms") {
      return { name: "guide-symptoms", scope: "section", id: Number(parts[1]) };
    }
    if (parts[2] === "guide" && parts[3] === "cidr") {
      return { name: "guide-cidr", scope: "section", id: Number(parts[1]) };
    }
    if (parts[2] === "lab" && parts[3] === "cidr") return { name: "lab-cidr", id: Number(parts[1]) };
    return { name: "section", id: Number(parts[1]) };
  }
  if (parts[0] === "c" && parts[1] && /^\d+$/.test(parts[1])) {
    if (parts[2] === "quiz") return { name: "quiz", scope: "chapter", id: Number(parts[1]) };
    if (parts[2] === "flashcards") return { name: "flashcards", scope: "chapter", id: Number(parts[1]) };
    if (parts[2] === "guide" && parts[3] === "symptoms") {
      return { name: "guide-symptoms", scope: "chapter", id: Number(parts[1]) };
    }
    if (parts[2] === "guide" && parts[3] === "cidr") {
      return { name: "guide-cidr", scope: "chapter", id: Number(parts[1]) };
    }
  }
  if (parts[0] === "flashcards") {
    if (parts[1] === "run") return { name: "flashcards-run" };
    return { name: "flashcards", scope: "course" };
  }
  if (parts[0] === "practice" && parts[1] === "unit" && parts[2] && /^\d+$/.test(parts[2])) {
    return { name: "practice", bank: "1", practiceUnit: Number(parts[2]) };
  }
  if (parts[0] === "practice" && parts[1] === "objective" && parts[2] && /^\d+\.\d+$/.test(parts[2])) {
    return { name: "practice", bank: "1", practiceObjective: parts[2] };
  }
  const practiceRoute = parsePracticeBankHash(parts);
  if (practiceRoute) return practiceRoute;
  return { name: "home" };
}

async function api(path, options = {}) {
  const response = await fetch(path, {
    method: options.method || "GET",
    headers: options.body ? { "Content-Type": "application/json" } : undefined,
    body: options.body ? JSON.stringify(options.body) : undefined,
  });
  const data = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(data.error || "The request failed");
  return data;
}

function toast(message) {
  toastEl.textContent = message;
  toastEl.hidden = false;
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toastEl.hidden = true;
  }, 2200);
}

function shuffle(list) {
  const copy = [...list];
  for (let index = copy.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    [copy[index], copy[swap]] = [copy[swap], copy[index]];
  }
  return copy;
}

function moveItem(ids, index, direction) {
  const next = [...ids];
  const target = index + direction;
  if (target < 0 || target >= next.length) return null;
  [next[index], next[target]] = [next[target], next[index]];
  return next;
}

function catalog() {
  const book = window.NETWORK_PLUS;
  if (!book || !Array.isArray(book.chapters)) return null;
  return book;
}

function staticTree(book) {
  const chapters = book.chapters.map((chapter) => {
    const sections = (chapter.sections || []).map((section) => ({
      id: section.id,
      chapter_id: section.chapter_id,
      code: section.code,
      title: section.title,
      summary: section.summary || "",
      sort_order: section.sort_order,
      term_count: (section.terms || []).length,
      terms: (section.terms || []).map((term) => ({ id: term.id, name: term.name })),
      categories: (section.categories || []).map((category) => ({
        id: category.id,
        parent_id: category.parent_id,
        name: category.name,
      })),
    }));
    return {
      ...chapter,
      sections,
      term_count: sections.reduce((sum, section) => sum + section.term_count, 0),
    };
  });
  return { chapters, db_path: "" };
}

function sectionRecord(book, id) {
  for (const chapter of book.chapters) {
    const section = (chapter.sections || []).find((item) => item.id === id);
    if (section) return { chapter, section };
  }
  return null;
}

function termsWithCategories(section) {
  const categories = section.categories || [];
  const byId = new Map(categories.map((category) => [category.id, category]));
  return (section.terms || []).map((term) => {
    const category = term.category_id ? byId.get(term.category_id) : null;
    const parent = category && category.parent_id ? byId.get(category.parent_id) : null;
    return {
      ...term,
      category_name: category ? category.name : null,
      parent_category_name: parent ? parent.name : null,
    };
  });
}

function staticSection(book, id) {
  const found = sectionRecord(book, id);
  if (!found) throw new Error("Section not found");
  const { chapter, section } = found;
  return {
    section: {
      id: section.id,
      chapter_id: section.chapter_id,
      code: section.code,
      title: section.title,
      summary: section.summary || "",
      sort_order: section.sort_order,
    },
    chapter,
    categories: section.categories || [],
    terms: termsWithCategories(section),
    siblings: (chapter.sections || []).map((item) => ({ id: item.id, code: item.code, title: item.title })),
  };
}

function staticChapter(book, id) {
  const chapter = book.chapters.find((item) => item.id === id);
  if (!chapter) throw new Error("Chapter not found");
  const terms = [];
  for (const section of chapter.sections || []) {
    for (const term of termsWithCategories(section)) {
      terms.push({ ...term, section_code: section.code, section_title: section.title });
    }
  }
  return { ...chapter, terms };
}

async function loadFromApi(route) {
  if (route.name === "home") {
    state.tree = await api("/api/tree");
  } else if (
    route.name === "section"
    || route.name === "sim"
    || route.name === "lab-order"
    || route.name === "lab-cause"
    || route.name === "lab-cidr"
    || (route.name === "guide-symptoms" && route.scope === "section")
    || (route.name === "guide-cidr" && route.scope === "section")
    || (route.name === "quiz" && route.scope === "section")
    || (route.name === "flashcards" && route.scope === "section")
  ) {
    state.sectionData = await api(`/api/sections/${route.id}`);
  } else if ((route.name === "quiz" || route.name === "flashcards") && route.scope === "chapter") {
    state.chapterData = await api(`/api/chapters/${route.id}`);
  } else if (route.name === "guide-symptoms" && route.scope === "chapter") {
    await loadSymptomsGuideChapter(route.id);
  } else if (route.name === "guide-cidr" && route.scope === "chapter") {
    const chapter = await api(`/api/chapters/${route.id}`);
    const section = (chapter.sections || []).find((item) => item.code === CIDR_SECTION_CODE);
    if (section) state.sectionData = await api(`/api/sections/${section.id}`);
  }
}

function loadFromPage(route) {
  const book = catalog();
  if (!book) throw new Error("This page is missing its notes.");
  if (route.name === "home") state.tree = staticTree(book);
  else if (
    route.name === "section"
    || route.name === "sim"
    || route.name === "lab-order"
    || route.name === "lab-cause"
    || route.name === "lab-cidr"
    || (route.name === "guide-symptoms" && route.scope === "section")
    || (route.name === "guide-cidr" && route.scope === "section")
    || (route.name === "quiz" && route.scope === "section")
    || (route.name === "flashcards" && route.scope === "section")
  ) {
    state.sectionData = staticSection(book, route.id);
  } else if ((route.name === "quiz" || route.name === "flashcards") && route.scope === "chapter") {
    state.chapterData = staticChapter(book, route.id);
  } else if (route.name === "guide-symptoms" && route.scope === "chapter") {
    state.symptomsGuideBundle = symptomsGuideBundleFromBook(book, route.id);
  } else if (route.name === "guide-cidr" && route.scope === "chapter") {
    const chapter = book.chapters.find((item) => item.id === route.id);
    const section = (chapter?.sections || []).find((item) => item.code === CIDR_SECTION_CODE);
    state.sectionData = section ? staticSection(book, section.id) : null;
  }
}

async function loadRoute(options = {}) {
  const token = ++loadToken;
  const route = parseHash();
  state.error = "";
  try {
    if (state.source !== "page") {
      try {
        await loadFromApi(route);
        state.source = "api";
      } catch (error) {
        if (state.source === "api" || !catalog()) throw error;
        state.source = "page";
        state.editing = false;
        loadFromPage(route);
      }
    } else {
      loadFromPage(route);
    }
    if (token !== loadToken) return;
    if (isPracticeRoute(route.name)) {
      const bank = practiceBankFromRoute(route);
      if (route.practiceObjective) {
        state.practiceSetupObjective = route.practiceObjective;
        state.practiceSetupUnit = 0;
      } else if (route.practiceUnit) {
        state.practiceSetupUnit = route.practiceUnit;
        state.practiceSetupObjective = "";
      } else if (!isPracticeRunRoute(route.name)) {
        state.practiceSetupUnit = 0;
        state.practiceSetupObjective = "";
      }
      await ensurePracticeTest(bank);
      const running = isPracticeRunRoute(route.name);
      if (running && !state.practiceRun) {
        try {
          const saved = JSON.parse(sessionStorage.getItem("nplus-practice-config") || "null");
          if (saved?.mode && saved?.sort && (!saved.bank || saved.bank === bank)) {
            initPracticeRun(saved.mode, saved.sort, saved.layout || "all", bank, saved.scope || "all");
          }
        } catch {
          // ignore bad saved setup
        }
      }
    }
    if (route.name === "quiz") {
      await ensureAcronymBank();
      const key = `${route.scope}:${route.id}`;
      const terms = route.scope === "section"
        ? state.sectionData.terms.map((term) => ({
            ...term,
            section_code: state.sectionData.section.code,
            section_title: state.sectionData.section.title,
          }))
        : state.chapterData.terms;
      if (state.quizKey !== key) {
        state.quizKey = key;
        state.quizRun = null;
        state.quizTermsAll = terms;
      } else if (!state.quizRun) {
        state.quizTermsAll = terms;
      }
    }
    if (route.name === "flashcards" && route.scope !== "course") {
      state.flashDeckKey = flashDeckKeyForRoute(route);
    }
    render({ scroll: options.scroll || "top" });
  } catch (error) {
    if (token !== loadToken) return;
    state.error = error.message === "Failed to fetch"
      ? "The study app is not connected. Double-click start.bat and open http://127.0.0.1:8765"
      : error.message;
    render({ scroll: "top" });
  }
}

function shell(content) {
  document.body.classList.toggle("editing", state.editing);
  const route = parseHash();
  if (route.name === "home") document.title = "Network+ Study";
  return `
    <header class="topbar">
      <a class="logo" href="#/">Network<span>+</span></a>
      <div class="top-actions">
        <a class="top-link" href="#/">Guides</a>
        <a class="top-link" href="#/practice">Practice test 1</a>
        <a class="top-link" href="#/practice-2">Practice test 2</a>
        <a class="top-link" href="#/practice-3">Practice test 3</a>
        <a class="top-link" href="#/flashcards">Flashcards</a>
        ${state.source === "page" ? "" : `<button class="edit-toggle${state.editing ? " on" : ""}" type="button" data-action="toggle-edit">
          ${state.editing ? "Editing on" : "Start editing"}
        </button>`}
      </div>
    </header>
    ${state.error ? `<div class="wrap"><p class="banner">${esc(state.error)}</p></div>` : ""}
    ${content}
    ${renderModal()}
  `;
}

function render(options = {}) {
  const search = document.getElementById("search");
  const cursor = search && options.focusSearch ? search.selectionStart : null;
  const y = options.scroll === "keep" ? window.scrollY : 0;
  const route = parseHash();
  let content = "";
  if (route.name === "home") content = renderHome();
  else if (route.name === "section") content = renderSection();
  else if (route.name === "sim") content = renderSim();
  else if (route.name === "lab-order") content = renderLabOrder();
  else if (route.name === "lab-cause") content = renderLabCause();
  else if (route.name === "lab-cidr") content = renderLabCidr();
  else if (route.name === "guide-cidr") content = renderCidrGuide(route);
  else if (route.name === "guide-symptoms") content = renderSymptomsGuide(route);
  else if (isPracticeSetupRoute(route.name)) content = renderPracticeSetup();
  else if (isPracticeRunRoute(route.name)) content = renderPracticeRun();
  else if (route.name === "flashcards" || route.name === "flashcards-run") content = renderFlashcards(route);
  else if (route.name === "quiz") content = renderQuiz(route);
  else content = `<div class="wrap"><p class="banner">Unknown page. <a href="#/">Home</a></p></div>`;
  app.innerHTML = shell(content);
  window.scrollTo(0, y);
  if (route.name === "sim") {
    const input = document.getElementById("sim-input");
    if (input && options.focusSim !== false) input.focus();
    scrollSimTerminal();
  }
  if (cursor !== null) {
    const next = document.getElementById("search");
    if (next) {
      next.focus();
      next.setSelectionRange(cursor, cursor);
    }
  }
  const firstField = state.modal ? document.querySelector(".modal input, .modal textarea") : null;
  if (firstField && state.modal.focus) {
    firstField.focus();
    state.modal.focus = false;
  }
}

function renderHome() {
  if (!state.tree) {
    return `<div class="wrap"><p class="lede">Loading your guides...</p></div>`;
  }
  const query = state.query.trim().toLowerCase();
  const words = query ? query.split(/\s+/) : [];
  const chapters = state.tree.chapters.map((chapter) => {
    const sections = chapter.sections.filter((section) => {
      if (!words.length) return true;
      const haystack = [
        section.code,
        section.title,
        section.summary,
        ...(section.categories || []).map((category) => category.name),
        ...section.terms.map((term) => term.name),
      ].join(" ").toLowerCase();
      return words.every((word) => haystack.includes(word));
    }).map((section) => {
      const matches = words.length
        ? section.terms.filter((term) => words.every((word) => term.name.toLowerCase().includes(word))).map((term) => term.name)
        : [];
      return { ...section, matches };
    });
    return { ...chapter, sections };
  }).filter((chapter) => chapter.sections.length || !words.length);

  const list = chapters.length
    ? chapters.map(renderChapter).join("")
    : `<p class="empty">No sections match that search.</p>`;

  return `
    <div class="wrap">
      <header class="page-head">
        <p class="eyebrow">CompTIA N10-009</p>
        <h1>Network+</h1>
        <p class="lede">Chapters and section pages, the same way the A+ notes were set up. Each page holds terms, a picture for each term, and a practice quiz built from those terms.</p>
      </header>
      ${state.editing ? `<p class="edit-banner">Editing is on. Add a chapter, open a section page, and add terms with an image link.</p>` : ""}
      <div class="toolbar">
        <input id="search" type="search" placeholder="Search sections and terms" value="${esc(state.query)}">
        ${state.editing ? `<button class="btn" type="button" data-action="new-chapter">New chapter</button>` : ""}
      </div>
      ${list}
      <footer class="footer">
        ${state.source === "page"
          ? "<p>These notes are saved in this page.</p>"
          : `<p>Saved in <code>${esc(state.tree.db_path)}</code>.</p>`}
        ${state.editing ? `<p><a href="/api/backup">Download backup</a> · <button class="mini ghost" type="button" data-action="pick-restore">Restore backup</button></p>` : ""}
      </footer>
    </div>
  `;
}

function chapterHasSymptomsGuide(chapter) {
  return (chapter.sections || []).some((section) => SYMPTOMS_GUIDE_SECTION_CODES.includes(section.code));
}

function renderChapter(chapter) {
  const quizClass = chapter.term_count < 2 ? "guide-quiz is-wait" : "guide-quiz";
  const index = state.tree.chapters.findIndex((item) => item.id === chapter.id);
  const symptomsGuide = chapterHasSymptomsGuide(chapter)
    ? `<a class="guide-quiz guide-symptoms" href="#/c/${chapter.id}/guide/symptoms">Symptoms guide</a>`
    : "";
  return `
    <section class="chapter">
      <div class="section-head">
        <div>
          <h2>Chapter ${esc(chapter.number)} · ${esc(chapter.title)}</h2>
          <p>${esc(chapter.summary)} ${esc(termCountLabel(chapter.term_count))}.</p>
        </div>
        <div class="head-actions">
          ${chapter.exam_percent != null ? `<span class="percent">${esc(chapter.exam_percent)}%</span>` : ""}
          <a class="${quizClass}" href="#/c/${chapter.id}/quiz">Quiz</a>
      ${chapter.term_count > 0 ? `<a class="guide-quiz guide-flash" href="#/c/${chapter.id}/flashcards">Flashcards</a>` : ""}
          ${chapterCidrLinks(chapter)}
          ${symptomsGuide}
          ${state.editing && !state.query.trim() ? `
            <button class="mini" type="button" data-action="move" data-kind="chapters" data-index="${index}" data-dir="-1" ${index === 0 ? "disabled" : ""}>Up</button>
            <button class="mini" type="button" data-action="move" data-kind="chapters" data-index="${index}" data-dir="1" ${index === state.tree.chapters.length - 1 ? "disabled" : ""}>Down</button>
          ` : ""}
          ${state.editing ? `
            <button class="mini" type="button" data-action="edit-chapter" data-id="${chapter.id}">Edit</button>
            <button class="mini danger" type="button" data-action="delete-chapter" data-id="${chapter.id}" data-name="${esc(chapter.title)}">Delete</button>
          ` : ""}
        </div>
      </div>
      ${chapter.sections.length ? `<ul class="guide-list">
        ${chapter.sections.map((section, sectionIndex) => renderSectionRow(chapter, section, sectionIndex)).join("")}
      </ul>` : `<p class="empty">No sections in this chapter yet.</p>`}
      ${state.editing ? `<div class="add-row"><button class="btn ghost" type="button" data-action="new-section" data-chapter="${chapter.id}">New section</button></div>` : ""}
    </section>
  `;
}

function renderSectionRow(chapter, section, index) {
  const match = section.matches && section.matches.length
    ? ` Matches: ${section.matches.join(", ")}`
    : "";
  return `
    <li class="guide-row">
      <a class="guide-link" href="#/s/${section.id}">
        <span class="guide-id">${esc(section.code)}</span>
        <span>
          <span class="guide-title">${esc(section.title)}</span>
          <span class="guide-meta">${esc(termCountLabel(section.term_count))}${esc(categoryCountLabel(section))}${esc(match)}</span>
        </span>
      </a>
      <a class="guide-quiz${section.term_count < 2 ? " is-wait" : ""}" href="#/s/${section.id}/quiz">Quiz</a>
      ${section.term_count > 0 ? `<a class="guide-quiz guide-flash" href="#/s/${section.id}/flashcards">Flashcards</a>` : ""}
      ${sectionExamPracticeLink(section)}
      ${SYMPTOMS_GUIDE_SECTION_CODES.includes(section.code) ? `<a class="guide-quiz guide-symptoms" href="#/s/${section.id}/guide/symptoms">Symptoms</a>` : ""}
      ${sectionCidrRowLinks(section)}
      ${state.editing && !state.query.trim() ? `
        <button class="mini" type="button" data-action="move" data-kind="sections" data-parent="${chapter.id}" data-index="${index}" data-dir="-1" ${index === 0 ? "disabled" : ""}>Up</button>
        <button class="mini" type="button" data-action="move" data-kind="sections" data-parent="${chapter.id}" data-index="${index}" data-dir="1" ${index === chapter.sections.length - 1 ? "disabled" : ""}>Down</button>
      ` : ""}
      ${state.editing ? `
        <button class="mini" type="button" data-action="edit-section" data-id="${section.id}">Edit</button>
        <button class="mini danger" type="button" data-action="delete-section" data-id="${section.id}" data-name="${esc(section.title)}">Delete</button>
      ` : ""}
    </li>
  `;
}

function renderSection() {
  const data = state.sectionData;
  if (!data) return `<div class="wrap"><p class="lede">Loading this page...</p></div>`;
  const { section, chapter, terms, siblings } = data;
  document.title = `${section.code} ${section.title} — Network+`;
  const place = siblings.findIndex((item) => item.id === section.id);
  const previous = place > 0 ? siblings[place - 1] : null;
  const next = place >= 0 && place < siblings.length - 1 ? siblings[place + 1] : null;
  const categories = data.categories || [];
  const groups = sectionGroups(data);
  const toc = appearanceSort(data)
    ? groups.filter((group) => group.category).map((group) => `<a href="#category-${group.category.id}">${esc(group.category.name)}</a>`).join("")
    : categories.length
    ? categoryToc(categories)
    : terms.map((term) => `<a href="#term-${term.id}">${esc(term.name)}</a>`).join("");
  return `
    <header class="hero">
      <div class="wrap hero-inner">
        <a class="back" href="#/">Chapter ${esc(chapter.number)} · ${esc(chapter.title)}</a>
        <p class="brand">${esc(section.code)}</p>
        <h1>${esc(section.title)}</h1>
        <p>${esc(section.summary || "Terms and definitions for this section.")}</p>
        <div class="hero-cta">
          <a href="#/s/${section.id}/quiz">Practice quiz</a>
          <a href="#/s/${section.id}/flashcards">Flashcards</a>
          ${sectionCoversExamObjectives(section)
    ? `<a href="#/practice/objective/${esc(section.code)}">Dion exam questions (${esc(section.code)})</a>`
    : ""}
          ${sectionHasSimulator(section) ? `
            <a href="#/s/${section.id}/sim/software">Software tools simulator</a>
            <a href="#/s/${section.id}/sim/device">Device commands simulator</a>
          ` : ""}
          ${sectionTroubleshootLabLinks(section)}
          ${sectionSymptomsGuideLink(section)}
          ${sectionCidrHeroLinks(section)}
          <a class="ghost" href="#terms">Browse terms</a>
          ${state.editing ? `<button type="button" data-action="edit-section" data-id="${section.id}">Edit page</button><button type="button" data-action="new-category">Add category</button><button type="button" data-action="new-term">Add term</button>` : ""}
        </div>
      </div>
    </header>
    ${toc ? `<nav class="toc" aria-label="On this page"><div class="wrap">${toc}</div></nav>` : ""}
    <main class="wrap terms" id="terms">
      ${state.editing ? `<p class="form-help edit-note">Add categories, then add a subcategory under any category. Save each term after you edit it. Ctrl+B bolds selected words.</p>` : ""}
      ${renderSectionBody(data, groups)}
    </main>
    <div class="wrap pager">
      ${previous ? `<a href="#/s/${previous.id}">← ${esc(previous.code)} ${esc(previous.title)}</a>` : ""}
      ${next ? `<a href="#/s/${next.id}">${esc(next.code)} ${esc(next.title)} →</a>` : ""}
    </div>
    <div class="wrap quiz-cta">
      <h2>Practice these terms</h2>
      <p>The quiz uses only the terms saved on this page. Add at least two so it can offer choices.</p>
      <a class="btn quiz" href="#/s/${section.id}/quiz">Start quiz</a>
    </div>
  `;
}

function categoryToc(categories) {
  const ids = new Set(categories.map((category) => Number(category.id)));
  const tops = categories.filter((category) => !category.parent_id || !ids.has(Number(category.parent_id)));
  const children = new Map();
  for (const category of categories) {
    if (!category.parent_id || !ids.has(Number(category.parent_id))) continue;
    const key = Number(category.parent_id);
    children.set(key, [...(children.get(key) || []), category]);
  }
  return tops.flatMap((category) => {
    const links = [`<a href="#category-${category.id}">${esc(category.name)}</a>`];
    for (const sub of children.get(Number(category.id)) || []) {
      links.push(`<a href="#category-${sub.id}">${esc(category.name)} · ${esc(sub.name)}</a>`);
    }
    return links;
  }).join("");
}

function groupTerms(data) {
  const categories = data.categories || [];
  const terms = data.terms || [];
  const buckets = new Map(categories.map((category) => [Number(category.id), []]));
  const loose = [];
  for (const term of terms) {
    const bucket = term.category_id ? buckets.get(Number(term.category_id)) : undefined;
    if (bucket) bucket.push(term);
    else loose.push(term);
  }
  const ids = new Set(categories.map((category) => Number(category.id)));
  const tops = categories.filter((category) => !category.parent_id);
  const children = new Map();
  for (const category of categories) {
    if (!category.parent_id || !ids.has(Number(category.parent_id))) continue;
    const key = Number(category.parent_id);
    children.set(key, [...(children.get(key) || []), category]);
  }
  const asGroup = (category, index, siblingCount, nested) => ({
    key: String(category.id),
    category,
    index,
    siblingCount,
    terms: buckets.get(Number(category.id)) || [],
    children: nested,
  });
  const groups = tops.map((category, index) => asGroup(
    category,
    index,
    tops.length,
    (children.get(Number(category.id)) || []).map((sub, subIndex, list) => asGroup(sub, subIndex, list.length, [])),
  ));
  const orphans = categories.filter((category) => category.parent_id && !ids.has(Number(category.parent_id)));
  const orphanGroups = new Map();
  for (const category of orphans) {
    const key = Number(category.parent_id);
    orphanGroups.set(key, [...(orphanGroups.get(key) || []), category]);
  }
  for (const list of orphanGroups.values()) {
    list.forEach((category, index) => groups.push(asGroup(category, index, list.length, [])));
  }
  if (!categories.length || loose.length) {
    groups.push({ key: "", category: null, terms: loose, children: [] });
  }
  return groups;
}

function acronymPage(data) {
  return data?.section?.code === "6.1";
}

function appearanceSort(data) {
  return acronymPage(data) && state.termSort === "appearance" && !state.editing;
}

function escapeReg(value) {
  return String(value).replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}

function mentionsAcronym(name, acronym) {
  const flags = acronym.length <= 2 ? "" : "i";
  const pattern = new RegExp(`(^|[^A-Za-z0-9])${escapeReg(acronym)}([^A-Za-z0-9]|$)`, flags);
  return pattern.test(String(name || ""));
}

function courseSections() {
  const book = state.tree?.chapters?.length ? state.tree : window.NETWORK_PLUS;
  if (!book?.chapters) return [];
  const chapters = [...book.chapters].sort((a, b) => (a.sort_order - b.sort_order) || (a.number - b.number));
  const sections = [];
  for (const chapter of chapters) {
    if (Number(chapter.number) === 6) continue;
    const list = [...(chapter.sections || [])].sort((a, b) => (
      (a.sort_order - b.sort_order) || String(a.code).localeCompare(String(b.code), undefined, { numeric: true })
    ));
    for (const section of list) {
      const terms = [...(section.terms || [])].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0));
      sections.push({ code: section.code, title: section.title, terms });
    }
  }
  return sections;
}

function enrichAcronymTerms(terms) {
  const places = appearancePlaces(terms);
  return terms.map((term) => {
    const place = places.get(term.id);
    const code = place?.code || "";
    return {
      ...term,
      section_code: term.section_code || "6.1",
      section_title: term.section_title || "Acronyms",
      acronym_chapter: code ? Number(code.split(".")[0]) : 0,
      acronym_section_code: code,
    };
  });
}

async function ensureAcronymBank() {
  if (state.acronymBank) return state.acronymBank;
  const book = catalog();
  if (book) {
    const chapter = book.chapters.find((item) => Number(item.number) === 6);
    const section = chapter?.sections?.find((item) => item.code === "6.1");
    state.acronymBank = section ? enrichAcronymTerms(termsWithCategories(section)) : [];
    return state.acronymBank;
  }
  const tree = state.tree || await api("/api/tree");
  let sectionId = null;
  for (const chapter of tree.chapters) {
    if (Number(chapter.number) !== 6) continue;
    sectionId = (chapter.sections || []).find((item) => item.code === "6.1")?.id;
    break;
  }
  if (!sectionId) {
    state.acronymBank = [];
    return state.acronymBank;
  }
  const detail = await api(`/api/sections/${sectionId}`);
  state.acronymBank = enrichAcronymTerms(detail.terms.map((term) => ({
    ...term,
    section_code: "6.1",
    section_title: detail.section.title,
  })));
  return state.acronymBank;
}

function filterAcronyms(terms, chapter) {
  if (!terms?.length) return [];
  if (!chapter || chapter === "all") return terms;
  return terms.filter((term) => term.acronym_chapter === Number(chapter));
}

function acronymChapterCounts(bank = []) {
  const counts = { all: bank.length };
  for (let number = 1; number <= 5; number += 1) {
    counts[number] = bank.filter((term) => term.acronym_chapter === number).length;
  }
  return counts;
}

function isAcronymQuizRoute(route) {
  if (route.name !== "quiz") return false;
  if (route.scope === "section") return state.sectionData?.section?.code === "6.1";
  if (route.scope === "chapter") return Number(state.chapterData?.number) === 6;
  return false;
}

function chapterAcronymQuiz(route) {
  return route.name === "quiz"
    && route.scope === "chapter"
    && state.chapterData
    && Number(state.chapterData.number) >= 1
    && Number(state.chapterData.number) <= 5;
}

function appearancePlaces(terms) {
  const pending = new Map(terms.map((term) => [term.name, term]));
  const places = new Map();
  let index = 0;
  for (const section of courseSections()) {
    for (const source of section.terms) {
      for (const [name, term] of [...pending]) {
        if (!mentionsAcronym(source.name, name)) continue;
        places.set(term.id, { index, code: section.code, title: section.title });
        pending.delete(name);
      }
      index += 1;
    }
  }
  for (const term of pending.values()) {
    places.set(term.id, { index, code: "", title: "Other" });
    index += 1;
  }
  return places;
}

function groupByAppearance(data) {
  const places = appearancePlaces(data.terms || []);
  const ordered = [...(data.terms || [])].sort((a, b) => {
    const left = places.get(a.id);
    const right = places.get(b.id);
    return (left?.index ?? 0) - (right?.index ?? 0) || a.name.localeCompare(b.name);
  });
  const groups = [];
  for (const term of ordered) {
    const place = places.get(term.id);
    const key = place.code || "other";
    let group = groups.find((item) => item.key === key);
    if (!group) {
      group = {
        key,
        category: {
          id: `at-${key}`,
          name: place.code ? `${place.code} ${place.title}` : "Other",
          summary: "",
        },
        terms: [],
        children: [],
        index: groups.length,
        siblingCount: 0,
      };
      groups.push(group);
    }
    group.terms.push(term);
  }
  for (const group of groups) group.siblingCount = groups.length;
  return groups;
}

function sectionGroups(data) {
  if (appearanceSort(data)) return groupByAppearance(data);
  return groupTerms(data);
}

function renderSortBar(data) {
  if (!acronymPage(data) || state.editing) return "";
  const appearance = state.termSort === "appearance";
  return `
    <div class="sort-bar" role="group" aria-label="Sort acronyms">
      <span>Sort</span>
      <button type="button" class="sort-choice${appearance ? "" : " on"}" data-action="sort-terms" data-sort="alpha">Alphabetical</button>
      <button type="button" class="sort-choice${appearance ? " on" : ""}" data-action="sort-terms" data-sort="appearance">Order of appearance</button>
    </div>
  `;
}

function renderSectionBody(data, groups = sectionGroups(data)) {
  const categories = data.categories || [];
  const terms = data.terms || [];
  const creator = state.editing ? renderCategoryCreator() : "";
  const composer = state.editing ? renderTermEditor(null) : "";
  if (!terms.length && !categories.length) {
    const empty = state.editing
      ? "Add a category if you want groups, then type the first term below."
      : "This page has no terms yet. Turn on editing and add the first one.";
    return `${creator}<p class="empty">${empty}</p>${composer}`;
  }
  const list = groups.map((group) => renderGroup(group, categories.length > 0)).join("");
  return `${renderSortBar(data)}${creator}${list}${composer}`;
}

function renderCategoryCreator() {
  return `
    <form class="category-create" id="new-category" data-form="category" data-id="">
      <input type="hidden" name="section_id" value="${state.sectionData.section.id}">
      <input name="name" required maxlength="80" placeholder="Category name">
      <input name="summary" maxlength="400" placeholder="Short description (optional)">
      <button class="btn" type="submit">Add category</button>
      <p class="form-error" hidden></p>
    </form>
  `;
}

function renderSubcategoryCreator(parentId) {
  return `
    <form class="category-create subcategory-create" data-form="category" data-id="">
      <input type="hidden" name="section_id" value="${state.sectionData.section.id}">
      <input type="hidden" name="parent_id" value="${parentId}">
      <input name="name" required maxlength="80" placeholder="Subcategory name">
      <input name="summary" maxlength="400" placeholder="Short description (optional)">
      <button class="btn" type="submit">Add subcategory</button>
      <p class="form-error" hidden></p>
    </form>
  `;
}

function renderCategoryHead(category, index, total) {
  const sub = Boolean(category.parent_id);
  const heading = sub ? "h3" : "h2";
  if (!state.editing) {
    return `
      <div class="category-head" id="category-${category.id}">
        <${heading}>${esc(category.name)}</${heading}>
        ${category.summary ? `<p>${esc(category.summary)}</p>` : ""}
      </div>
    `;
  }
  return `
    <form class="category-edit${sub ? " is-sub" : ""}" data-form="category" data-id="${category.id}" id="category-${category.id}">
      <input name="name" required maxlength="80" aria-label="${sub ? "Subcategory" : "Category"} name" value="${esc(category.name)}">
      <input name="summary" maxlength="400" placeholder="Short description" aria-label="Description" value="${esc(category.summary || "")}">
      <button class="btn" type="submit">Save</button>
      <button class="mini" type="button" data-action="move" data-kind="categories" data-parent="${category.parent_id || ""}" data-index="${index}" data-dir="-1" ${index === 0 ? "disabled" : ""}>Up</button>
      <button class="mini" type="button" data-action="move" data-kind="categories" data-parent="${category.parent_id || ""}" data-index="${index}" data-dir="1" ${index === total - 1 ? "disabled" : ""}>Down</button>
      <button class="mini danger" type="button" data-action="delete-category" data-id="${category.id}" data-parent="${category.parent_id || ""}" data-name="${esc(category.name)}">Delete</button>
      <p class="form-error" hidden></p>
    </form>
  `;
}

function renderGroup(group, hasCategories) {
  const termsHtml = group.terms.length
    ? group.terms.map((term, index) => renderTerm(term, index, group.terms.length, group.key)).join("")
    : "";
  if (!group.category) {
    if (!hasCategories) return termsHtml;
    if (!group.terms.length) return "";
    return `<section class="category" id="other-terms"><div class="category-head"><h2>Other terms</h2></div>${termsHtml}</section>`;
  }
  const children = (group.children || []).map((child) => renderGroup(child, true)).join("");
  const empty = !group.terms.length && !(group.children || []).length
    ? `<p class="empty">${group.category.parent_id ? "No terms in this subcategory yet." : "No terms in this category yet."}</p>`
    : "";
  const creator = state.editing && !group.category.parent_id ? renderSubcategoryCreator(group.category.id) : "";
  return `
    <section class="category${group.category.parent_id ? " is-sub" : ""}">
      ${renderCategoryHead(group.category, group.index, group.siblingCount)}
      ${creator}
      ${termsHtml}
      ${empty}
      ${children}
    </section>
  `;
}

function termDraft(term) {
  const key = term ? String(term.id) : "new";
  return state.drafts[key] || {
    name: term?.name || "",
    definition: term?.definition || "",
    image_url: term?.image_url || "",
    category_id: term?.category_id ? String(term.category_id) : "",
  };
}

function categorySelect(selected) {
  const categories = state.sectionData?.categories || [];
  if (!categories.length) return "";
  const ids = new Set(categories.map((category) => Number(category.id)));
  const tops = categories.filter((category) => !category.parent_id || !ids.has(Number(category.parent_id)));
  const children = new Map();
  for (const category of categories) {
    if (!category.parent_id || !ids.has(Number(category.parent_id))) continue;
    const key = Number(category.parent_id);
    children.set(key, [...(children.get(key) || []), category]);
  }
  const choices = [];
  const placed = new Set();
  for (const category of tops) {
    choices.push({ id: category.id, label: category.name });
    placed.add(Number(category.id));
    for (const sub of children.get(Number(category.id)) || []) {
      choices.push({ id: sub.id, label: `${category.name} / ${sub.name}` });
      placed.add(Number(sub.id));
    }
  }
  for (const category of categories) {
    if (!placed.has(Number(category.id))) choices.push({ id: category.id, label: category.name });
  }
  const options = [`<option value="">No category</option>`].concat(
    choices.map((choice) => (
      `<option value="${choice.id}" ${String(selected || "") === String(choice.id) ? "selected" : ""}>${esc(choice.label)}</option>`
    ))
  );
  return `<label class="category-pick">Category<select name="category_id">${options.join("")}</select></label>`;
}

function renderTerm(term, index, total, groupKey = "") {
  if (state.editing) return renderTermEditor(term, index, total, groupKey);
  return `
    <article class="term" id="term-${term.id}">
      ${renderTermVisual(term)}
      <div class="body">
        <h3>${esc(term.name)}</h3>
        <div class="definition">${paragraphs(term.definition)}</div>
      </div>
    </article>
  `;
}

function renderTermEditor(term, index, total, groupKey = "") {
  const values = termDraft(term);
  const caption = values.name || "Term";
  const visual = renderTermVisual(term ? { ...term, image_url: values.image_url } : { image_url: values.image_url }, caption);
  const sectionId = state.sectionData.section.id;
  return `
    <form class="term term-edit" data-form="term" data-id="${term ? term.id : ""}" id="${term ? `term-${term.id}` : "new-term"}">
      ${term ? "" : `<input type="hidden" name="section_id" value="${sectionId}">`}
      <div class="inline-image">
        ${visual}
        <input name="image_url" type="url" placeholder="Image URL" value="${esc(values.image_url)}">
      </div>
      <div class="body">
        ${term ? "" : `<p class="eyebrow">New term</p>`}
        <input name="name" required maxlength="160" placeholder="Term" value="${esc(values.name)}">
        ${categorySelect(values.category_id)}
        <textarea name="definition" required maxlength="8000" placeholder="Definition">${esc(values.definition)}</textarea>
        <p class="form-error" hidden></p>
        <div class="term-actions">
          <button class="btn" type="submit">${term ? "Save" : "Add term"}</button>
          ${term ? `
            <button class="mini" type="button" data-action="move" data-kind="terms" data-group="${esc(groupKey)}" data-index="${index}" data-dir="-1" ${index === 0 ? "disabled" : ""}>Up</button>
            <button class="mini" type="button" data-action="move" data-kind="terms" data-group="${esc(groupKey)}" data-index="${index}" data-dir="1" ${index === total - 1 ? "disabled" : ""}>Down</button>
            <button class="mini danger" type="button" data-action="delete-term" data-id="${term.id}" data-name="${esc(term.name)}">Delete</button>
          ` : ""}
        </div>
      </div>
    </form>
  `;
}

const PRACTICE_DIFFICULTY_ORDER = { easy: 0, medium: 1, hard: 2 };

const PRACTICE_BANK_META = {
  1: {
    slug: "practice",
    runSlug: "practice-run",
    label: "Practice test 1",
    global: "PRACTICE_TEST",
    file: "practice-test.json",
  },
  2: {
    slug: "practice-2",
    runSlug: "practice-2-run",
    label: "Practice test 2",
    global: "PRACTICE_TEST_2",
    file: "practice-test-2.json",
  },
  3: {
    slug: "practice-3",
    runSlug: "practice-3-run",
    label: "Practice test 3",
    global: "PRACTICE_TEST_3",
    file: "practice-test-3.json",
  },
};

function practiceBankMeta(bank) {
  return PRACTICE_BANK_META[bank] || PRACTICE_BANK_META["1"];
}

function parsePracticeBankHash(parts) {
  const ordered = Object.entries(PRACTICE_BANK_META)
    .sort((left, right) => right[1].slug.length - left[1].slug.length);
  for (const [id, meta] of ordered) {
    if (parts[0] !== meta.slug) continue;
    if (parts[1] === "run") return { name: meta.runSlug, bank: id };
    if (parts[1] === "unit" && parts[2] && /^\d+$/.test(parts[2])) {
      return { name: meta.slug, bank: id, practiceUnit: Number(parts[2]) };
    }
    if (parts[1] === "objective" && parts[2] && /^\d+\.\d+$/.test(parts[2])) {
      return { name: meta.slug, bank: id, practiceObjective: parts[2] };
    }
    return { name: meta.slug, bank: id };
  }
  return null;
}

function isPracticeRunRoute(name) {
  return Object.values(PRACTICE_BANK_META).some((meta) => name === meta.runSlug);
}

function isPracticeSetupRoute(name) {
  return Object.values(PRACTICE_BANK_META).some((meta) => name === meta.slug);
}

function isPracticeRoute(name) {
  return isPracticeSetupRoute(name) || isPracticeRunRoute(name);
}

function practiceBankFromRoute(route) {
  if (route?.bank && PRACTICE_BANK_META[route.bank]) return String(route.bank);
  for (const [id, meta] of Object.entries(PRACTICE_BANK_META)) {
    if (route?.name === meta.slug || route?.name === meta.runSlug) return id;
  }
  return "1";
}

function practiceSetupPath(bank) {
  return `#/${practiceBankMeta(bank).slug}`;
}

function practiceRunPath(bank) {
  return `#/${practiceBankMeta(bank).slug}/run`;
}

function practiceDocumentTitle(bank) {
  return `${practiceBankMeta(bank).label} — Network+`;
}

function practiceTestNavLinks(currentBank) {
  const objective = state.practiceSetupObjective;
  const unit = state.practiceSetupUnit;
  return Object.entries(PRACTICE_BANK_META)
    .filter(([id]) => id !== currentBank)
    .map(([id, meta]) => {
      let href = `#/${meta.slug}`;
      if (objective) href = practiceSetupPathForObjective(id, objective);
      else if (unit) href = practiceSetupPathForUnit(id, unit);
      return `<a href="${href}">${esc(meta.label)}</a>`;
    })
    .join(" · ");
}

function practiceTestUrl(bank = "1") {
  const base = location.href.split("#")[0];
  const inStatic = /\/static\/[^/]*$/i.test(base.replace(/\\/g, "/"));
  const file = practiceBankMeta(bank).file;
  const prefix = inStatic ? file : `static/${file}`;
  return new URL(prefix, base).href;
}

async function loadPracticeBankRaw(bankId) {
  const embedded = window[practiceBankMeta(bankId).global];
  if (embedded) return embedded;
  const response = await fetch(practiceTestUrl(bankId));
  if (!response.ok) throw new Error(`Practice test ${bankId} could not be loaded`);
  return response.json();
}

function practiceReviewEntriesFromBank(bankData, bankId) {
  const ids = bankData?.review_ids;
  if (!Array.isArray(ids)) return [];
  return ids
    .map((id) => ({ bank: String(bankId), id: Number(id) }))
    .filter((entry) => entry.id > 0);
}

function practiceReviewEntries(testBank) {
  if (Array.isArray(testBank?.review_entries)) return testBank.review_entries;
  return practiceReviewEntriesFromBank(testBank, testBank?.context_bank || state.practiceTestBank || "1");
}

function practiceQuestionKey(question) {
  if (question?.practice_uid) return question.practice_uid;
  const bank = question?.practice_bank || state.practiceTestBank || "1";
  return `${bank}:${question?.id}`;
}

function questionMatchesReviewEntry(question, entry) {
  return String(question.practice_bank || "1") === String(entry.bank)
    && Number(question.id) === Number(entry.id);
}

function buildMergedPracticeBank(contextBank) {
  const questions = [];
  const review_entries = [];
  for (const [bankId] of Object.entries(PRACTICE_BANK_META)) {
    const bank = state.practiceTestCache?.[bankId];
    if (!bank?.questions?.length) continue;
    review_entries.push(...practiceReviewEntriesFromBank(bank, bankId));
    const label = practiceBankMeta(bankId).label;
    for (const question of bank.questions) {
      questions.push({
        ...question,
        practice_bank: bankId,
        practice_test_label: label,
        practice_uid: `${bankId}:${question.id}`,
      });
    }
  }
  return {
    format: 1,
    title: "Network+ Dion practice exams",
    source: "Practice tests 1, 2, and 3 combined",
    count: questions.length,
    questions,
    review_entries,
    context_bank: contextBank,
    merged: true,
  };
}

async function ensurePracticeTest(bank = "1") {
  const key = PRACTICE_BANK_META[bank] ? String(bank) : "1";
  if (!state.practiceTestCache) state.practiceTestCache = {};
  await Promise.all(Object.keys(PRACTICE_BANK_META).map(async (bankId) => {
    if (!state.practiceTestCache[bankId]) {
      state.practiceTestCache[bankId] = await loadPracticeBankRaw(bankId);
    }
  }));
  state.practiceTest = buildMergedPracticeBank(key);
  state.practiceTestBank = key;
  return state.practiceTest;
}

function objectiveSortKey(code) {
  const [major, minor] = String(code || "0.0").split(".").map(Number);
  return [major || 0, minor || 0];
}

const PRACTICE_EXAM_UNIT_MAX = 5;
const PRACTICE_DEFAULT_LAYOUT = "all";

function practiceQuestionChapter(question) {
  return Number(question.chapter) || Number(question.domain) || 0;
}

function practiceChapterCounts(testBank) {
  const counts = {};
  for (const question of testBank?.questions || []) {
    const chapter = practiceQuestionChapter(question);
    if (chapter >= 1 && chapter <= PRACTICE_EXAM_UNIT_MAX) {
      counts[chapter] = (counts[chapter] || 0) + 1;
    }
  }
  return counts;
}

function practiceChapterTitle(chapterNum, testBank = state.practiceTest) {
  const num = Number(chapterNum);
  const book = catalog();
  const chapter = book?.chapters?.find((item) => Number(item.number) === num);
  if (chapter) return `Chapter ${chapter.number} · ${chapter.title}`;
  const sample = testBank?.questions?.find((q) => practiceQuestionChapter(q) === num);
  if (sample?.domain_title) return `Domain ${num} · ${sample.domain_title}`;
  return `Unit ${num}`;
}

function normalizePracticeScope(scope) {
  if (scope === "review") return "review";
  if (!scope || scope === "all") return "all";
  const objectiveMatch = String(scope).match(/^objective:(\d+\.\d+)$/);
  if (objectiveMatch) return `objective:${objectiveMatch[1]}`;
  if (/^\d+\.\d+$/.test(String(scope))) return `objective:${scope}`;
  const chapterMatch = String(scope).match(/^chapter:(\d+)$/);
  if (chapterMatch) return `chapter:${chapterMatch[1]}`;
  if (/^\d+$/.test(String(scope))) return `chapter:${scope}`;
  return "all";
}

function practiceObjectiveCounts(testBank) {
  const counts = {};
  for (const question of testBank?.questions || []) {
    const code = String(question.objective || "").trim();
    if (!/^\d+\.\d+$/.test(code)) continue;
    counts[code] = (counts[code] || 0) + 1;
  }
  return counts;
}

function practiceSectionMeta(objectiveCode) {
  const code = String(objectiveCode || "").trim();
  const book = catalog();
  if (book) {
    for (const chapter of book.chapters || []) {
      const section = (chapter.sections || []).find((item) => item.code === code);
      if (section) return { code, title: section.title, chapter: chapter.number };
    }
  }
  return { code, title: "", chapter: Number(code.split(".")[0]) || 0 };
}

function practiceObjectiveGroups(testBank) {
  const counts = practiceObjectiveCounts(testBank);
  const codes = Object.keys(counts).sort((left, right) => {
    const [lMajor, lMinor] = objectiveSortKey(left);
    const [rMajor, rMinor] = objectiveSortKey(right);
    return lMajor - rMajor || lMinor - rMinor;
  });
  const groups = [];
  let chapter = 0;
  for (const code of codes) {
    const meta = practiceSectionMeta(code);
    if (meta.chapter !== chapter) {
      chapter = meta.chapter;
      groups.push({ chapter, title: practiceChapterTitle(chapter, testBank), items: [] });
    }
    groups[groups.length - 1].items.push({
      code,
      count: counts[code],
      title: meta.title,
    });
  }
  return groups;
}

function practiceObjectiveLabel(code, testBank = state.practiceTest) {
  const meta = practiceSectionMeta(code);
  const suffix = meta.title ? ` · ${meta.title}` : "";
  const counts = practiceObjectiveCounts(testBank);
  const total = counts[code] || 0;
  return `${meta.code}${suffix}${total ? ` (${total})` : ""}`;
}

function practiceQuestionSet(testBank, scope) {
  const all = testBank?.questions || [];
  const normalized = normalizePracticeScope(scope);
  if (normalized === "review") {
    const entries = practiceReviewEntries(testBank);
    return entries.length
      ? all.filter((question) => entries.some((entry) => questionMatchesReviewEntry(question, entry)))
      : [];
  }
  const objectiveMatch = normalized.match(/^objective:(\d+\.\d+)$/);
  if (objectiveMatch) {
    const code = objectiveMatch[1];
    return all.filter((question) => String(question.objective) === code);
  }
  const chapterMatch = normalized.match(/^chapter:(\d+)$/);
  if (chapterMatch) {
    const unit = Number(chapterMatch[1]);
    return all.filter((question) => practiceQuestionChapter(question) === unit);
  }
  return all;
}

function practiceReviewCountForScope(testBank, scope) {
  const entries = practiceReviewEntries(testBank);
  if (!entries.length) return 0;
  return practiceQuestionSet(testBank, scope)
    .filter((question) => entries.some((entry) => questionMatchesReviewEntry(question, entry)))
    .length;
}

function practiceScopeSummary(scope, testBank) {
  const normalized = normalizePracticeScope(scope);
  if (normalized === "review") return "Review deck";
  const objectiveMatch = normalized.match(/^objective:(\d+\.\d+)$/);
  if (objectiveMatch) return practiceObjectiveLabel(objectiveMatch[1], testBank).replace(/\s*\(\d+\)$/, "");
  const chapterMatch = normalized.match(/^chapter:(\d+)$/);
  if (chapterMatch) return practiceChapterTitle(chapterMatch[1], testBank);
  return "";
}

function sectionCoversExamObjectives(section) {
  return /^\d+\.\d+$/.test(String(section?.code || ""))
    && Number(section.code.split(".")[0]) <= PRACTICE_EXAM_UNIT_MAX;
}

function sectionExamPracticeLink(section) {
  if (!sectionCoversExamObjectives(section)) return "";
  return `<a class="guide-quiz guide-practice" href="#/practice/objective/${esc(section.code)}">Exam practice</a>`;
}

function questionMarkedForReview(testBank, question) {
  const entries = practiceReviewEntries(testBank);
  if (!entries.length || !question) return false;
  if (typeof question === "object") {
    return entries.some((entry) => questionMatchesReviewEntry(question, entry));
  }
  return entries.some((entry) => Number(entry.id) === Number(question));
}

function practiceSetupPathForUnit(bank, unit) {
  const slug = practiceBankMeta(bank).slug;
  return `#/${slug}/unit/${unit}`;
}

function practiceSetupPathForObjective(bank, objectiveCode) {
  const slug = practiceBankMeta(bank).slug;
  return `#/${slug}/objective/${objectiveCode}`;
}

function sortPracticeQuestions(questions, sort) {
  const copy = [...questions];
  copy.sort((left, right) => {
    if (sort === "difficulty") {
      const diff = PRACTICE_DIFFICULTY_ORDER[left.difficulty] - PRACTICE_DIFFICULTY_ORDER[right.difficulty];
      if (diff) return diff;
    }
    const [lMajor, lMinor] = objectiveSortKey(left.objective);
    const [rMajor, rMinor] = objectiveSortKey(right.objective);
    return left.domain - right.domain
      || lMajor - rMajor
      || lMinor - rMinor
      || Number(left.practice_bank) - Number(right.practice_bank)
      || left.id - right.id;
  });
  return copy;
}

function practiceDifficultyLabel(value) {
  if (value === "easy") return "Easy";
  if (value === "medium") return "Medium";
  return "Hard";
}

function stripNoteDefinition(text) {
  let definition = String(text || "").trim();
  definition = definition.replace(/^\*\*([^*]+)\*\*\.?\s*/, "");
  return definition.split(/\n{2,}/)[0].replace(/\n/g, " ").trim();
}

function normalizePracticeText(text) {
  return String(text || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
}

function paddedPracticeText(text) {
  return ` ${normalizePracticeText(text)} `;
}

function usablePracticeTermName(name) {
  const normalized = normalizePracticeText(name);
  if (normalized.length < 3 || /^\d+$/.test(normalized)) return "";
  return normalized;
}

function collectPracticeTerms() {
  const book = catalog();
  if (!book) return [];
  const terms = [];
  for (const chapter of book.chapters || []) {
    for (const section of chapter.sections || []) {
      const categories = new Map(
        (section.categories || []).map((category) => [Number(category.id), category.name]),
      );
      for (const term of section.terms || []) {
        const categoryName = categories.get(Number(term.category_id)) || "";
        terms.push({
          ...term,
          section_code: section.code,
          chapter: Number(chapter.number),
          category_name: categoryName,
          exam_highlight: /practice exam highlight/i.test(categoryName),
        });
      }
    }
  }
  return terms;
}

function termMatchesPracticeQuestion(term, question, answer, haystack) {
  const name = usablePracticeTermName(term.name);
  if (!name) return { match: false, score: 0 };
  const answerNorm = usablePracticeTermName(answer?.text || "");
  const exactAnswer = Boolean(answerNorm) && (name === answerNorm || answerNorm.includes(name) || name.includes(answerNorm));
  const inHay = haystack.includes(` ${name} `);
  const tokens = name.split(" ").filter((part) => part.length > 3);
  const tokenHit = tokens.some((part) => haystack.includes(` ${part} `));
  if (!exactAnswer && !inHay && !tokenHit) return { match: false, score: 0 };
  let score = name.length;
  if (exactAnswer) score += 1000;
  if (inHay) score += 200;
  if (tokenHit) score += 80;
  if (term.section_code === question.objective) score += 120;
  if (term.exam_highlight && term.section_code === question.objective) score += 60;
  if (Number(term.chapter) === Number(question.chapter)) score += 20;
  return { match: true, score };
}

function relatedPracticeNote(question) {
  const answer = question.choices.find((choice) => choice.id === question.answer);
  if (!answer) return null;
  const haystack = paddedPracticeText(
    `${question.stem} ${answer.text} ${practiceExplanation(question)}`,
  );
  let best = null;
  let bestScore = 0;
  let objectiveFallback = null;
  const seen = new Set();
  for (const term of collectPracticeTerms()) {
    const name = usablePracticeTermName(term.name);
    if (!name) continue;
    const key = `${term.section_code}:${name}`;
    if (seen.has(key)) continue;
    seen.add(key);
    const { match, score } = termMatchesPracticeQuestion(term, question, answer, haystack);
    if (term.exam_highlight && term.section_code === question.objective && !objectiveFallback) {
      objectiveFallback = term;
    }
    if (!match) continue;
    if (score > bestScore) {
      bestScore = score;
      best = term;
    }
  }
  if (best) return best;
  return objectiveFallback;
}

function practiceExplanation(question) {
  return String(question.explanation || "").trim();
}

function renderPracticeRelated(question) {
  const term = relatedPracticeNote(question);
  if (!term) return "";
  let note = stripNoteDefinition(term.definition);
  if (note.length > 380) note = `${note.slice(0, 377)}...`;
  if (!note) return "";
  return `
    <div class="practice-related">
      <p class="practice-why-label">Related in your notes</p>
      <p class="practice-related-term">${esc(term.section_code)} · ${esc(term.name)}</p>
      <div class="definition">${paragraphs(note)}</div>
    </div>
  `;
}

function renderPracticeWhy(question) {
  const text = practiceExplanation(question);
  if (!text) return "";
  return `
    <div class="practice-why">
      <p class="practice-why-label">Why this is correct</p>
      <div class="definition">${paragraphs(text)}</div>
      ${renderPracticeRelated(question)}
    </div>
  `;
}

const SIM_SECTION_CODE = "5.5";
const METHODOLOGY_SECTION_CODE = "5.1";
const CAUSE_LAB_SECTION_CODES = ["4.1", "4.2", "4.3", "5.2", "5.3", "5.4"];
const SYMPTOMS_GUIDE_SECTION_CODES = ["5.2", "5.3", "5.4"];
const CIDR_CHAPTER_ID = 8;
const CIDR_SECTION_CODE = "8.1";
const SIM_CATEGORY_NAMES = {
  software: "Software Tools",
  device: "Basic Networking Device Commands",
};

function sectionHasSimulator(section) {
  return section && section.code === SIM_SECTION_CODE;
}

function sectionTroubleshootLabLinks(section) {
  if (!section) return "";
  if (section.code === METHODOLOGY_SECTION_CODE) {
    return `<a href="#/s/${section.id}/lab/order">Order the methodology</a>`;
  }
  if (CAUSE_LAB_SECTION_CODES.includes(section.code)) {
    const label = section.code.startsWith("4.") ? "Security scenarios quiz" : "Symptoms &amp; causes quiz";
    return `<a href="#/s/${section.id}/lab/cause">${label}</a>`;
  }
  return "";
}

function sectionSymptomsGuideLink(section) {
  if (!section || !SYMPTOMS_GUIDE_SECTION_CODES.includes(section.code)) return "";
  return `<a href="#/s/${section.id}/guide/symptoms">Symptoms study guide</a>`;
}

function isCidrSection(section) {
  return section && section.code === CIDR_SECTION_CODE;
}

function cidrDrillEngine() {
  return window.CIDR_DRILL || null;
}

function chapterCidrLinks(chapter) {
  if (!chapter || chapter.id !== CIDR_CHAPTER_ID) return "";
  const section = (chapter.sections || []).find((item) => item.code === CIDR_SECTION_CODE);
  if (!section) return "";
  return `
    <a class="guide-quiz guide-cidr" href="#/s/${section.id}/guide/cidr">CIDR guide</a>
    <a class="guide-quiz guide-cidr" href="#/s/${section.id}/lab/cidr">CIDR drill</a>
  `;
}

function sectionCidrRowLinks(section) {
  if (!isCidrSection(section)) return "";
  return `
    <a class="guide-quiz guide-cidr" href="#/s/${section.id}/guide/cidr">CIDR guide</a>
    <a class="guide-quiz guide-cidr" href="#/s/${section.id}/lab/cidr">Drill</a>
  `;
}

function sectionCidrHeroLinks(section) {
  if (!isCidrSection(section)) return "";
  return `
    <a href="#/s/${section.id}/guide/cidr">CIDR study guide</a>
    <a href="#/s/${section.id}/lab/cidr">Subnetting drill</a>
  `;
}

function renderCidrGuide(route) {
  const data = state.sectionData;
  if (!data) return `<div class="wrap"><p class="lede">Loading study guide...</p></div>`;
  const { section, chapter, terms } = data;
  if (!isCidrSection(section)) {
    return `<div class="wrap"><p class="banner">This guide is for section ${CIDR_SECTION_CODE}. <a href="#/s/${section.id}">Back</a></p></div>`;
  }
  document.title = "CIDR study guide — Network+";
  const engine = cidrDrillEngine();
  const types = engine ? engine.TYPES : [];
  const typeList = types.map((t) => `<li><strong>${esc(t.label)}</strong></li>`).join("");
  const groups = sectionGroups(data);
  const back = route.scope === "chapter"
    ? `#/c/${chapter.id}`
    : `#/s/${section.id}`;
  return `
    <header class="hero symptom-hero cidr-hero">
      <div class="wrap hero-inner">
        <a class="back" href="${back}">← ${route.scope === "chapter" ? `Chapter ${esc(chapter.number)}` : esc(section.code)}</a>
        <p class="brand">Subnetting unit</p>
        <h1>CIDR &amp; subnetting study guide</h1>
        <p>${esc(section.summary)}</p>
        <div class="hero-cta">
          <a class="btn" href="#/s/${section.id}/lab/cidr">Start CIDR drill</a>
          <a class="ghost" href="#terms">Browse topics</a>
        </div>
      </div>
    </header>
    <main class="wrap cidr-guide">
      <section class="card cidr-drill-types">
        <h2>What the drill covers</h2>
        <p class="form-help">The drill rotates through ${types.length} question patterns (network ID, broadcast, prefix sizing, Dion-style server counts, subnet numbering, and more). Default session: several generated questions per pattern.</p>
        ${typeList ? `<ul class="cidr-type-list">${typeList}</ul>` : ""}
      </section>
      <div id="terms">
        ${renderSectionBody(data, groups)}
      </div>
    </main>
    <div class="wrap pager">
      <a href="#/s/${section.id}/lab/cidr">Run subnetting drill →</a>
    </div>
  `;
}

function renderLabCidr() {
  const data = state.sectionData;
  if (!data) return `<div class="wrap"><p class="lede">Loading drill...</p></div>`;
  const { section, chapter } = data;
  if (!isCidrSection(section)) {
    return `<div class="wrap"><p class="banner">This drill is for section ${CIDR_SECTION_CODE}. <a href="#/s/${section.id}">Back</a></p></div>`;
  }
  if (!cidrDrillEngine()) {
    return `<div class="wrap"><p class="banner">CIDR drill script failed to load. <a href="#/s/${section.id}/guide/cidr">Study guide</a></p></div>`;
  }
  document.title = "CIDR drill — Network+";
  const body = state.cidrDrillRun && state.cidrDrillRun.sectionId === section.id
    ? renderCidrDrillRun()
    : renderCidrDrillSetup(section);
  return `
    <div class="wrap lab-page quiz-wrap practice-wrap">
      <a class="back" href="#/s/${section.id}/guide/cidr">← CIDR study guide</a>
      <h1>Subnetting drill</h1>
      <p class="subtitle">Generated IPv4 math — every common Network+ CIDR pattern.</p>
      ${body}
      <p class="form-help">Chapter ${esc(chapter.number)} · ${esc(chapter.title)}</p>
    </div>
  `;
}

function renderCidrDrillSetup(section) {
  const engine = cidrDrillEngine();
  const types = engine.TYPES;
  const checks = types.map((t) => `
    <label class="cidr-type-check"><input type="checkbox" name="cidr-type" value="${esc(t.id)}" checked> ${esc(t.label)}</label>
  `).join("");
  return `
    <div class="card">
      <h2>${esc(section.code)} — drill setup</h2>
      <fieldset class="quiz-scope">
        <legend>Mode</legend>
        <label><input type="radio" name="cidr-mode" value="practice" checked> Practice — instant explanation after each answer</label>
        <label><input type="radio" name="cidr-mode" value="quiz"> Quiz — score at the end</label>
      </fieldset>
      <fieldset class="quiz-scope">
        <legend>Questions per pattern</legend>
        <label><input type="radio" name="cidr-per-type" value="2"> 2 each (${types.length * 2} total)</label>
        <label><input type="radio" name="cidr-per-type" value="3" checked> 3 each (${types.length * 3} total)</label>
        <label><input type="radio" name="cidr-per-type" value="5"> 5 each (${types.length * 5} total)</label>
      </fieldset>
      <fieldset class="quiz-scope cidr-type-fieldset">
        <legend>Question patterns <button type="button" class="linkish" data-action="cidr-types-all">All</button> · <button type="button" class="linkish" data-action="cidr-types-none">None</button></legend>
        <div class="cidr-type-grid">${checks}</div>
      </fieldset>
      <button class="btn" type="button" data-action="lab-start-cidr">Start drill</button>
    </div>
  `;
}

function initCidrDrillRun(sectionId, mode, types, perType) {
  const engine = cidrDrillEngine();
  if (!engine) return false;
  const session = engine.buildSession({ types, perType: Number(perType) || 3 });
  if (!session.questions.length) return false;
  state.cidrDrillRun = {
    sectionId,
    mode,
    questions: session.questions,
    index: 0,
    revealed: false,
    selected: null,
    correct: 0,
    answers: [],
    finished: false,
  };
  return true;
}

function renderCidrDrillRun() {
  const run = state.cidrDrillRun;
  if (run.finished) return renderCidrDrillScore();
  const question = run.questions[run.index];
  const total = run.questions.length;
  const revealed = run.mode === "practice" && run.revealed;
  const typeLabel = cidrDrillEngine()?.TYPES.find((t) => t.id === question.type)?.label || question.type;
  const quizHint = run.mode === "quiz" ? `<p class="form-help">Quiz mode — no explanations until you finish.</p>` : "";
  const choices = question.choices.map((choice) => {
    let mark = "";
    if (revealed && choice.id === question.answer) mark = " correct";
    else if (revealed && choice.id === run.selected) mark = " wrong";
    return `
      <button class="choice${mark}" type="button" data-action="lab-cidr-answer" data-choice="${choice.id}" ${revealed ? "disabled" : ""}>
        <span class="key">${esc(choice.id)}</span>
        <span>${esc(choice.text)}</span>
      </button>
    `;
  }).join("");
  const feedback = revealed ? `
    <div class="feedback">
      <p>${run.selected === question.answer ? "Correct." : `Not quite. The correct answer is ${question.answer}.`}</p>
      <div class="practice-why">${richText(question.explanation)}</div>
      <div class="btn-row">
        <button class="btn" type="button" data-action="lab-cidr-next">${run.index + 1 === total ? "See results" : "Next question"}</button>
      </div>
    </div>
  ` : "";
  const progress = Math.round((run.index / total) * 100);
  return `
    <div class="card">
      <span class="practice-tag">${esc(typeLabel)}</span>
      <div class="practice-meta">
        <span>${run.mode === "practice" ? "Practice" : "Quiz"}</span>
        <span>Question ${run.index + 1} of ${total}</span>
      </div>
      <div class="progress-bar"><div class="progress-fill" style="width:${progress}%"></div></div>
      <p class="stem">${richText(question.stem)}</p>
      <div class="choices">${choices}</div>
      ${feedback}
      ${quizHint}
    </div>
  `;
}

function renderCidrDrillScore() {
  const run = state.cidrDrillRun;
  const total = run.questions.length;
  const missed = run.answers.filter((entry) => !entry.correct);
  const review = missed.map((entry) => {
    const q = entry.question;
    const picked = q.choices.find((c) => c.id === entry.selected);
    const answer = q.choices.find((c) => c.id === q.answer);
    return `
      <li class="practice-review">
        <p class="stem">${richText(q.stem)}</p>
        <p class="practice-pick">Your answer: ${esc(picked ? `${picked.id}. ${picked.text}` : "No answer")}</p>
        <p class="practice-pick correct-pick">Correct: ${esc(answer.id)}. ${esc(answer.text)}</p>
        <div class="practice-why">${richText(q.explanation)}</div>
      </li>
    `;
  }).join("");
  return `
    <div class="card">
      <p class="score">${run.correct} of ${total}</p>
      <p class="subtitle">${run.correct === total ? "Subnetting on point." : "Review the misses below."}</p>
      ${missed.length ? `<ul class="missed practice-missed">${review}</ul>` : ""}
      <div class="btn-row">
        <button class="btn" type="button" data-action="lab-start-cidr">Run again</button>
        <a class="btn ghost" href="#/s/${run.sectionId}/guide/cidr">Study guide</a>
      </div>
    </div>
  `;
}

function symptomsSectionBlocks(book, chapter) {
  const order = SYMPTOMS_GUIDE_SECTION_CODES;
  return (chapter.sections || [])
    .filter((section) => order.includes(section.code))
    .sort((a, b) => order.indexOf(a.code) - order.indexOf(b.code))
    .map((section) => ({
      section: {
        id: section.id,
        code: section.code,
        title: section.title,
        summary: section.summary || "",
      },
      categories: section.categories || [],
      terms: termsWithCategories(section),
    }));
}

function symptomsGuideBundleFromBook(book, chapterId) {
  const chapter = book.chapters.find((item) => item.id === chapterId);
  if (!chapter) throw new Error("Chapter not found");
  const blocks = symptomsSectionBlocks(book, chapter);
  if (!blocks.length) throw new Error("No symptoms study sections in this chapter.");
  return { chapter, blocks };
}

async function loadSymptomsGuideChapter(chapterId) {
  const chapter = await api(`/api/chapters/${chapterId}`);
  const metas = (chapter.sections || []).filter((section) => SYMPTOMS_GUIDE_SECTION_CODES.includes(section.code));
  const order = SYMPTOMS_GUIDE_SECTION_CODES;
  metas.sort((a, b) => order.indexOf(a.code) - order.indexOf(b.code));
  const blocks = await Promise.all(metas.map((meta) => api(`/api/sections/${meta.id}`)));
  if (!blocks.length) throw new Error("No symptoms study sections in this chapter.");
  state.symptomsGuideBundle = { chapter, blocks };
}

function methodologyCategories(data) {
  return (data.categories || [])
    .filter((category) => !category.parent_id)
    .sort((a, b) => Number(a.sort_order) - Number(b.sort_order));
}

function ensureMethodologyLab(data) {
  const steps = methodologyCategories(data);
  const correctIds = steps.map((step) => Number(step.id));
  if (
    !state.methodologyLab
    || state.methodologyLab.sectionId !== data.section.id
    || state.methodologyLab.correctIds.join() !== correctIds.join()
  ) {
    state.methodologyLab = {
      sectionId: data.section.id,
      correctIds,
      order: shuffle([...correctIds]),
      result: null,
    };
  }
  return { steps, lab: state.methodologyLab };
}

function methodologyCategoryById(steps, id) {
  return steps.find((step) => Number(step.id) === Number(id));
}

function reorderMethodologyLab(fromId, toId) {
  const lab = state.methodologyLab;
  if (!lab || fromId === toId) return;
  const order = [...lab.order];
  const fromIndex = order.indexOf(fromId);
  const toIndex = order.indexOf(toId);
  if (fromIndex < 0 || toIndex < 0) return;
  order.splice(fromIndex, 1);
  order.splice(toIndex, 0, fromId);
  lab.order = order;
  lab.result = null;
}

function moveMethodologyLab(id, direction) {
  const lab = state.methodologyLab;
  if (!lab) return;
  const index = lab.order.indexOf(id);
  const target = index + direction;
  if (index < 0 || target < 0 || target >= lab.order.length) return;
  const order = [...lab.order];
  [order[index], order[target]] = [order[target], order[index]];
  lab.order = order;
  lab.result = null;
}

function checkMethodologyLab() {
  const lab = state.methodologyLab;
  if (!lab) return;
  const correct = lab.order.every((id, index) => id === lab.correctIds[index]);
  lab.result = correct ? "correct" : "wrong";
  render({ scroll: "keep" });
}

function causeLabBank() {
  return window.CAUSE_LAB_SCENARIOS || {};
}

function causeLabEntry(term) {
  const custom = causeLabBank()[String(term.id)];
  if (custom?.scenario && custom?.reason) return custom;
  const name = String(term.name || "").trim().replace(/:+$/, "");
  const note = stripNoteDefinition(term.definition);
  return {
    scenario: `Users report a problem on the network. ${note}`,
    reason: `${name}: ${note.split(/(?<=[.!?])\s+/)[0] || note}`,
  };
}

function buildCauseQuestions(terms) {
  const usable = terms.filter((term) => term.name && term.definition);
  return shuffle(usable).map((term) => {
    const entry = causeLabEntry(term);
    const others = shuffle(usable.filter((item) => item.id !== term.id)).slice(0, 3);
    const choices = shuffle([term, ...others]).map((item) => ({
      id: item.id,
      reason: causeLabEntry(item).reason,
    }));
    return {
      term,
      choices,
      scenario: entry.scenario,
    };
  });
}

function beginCauseQuiz(sectionId, terms) {
  const questions = buildCauseQuestions(terms);
  state.causeQuizRun = {
    sectionId,
    questions,
    index: 0,
    correct: 0,
    revealed: false,
    selected: null,
    finished: false,
    missed: [],
  };
  render({ scroll: "top" });
}

function revealCauseAnswer(choiceId) {
  const run = state.causeQuizRun;
  if (!run || run.revealed || run.finished) return;
  const question = run.questions[run.index];
  run.revealed = true;
  run.selected = choiceId;
  if (choiceId === question.term.id) run.correct += 1;
  else run.missed.push(question.term);
  render({ scroll: "keep" });
}

function renderLabOrder() {
  const data = state.sectionData;
  if (!data) return `<div class="wrap"><p class="lede">Loading lab...</p></div>`;
  const { section, chapter } = data;
  if (section.code !== METHODOLOGY_SECTION_CODE) {
    return `<div class="wrap"><p class="banner">This lab is for section ${METHODOLOGY_SECTION_CODE}. <a href="#/s/${section.id}">Back</a></p></div>`;
  }
  const { steps, lab } = ensureMethodologyLab(data);
  document.title = `${section.code} methodology lab — Network+`;
  const items = lab.order.map((id, index) => {
    const category = methodologyCategoryById(steps, id);
    if (!category) return "";
    const mark = lab.result === "correct" ? " order-ok" : lab.result === "wrong" && lab.correctIds[index] !== id ? " order-bad" : "";
    return `
      <li class="order-item${mark}" draggable="true" data-lab-draggable data-id="${category.id}">
        <span class="order-grip" aria-hidden="true">⋮⋮</span>
        <span class="order-num">${index + 1}.</span>
        <span class="order-text">${esc(category.name)}</span>
        <span class="order-actions">
          <button type="button" class="mini" data-action="lab-order-move" data-id="${category.id}" data-dir="-1" ${index === 0 ? "disabled" : ""} aria-label="Move up">↑</button>
          <button type="button" class="mini" data-action="lab-order-move" data-id="${category.id}" data-dir="1" ${index === lab.order.length - 1 ? "disabled" : ""} aria-label="Move down">↓</button>
        </span>
      </li>
    `;
  }).join("");
  const feedback = lab.result === "correct"
    ? `<p class="banner good">Correct — you have all seven methodology steps in order.</p>`
    : lab.result === "wrong"
    ? `<p class="banner">Not quite. Steps in red are out of place. Keep rearranging and check again.</p>`
    : `<p class="form-help">Drag rows or use the arrows. Order matches the CompTIA Network+ troubleshooting methodology.</p>`;
  return `
    <div class="wrap lab-page">
      <a class="back" href="#/s/${section.id}">← ${esc(section.code)} ${esc(section.title)}</a>
      <h1>Order the troubleshooting methodology</h1>
      <p class="subtitle">Put the seven high-level steps in the correct sequence (5.1).</p>
      ${feedback}
      <div class="card order-card">
        <ol class="order-list" id="methodology-list">${items}</ol>
        <div class="btn-row">
          <button class="btn" type="button" data-action="lab-order-check">Check order</button>
          <button class="btn ghost" type="button" data-action="lab-order-shuffle">Shuffle</button>
          <button class="btn ghost" type="button" data-action="lab-order-reset">Reset</button>
        </div>
      </div>
      <p class="form-help">Chapter ${esc(chapter.number)} · ${esc(chapter.title)}</p>
    </div>
  `;
}

function renderLabCause() {
  const data = state.sectionData;
  if (!data) return `<div class="wrap"><p class="lede">Loading quiz...</p></div>`;
  const { section, chapter, terms } = data;
  if (!CAUSE_LAB_SECTION_CODES.includes(section.code)) {
    return `<div class="wrap"><p class="banner">This quiz is for sections ${CAUSE_LAB_SECTION_CODES.join(", ")}. <a href="#/s/${section.id}">Back</a></p></div>`;
  }
  document.title = `${section.code} symptoms quiz — Network+`;
  const body = state.causeQuizRun && state.causeQuizRun.sectionId === section.id
    ? renderCauseQuizRun()
    : renderCauseQuizSetup(section, terms);
  return `
    <div class="wrap lab-page quiz-wrap">
      <a class="back" href="#/s/${section.id}">← ${esc(section.code)} ${esc(section.title)}</a>
      <h1>Symptoms &amp; probable causes</h1>
      <p class="subtitle">Each question is a short user or technician story. Pick the most likely reason.</p>
      ${body}
      <p class="form-help">Chapter ${esc(chapter.number)} · ${esc(chapter.title)}</p>
    </div>
  `;
}

function renderCauseQuizSetup(section, terms) {
  const usable = terms.filter((term) => term.name && term.definition);
  const count = usable.length;
  return `
    <div class="card">
      <h2>${esc(section.code)} — ${esc(section.title)}</h2>
      <p class="subtitle">${count} problem scenarios from this section—read the story, then choose the best explanation.</p>
      ${count < 4 ? `<p class="banner">Need at least four terms with definitions to build this quiz.</p>` : `
        <button class="btn" type="button" data-action="lab-start-cause">Start quiz</button>
      `}
    </div>
  `;
}

function renderCauseQuizRun() {
  const run = state.causeQuizRun;
  if (run.finished) return renderCauseQuizScore();
  const question = run.questions[run.index];
  const total = run.questions.length;
  const step = run.revealed ? run.index + 1 : run.index;
  const percent = Math.round((step / total) * 100);
  const choices = question.choices.map((choice, index) => {
    let mark = "";
    if (run.revealed && choice.id === question.term.id) mark = " correct";
    else if (run.revealed && choice.id === run.selected) mark = " wrong";
    const reason = choice.reason || choice.detail || choice.label || "";
    return `
      <button class="choice cause-choice-btn${mark}" type="button" data-action="lab-cause-answer" data-id="${choice.id}" ${run.revealed ? "disabled" : ""}>
        <span class="key">${index + 1}</span>
        <span class="cause-choice-reason">${esc(reason)}</span>
      </button>
    `;
  }).join("");
  const feedback = run.revealed ? `
    <div class="feedback">
      <strong>${esc(question.term.name)}</strong>
      <div class="definition">${paragraphs(question.term.definition)}</div>
      <div class="btn-row">
        <button class="btn" type="button" data-action="lab-cause-next">${run.index + 1 === total ? "See score" : "Next"}</button>
      </div>
    </div>
  ` : "";
  return `
    <div class="card">
      <div class="progress-meta"><span>Question ${run.index + 1} of ${total}</span><span>${run.correct} correct</span></div>
      <div class="progress-bar"><div class="progress-fill" style="width:${percent}%"></div></div>
      <p class="prompt">What is the most likely reason?</p>
      <p class="stem cause-stem">${richText(question.scenario)}</p>
      <div class="choices">${choices}</div>
      ${feedback}
    </div>
  `;
}

function renderCauseQuizScore() {
  const run = state.causeQuizRun;
  const total = run.questions.length;
  const missed = run.missed.map((term) => `
    <li>
      <strong>${esc(term.name)}</strong>
      <div class="definition">${paragraphs(term.definition)}</div>
    </li>
  `).join("");
  return `
    <div class="card">
      <p class="score">${run.correct} of ${total}</p>
      <p class="subtitle">${run.correct === total ? "Nice work linking symptoms to causes." : "Review the missed scenarios below."}</p>
      ${missed ? `<ul class="missed">${missed}</ul>` : ""}
      <div class="btn-row">
        <button class="btn" type="button" data-action="lab-start-cause">Try again</button>
      </div>
    </div>
  `;
}

function symptomsGuideRevealedIds() {
  if (!state.symptomsGuideRevealedIds) state.symptomsGuideRevealedIds = new Set();
  return state.symptomsGuideRevealedIds;
}

function renderSymptomsStudyCard(term) {
  const entry = causeLabEntry(term);
  const masked = state.symptomsGuideMaskCauses && !symptomsGuideRevealedIds().has(Number(term.id));
  const causeBody = masked
    ? `<p class="symptom-masked">Hidden — recall the probable cause, then reveal.</p>
       <button class="mini" type="button" data-action="symptom-reveal" data-id="${term.id}">Reveal cause</button>`
    : `<p class="symptom-cause-text">${esc(entry.reason)}</p>`;
  const note = stripNoteDefinition(term.definition);
  const noteBlock = note
    ? `<details class="symptom-notes">
        <summary>CompTIA note</summary>
        <div class="definition">${paragraphs(term.definition)}</div>
      </details>`
  : "";
  const studyImage = termImageUrl(term, { troubleshoot: true }) || termImageUrl(term);
  const visual = studyImage
    ? `<div class="symptom-visual">${renderTermVisual({ ...term, image_url: studyImage }, term.name)}</div>`
    : "";
  return `
    <article class="symptom-card" id="symptom-${term.id}">
      <div class="symptom-card-grid">
        <div class="symptom-card-copy">
          <h3 class="symptom-term">${esc(term.name)}</h3>
          <p class="symptom-label">What you might see</p>
          <div class="symptom-scenario">${richText(entry.scenario)}</div>
          <p class="symptom-label">Probable cause</p>
          <div class="symptom-cause${masked ? " is-masked" : ""}">${causeBody}</div>
          ${noteBlock}
        </div>
        ${visual}
      </div>
    </article>
  `;
}

function renderSymptomsStudyGroup(group, hasCategories) {
  const cards = group.terms.map((term) => renderSymptomsStudyCard(term)).join("");
  if (!group.category) {
    if (!hasCategories) return cards;
    if (!group.terms.length) return "";
    return `<section class="category symptom-section"><div class="category-head"><h2>Other issues</h2></div>${cards}</section>`;
  }
  const children = (group.children || []).map((child) => renderSymptomsStudyGroup(child, true)).join("");
  if (!group.terms.length && !children) return "";
  return `
    <section class="category symptom-section${group.category.parent_id ? " is-sub" : ""}" id="category-${group.category.id}">
      <div class="category-head">
        <h2>${esc(group.category.name)}</h2>
        ${group.category.summary ? `<p>${esc(group.category.summary)}</p>` : ""}
      </div>
      ${cards}
      ${children}
    </section>
  `;
}

function renderSymptomsStudyBody(data) {
  const groups = sectionGroups(data);
  const toc = appearanceSort(data)
    ? groups.filter((group) => group.category).map((group) => `<a href="#category-${group.category.id}">${esc(group.category.name)}</a>`).join("")
    : (data.categories || []).length
    ? categoryToc(data.categories || [])
    : (data.terms || []).map((term) => `<a href="#symptom-${term.id}">${esc(term.name)}</a>`).join("");
  const hasCategories = (data.categories || []).length > 0;
  const main = groups.map((group) => renderSymptomsStudyGroup(group, hasCategories)).join("");
  return { toc, main };
}

function renderSymptomsGuideToolbar(section, totalTerms) {
  const maskLabel = state.symptomsGuideMaskCauses ? "Show all causes" : "Hide causes (self-test)";
  return `
    <div class="symptom-toolbar card">
      <div>
        <p class="subtitle symptom-toolbar-lede">${totalTerms} scenarios — read the symptom story, then study the probable cause. This replaces the term-first layout on the main section page.</p>
      </div>
      <div class="btn-row symptom-toolbar-actions">
        <button class="btn ghost" type="button" data-action="symptom-toggle-mask">${maskLabel}</button>
        <a class="btn ghost" href="#/s/${section.id}/lab/cause">Practice quiz</a>
        <a class="btn ghost" href="#/s/${section.id}">Term guide</a>
      </div>
    </div>
  `;
}

function renderSymptomsChapterToolbar(chapter, blocks, totalTerms) {
  const maskLabel = state.symptomsGuideMaskCauses ? "Show all causes" : "Hide causes (self-test)";
  const quizLinks = blocks.map((block) => (
    `<a class="btn ghost" href="#/s/${block.section.id}/lab/cause">${esc(block.section.code)} quiz</a>`
  )).join("");
  return `
    <div class="symptom-toolbar card">
      <div>
        <p class="subtitle symptom-toolbar-lede">${totalTerms} scenarios across ${esc(blocks.map((block) => block.section.code).join(", "))}. Study stories and probable causes before the quizzes.</p>
      </div>
      <div class="btn-row symptom-toolbar-actions">
        <button class="btn ghost" type="button" data-action="symptom-toggle-mask">${maskLabel}</button>
        ${quizLinks}
      </div>
    </div>
  `;
}

function renderSymptomsGuide(route) {
  if (route.scope === "section") {
    const data = state.sectionData;
    if (!data) return `<div class="wrap"><p class="lede">Loading study guide...</p></div>`;
    const { section, chapter, terms } = data;
    if (!SYMPTOMS_GUIDE_SECTION_CODES.includes(section.code)) {
      return `<div class="wrap"><p class="banner">This guide is for sections ${SYMPTOMS_GUIDE_SECTION_CODES.join(", ")}. <a href="#/s/${section.id}">Back</a></p></div>`;
    }
    document.title = `${section.code} symptoms guide — Network+`;
    const usable = (terms || []).filter((term) => term.name);
    const { toc, main } = renderSymptomsStudyBody(data);
    return `
      <header class="hero symptom-hero">
        <div class="wrap hero-inner">
          <a class="back" href="#/s/${section.id}">← ${esc(section.code)} term guide</a>
          <p class="brand">Alternative study guide</p>
          <h1>${esc(section.code)} · Symptoms &amp; probable causes</h1>
          <p>${esc(section.summary || "Link what users report to the most likely underlying issue.")}</p>
        </div>
      </header>
      ${toc ? `<nav class="toc" aria-label="On this page"><div class="wrap">${toc}</div></nav>` : ""}
      <main class="wrap symptoms-guide">
        ${renderSymptomsGuideToolbar(section, usable.length)}
        ${main}
      </main>
      <div class="wrap pager">
        <a href="#/s/${section.id}/lab/cause">Symptoms &amp; causes quiz →</a>
      </div>
      <p class="wrap form-help">Chapter ${esc(chapter.number)} · ${esc(chapter.title)}</p>
    `;
  }
  const bundle = state.symptomsGuideBundle;
  if (!bundle) return `<div class="wrap"><p class="lede">Loading study guide...</p></div>`;
  const { chapter, blocks } = bundle;
  document.title = `Chapter ${chapter.number} symptoms guide — Network+`;
  const totalTerms = blocks.reduce((sum, block) => sum + (block.terms || []).length, 0);
  const sectionLinks = blocks.map((block) => `<a href="#section-${block.section.id}">${esc(block.section.code)}</a>`).join("");
  const sectionsHtml = blocks.map((block) => {
    const { toc, main } = renderSymptomsStudyBody(block);
    const subToc = toc ? `<nav class="symptom-local-toc">${toc}</nav>` : "";
    return `
      <section class="symptom-chapter-block" id="section-${block.section.id}">
        <header class="symptom-section-head">
          <p class="brand">${esc(block.section.code)}</p>
          <h2>${esc(block.section.title)}</h2>
          ${subToc}
        </header>
        ${main}
      </section>
    `;
  }).join("");
  return `
    <header class="hero symptom-hero">
      <div class="wrap hero-inner">
        <a class="back" href="#/">← All guides</a>
        <p class="brand">Alternative study guide</p>
        <h1>Chapter ${esc(chapter.number)} · Symptoms &amp; probable causes</h1>
        <p>Sections ${SYMPTOMS_GUIDE_SECTION_CODES.join(", ")} — ${totalTerms} scenarios in story → cause order.</p>
      </div>
    </header>
    ${sectionLinks ? `<nav class="toc" aria-label="Sections"><div class="wrap">${sectionLinks}</div></nav>` : ""}
    <main class="wrap symptoms-guide">
      ${renderSymptomsChapterToolbar(chapter, blocks, totalTerms)}
      ${sectionsHtml}
    </main>
    <p class="wrap form-help">Chapter ${esc(chapter.number)} · ${esc(chapter.title)} · Open each section’s main page for term definitions and images.</p>
  `;
}

function simEngine() {
  return window.COMMAND_SIMULATOR || null;
}

function simTermsForMode(data, mode) {
  const label = SIM_CATEGORY_NAMES[mode];
  if (!data || !label) return [];
  const categories = (data.categories || []).filter((category) => category.name === label);
  const ids = new Set(categories.map((category) => Number(category.id)));
  return (data.terms || []).filter((term) => ids.has(Number(term.category_id)));
}

function simLookupTerm(terms, key) {
  if (!key || key === "help" || key === "clear") return null;
  const hints = {
    tracert: "traceroute",
    ipconfig: "ip / ifconfig",
    nmap: "nmap",
    dig: "nslookup",
    nslookup: "nslookup",
    "show route": "show route",
    "show interface": "show interface",
    "show config": "show config",
    "show mac-address-table": "show mac-address-table",
    "show arp": "show arp",
    "show vlan": "show vlan",
    "show power": "show power",
  };
  const needle = (hints[key] || key).toLowerCase();
  return terms.find((term) => term.name.toLowerCase().includes(needle)) || null;
}

function ensureSimSession(route) {
  const engine = simEngine();
  if (!engine) return null;
  const same = state.simSession
    && state.simSession.sectionId === route.id
    && state.simSession.mode === route.mode;
  if (!same) {
    state.simSession = {
      sectionId: route.id,
      mode: route.mode,
      lines: [{ type: "banner", text: engine.welcome(route.mode) }],
      activeKey: null,
    };
  }
  return state.simSession;
}

function scrollSimTerminal() {
  const output = document.getElementById("sim-output");
  if (output) output.scrollTop = output.scrollHeight;
}

function runSimCommand(line, options = {}) {
  const route = parseHash();
  if (route.name !== "sim") return;
  const engine = simEngine();
  const session = ensureSimSession(route);
  if (!engine || !session) return;
  const trimmed = String(line || "").trim();
  if (!trimmed && !options.allowEmpty) return;
  if (trimmed) {
    session.lines.push({ type: "in", text: trimmed });
    const result = engine.run(route.mode, trimmed);
    if (result.clear) {
      session.lines = [{ type: "banner", text: engine.welcome(route.mode) }];
      session.activeKey = null;
    } else {
      session.activeKey = result.key;
      if (result.output) {
        session.lines.push({ type: result.error ? "err" : "out", text: result.output });
      }
    }
  }
  render({ scroll: "keep", focusSim: true });
}

function renderSimLine(line) {
  if (line.type === "in") {
    return `<div class="sim-line sim-in"><span class="sim-prompt-inline">${esc(simEngine()?.prompt(state.simSession?.mode) || ">")}</span> ${esc(line.text)}</div>`;
  }
  if (line.type === "banner") {
    return `<p class="sim-line sim-banner">${esc(line.text)}</p>`;
  }
  const klass = line.type === "err" ? "sim-err" : "sim-out";
  return `<pre class="sim-line ${klass}">${esc(line.text)}</pre>`;
}

function renderSimHelp(mode, terms, activeKey) {
  const engine = simEngine();
  const examples = engine ? engine.examples(mode) : [];
  const activeTerm = simLookupTerm(terms, activeKey);
  if (activeTerm) {
    return `
      <h2 class="sim-help-title">${esc(activeTerm.name)}</h2>
      <div class="definition">${paragraphs(activeTerm.definition)}</div>
      ${activeTerm.image_url && safeUrl(activeTerm.image_url) ? `
        <button type="button" class="visual sim-thumb" data-action="zoom" data-src="${esc(safeUrl(activeTerm.image_url))}" data-caption="${esc(activeTerm.name)}">
          <img src="${esc(safeUrl(activeTerm.image_url))}" alt="" referrerpolicy="no-referrer">
        </button>
      ` : ""}
      <p class="form-help">Run another command or pick an example below.</p>
    `;
  }
  return `
    <h2 class="sim-help-title">${mode === "device" ? "Device commands" : "Software tools"}</h2>
    <p class="sim-lede">Type a command in the terminal or click an example. After each run, this panel explains what that tool or command does using your section notes.</p>
    <p class="form-help">Start with <button type="button" class="linkish" data-action="sim-run-cmd" data-cmd="help">help</button>.</p>
  `;
}

function renderSimExamples(mode, terms) {
  const engine = simEngine();
  if (!engine) return "";
  const chips = engine.examples(mode).map((item) => {
    const term = simLookupTerm(terms, item.key);
    const label = term ? term.name : item.example;
    return `<button type="button" class="sim-chip" data-action="sim-run-cmd" data-cmd="${esc(item.example)}" title="${esc(item.example)}">${esc(label)}</button>`;
  }).join("");
  return chips ? `<div class="sim-chips" aria-label="Example commands">${chips}</div>` : "";
}

function renderSim() {
  const route = parseHash();
  const data = state.sectionData;
  if (!data) return `<div class="wrap"><p class="lede">Loading simulator...</p></div>`;
  const { section, chapter } = data;
  if (!sectionHasSimulator(section)) {
    return `<div class="wrap"><p class="banner">This simulator is only available for section ${SIM_SECTION_CODE}. <a href="#/s/${section.id}">Back to ${esc(section.code)}</a></p></div>`;
  }
  if (!simEngine()) {
    return `<div class="wrap"><p class="banner">Simulator script missing. Refresh after updating static files.</p></div>`;
  }
  const session = ensureSimSession(route);
  const terms = simTermsForMode(data, route.mode);
  const modeLabel = route.mode === "device" ? "Basic Networking Device Commands" : "Software Tools";
  const otherMode = route.mode === "device" ? "software" : "device";
  const otherLabel = otherMode === "device" ? "Device commands" : "Software tools";
  document.title = `${section.code} simulator — ${modeLabel} — Network+`;
  const prompt = simEngine().prompt(route.mode);
  return `
    <div class="wrap sim-page">
      <a class="back" href="#/s/${section.id}">← ${esc(section.code)} ${esc(section.title)}</a>
      <header class="sim-header">
        <p class="brand">${esc(section.code)} · Simulator</p>
        <h1>${esc(modeLabel)}</h1>
        <p class="sim-lede">Practice typing commands on the left. The right side explains each tool or command from your notes.</p>
        <div class="sim-mode-tabs">
          <a class="sim-tab${route.mode === "software" ? " on" : ""}" href="#/s/${section.id}/sim/software">Software tools</a>
          <a class="sim-tab${route.mode === "device" ? " on" : ""}" href="#/s/${section.id}/sim/device">Device commands</a>
        </div>
      </header>
      <div class="sim-layout">
        <section class="sim-terminal card" aria-label="Command terminal">
          <div class="sim-terminal-bar">
            <span>Terminal</span>
            <button type="button" class="mini ghost" data-action="sim-run-cmd" data-cmd="clear">Clear</button>
          </div>
          <div class="sim-output" id="sim-output">${session.lines.map((line) => renderSimLine(line)).join("")}</div>
          <form class="sim-input-row" id="sim-form">
            <label class="sim-prompt-label" for="sim-input">${esc(prompt)}</label>
            <input id="sim-input" class="sim-input" type="text" name="command" autocomplete="off" spellcheck="false" placeholder="Type help">
          </form>
        </section>
        <aside class="sim-help card" aria-label="Command explanation">
          ${renderSimHelp(route.mode, terms, session.activeKey)}
          <h3 class="sim-examples-heading">Try these</h3>
          ${renderSimExamples(route.mode, terms)}
          <h3 class="sim-examples-heading">All terms in this lab</h3>
          <ul class="sim-term-list">
            ${terms.map((term) => {
              const note = stripNoteDefinition(term.definition);
              return `<li><strong>${esc(term.name)}</strong> — ${esc(note.slice(0, 120))}${note.length > 120 ? "…" : ""}</li>`;
            }).join("")}
          </ul>
        </aside>
      </div>
      <p class="form-help sim-foot">Chapter ${esc(chapter.number)} · ${esc(chapter.title)} · Switch labs: <a href="#/s/${section.id}/sim/${otherMode}">${esc(otherLabel)}</a></p>
    </div>
  `;
}

function renderPracticeLabels(question, options = {}) {
  const testBank = options.testBank || state.practiceTest;
  const reviewTag = questionMarkedForReview(testBank, question)
    ? `<span class="practice-tag practice-tag-review">Missed on first attempt</span>`
    : "";
  const testTag = question.practice_test_label
    ? `<span class="practice-tag">${esc(question.practice_test_label)}</span>`
    : "";
  return `
    <div class="practice-labels">
      ${testTag}
      <span class="practice-tag">Domain ${esc(question.domain)} · ${esc(question.domain_title)}</span>
      <span class="practice-tag">Objective ${esc(question.objective)}</span>
      <span class="practice-tag difficulty-${esc(question.difficulty)}">${esc(practiceDifficultyLabel(question.difficulty))}</span>
      <span class="practice-tag">Q${esc(question.id)}</span>
      ${reviewTag}
    </div>
  `;
}

function renderPracticeSetup() {
  const bank = practiceBankFromRoute(parseHash());
  document.title = practiceDocumentTitle(bank);
  const testBank = state.practiceTest;
  if (!testBank) return `<div class="wrap"><p class="lede">Loading the practice test...</p></div>`;
  const mode = document.querySelector("input[name='practice-mode']:checked")?.value || "practice";
  const sort = document.querySelector("input[name='practice-sort']:checked")?.value || "chapter";
  const layout = document.querySelector("input[name='practice-layout']:checked")?.value || PRACTICE_DEFAULT_LAYOUT;
  let scope = document.querySelector("input[name='practice-scope']:checked")?.value;
  if (!scope && state.practiceSetupObjective) scope = `objective:${state.practiceSetupObjective}`;
  else if (!scope && state.practiceSetupUnit) scope = `chapter:${state.practiceSetupUnit}`;
  scope = scope || "all";
  const reviewCount = practiceReviewEntries(testBank).length;
  const objectiveGroups = practiceObjectiveGroups(testBank);
  const counts = { easy: 0, medium: 0, hard: 0 };
  for (const question of testBank.questions) counts[question.difficulty] += 1;
  const objectiveBlocks = objectiveGroups.map((group) => {
    const rows = group.items.map((item) => {
      const value = `objective:${item.code}`;
      const missed = practiceReviewCountForScope(testBank, value);
      const missNote = missed ? ` · ${missed} to review` : "";
      const title = item.title ? ` · ${item.title}` : "";
      return `
          <label class="practice-objective-option"><input type="radio" name="practice-scope" value="${esc(value)}" ${scope === value ? "checked" : ""}> <span class="practice-objective-code">${esc(item.code)}</span>${esc(title)} <span class="practice-objective-count">(${item.count}${missNote})</span></label>
      `;
    }).join("");
    return `
        <div class="practice-objective-group">
          <p class="practice-objective-heading">${esc(group.title)}</p>
          <div class="practice-objective-grid">${rows}</div>
        </div>
    `;
  }).join("");
  const filterHint = state.practiceSetupObjective
    ? `Objective ${esc(state.practiceSetupObjective)}`
    : state.practiceSetupUnit
      ? `Chapter ${state.practiceSetupUnit} (all objectives)`
      : "";
  const scopeFieldset = `
        <fieldset class="quiz-scope practice-scope-fieldset">
          <legend>Questions</legend>
          <label><input type="radio" name="practice-scope" value="all" ${scope === "all" ? "checked" : ""}> All questions from tests 1–3 (${testBank.count})</label>
          ${reviewCount ? `<label><input type="radio" name="practice-scope" value="review" ${scope === "review" ? "checked" : ""}> Review only — missed on your first attempt (${reviewCount})</label>` : ""}
          ${objectiveBlocks ? `<p class="form-help practice-scope-divider">By objective (1.1, 1.2, …)</p>${objectiveBlocks}` : ""}
        </fieldset>
  `;
  const layoutFieldset = mode === "practice" ? `
        <fieldset class="quiz-scope">
          <legend>Practice layout</legend>
          <label><input type="radio" name="practice-layout" value="all" ${layout !== "single" ? "checked" : ""}> View all questions at once (toggle each answer)</label>
          <label><input type="radio" name="practice-layout" value="single" ${layout === "single" ? "checked" : ""}> One question at a time</label>
        </fieldset>
  ` : "";
  return `
    <div class="wrap practice-wrap">
      <header class="page-head">
        <p class="eyebrow">CompTIA N10-009</p>
        <h1>${esc(testBank.title)}</h1>
        <p class="lede"><strong>${testBank.count}</strong> questions pooled from all three Dion exports. Labels include which test (1–3), domain, objective, and question number.</p>
        <p class="form-help">${practiceTestNavLinks(bank)}${filterHint ? ` · ${filterHint}` : ""}</p>
      </header>
      <div class="card">
        <h2>Start a session</h2>
        <fieldset class="quiz-scope">
          <legend>Mode</legend>
          <label><input type="radio" name="practice-mode" value="practice" ${mode === "practice" ? "checked" : ""}> Practice mode — study one at a time or browse the full answer key</label>
          <label><input type="radio" name="practice-mode" value="quiz" ${mode === "quiz" ? "checked" : ""}> Quiz mode — answer the full set, then see your score</label>
        </fieldset>
        ${scopeFieldset}
        ${layoutFieldset}
        <fieldset class="quiz-scope">
          <legend>Order</legend>
          <label><input type="radio" name="practice-sort" value="chapter" ${sort === "chapter" ? "checked" : ""}> By chapter and objective (1.1 → 5.5)</label>
          <label><input type="radio" name="practice-sort" value="difficulty" ${sort === "difficulty" ? "checked" : ""}> By difficulty (Easy ${counts.easy} · Medium ${counts.medium} · Hard ${counts.hard})</label>
        </fieldset>
        <div class="btn-row">
          <button class="btn" type="button" data-action="start-practice">Start</button>
          ${reviewCount ? `<button class="btn ghost" type="button" data-action="start-practice" data-scope="review">Start review deck (${reviewCount})</button>` : ""}
        </div>
      </div>
    </div>
  `;
}

function renderPracticeRun() {
  const run = state.practiceRun;
  const setupPath = practiceSetupPath(run?.bank || practiceBankFromRoute(parseHash()));
  document.title = practiceDocumentTitle(run?.bank || practiceBankFromRoute(parseHash()));
  if (!run) {
    return `<div class="wrap practice-wrap"><p class="banner">No active session. <a href="${setupPath}">Set up a practice test</a>.</p></div>`;
  }
  if (run.finished) return renderPracticeScore();
  if (run.mode === "practice" && run.layout === "all") return renderPracticeAll(run);
  const question = run.questions[run.index];
  const total = run.questions.length;
  const revealed = run.mode === "practice" && run.revealed;
  const choices = question.choices.map((choice) => {
    let mark = "";
    if (revealed && choice.id === question.answer) mark = " correct";
    else if (revealed && choice.id === run.selected) mark = " wrong";
    return `
      <button class="choice${mark}" type="button" data-action="practice-answer" data-choice="${choice.id}" ${revealed ? "disabled" : ""}>
        <span class="key">${esc(choice.id)}</span>
        <span>${esc(choice.text)}</span>
      </button>
    `;
  }).join("");
  const feedback = revealed ? `
    <div class="feedback">
      <p>${run.selected === question.answer ? "Correct." : `Not quite. The correct answer is ${question.answer}.`}</p>
      ${renderPracticeWhy(question)}
      <div class="btn-row">
        <button class="btn" type="button" data-action="practice-next">${run.index + 1 === total ? "See results" : "Next question"}</button>
      </div>
    </div>
  ` : "";
  const progress = Math.round((run.index / total) * 100);
  return `
    <div class="wrap practice-wrap">
      <a class="back" href="${practiceSetupPath(run.bank)}">Back to setup</a>
      <div class="practice-meta">
        <span>${esc(practiceBankMeta(run.bank || "1").label)}</span>
        <span>${run.mode === "practice" ? "Practice mode" : "Quiz mode"}</span>
        <span>${run.sort === "difficulty" ? "Sorted by difficulty" : "Sorted by chapter/objective"}</span>
        ${practiceScopeSummary(run.scope, state.practiceTest) ? `<span>${esc(practiceScopeSummary(run.scope, state.practiceTest))}</span>` : ""}
        <span>Question ${run.index + 1} of ${total}</span>
      </div>
      <div class="progress-bar"><div class="progress-fill" style="width:${progress}%"></div></div>
      <div class="card">
        ${renderPracticeLabels(question)}
        <p class="stem">${esc(question.stem)}</p>
        <div class="choices">${choices}</div>
        ${feedback}
        ${run.mode === "quiz" && !revealed ? `<p class="form-help">Quiz mode hides the score until you finish the set.</p>` : ""}
        ${run.mode === "practice" ? `<div class="btn-row"><button class="btn ghost" type="button" data-action="practice-view-all">View all questions</button></div>` : ""}
      </div>
    </div>
  `;
}

function renderPracticeAll(run) {
  const revealed = run.revealedAll || {};
  const total = run.questions.length;
  const items = run.questions.map((question, index) => {
    const qkey = practiceQuestionKey(question);
    const show = Boolean(revealed[qkey]);
    return `
    <article class="card practice-all-card" id="practice-q-${esc(qkey)}">
      <div class="practice-all-head">
        <p class="practice-all-index">Question ${index + 1} of ${total}</p>
        <button class="mini practice-toggle${show ? " on" : ""}" type="button" data-action="practice-toggle-answer" data-id="${esc(qkey)}" aria-pressed="${show}">
          ${show ? "Hide answer" : "Show answer"}
        </button>
      </div>
      ${renderPracticeLabels(question)}
      <p class="stem">${esc(question.stem)}</p>
      <div class="choices practice-choices-static">
        ${question.choices.map((choice) => `
          <div class="choice${show && choice.id === question.answer ? " correct" : ""}">
            <span class="key">${esc(choice.id)}</span>
            <span>${esc(choice.text)}</span>
          </div>
        `).join("")}
      </div>
      ${show ? renderPracticeWhy(question) : ""}
    </article>
  `;
  }).join("");
  return `
    <div class="wrap practice-wrap practice-all-wrap">
      <a class="back" href="${practiceSetupPath(run.bank)}">Back to setup</a>
      <div class="practice-meta">
        <span>${esc(practiceBankMeta(run.bank || "1").label)} · all questions</span>
        <span>${run.sort === "difficulty" ? "Sorted by difficulty" : "Sorted by chapter/objective"}</span>
        ${practiceScopeSummary(run.scope, state.practiceTest) ? `<span>${esc(practiceScopeSummary(run.scope, state.practiceTest))}</span>` : ""}
        <span>${total} questions</span>
      </div>
      <div class="btn-row">
        <button class="btn ghost" type="button" data-action="practice-view-single">Practice one at a time</button>
      </div>
      <p class="form-help">Answers stay hidden until you turn on Show answer for a question.</p>
      <div class="practice-all-list">${items}</div>
    </div>
  `;
}

function renderPracticeScore() {
  const run = state.practiceRun;
  const total = run.questions.length;
  const missed = run.answers.filter((entry) => !entry.correct);
  const review = missed.map((entry) => {
    const question = entry.question;
    const picked = question.choices.find((choice) => choice.id === entry.selected);
    const answer = question.choices.find((choice) => choice.id === question.answer);
    return `
      <li class="practice-review">
        ${renderPracticeLabels(question)}
        <p class="stem">${esc(question.stem)}</p>
        <p class="practice-pick">Your answer: ${esc(picked ? `${picked.id}. ${picked.text}` : "No answer")}</p>
        <p class="practice-pick correct-pick">Correct: ${esc(answer.id)}. ${esc(answer.text)}</p>
      </li>
    `;
  }).join("");
  return `
    <div class="wrap practice-wrap">
      <a class="back" href="${practiceSetupPath(run.bank)}">Back to setup</a>
      <div class="card">
        <p class="score">${run.correct} of ${total}</p>
        <p class="subtitle">${run.correct === total ? "Perfect run." : "Review the misses below."}${practiceScopeSummary(run.scope, state.practiceTest) ? ` · ${esc(practiceScopeSummary(run.scope, state.practiceTest))}` : ""}</p>
        ${missed.length ? `<ul class="missed practice-missed">${review}</ul>` : ""}
        <div class="btn-row">
          <button class="btn" type="button" data-action="start-practice" data-mode="${esc(run.mode)}" data-sort="${esc(run.sort)}" data-bank="${esc(run.bank || "1")}" data-scope="${esc(run.scope || "all")}">Run again</button>
        </div>
      </div>
    </div>
  `;
}

function initPracticeRun(mode, sort, layout = PRACTICE_DEFAULT_LAYOUT, bank = "1", scope = "all") {
  const testBank = state.practiceTest;
  const safeScope = normalizePracticeScope(scope);
  const pool = practiceQuestionSet(testBank, safeScope);
  if (!pool.length) return false;
  const safeLayout = mode === "practice" && layout === "all" ? "all" : "single";
  state.practiceRun = {
    bank: PRACTICE_BANK_META[bank] ? String(bank) : "1",
    mode,
    sort,
    scope: safeScope,
    layout: safeLayout,
    questions: sortPracticeQuestions(pool, sort),
    index: 0,
    revealed: false,
    selected: null,
    correct: 0,
    answers: [],
    revealedAll: {},
    finished: false,
  };
  return true;
}

function beginPractice(mode, sort, layout = PRACTICE_DEFAULT_LAYOUT, bank, scope = "all") {
  const testBank = bank || practiceBankFromRoute(parseHash());
  const safeScope = normalizePracticeScope(scope);
  if (!initPracticeRun(mode, sort, layout, testBank, safeScope)) {
    if (safeScope === "review") toast("No review questions are configured for this test.");
    else if (safeScope.startsWith("objective:")) toast("No practice questions for that objective in this test bank.");
    else if (safeScope.startsWith("chapter:")) toast("No practice questions for that chapter in this test bank.");
    else toast("Practice test is not loaded yet.");
    return;
  }
  sessionStorage.setItem("nplus-practice-config", JSON.stringify({
    mode,
    sort,
    layout: state.practiceRun.layout,
    bank: state.practiceRun.bank,
    scope: state.practiceRun.scope,
  }));
  const runRoute = practiceBankMeta(testBank).runSlug;
  if (parseHash().name !== runRoute) location.hash = practiceRunPath(testBank);
  else render({ scroll: "top" });
}

function enrichRecallTerm(term, chapter, section) {
  return {
    ...term,
    section_id: term.section_id || section?.id,
    section_code: term.section_code || section?.code,
    section_title: term.section_title || section?.title,
    chapter_number: term.chapter_number ?? chapter?.number,
    chapter_title: term.chapter_title || chapter?.title,
  };
}

function flashDeckKeyForRoute(route) {
  if (route.scope === "section" && state.sectionData) {
    return `sec:${state.sectionData.section.code}`;
  }
  if (route.scope === "chapter" && state.chapterData) {
    return `ch:${state.chapterData.number}`;
  }
  return "all";
}

function flashcardsPageSource(route) {
  if (route.scope === "section" && state.sectionData) {
    const { section, chapter } = state.sectionData;
    return {
      back: `#/s/${section.id}`,
      backLabel: `Back to ${section.code}`,
      title: `${section.code} flashcards`,
      subtitle: `${section.title} · Chapter ${chapter.number}`,
    };
  }
  if (route.scope === "chapter" && state.chapterData) {
    const chapter = state.chapterData;
    return {
      back: "#/",
      backLabel: "Back to guides",
      title: `Chapter ${chapter.number} flashcards`,
      subtitle: chapter.title,
    };
  }
  return {
    back: "#/",
    backLabel: "Back to guides",
    title: "N10-009 flashcards",
    subtitle: "Quizlet-style decks by exam objective",
  };
}

function examObjectivesMeta() {
  return window.N10_009_OBJECTIVES || null;
}

function flashDeckSelection(route = parseHash()) {
  if (route.name === "flashcards" && route.scope === "section") {
    return state.flashDeckKey || flashDeckKeyForRoute(route);
  }
  if (route.name === "flashcards" && route.scope === "chapter") {
    return state.flashDeckKey || flashDeckKeyForRoute(route);
  }
  const domain = document.querySelector("input[name='flash-domain']:checked")?.value ?? "all";
  const section = document.querySelector("select[name='flash-section']")?.value ?? "all";
  if (domain === "all") return "all";
  if (section && section !== "all") return `sec:${section}`;
  return `ch:${domain}`;
}

function flashDeckLabel(deckKey) {
  const meta = examObjectivesMeta();
  if (!deckKey || deckKey === "all") return "All exam objectives (domains 1.0–5.0)";
  if (deckKey.startsWith("ch:")) {
    const num = Number(deckKey.slice(3));
    const domain = meta?.domains?.find((item) => item.number === num);
    if (domain) return `Domain ${domain.code} · ${domain.title}`;
    const chapter = catalog()?.chapters?.find((item) => Number(item.number) === num);
    return chapter ? `Chapter ${num} · ${chapter.title}` : `Chapter ${num}`;
  }
  if (deckKey.startsWith("sec:")) {
    const code = deckKey.slice(4);
    for (const domain of meta?.domains || []) {
      const section = domain.sections.find((item) => item.code === code);
      if (section) return `Objective ${code} · ${section.title}`;
    }
    return `Objective ${code}`;
  }
  return "Flashcard deck";
}

function collectFlashcardTerms(deckKey) {
  const book = catalog();
  if (!book) return [];
  const terms = [];
  const wantChapter = deckKey.startsWith("ch:") ? Number(deckKey.slice(3)) : null;
  const wantSection = deckKey.startsWith("sec:") ? deckKey.slice(4) : null;
  for (const chapter of book.chapters || []) {
    const num = Number(chapter.number);
    if (wantSection) {
      // section codes are unique (e.g. 6.1, 8.1)
    } else if (wantChapter) {
      if (num !== wantChapter) continue;
    } else if (deckKey === "all") {
      if (num < 1 || num > 5) continue;
    }
    for (const section of chapter.sections || []) {
      if (wantSection && section.code !== wantSection) continue;
      for (const term of termsWithCategories(section)) {
        if (!term.name) continue;
        terms.push(enrichRecallTerm(term, chapter, section));
      }
    }
  }
  return terms;
}

function countFlashcardTerms(deckKey) {
  return collectFlashcardTerms(deckKey).length;
}

function flashDeckSetupHash(deckKey) {
  const book = catalog();
  if (!book || !deckKey || deckKey === "all") return "#/flashcards";
  if (deckKey.startsWith("sec:")) {
    const code = deckKey.slice(4);
    for (const chapter of book.chapters || []) {
      const section = (chapter.sections || []).find((item) => item.code === code);
      if (section) return `#/s/${section.id}/flashcards`;
    }
  }
  if (deckKey.startsWith("ch:")) {
    const num = Number(deckKey.slice(3));
    const chapter = (book.chapters || []).find((item) => Number(item.number) === num);
    if (chapter) return `#/c/${chapter.id}/flashcards`;
  }
  return "#/flashcards";
}

function renderFlashcards(route) {
  if (route.name === "flashcards-run") {
    if (!state.flashSession) {
      return `
        <div class="wrap flash-wrap">
          <p class="banner">No flashcard session. <a href="#/flashcards">Pick a deck</a>.</p>
        </div>
      `;
    }
    document.title = "Flashcards — Network+";
    return `<div class="wrap flash-wrap">${state.flashSession.finished ? renderFlashcardsScore() : renderFlashcardsRun()}</div>`;
  }
  const page = flashcardsPageSource(route);
  if ((route.scope === "section" || route.scope === "chapter") && !state.sectionData && !state.chapterData) {
    return `<div class="wrap flash-wrap"><p class="lede">Loading flashcards...</p></div>`;
  }
  document.title = `${page.title} — Network+`;
  return `
    <div class="wrap flash-wrap">
      <a class="back" href="${page.back}">← ${esc(page.backLabel)}</a>
      <h1>${esc(page.title)}</h1>
      <p class="subtitle">${esc(page.subtitle)}</p>
      ${renderFlashcardsSetup(route)}
    </div>
  `;
}

function renderFlashcardsSetup(route = parseHash()) {
  const scoped = route.scope === "section" || route.scope === "chapter";
  const meta = examObjectivesMeta();
  const domains = meta?.domains || [];
  const deckKey = flashDeckSelection(route);
  const selectedDomain = scoped
    ? (deckKey.startsWith("sec:") ? deckKey.slice(4).split(".")[0] : deckKey.startsWith("ch:") ? deckKey.slice(3) : "all")
    : (document.querySelector("input[name='flash-domain']:checked")?.value
      ?? (state.flashDeckKey === "all"
        ? "all"
        : state.flashDeckKey.startsWith("sec:")
          ? state.flashDeckKey.slice(4).split(".")[0]
          : state.flashDeckKey.startsWith("ch:")
            ? state.flashDeckKey.slice(3)
            : "all"));
  const count = countFlashcardTerms(deckKey || "all");
  const domainOptions = domains.map((domain) => `
    <label>
      <input type="radio" name="flash-domain" value="${domain.number}" ${String(selectedDomain) === String(domain.number) ? "checked" : ""}>
      Domain ${esc(domain.code)} · ${esc(domain.title)} (${esc(domain.percent)}%)
    </label>
  `).join("");
  const domainForSections = selectedDomain === "all" ? null : Number(selectedDomain);
  const sectionDomain = domains.find((item) => item.number === domainForSections);
  const selectedSection = document.querySelector("select[name='flash-section']")?.value
    ?? (state.flashDeckKey.startsWith("sec:") ? state.flashDeckKey.slice(4) : "all");
  let sectionSelect = "";
  if (!scoped && sectionDomain) {
    const opts = [`<option value="all">All objectives in domain ${sectionDomain.code}</option>`]
      .concat(sectionDomain.sections.map((section) => {
        const n = countFlashcardTerms(`sec:${section.code}`);
        return `<option value="${esc(section.code)}" ${selectedSection === section.code ? "selected" : ""}>${esc(section.code)} ${esc(section.title)} (${n})</option>`;
      }));
    sectionSelect = `
      <label class="flash-section-pick">Objective
        <select name="flash-section">${opts.join("")}</select>
      </label>
    `;
  }
  const shuffle = document.querySelector("input[name='flash-shuffle']")?.checked ?? true;
  const deckPicker = scoped ? "" : `
      <fieldset class="quiz-scope flash-deck-fieldset">
        <legend>Exam domain</legend>
        <label><input type="radio" name="flash-domain" value="all" ${selectedDomain === "all" ? "checked" : ""}> All domains — full N10-009 term bank</label>
        ${domainOptions}
      </fieldset>
      ${sectionSelect}
  `;
  return `
    <div class="card">
      <h2>${scoped ? "Study this deck" : "Choose a deck"}</h2>
      ${deckPicker}
      <label class="flash-shuffle"><input type="checkbox" name="flash-shuffle" ${shuffle ? "checked" : ""}> Shuffle cards</label>
      <p class="form-help"><strong>${count}</strong> cards in <em>${esc(flashDeckLabel(deckKey || "all"))}</em>. Front = term name · Back = definition only (no images, so nothing gives the answer away).</p>
      ${count < 1 ? `<p class="banner">No terms in this deck.</p>` : `
        <button class="btn" type="button" data-action="start-flashcards">Study deck</button>
      `}
    </div>
    <p class="form-help">Objectives follow CompTIA Network+ N10-009 (${esc(meta?.version || "N10-009")}). Each section in chapters 1–5 maps to an objective such as 3.2 or 5.4.</p>
  `;
}

function renderFlashcardsRun() {
  const session = state.flashSession;
  const card = session.cards[session.index];
  const total = session.cards.length;
  const rated = session.known.length + session.learning.length;
  const flipped = session.flipped;
  const openTerm = card.section_id
    ? `<a class="mini" href="#/s/${card.section_id}#term-${card.id}">Full term page</a>`
    : "";
  return `
    <a class="back" href="${flashDeckSetupHash(session.deckKey)}">← Deck setup</a>
    <div class="flash-meta">
      <span>${esc(flashDeckLabel(session.deckKey))}</span>
      <span>Card ${session.index + 1} of ${total}</span>
      <span>${session.known.length} know · ${session.learning.length} still learning</span>
    </div>
    <div class="progress-bar"><div class="progress-fill" style="width:${Math.round((rated / total) * 100)}%"></div></div>
    <div class="flash-stage">
      <button type="button" class="flash-card${flipped ? " is-flipped" : ""}" data-action="flash-flip" aria-pressed="${flipped}">
        <span class="flash-card-inner">
          <span class="flash-face flash-front">
            <span class="flash-objective">Objective ${esc(card.section_code || "")}</span>
            <span class="flash-term">${esc(card.name)}</span>
            <span class="flash-hint">Tap or press Space to flip</span>
          </span>
          <span class="flash-face flash-back">
            <span class="flash-objective">Definition</span>
            <div class="definition flash-def">${paragraphs(card.definition)}</div>
          </span>
        </span>
      </button>
    </div>
    <div class="flash-actions${flipped ? "" : " is-disabled"}" aria-hidden="${flipped ? "false" : "true"}">
      <p class="form-help">${openTerm} Flip the card first, then rate yourself.</p>
      <div class="btn-row">
        <button class="btn flash-know" type="button" data-action="flash-rate" data-rate="know" ${flipped ? "" : "disabled"}>Know it</button>
        <button class="btn ghost flash-learning" type="button" data-action="flash-rate" data-rate="learning" ${flipped ? "" : "disabled"}>Still learning</button>
      </div>
    </div>
  `;
}

function renderFlashcardsScore() {
  const session = state.flashSession;
  const total = session.cards.length;
  const learning = session.learning;
  const list = learning.map((term) => `
    <li class="recall-miss">
      <p class="recall-miss-head">
        <strong>${esc(term.name)}</strong>
        <span class="form-help"> · ${esc(term.section_code || "")}</span>
        ${term.section_id ? `<a class="mini" href="#/s/${term.section_id}#term-${term.id}">Open</a>` : ""}
      </p>
      <div class="definition">${paragraphs(term.definition)}</div>
    </li>
  `).join("");
  return `
    <a class="back" href="${flashDeckSetupHash(session.deckKey)}">← Deck setup</a>
    <div class="card">
      <p class="score">${session.known.length} of ${total}</p>
      <p class="subtitle">Marked <strong>${esc(String(session.known.length))}</strong> as known and <strong>${esc(String(learning.length))}</strong> to keep studying.</p>
      ${learning.length ? `
        <h2>Still learning</h2>
        <ul class="missed recall-missed">${list}</ul>
      ` : `<p class="form-help">You marked every card in this deck as known. Nice.</p>`}
      <div class="btn-row">
        <button class="btn" type="button" data-action="start-flashcards">Study deck again</button>
        ${learning.length ? `<button class="btn ghost" type="button" data-action="flash-retry-learning">Only “still learning” (${learning.length})</button>` : ""}
      </div>
    </div>
  `;
}

function beginFlashSession(deckKey, options = {}) {
  const doShuffle = options.shuffle !== false;
  const cardsInput = options.cards;
  let cards = cardsInput ? [...cardsInput] : collectFlashcardTerms(deckKey);
  if (!cards.length) {
    toast("No cards in this deck.");
    return;
  }
  if (doShuffle) cards = shuffle(cards);
  state.flashDeckKey = deckKey;
  state.flashSession = {
    deckKey,
    cards,
    index: 0,
    flipped: false,
    known: [],
    learning: [],
    finished: false,
    shuffle: doShuffle,
  };
  if (parseHash().name !== "flashcards-run") location.hash = "#/flashcards/run";
  else render({ scroll: "top" });
}

function toggleFlashFlip() {
  const session = state.flashSession;
  if (!session || session.finished) return;
  session.flipped = !session.flipped;
  render({ scroll: "keep" });
}

function rateFlashcard(rate) {
  const session = state.flashSession;
  if (!session || session.finished || !session.flipped) return;
  const card = session.cards[session.index];
  if (!card) return;
  if (rate === "know") session.known.push(card);
  else session.learning.push(card);
  session.index += 1;
  session.flipped = false;
  if (session.index >= session.cards.length) session.finished = true;
  render({ scroll: session.finished ? "top" : "keep" });
}

function quizSource(route) {
  if (route.scope === "section" && state.sectionData) {
    const { section, chapter } = state.sectionData;
    return {
      back: `#/s/${section.id}`,
      backLabel: `Back to ${section.code}`,
      title: `${section.code} quiz`,
      subtitle: `${section.title} · ${chapter.title}`,
      blurb: "Questions come from the terms on this page.",
    };
  }
  if (route.scope === "chapter" && state.chapterData) {
    const chapter = state.chapterData;
  return {
      back: "#/",
      backLabel: "Back to guides",
      title: Number(chapter.number) === 6 ? "Acronym quiz" : `Chapter ${chapter.number} quiz`,
      subtitle: chapter.title,
      blurb: Number(chapter.number) === 6
        ? "Pick all acronyms or one exam chapter, then choose how you want to be tested."
        : "Study every term in this chapter, or drill only the acronyms that first show up here.",
    };
  }
  return null;
}

function renderQuiz(route) {
  const source = quizSource(route);
  if (!source) return `<div class="wrap"><p class="lede">Loading the quiz...</p></div>`;
  document.title = `${source.title} — Network+`;
  const body = state.quizRun ? renderQuizRun(route) : renderQuizSetup(source, route);
  return `
    <div class="wrap quiz-wrap">
      <a class="back" href="${source.back}">${esc(source.backLabel)}</a>
      <h1>${esc(source.title)}</h1>
      <p class="subtitle">${esc(source.subtitle)}</p>
      ${body}
    </div>
  `;
}

function renderQuizSetup(source, route) {
  const counts = acronymChapterCounts(state.acronymBank || []);
  let terms = state.quizTermsAll;
  let poolHtml = "";
  let scopeHtml = "";

  if (chapterAcronymQuiz(route)) {
    const chapter = state.chapterData.number;
    const pool = document.querySelector("input[name='quiz-pool']:checked")?.value || "chapter";
    const acronymCount = counts[chapter] || 0;
    if (pool === "acronyms") terms = filterAcronyms(state.acronymBank, String(chapter));
    poolHtml = `
      <fieldset class="quiz-scope">
        <legend>What to study</legend>
        <label><input type="radio" name="quiz-pool" value="chapter" ${pool === "chapter" ? "checked" : ""}> All terms in this chapter (${state.quizTermsAll.length})</label>
        <label><input type="radio" name="quiz-pool" value="acronyms" ${pool === "acronyms" ? "checked" : ""} ${acronymCount < 2 ? "disabled" : ""}> Acronyms from this chapter (${acronymCount})</label>
      </fieldset>
    `;
  }

  if (isAcronymQuizRoute(route)) {
    const filter = document.querySelector("input[name='quiz-acronym-chapter']:checked")?.value || "all";
    terms = filterAcronyms(state.acronymBank, filter);
    const chapters = state.tree?.chapters || catalog()?.chapters || [];
    const options = [`<label><input type="radio" name="quiz-acronym-chapter" value="all" ${filter === "all" ? "checked" : ""}> All chapters (${counts.all})</label>`];
    for (let number = 1; number <= 5; number += 1) {
      const meta = chapters.find((item) => Number(item.number) === number);
      const title = meta?.title ? `Chapter ${number} · ${meta.title}` : `Chapter ${number}`;
      const count = counts[number] || 0;
      options.push(`<label><input type="radio" name="quiz-acronym-chapter" value="${number}" ${filter === String(number) ? "checked" : ""} ${count < 2 ? "disabled" : ""}> ${esc(title)} (${count})</label>`);
    }
    scopeHtml = `<fieldset class="quiz-scope"><legend>Which acronyms</legend>${options.join("")}</fieldset>`;
  }

  const count = terms.length;
  const images = terms.filter((term) => safeUrl(term.image_url)).length;
  return `
    <div class="card">
      <h2>Choose a quiz</h2>
      <p class="subtitle">${esc(source.blurb)} ${esc(termCountLabel(count))} ready. ${images} with a picture.</p>
      ${count < 2 ? `<p class="banner">Add at least two terms before this quiz can offer a wrong answer.</p>` : `
        ${poolHtml}
        ${scopeHtml}
        <div class="mode-list">
          <label><input type="radio" name="quiz-mode" value="term" checked> Read the definition, pick the term</label>
          <label><input type="radio" name="quiz-mode" value="definition"> See the term, pick the definition</label>
          <label><input type="radio" name="quiz-mode" value="image"> See the picture, pick the term</label>
          <label><input type="radio" name="quiz-mode" value="mix"> Mix all three</label>
        </div>
        <button class="btn" type="button" data-action="start-quiz">Start</button>
      `}
    </div>
  `;
}

function renderQuizRun(route) {
  const run = state.quizRun;
  if (run.finished) return renderQuizScore();
  const question = run.questions[run.index];
  const total = run.questions.length;
  const step = run.revealed ? run.index + 1 : run.index;
  const percent = Math.round((step / total) * 100);
  const badgeParts = [];
  if (route.scope === "chapter" && question.term.section_code !== "6.1") {
    badgeParts.push(`${question.term.section_code} ${question.term.section_title}`);
  } else if (question.term.section_code === "6.1" && question.term.acronym_section_code) {
    badgeParts.push(`First seen in ${question.term.acronym_section_code}`);
  }
  if (question.term.section_code !== "6.1" && question.term.category_name) {
    badgeParts.push(question.term.parent_category_name
      ? `${question.term.parent_category_name} · ${question.term.category_name}`
      : question.term.category_name);
  }
  const badge = badgeParts.length ? `<span class="badge">${esc(badgeParts.join(" · "))}</span>` : "";
  let stem = "";
  if (question.kind === "term") {
    stem = `<p class="stem">${richText(quizDefinitionStem(question.term.definition, question.term.name))}</p>`;
  }
  if (question.kind === "definition") {
    if (question.expansion) {
      stem = `<p class="stem">${esc(question.expansion)}</p>`;
    } else {
      const image = safeUrl(question.term.image_url);
      stem = `${image ? `<figure class="stem-figure"><img src="${esc(image)}" alt="" referrerpolicy="no-referrer"></figure>` : ""}<p class="stem">${esc(question.term.name)}</p>`;
    }
  }
  if (question.kind === "image") {
    stem = `<figure class="stem-figure"><img src="${esc(safeUrl(question.term.image_url))}" alt="" referrerpolicy="no-referrer"></figure>`;
  }
  const choices = question.choices.map((choice, index) => {
    let mark = "";
    if (run.revealed && choice.id === question.term.id) mark = " correct";
    else if (run.revealed && choice.id === run.selected) mark = " wrong";
    return `
      <button class="choice${mark}" type="button" data-action="answer" data-id="${choice.id}" ${run.revealed ? "disabled" : ""}>
        <span class="key">${index + 1}</span>
        <span>${richText(choice.label)}</span>
      </button>
    `;
  }).join("");
  const image = safeUrl(question.term.image_url);
  const feedback = run.revealed ? `
    <div class="feedback">
      <strong>${esc(question.term.name)}</strong>
      <div class="definition">${paragraphs(question.term.definition)}</div>
      ${question.kind !== "image" && image ? `<figure class="stem-figure"><img src="${esc(image)}" alt="${esc(question.term.name)}" referrerpolicy="no-referrer"></figure>` : ""}
      <div class="btn-row">
        <button class="btn" type="button" data-action="next-question">${run.index + 1 === total ? "See score" : "Next"}</button>
      </div>
    </div>
  ` : "";
  return `
    <div class="card">
      <div class="progress-meta"><span>Question ${run.index + 1} of ${total}</span><span>${run.correct} correct</span></div>
      <div class="progress-bar"><div class="progress-fill" style="width:${percent}%"></div></div>
      ${badge}
      <p class="prompt">${esc(question.prompt)}</p>
      ${stem}
      <div class="choices">${choices}</div>
      ${feedback}
    </div>
  `;
}

function renderQuizScore() {
  const run = state.quizRun;
  const total = run.questions.length;
  const missed = run.missed.map((term) => `
    <li>
      <strong>${esc(term.name)}</strong>
      <div class="definition">${paragraphs(term.definition)}</div>
    </li>
  `).join("");
  return `
    <div class="card">
      <p class="score">${run.correct} of ${total}</p>
      <p class="subtitle">${run.correct === total ? "Every term matched." : "These terms are worth another pass."}</p>
      ${missed ? `<ul class="missed">${missed}</ul>` : ""}
      <div class="btn-row">
        <button class="btn" type="button" data-action="start-quiz" data-mode="${esc(run.mode)}">Try again</button>
        ${run.missed.length >= 2 ? `<button class="btn ghost" type="button" data-action="practice-missed">Practice missed</button>` : ""}
      </div>
    </div>
  `;
}

function buildQuestions(terms, mode) {
  const usable = terms.filter((term) => term.name && term.definition);
  const pool = mode === "image" ? usable.filter((term) => safeUrl(term.image_url)) : usable;
  return shuffle(pool).map((term) => {
    let kind = mode;
    if (mode === "mix") {
      const kinds = ["term", "definition"];
      if (safeUrl(term.image_url)) kinds.push("image");
      kind = kinds[Math.floor(Math.random() * kinds.length)];
    }
    const others = shuffle(pool.filter((item) => item.id !== term.id)).slice(0, 3);
    const acronym = isAcronymTerm(term);
    const expansion = acronym ? acronymExpansion(term.definition) : "";
    let choices;
    if (kind === "definition" && acronym && expansion) {
      choices = shuffle([term, ...others]).map((item) => ({ id: item.id, label: item.name }));
    } else {
      choices = shuffle([term, ...others]).map((item) => ({
        id: item.id,
        label: kind === "definition" ? scrubDefinition(item.definition, item.name) : item.name,
      }));
    }
    const prompts = {
      term: acronym ? "Which acronym matches this description?" : "Which term matches this definition?",
      definition: acronym && expansion ? "Which acronym stands for this phrase?" : "Which definition matches this term?",
      image: acronym ? "Which acronym goes with this picture?" : "Which term is this picture?",
    };
    return { kind, prompt: prompts[kind], term, choices, expansion: kind === "definition" ? expansion : "" };
  });
}

function renderModal() {
  const modal = state.modal;
  if (!modal) return "";
  const title = {
    chapter: modal.id ? "Edit chapter" : "New chapter",
    section: modal.id ? "Edit section" : "New section",
    term: modal.id ? "Edit term" : "New term",
  }[modal.type];
  return `
    <div class="modal-back">
      <form class="modal" data-form="${modal.type}" data-id="${modal.id || ""}" role="dialog" aria-modal="true">
        <h2>${title}</h2>
        <div class="fields">
          ${modalFields(modal)}
          <p class="form-error" hidden></p>
          <div class="btn-row">
            <button class="btn" type="submit">Save</button>
            <button class="btn ghost" type="button" data-action="close-modal">Cancel</button>
          </div>
        </div>
      </form>
    </div>
  `;
}

function modalFields(modal) {
  const data = modal.data || {};
  if (modal.type === "chapter") {
    return `
      <label>Chapter number<input name="number" type="number" min="1" max="99" required value="${esc(data.number ?? "")}"></label>
      <label>Title<input name="title" required maxlength="160" value="${esc(data.title || "")}"></label>
      <label>Summary<textarea name="summary" maxlength="600">${esc(data.summary || "")}</textarea></label>
      <label>Exam percent<input name="exam_percent" type="number" min="0" max="100" value="${esc(data.exam_percent ?? "")}"></label>
    `;
  }
  if (modal.type === "section") {
    return `
      <input type="hidden" name="chapter_id" value="${esc(data.chapter_id || "")}">
      <label>Section number<input name="code" required maxlength="20" placeholder="1.1" value="${esc(data.code || "")}"></label>
      <label>Title<input name="title" required maxlength="180" value="${esc(data.title || "")}"></label>
      <label>Summary<textarea name="summary" maxlength="800">${esc(data.summary || "")}</textarea></label>
    `;
  }
  const preview = safeUrl(data.image_url);
  return `
    <input type="hidden" name="section_id" value="${esc(data.section_id || "")}">
    <label>Term<input name="name" required maxlength="160" value="${esc(data.name || "")}"></label>
    <label>Definition
      <textarea name="definition" required maxlength="8000">${esc(data.definition || "")}</textarea>
      <span class="form-help">Select words and press Ctrl+B to bold them. Press it again to remove the bold.</span>
    </label>
    <label>Image URL
      <input name="image_url" type="url" placeholder="https://..." value="${esc(data.image_url || "")}">
      <span class="form-help">Paste a direct image link. It shows beside the term and can show up in the quiz.</span>
    </label>
    <div class="preview" id="image-preview">${preview ? `<img src="${esc(preview)}" alt="" referrerpolicy="no-referrer">` : "Image preview"}</div>
  `;
}

function openModal(type, data = {}, id = null) {
  state.modal = { type, data, id, focus: true };
  render({ scroll: "keep" });
}

function showFormError(message, form) {
  const el = (form || document).querySelector(".form-error");
  if (!el) return;
  el.hidden = !message;
  el.textContent = message || "";
}

function closeLightbox() {
  lightbox.hidden = true;
  lightbox.innerHTML = "";
}

function openLightbox(src, caption) {
  const image = resolveImageUrl(src) || safeUrl(src);
  if (!image) return;
  lightbox.innerHTML = `
    <button type="button" data-close="lightbox" aria-label="Close">×</button>
    <img src="${esc(image)}" alt="${esc(caption || "")}" referrerpolicy="no-referrer">
    <p>${esc(caption || "")}</p>
  `;
  lightbox.hidden = false;
}

async function onClick(event) {
  if (event.target.closest("[data-close='lightbox']") || event.target === lightbox) {
    closeLightbox();
    return;
  }
  const actionEl = event.target.closest("[data-action]");
  if (!actionEl || !app.contains(actionEl)) return;
  const action = actionEl.dataset.action;
  if (action === "close-modal" && event.target.closest(".modal") && actionEl.dataset.action === "close-modal" && event.target !== actionEl) {
    return;
  }
  if (action === "close-modal") {
    event.preventDefault();
    state.modal = null;
    render({ scroll: "keep" });
    return;
  }
  if (actionEl.closest(".modal") && action !== "close-modal") return;

  if (action === "toggle-edit") {
    state.editing = !state.editing;
    localStorage.setItem("nplus-editing", state.editing ? "1" : "0");
    render({ scroll: "keep" });
    return;
  }
  if (action === "sort-terms") {
    state.termSort = actionEl.dataset.sort === "appearance" ? "appearance" : "alpha";
    localStorage.setItem("nplus-term-sort", state.termSort);
    render({ scroll: "keep" });
    return;
  }
  if (action === "zoom") {
    openLightbox(actionEl.dataset.src, actionEl.dataset.caption);
    return;
  }
  if (action === "new-chapter") {
    const next = (state.tree?.chapters || []).reduce((max, chapter) => Math.max(max, chapter.number), 0) + 1;
    openModal("chapter", { number: next });
    return;
  }
  if (action === "edit-chapter") {
    const chapter = state.tree.chapters.find((item) => item.id === Number(actionEl.dataset.id));
    openModal("chapter", chapter, chapter.id);
    return;
  }
  if (action === "new-section") {
    const chapter = state.tree.chapters.find((item) => item.id === Number(actionEl.dataset.chapter));
    const codes = chapter.sections.map((section) => section.code);
    const guess = `${chapter.number}.${chapter.sections.length + 1}`;
    openModal("section", { chapter_id: chapter.id, code: codes.includes(guess) ? "" : guess });
    return;
  }
  if (action === "edit-section") {
    const id = Number(actionEl.dataset.id);
    let section = null;
    let chapterId = null;
    if (state.sectionData && state.sectionData.section.id === id) {
      section = state.sectionData.section;
      chapterId = section.chapter_id;
    } else if (state.tree) {
      for (const chapter of state.tree.chapters) {
        section = chapter.sections.find((item) => item.id === id);
        if (section) {
          chapterId = chapter.id;
          break;
        }
      }
    }
    openModal("section", { ...section, chapter_id: chapterId }, id);
    return;
  }
  if (action === "new-term" || action === "new-category") {
    const card = document.getElementById(action === "new-term" ? "new-term" : "new-category");
    card?.scrollIntoView({ behavior: "smooth", block: "center" });
    card?.querySelector("[name='name']")?.focus();
    return;
  }
  if (action === "delete-chapter" || action === "delete-section" || action === "delete-term" || action === "delete-category") {
    const name = actionEl.dataset.name || "this";
    const labels = {
      "delete-chapter": `Delete chapter "${name}" and every section and term inside it?`,
      "delete-section": `Delete section "${name}" and its terms?`,
      "delete-term": `Delete the term "${name}"?`,
      "delete-category": actionEl.dataset.parent
        ? `Delete the subcategory "${name}"? Its terms move up into the category above them.`
        : `Delete the category "${name}"? Subcategories under it are removed. Terms stay on this page.`,
    };
    if (!confirm(labels[action])) return;
    const paths = {
      "delete-chapter": `/api/chapters/${actionEl.dataset.id}`,
      "delete-section": `/api/sections/${actionEl.dataset.id}`,
      "delete-term": `/api/terms/${actionEl.dataset.id}`,
      "delete-category": `/api/categories/${actionEl.dataset.id}`,
    };
    try {
      await api(paths[action], { method: "DELETE" });
      if (action === "delete-term") delete state.drafts[actionEl.dataset.id];
      if (action === "delete-section" && parseHash().name === "section") location.hash = "#/";
      else await loadRoute({ scroll: "keep" });
      toast("Deleted");
    } catch (error) {
      toast(error.message);
    }
    return;
  }
  if (action === "move") {
    const kind = actionEl.dataset.kind;
    const index = Number(actionEl.dataset.index);
    const direction = Number(actionEl.dataset.dir);
    let ids = [];
    if (kind === "chapters") ids = state.tree.chapters.map((chapter) => chapter.id);
    if (kind === "sections") {
      const chapter = state.tree.chapters.find((item) => item.id === Number(actionEl.dataset.parent));
      ids = chapter.sections.map((section) => section.id);
    }
    if (kind === "categories") {
      const parent = actionEl.dataset.parent || "";
      ids = (state.sectionData.categories || [])
        .filter((category) => String(category.parent_id || "") === parent)
        .map((category) => category.id);
    }
    let next = null;
    if (kind === "terms") {
      const groups = groupTerms(state.sectionData);
      const target = actionEl.dataset.group || "";
      const ordered = [];
      let moved = false;
      for (const group of groups) {
        let groupIds = group.terms.map((term) => term.id);
        if (group.key === target) {
          const shifted = moveItem(groupIds, index, direction);
          if (!shifted) return;
          groupIds = shifted;
          moved = true;
        }
        ordered.push(...groupIds);
      }
      if (!moved) return;
      next = ordered;
    } else {
      next = moveItem(ids, index, direction);
    }
    if (!next) return;
    try {
      await api("/api/reorder", { method: "POST", body: { kind, ids: next } });
      await loadRoute({ scroll: "keep" });
    } catch (error) {
      toast(error.message);
    }
    return;
  }
  if (action === "pick-restore") {
    document.getElementById("restore-file").click();
    return;
  }
  if (action === "sim-run-cmd") {
    runSimCommand(actionEl.dataset.cmd || "");
    return;
  }
  if (action === "lab-order-check") {
    checkMethodologyLab();
    return;
  }
  if (action === "lab-order-shuffle") {
    const lab = state.methodologyLab;
    if (lab) {
      lab.order = shuffle([...lab.correctIds]);
      lab.result = null;
      render({ scroll: "keep" });
    }
    return;
  }
  if (action === "lab-order-reset") {
    const lab = state.methodologyLab;
    if (lab) {
      lab.order = [...lab.correctIds];
      lab.result = null;
      render({ scroll: "keep" });
    }
    return;
  }
  if (action === "lab-order-move") {
    moveMethodologyLab(Number(actionEl.dataset.id), Number(actionEl.dataset.dir));
    render({ scroll: "keep" });
    return;
  }
  if (action === "lab-start-cause") {
    const data = state.sectionData;
    if (!data) return;
    beginCauseQuiz(data.section.id, data.terms || []);
    return;
  }
  if (action === "lab-cause-answer") {
    revealCauseAnswer(Number(actionEl.dataset.id));
    return;
  }
  if (action === "lab-cause-next") {
    const run = state.causeQuizRun;
    if (!run || !run.revealed) return;
    if (run.index + 1 >= run.questions.length) {
      run.finished = true;
      render({ scroll: "keep" });
      return;
    }
    run.index += 1;
    run.revealed = false;
    run.selected = null;
    render({ scroll: "keep" });
    return;
  }
  if (action === "cidr-types-all") {
    document.querySelectorAll("input[name='cidr-type']").forEach((el) => { el.checked = true; });
    return;
  }
  if (action === "cidr-types-none") {
    document.querySelectorAll("input[name='cidr-type']").forEach((el) => { el.checked = false; });
    return;
  }
  if (action === "lab-start-cidr") {
    const data = state.sectionData;
    const engine = cidrDrillEngine();
    if (!data || !engine) return;
    let mode;
    let types;
    let perType;
    const typeInputs = document.querySelectorAll("input[name='cidr-type']");
    if (typeInputs.length) {
      mode = document.querySelector("input[name='cidr-mode']:checked")?.value || "practice";
      perType = document.querySelector("input[name='cidr-per-type']:checked")?.value || "3";
      types = [...document.querySelectorAll("input[name='cidr-type']:checked")].map((el) => el.value);
      if (!types.length) {
        toast("Pick at least one question pattern.");
        return;
      }
    } else if (state.lastCidrDrillConfig) {
      ({ mode, types, perType } = state.lastCidrDrillConfig);
    } else {
      mode = "practice";
      perType = "3";
      types = engine.TYPES.map((t) => t.id);
    }
    state.lastCidrDrillConfig = { mode, types, perType };
    if (!initCidrDrillRun(data.section.id, mode, types, perType)) {
      toast("Could not build the drill. Try more question patterns.");
      return;
    }
    render({ scroll: "top" });
    return;
  }
  if (action === "lab-cidr-answer") {
    const run = state.cidrDrillRun;
    if (!run || run.finished) return;
    if (run.mode === "practice" && run.revealed) return;
    const choice = actionEl.dataset.choice;
    const question = run.questions[run.index];
    run.selected = choice;
    const correct = choice === question.answer;
    run.answers.push({ question, selected: choice, correct });
    if (correct) run.correct += 1;
    if (run.mode === "practice") {
      run.revealed = true;
      render({ scroll: "keep" });
      return;
    }
    run.index += 1;
    run.selected = null;
    if (run.index >= run.questions.length) run.finished = true;
    render({ scroll: "top" });
    return;
  }
  if (action === "lab-cidr-next") {
    const run = state.cidrDrillRun;
    if (!run || run.finished || !run.revealed) return;
    run.index += 1;
    run.revealed = false;
    run.selected = null;
    if (run.index >= run.questions.length) run.finished = true;
    render({ scroll: "top" });
    return;
  }
  if (action === "symptom-toggle-mask") {
    state.symptomsGuideMaskCauses = !state.symptomsGuideMaskCauses;
    if (!state.symptomsGuideMaskCauses) symptomsGuideRevealedIds().clear();
    render({ scroll: "keep" });
    return;
  }
  if (action === "symptom-reveal") {
    symptomsGuideRevealedIds().add(Number(actionEl.dataset.id));
    render({ scroll: "keep" });
    return;
  }
  if (action === "start-practice") {
    const mode = actionEl.dataset.mode
      || document.querySelector("input[name='practice-mode']:checked")?.value
      || "practice";
    const sort = actionEl.dataset.sort
      || document.querySelector("input[name='practice-sort']:checked")?.value
      || "chapter";
    const layout = mode === "practice"
      ? (document.querySelector("input[name='practice-layout']:checked")?.value || PRACTICE_DEFAULT_LAYOUT)
      : "single";
    const scope = actionEl.dataset.scope
      || document.querySelector("input[name='practice-scope']:checked")?.value
      || "all";
    const bank = actionEl.dataset.bank || practiceBankFromRoute(parseHash());
    beginPractice(mode, sort, layout, bank, scope);
    return;
  }
  if (action === "practice-view-all") {
    if (!state.practiceRun || state.practiceRun.mode !== "practice") return;
    state.practiceRun.layout = "all";
    sessionStorage.setItem("nplus-practice-config", JSON.stringify({
      mode: state.practiceRun.mode,
      sort: state.practiceRun.sort,
      layout: "all",
      bank: state.practiceRun.bank || "1",
      scope: state.practiceRun.scope || "all",
    }));
    render({ scroll: "top" });
    return;
  }
  if (action === "practice-toggle-answer") {
    const run = state.practiceRun;
    if (!run || run.layout !== "all") return;
    const id = actionEl.dataset.id;
    if (!id) return;
    if (!run.revealedAll) run.revealedAll = {};
    run.revealedAll[id] = !run.revealedAll[id];
    render({ scroll: "keep" });
    return;
  }
  if (action === "practice-view-single") {
    if (!state.practiceRun) return;
    state.practiceRun.layout = "single";
    state.practiceRun.index = 0;
    state.practiceRun.revealed = false;
    state.practiceRun.selected = null;
    sessionStorage.setItem("nplus-practice-config", JSON.stringify({
      mode: state.practiceRun.mode,
      sort: state.practiceRun.sort,
      layout: "single",
      bank: state.practiceRun.bank || "1",
      scope: state.practiceRun.scope || "all",
    }));
    render({ scroll: "top" });
    return;
  }
  if (action === "practice-answer") {
    const run = state.practiceRun;
    if (!run || run.finished || run.revealed) return;
    const choice = actionEl.dataset.choice;
    const question = run.questions[run.index];
    run.selected = choice;
    const correct = choice === question.answer;
    run.answers.push({ question, selected: choice, correct });
    if (correct) run.correct += 1;
    if (run.mode === "practice") {
      run.revealed = true;
      render({ scroll: "keep" });
      return;
    }
    run.index += 1;
    run.selected = null;
    if (run.index >= run.questions.length) run.finished = true;
    render({ scroll: "top" });
    return;
  }
  if (action === "practice-next") {
    const run = state.practiceRun;
    if (!run || run.finished) return;
    run.index += 1;
    run.revealed = false;
    run.selected = null;
    if (run.index >= run.questions.length) run.finished = true;
    render({ scroll: "top" });
    return;
  }
  if (action === "start-flashcards") {
    const deckKey = flashDeckSelection(parseHash());
    const doShuffle = document.querySelector("input[name='flash-shuffle']")?.checked
      ?? state.flashSession?.shuffle
      ?? true;
    beginFlashSession(deckKey, { shuffle: doShuffle });
    return;
  }
  if (action === "flash-flip") {
    toggleFlashFlip();
    return;
  }
  if (action === "flash-rate") {
    rateFlashcard(actionEl.dataset.rate);
    return;
  }
  if (action === "flash-retry-learning") {
    const cards = state.flashSession?.learning || [];
    const deckKey = state.flashSession?.deckKey || state.flashDeckKey;
    beginFlashSession(deckKey, { shuffle: true, cards });
    return;
  }
  if (action === "start-quiz") {
    const route = parseHash();
    const selected = actionEl.dataset.mode || document.querySelector("input[name='quiz-mode']:checked")?.value || "term";
    let terms = state.quizTermsAll;
    if (chapterAcronymQuiz(route) && document.querySelector("input[name='quiz-pool']:checked")?.value === "acronyms") {
      terms = filterAcronyms(state.acronymBank, String(state.chapterData.number));
    }
    if (isAcronymQuizRoute(route)) {
      const filter = document.querySelector("input[name='quiz-acronym-chapter']:checked")?.value || "all";
      terms = filterAcronyms(state.acronymBank, filter);
    }
    beginQuiz(selected, terms);
    return;
  }
  if (action === "practice-missed") {
    beginQuiz(state.quizRun.mode, state.quizRun.missed);
    return;
  }
  if (action === "answer") {
    revealAnswer(Number(actionEl.dataset.id));
    return;
  }
  if (action === "next-question") {
    const run = state.quizRun;
    run.index += 1;
    run.revealed = false;
    run.selected = null;
    if (run.index >= run.questions.length) run.finished = true;
    render({ scroll: "top" });
  }
}

function beginQuiz(mode, terms) {
  const questions = buildQuestions(terms, mode);
  if (questions.length < 2) {
    toast(mode === "image" ? "Add image links on at least two terms for a picture quiz." : "Add at least two terms first.");
    return;
  }
  state.quizMode = mode;
  state.quizRun = {
    mode,
    questions,
    index: 0,
    revealed: false,
    selected: null,
    correct: 0,
    missed: [],
    finished: false,
  };
  render({ scroll: "top" });
}

function revealAnswer(choiceId) {
  const run = state.quizRun;
  if (!run || run.revealed || run.finished) return;
  const question = run.questions[run.index];
  run.revealed = true;
  run.selected = choiceId;
  if (choiceId === question.term.id) run.correct += 1;
  else run.missed.push(question.term);
  render({ scroll: "keep" });
}

async function onSubmit(event) {
  if (event.target.id === "sim-form") {
    event.preventDefault();
    const input = event.target.querySelector("#sim-input");
    runSimCommand(input?.value || "");
    if (input) input.value = "";
    return;
  }
  const form = event.target.closest("form[data-form]");
  if (!form) return;
  event.preventDefault();
  const kind = form.dataset.form;
  const id = form.dataset.id;
  const payload = Object.fromEntries(new FormData(form).entries());
  const paths = { chapter: "/api/chapters", section: "/api/sections", term: "/api/terms", category: "/api/categories" };
  const path = id ? `${paths[kind]}/${id}` : paths[kind];
  const button = form.querySelector("[type='submit']");
  button.disabled = true;
  try {
    const saved = await api(path, { method: id ? "PUT" : "POST", body: payload });
    state.modal = null;
    if (kind === "term") delete state.drafts[id || "new"];
    if (kind === "section" && !id) {
      toast("Saved");
      location.hash = `#/s/${saved.id}`;
      return;
    }
    await loadRoute({ scroll: "keep" });
    toast("Saved");
    if (kind === "term" && !id) {
      document.getElementById(`term-${saved.id}`)?.scrollIntoView({ behavior: "smooth", block: "center" });
    }
  } catch (error) {
    showFormError(error.message, form);
    button.disabled = false;
  }
}

function onInput(event) {
  const termForm = event.target.closest("form[data-form='term']");
  if (termForm && !termForm.closest(".modal")) {
    const key = termForm.dataset.id || "new";
    state.drafts[key] = {
      name: termForm.querySelector("[name='name']").value,
      definition: termForm.querySelector("[name='definition']").value,
      image_url: termForm.querySelector("[name='image_url']").value,
      category_id: termForm.querySelector("[name='category_id']")?.value || "",
    };
    if (event.target.name === "image_url") updateTermImage(termForm);
    return;
  }
  if (event.target.id === "search") {
    state.query = event.target.value;
    render({ scroll: "keep", focusSearch: true });
    return;
  }
  if (event.target.name === "image_url") {
    const preview = document.getElementById("image-preview");
    const image = safeUrl(event.target.value.trim());
    if (!preview) return;
    preview.innerHTML = image
      ? `<img src="${esc(image)}" alt="" referrerpolicy="no-referrer">`
      : "Image preview";
  }
}

function updateTermImage(form) {
  const slot = form.querySelector(".inline-image");
  const current = slot?.querySelector(".visual");
  if (!slot || !current) return;
  const image = resolveImageUrl(form.querySelector("[name='image_url']").value.trim());
  const name = form.querySelector("[name='name']").value || "Term";
  const next = document.createElement(image ? "button" : "div");
  if (image) {
    next.type = "button";
    next.className = "visual";
    next.dataset.action = "zoom";
    next.dataset.src = image;
    next.dataset.caption = name;
    const img = document.createElement("img");
    img.src = image;
    img.alt = name;
    img.referrerPolicy = "no-referrer";
    next.appendChild(img);
  } else {
    next.className = "visual empty";
    next.textContent = "No image";
  }
  current.replaceWith(next);
}

function onKey(event) {
  if ((event.ctrlKey || event.metaKey) && !event.altKey && event.key.toLowerCase() === "b" && event.target?.name === "definition") {
    event.preventDefault();
    toggleBold(event.target);
    return;
  }
  if (event.key === "Escape") {
    if (!lightbox.hidden) {
      closeLightbox();
      return;
    }
    if (state.modal) {
      state.modal = null;
      render({ scroll: "keep" });
    }
    return;
  }
  const typing = ["INPUT", "TEXTAREA"].includes(event.target.tagName);
  if (typing) return;
  if (parseHash().name === "flashcards-run" && state.flashSession && !state.flashSession.finished) {
    const session = state.flashSession;
    if (event.code === "Space") {
      event.preventDefault();
      toggleFlashFlip();
      return;
    }
    if (session.flipped && event.key === "1") {
      rateFlashcard("know");
      return;
    }
    if (session.flipped && event.key === "2") {
      rateFlashcard("learning");
      return;
    }
  }
  const run = state.quizRun;
  if (!run || run.finished || parseHash().name !== "quiz") return;
  if (!run.revealed && /^[1-4]$/.test(event.key)) {
    const choice = run.questions[run.index].choices[Number(event.key) - 1];
    if (choice) revealAnswer(choice.id);
  }
  if (run.revealed && event.key === "Enter") {
    document.querySelector("[data-action='next-question']")?.click();
  }
}

document.getElementById("restore-file").addEventListener("change", async (event) => {
  const file = event.target.files && event.target.files[0];
  event.target.value = "";
  if (!file) return;
  if (!confirm("Replace everything in the database with this backup?")) return;
  try {
    const payload = JSON.parse(await file.text());
    await api("/api/restore", { method: "POST", body: payload });
    await loadRoute({ scroll: "top" });
    toast("Backup restored");
  } catch (error) {
    toast(error instanceof SyntaxError ? "That file is not a Network+ backup." : error.message);
  }
});

let labDragId = null;

function onLabDragStart(event) {
  const row = event.target.closest("[data-lab-draggable]");
  if (!row || parseHash().name !== "lab-order") return;
  labDragId = Number(row.dataset.id);
  event.dataTransfer.effectAllowed = "move";
  row.classList.add("order-dragging");
}

function onLabDragEnd(event) {
  event.target.closest("[data-lab-draggable]")?.classList.remove("order-dragging");
  labDragId = null;
}

function onLabDragOver(event) {
  if (parseHash().name !== "lab-order") return;
  const row = event.target.closest("[data-lab-draggable]");
  if (!row) return;
  event.preventDefault();
  event.dataTransfer.dropEffect = "move";
}

function onLabDrop(event) {
  if (parseHash().name !== "lab-order") return;
  const row = event.target.closest("[data-lab-draggable]");
  if (!row || labDragId == null) return;
  event.preventDefault();
  reorderMethodologyLab(labDragId, Number(row.dataset.id));
  labDragId = null;
  render({ scroll: "keep" });
}

app.addEventListener("click", onClick);
app.addEventListener("submit", onSubmit);
app.addEventListener("dragstart", onLabDragStart);
app.addEventListener("dragend", onLabDragEnd);
app.addEventListener("dragover", onLabDragOver);
app.addEventListener("drop", onLabDrop);
app.addEventListener("input", onInput);
app.addEventListener("change", (event) => {
  if (event.target.matches("input[name='quiz-pool'], input[name='quiz-acronym-chapter']")) {
    if (parseHash().name === "quiz" && !state.quizRun) render({ scroll: "keep" });
    return;
  }
  if (event.target.matches("input[name='flash-domain'], select[name='flash-section']")) {
    if (parseHash().name === "flashcards") render({ scroll: "keep" });
    return;
  }
  if (event.target.matches("input[name='practice-mode'], input[name='practice-sort'], input[name='practice-layout'], input[name='practice-scope']")) {
    const name = parseHash().name;
    if (isPracticeSetupRoute(name)) render({ scroll: "keep" });
  }
});
app.addEventListener("error", (event) => {
  if (event.target.tagName === "IMG") event.target.closest(".visual, .preview, .stem-figure")?.classList.add("broken");
}, true);
lightbox.addEventListener("click", onClick);
document.addEventListener("keydown", onKey);
window.addEventListener("hashchange", () => {
  const route = parseHash();
  state.quizKey = "";
  state.quizRun = null;
  if (route.name !== "flashcards-run") state.flashSession = null;
  state.acronymBank = null;
  if (!isPracticeRunRoute(route.name)) state.practiceRun = null;
  if (route.name !== "sim") state.simSession = null;
  if (route.name !== "lab-order") state.methodologyLab = null;
  if (route.name !== "lab-cause") state.causeQuizRun = null;
  if (route.name !== "lab-cidr") state.cidrDrillRun = null;
  if (route.name !== "guide-symptoms") {
    state.symptomsGuideBundle = null;
    state.symptomsGuideMaskCauses = false;
    state.symptomsGuideRevealedIds = null;
  } else if (route.scope !== "chapter") {
    state.symptomsGuideBundle = null;
  }
  state.drafts = {};
  loadRoute({ scroll: "top" });
});
loadRoute({ scroll: "top" });
