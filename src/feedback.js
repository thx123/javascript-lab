// "Suggest a fix" link and on-demand "Like or comment" widget (giscus).
import { giscus, siteUrl } from "./feedback-config.js";
import { externalIcon } from "./icons.js";

export const giscusOrigin = "https://giscus.app";
export const giscusScriptUrl = `${giscusOrigin}/client.js`;

export const commentsEnabled = (config = giscus) => Boolean(config?.categoryId?.trim());

export const topicUrl = (base, hash) => `${base}#${String(hash).replace(/^#/, "")}`;

export function issueUrl({ repo = giscus.repo, base = siteUrl, title, hash }) {
  const params = new URLSearchParams({
    title: `Fix: ${title}`,
    body: `${topicUrl(base, hash)}\n\nWhat should change?\n`,
  });
  return `https://github.com/${repo}/issues/new?${params}`;
}

export function giscusTheme(theme) {
  return theme === "light" || theme === "dark" ? theme : "preferred_color_scheme";
}

export const hasGiscusParam = (search = "") => new URLSearchParams(search).has("giscus");

export function urlWithoutGiscus(href, hash) {
  const url = new URL(href);
  url.searchParams.delete("giscus");
  if (hash !== undefined) url.hash = hash;
  return url.toString();
}

export function giscusDataset({ config = giscus, term, theme }) {
  return {
    repo: config.repo,
    repoId: config.repoId,
    category: config.category,
    categoryId: config.categoryId,
    mapping: "specific",
    term,
    strict: "1",
    reactionsEnabled: "1",
    emitMetadata: "0",
    inputPosition: "top",
    theme: giscusTheme(theme),
    lang: "en",
  };
}

let generation = 0;
let active = null;

const currentTheme = () => document.documentElement.dataset.theme || "system";

function setBacklink(url) {
  let meta = document.head.querySelector('meta[name="giscus:backlink"]');
  if (!url) {
    meta?.remove();
    return;
  }
  if (!meta) {
    meta = document.createElement("meta");
    meta.name = "giscus:backlink";
    document.head.append(meta);
  }
  meta.content = url;
}

function restoreAddress(hash, savedState) {
  try {
    history.replaceState(savedState, "", urlWithoutGiscus(location.href, hash));
  } catch {}
}

export function stripGiscusParam() {
  if (!hasGiscusParam(location.search)) return;
  restoreAddress(location.hash, history.state);
}

export function clearFeedback() {
  generation++;
  const hadActive = Boolean(active);
  if (active) {
    active.script?.remove();
    active.container?.remove();
    active = null;
  }
  setBacklink("");
  if (hadActive && hasGiscusParam(location.search)) stripGiscusParam();
}

export function updateCommentsTheme(theme) {
  const iframe = active?.container?.querySelector("iframe.giscus-frame");
  iframe?.contentWindow?.postMessage(
    { giscus: { setConfig: { theme: giscusTheme(theme) } } },
    giscusOrigin,
  );
}

// Updates the issue link and return hash when moving between steps of the same project,
// without closing or reloading the project's comments.
export function updateFeedbackTarget({ hash }) {
  if (!active) return;
  const clean = String(hash).replace(/^#/, "");
  active.hash = clean;
  active.fixLink.href = issueUrl({ title: active.title, hash: clean });
  if (active.container) active.container.id = clean;
}

export function mountFeedback(parent, { title, hash, term, backlink = topicUrl(siteUrl, hash) }) {
  clearFeedback();
  const cleanHash = String(hash).replace(/^#/, "");
  setBacklink(backlink);

  const enabled = commentsEnabled();
  const root = document.createElement("div");
  root.className = "topic-feedback";

  const bar = document.createElement("div");
  bar.className = "topic-feedback-bar";

  let commentsBox = null;
  let button = null;
  if (enabled) {
    commentsBox = document.createElement("div");
    commentsBox.className = "topic-feedback-comments";

    button = document.createElement("button");
    button.type = "button";
    button.className = "topic-feedback-open";
    button.textContent = "Like or comment";

    const note = document.createElement("span");
    note.className = "topic-feedback-note";
    note.textContent = "Uses GitHub (account needed)";

    commentsBox.append(button, note);
    bar.append(commentsBox);
  }

  const fixLink = document.createElement("a");
  fixLink.className = "topic-feedback-fix";
  fixLink.href = issueUrl({ title, hash: cleanHash });
  fixLink.target = "_blank";
  fixLink.rel = "noopener";
  fixLink.append("Suggest a fix");
  fixLink.insertAdjacentHTML("beforeend", externalIcon(11));
  bar.append(fixLink);

  root.append(bar);

  let status = null;
  let thread = null;
  if (enabled) {
    status = document.createElement("p");
    status.className = "topic-feedback-status";
    status.setAttribute("role", "status");
    status.setAttribute("aria-live", "polite");

    thread = document.createElement("section");
    thread.className = "topic-feedback-thread";
    thread.tabIndex = -1;
    thread.setAttribute("aria-label", "Comments");
    thread.hidden = true;

    root.append(status, thread);
  }

  parent.append(root);

  const session = {
    root,
    fixLink,
    commentsBox,
    button,
    status,
    thread,
    container: null,
    script: null,
    iframe: null,
    loaded: false,
    title,
    term,
    hash: cleanHash,
  };
  active = session;

  if (enabled) {
    button.addEventListener("click", () => loadComments(session, { moveFocus: true }));
    if (hasGiscusParam(location.search)) loadComments(session, { fromSignIn: true });
  } else if (hasGiscusParam(location.search)) {
    stripGiscusParam();
  }
}

function loadComments(session, { fromSignIn = false, moveFocus = false } = {}) {
  if (session !== active) return;
  const loadId = ++generation;
  const hadParam = fromSignIn || hasGiscusParam(location.search);
  const savedState = history.state;
  const startHash = session.hash;
  const initialLocationHash = location.hash;
  const returnHash = () =>
    session.hash !== startHash ? `#${session.hash}` : initialLocationHash || `#${session.hash}`;

  session.loaded = false;
  session.iframe = null;
  session.script?.remove();
  session.container?.remove();

  session.button.disabled = true;
  session.button.textContent = "Loading comments...";
  session.status.className = "topic-feedback-status";
  session.status.textContent = "Loading comments...";

  const container = document.createElement("div");
  container.className = "giscus";
  container.id = session.hash;
  session.container = container;
  session.thread.hidden = false;
  session.thread.replaceChildren(container);

  const script = document.createElement("script");
  script.src = giscusScriptUrl;
  script.async = true;
  script.crossOrigin = "anonymous";
  const initialTheme = currentTheme();
  for (const [key, value] of Object.entries(
    giscusDataset({ term: session.term, theme: initialTheme }),
  )) {
    script.dataset[key] = value;
  }
  session.script = script;

  script.addEventListener("load", () => {
    if (loadId !== generation || session !== active) {
      // Undo anything a stale script from an earlier topic wrote into the current container.
      if (active?.container) {
        const frame = active.container.querySelector("iframe");
        if (!active.loaded) active.container.replaceChildren();
        else if (frame && frame !== active.iframe) loadComments(active);
      } else {
        container.remove();
      }
      return;
    }

    if (hadParam) restoreAddress(returnHash(), savedState);

    const iframe = container.querySelector("iframe");
    if (!iframe) {
      showError(session, { moveFocus });
      return;
    }

    session.loaded = true;
    session.iframe = iframe;
    session.commentsBox.hidden = true;
    session.status.className = "topic-feedback-status sr";
    session.status.textContent = "Comments loaded.";

    iframe.addEventListener(
      "load",
      () => {
        if (session === active && currentTheme() !== initialTheme) {
          updateCommentsTheme(currentTheme());
        }
      },
      { once: true },
    );

    if (moveFocus) session.thread.focus({ preventScroll: true });
  });

  script.addEventListener("error", () => {
    if (loadId !== generation || session !== active) return;
    if (hadParam) restoreAddress(returnHash(), savedState);
    showError(session, { moveFocus });
  });

  session.thread.append(script);
}

function showError(session, { moveFocus = false } = {}) {
  session.loaded = false;
  session.iframe = null;
  session.script?.remove();
  session.container?.remove();
  session.script = null;
  session.container = null;
  session.thread.hidden = true;
  session.thread.replaceChildren();
  session.commentsBox.hidden = false;
  session.button.disabled = false;
  session.button.textContent = "Try again";
  session.status.className = "topic-feedback-status topic-feedback-error";
  session.status.textContent = "Could not load comments. Check your connection and try again.";
  if (moveFocus) session.button.focus({ preventScroll: true });
}
