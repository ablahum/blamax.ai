type Entry = { r: 'u' | 'b'; t: string; h?: string; l?: string };
type Rule = { q: string[]; a: string };
type Stage = 'business' | 'problem' | 'impact' | 'current' | 'goal';
type StageConfig = { q: string; suggest: string[] };
type Variant = {
  match: string[];
  suggest: Partial<Record<Stage, string[]>>;
};

type Consult = {
  greeting: string;
  skip: string;
  doneHint: string;
  stages: Record<Stage, StageConfig>;
  variants: Variant[];
  closing: string;
  summary: {
    title: string;
    hint: string;
    labels: Record<Stage, string>;
    empty: string;
    sendWa: string;
    restart: string;
    waIntro: string;
  };
};

type Config = {
  webhook: string;
  waNumber: string;
  locale: string;
  consult: Consult;
  rules: Rule[];
  fallback: string;
  fallbackHref: string;
  error: string;
  errorCta: string;
  typing: string;
  open: string;
  close: string;
};

type State = {
  stage: Stage | 'done';
  answers: Partial<Record<Stage, string>>;
  thread: Entry[];
  expiresAt: number;
};

const STAGES: Stage[] = ['business', 'problem', 'impact', 'current', 'goal'];
const STORE_KEY = 'chat-consult-v1';
const TTL = 24 * 60 * 60 * 1000;

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

export function initChat() {
  const configEl = document.getElementById('chat-config');
  const inline = document.querySelector<HTMLElement>('[data-chat="inline"]');
  const float = document.querySelector<HTMLElement>('[data-chat="float"]');
  if (!configEl || !inline || !float) return;

  const config = JSON.parse(configEl.textContent || '{}') as Config;
  if (!config.consult) return;
  const consult = config.consult;

  const roots = [inline, float];
  const msgsOf = (root: HTMLElement) => root.querySelector<HTMLElement>('.chat-msgs')!;
  const fieldOf = (root: HTMLElement) => root.querySelector<HTMLTextAreaElement>('textarea')!;
  const sendOf = (root: HTMLElement) => root.querySelector<HTMLButtonElement>('[data-chat-send]')!;
  const suggestOf = (root: HTMLElement) => root.querySelector<HTMLElement>('.chat-suggest')!;
  const fab = float.querySelector<HTMLButtonElement>('#chat-fab')!;

  let sessionId = '';
  try {
    sessionId = sessionStorage.getItem('chat-session') || crypto.randomUUID();
    sessionStorage.setItem('chat-session', sessionId);
  } catch {
    sessionId = 'anon-' + Math.random().toString(36).slice(2);
  }

  const freshState = (): State => ({
    stage: STAGES[0],
    answers: {},
    thread: [
      { r: 'b', t: consult.greeting },
      { r: 'b', t: consult.stages[STAGES[0]].q },
    ],
    expiresAt: Date.now() + TTL,
  });

  const loadState = (): State | null => {
    try {
      const raw = sessionStorage.getItem(STORE_KEY);
      if (!raw) return null;
      const parsed = JSON.parse(raw) as State;
      if (
        !parsed ||
        typeof parsed.expiresAt !== 'number' ||
        parsed.expiresAt < Date.now() ||
        !Array.isArray(parsed.thread) ||
        !parsed.answers ||
        typeof parsed.answers !== 'object'
      )
        return null;
      if (parsed.stage !== 'done' && !STAGES.includes(parsed.stage)) return null;
      return parsed;
    } catch {
      return null;
    }
  };

  let state: State = loadState() || freshState();
  const save = () => {
    state.expiresAt = Date.now() + TTL;
    try {
      sessionStorage.setItem(STORE_KEY, JSON.stringify(state));
    } catch {
      /* ignore storage errors */
    }
  };

  let busy = false;
  let shown = -1;
  const summaryFresh = new Set<HTMLElement>();

  const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const rules = config.rules.map((r) => ({
    a: r.a,
    rx: new RegExp('(^|[^a-z])(' + r.q.map(escapeRe).join('|') + ')($|[^a-z])', 'i'),
  }));
  const localReply = (msg: string) => rules.find((r) => r.rx.test(msg))?.a || null;
  const isQuestion = (msg: string) =>
    /\?\s*$/.test(msg) ||
    /^(apa|apakah|bagaimana|gimana|berapa|siapa|kapan|di mana|dimana|kenapa|mengapa|bisa|bisakah|what|how|who|when|where|why|can|do|does|is|are)\b/i.test(
      msg.trim(),
    );

  const entryNode = (e: Entry, fresh = false) => {
    const el = document.createElement('div');
    el.className = 'chat-bubble ' + (e.r === 'u' ? 'chat-user' : 'chat-bot') + (fresh ? ' chat-new' : '');
    if (e.h) {
      el.append(e.t + ' ');
      const a = document.createElement('a');
      a.href = e.h;
      a.target = '_blank';
      a.rel = 'noopener';
      a.textContent = e.l || config.errorCta;
      el.append(a);
    } else {
      el.textContent = e.t;
    }
    return el;
  };

  const typingNode = () => {
    const el = document.createElement('div');
    el.className = 'chat-bubble chat-typing';
    el.setAttribute('aria-label', config.typing);
    el.innerHTML = '<i></i><i></i><i></i>';
    return el;
  };

  const summaryText = () => {
    const s = consult.summary;
    const lines = STAGES.map((k) => {
      const value = state.answers[k]?.trim() || s.empty;
      return `${s.labels[k]}: ${value}`;
    }).join('\n');
    return `${s.waIntro}\n\n${lines}`;
  };
  const waHref = () => `https://wa.me/${config.waNumber}?text=${encodeURIComponent(summaryText())}`;

  const summaryNode = (root: HTMLElement) => {
    const s = consult.summary;
    const wrap = document.createElement('div');
    wrap.className = 'chat-summary' + (summaryFresh.has(root) ? '' : ' chat-new');
    summaryFresh.add(root);

    const title = document.createElement('p');
    title.className = 'chat-summary-title';
    title.textContent = s.title;
    wrap.append(title);

    const hint = document.createElement('p');
    hint.className = 'chat-summary-hint';
    hint.textContent = s.hint;
    wrap.append(hint);

    const list = document.createElement('div');
    list.className = 'chat-summary-list';

    const link = document.createElement('a');
    link.className = 'btn btn-primary btn-sm';
    link.target = '_blank';
    link.rel = 'noopener';
    link.href = waHref();
    link.append(s.sendWa + ' ');
    const arrow = document.createElement('span');
    arrow.setAttribute('aria-hidden', 'true');
    arrow.textContent = '→';
    link.append(arrow);
    const updateLink = () => {
      link.href = waHref();
    };

    for (const key of STAGES) {
      const row = document.createElement('div');
      const label = document.createElement('p');
      label.className = 'chat-summary-label';
      label.textContent = s.labels[key];
      const val = document.createElement('div');
      val.className = 'chat-summary-val';
      val.contentEditable = 'plaintext-only';
      if (!val.isContentEditable) val.contentEditable = 'true';
      val.setAttribute('role', 'textbox');
      val.setAttribute('aria-multiline', 'true');
      val.setAttribute('aria-label', s.labels[key]);
      val.textContent = state.answers[key]?.trim() || s.empty;
      val.addEventListener('focus', () => {
        if (val.textContent === s.empty) val.textContent = '';
      });
      val.addEventListener('input', () => {
        const text = val.textContent?.trim() || '';
        if (text) state.answers[key] = text;
        else delete state.answers[key];
        save();
        updateLink();
      });
      val.addEventListener('blur', () => {
        if (!val.textContent?.trim()) val.textContent = s.empty;
      });
      row.append(label, val);
      list.append(row);
    }
    wrap.append(list);

    const actions = document.createElement('div');
    actions.className = 'chat-summary-actions';

    const restart = document.createElement('button');
    restart.type = 'button';
    restart.className = 'btn btn-sm';
    restart.textContent = s.restart;
    restart.addEventListener('click', resetFlow);

    actions.append(restart, link);
    wrap.append(actions);

    return wrap;
  };

  const suggestFor = (stage: Stage): string[] => {
    if (stage === 'business') return consult.stages.business.suggest;
    const business = (state.answers.business || '').toLowerCase();
    if (business) {
      const variant = (consult.variants || []).find((v) => v.match.some((m) => business.includes(m)));
      const custom = variant?.suggest[stage];
      if (custom?.length) return custom;
    }
    return consult.stages[stage].suggest;
  };

  const renderSuggest = () => {
    for (const root of roots) {
      const box = suggestOf(root);
      box.replaceChildren();
      if (busy || state.stage === 'done') continue;
      for (const suggestion of suggestFor(state.stage)) {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'chat-suggest-btn';
        btn.dataset.suggestion = suggestion;
        btn.textContent = suggestion;
        box.append(btn);
      }
      const skip = document.createElement('button');
      skip.type = 'button';
      skip.className = 'chat-suggest-btn chat-skip';
      skip.dataset.skip = 'true';
      skip.textContent = consult.skip;
      box.append(skip);
    }
  };

  const scrollToLatest = (root: HTMLElement) => {
    const msgs = msgsOf(root);
    const toBottom = () => {
      msgs.scrollTop = msgs.scrollHeight;
    };
    toBottom();
    requestAnimationFrame(toBottom);
  };

  const render = () => {
    const prev = shown;
    shown = state.thread.length;
    for (const root of roots) {
      const msgs = msgsOf(root);
      msgs.replaceChildren(...state.thread.map((e, i) => entryNode(e, prev >= 0 && i >= prev)));
      if (busy) msgs.append(typingNode());
      if (state.stage === 'done') msgs.append(summaryNode(root));
      scrollToLatest(root);
    }
    renderSuggest();
  };

  const setBusy = (value: boolean) => {
    busy = value;
    roots.forEach((root) => {
      sendOf(root).disabled = value;
    });
  };

  const advance = () => {
    const idx = STAGES.indexOf(state.stage as Stage);
    if (idx < STAGES.length - 1) {
      state.stage = STAGES[idx + 1];
      state.thread.push({ r: 'b', t: consult.stages[state.stage].q });
    } else {
      state.stage = 'done';
      state.thread.push({ r: 'b', t: consult.closing });
    }
  };

  const faqReply = async (message: string): Promise<Entry> => {
    let reply: string | null = null;
    if (config.webhook) {
      try {
        const res = await fetch(config.webhook, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message, sessionId, locale: config.locale }),
          signal: AbortSignal.timeout(60000),
        });
        const data = await res.json();
        const value = data.reply ?? data.output ?? data.text;
        if (typeof value === 'string' && value.trim()) reply = value;
      } catch {
        return { r: 'b', t: config.error, h: config.fallbackHref, l: config.errorCta };
      }
    }
    if (!reply) reply = localReply(message);
    if (reply) return { r: 'b', t: reply };
    return { r: 'b', t: config.fallback, h: config.fallbackHref, l: config.errorCta };
  };

  const send = async (text: string, field: HTMLTextAreaElement) => {
    const message = text.trim();
    if (!message || busy) return;
    field.value = '';
    autoGrow(field);
    state.thread.push({ r: 'u', t: message });
    setBusy(true);
    render();
    await sleep(320);
    try {
      if (isQuestion(message)) {
        state.thread.push(await faqReply(message));
      } else if (state.stage === 'done') {
        state.thread.push({ r: 'b', t: consult.doneHint });
      } else {
        state.answers[state.stage] = message;
        advance();
      }
      save();
    } finally {
      setBusy(false);
      render();
      const active = document.activeElement;
      if (field.offsetParent && (active === document.body || field.closest('[data-chat]')?.contains(active))) field.focus();
    }
  };

  const skip = async () => {
    if (busy || state.stage === 'done') return;
    state.thread.push({ r: 'u', t: consult.skip });
    setBusy(true);
    render();
    await sleep(220);
    advance();
    save();
    setBusy(false);
    render();
  };

  function resetFlow() {
    if (busy) return;
    state = freshState();
    shown = -1;
    summaryFresh.clear();
    save();
    render();
  }

  function autoGrow(el: HTMLTextAreaElement) {
    el.style.height = 'auto';
    el.style.height = Math.min(el.scrollHeight, 104) + 'px';
  }

  for (const root of roots) {
    root.classList.add('chat-live');
    const form = root.querySelector<HTMLFormElement>('form')!;
    const field = fieldOf(root);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      send(field.value, field);
    });
    field.addEventListener('input', () => autoGrow(field));
    field.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' && !e.shiftKey && !e.isComposing) {
        e.preventDefault();
        send(field.value, field);
      }
    });
    suggestOf(root).addEventListener('click', (e) => {
      const btn = (e.target as HTMLElement).closest<HTMLButtonElement>('button');
      if (!btn) return;
      if (btn.dataset.skip) skip();
      else send(btn.dataset.suggestion || '', field);
    });
  }

  // Floating widget.
  const setOpen = (open: boolean) => {
    float.classList.toggle('chat-open', open);
    fab.setAttribute('aria-expanded', String(open));
    fab.setAttribute('aria-label', open ? config.close : config.open);
    if (open) {
      render();
      fieldOf(float).focus();
    } else fab.focus();
  };
  fab.addEventListener('click', () => setOpen(!float.classList.contains('chat-open')));
  float.querySelector('[data-chat-close]')?.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && float.classList.contains('chat-open')) setOpen(false);
  });
  const popFab = (name: 'chat-attn' | 'chat-nudge') => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    fab.classList.remove(name === 'chat-attn' ? 'chat-nudge' : 'chat-attn');
    fab.classList.remove(name);
    void fab.offsetWidth;
    fab.classList.add(name);
  };
  fab.addEventListener('animationend', (e) => {
    const name = (e as AnimationEvent).animationName;
    if (name === 'fab-pop') fab.classList.remove('chat-attn');
    if (name === 'fab-wiggle') fab.classList.remove('chat-nudge');
  });
  setInterval(() => {
    if (
      matchMedia('(prefers-reduced-motion: reduce)').matches ||
      float.classList.contains('chat-open') ||
      float.classList.contains('chat-hide') ||
      fab.classList.contains('chat-attn') ||
      fab.classList.contains('chat-nudge')
    )
      return;
    popFab('chat-nudge');
  }, 7000);

  const inlineInput = fieldOf(inline);
  const offers = document.getElementById('offers');
  const header = document.querySelector<HTMLElement>('.site-header');
  const desktop = matchMedia('(min-width: 1024px)');
  let placeholder: HTMLDivElement | null = null;
  let following = false;

  const enterFollow = () => {
    if (following) return;
    const rect = inline.getBoundingClientRect();
    placeholder = document.createElement('div');
    // Placeholder only exists on desktop, so let grid stretch size it minus the ml-6 gap.
    placeholder.className = 'chat-placeholder lg:col-span-6 lg:ml-6';
    placeholder.setAttribute('aria-hidden', 'true');
    placeholder.style.height = `${rect.height}px`;
    inline.parentNode?.insertBefore(placeholder, inline);
    // Move out of the isolated .hero stacking context so no later section paints over it.
    inline.classList.remove('enter');
    document.body.append(inline);
    inline.classList.add('chat-follow');
    following = true;
  };

  const exitFollow = () => {
    if (!following) return;
    inline.classList.remove('chat-follow');
    inline.style.left = '';
    inline.style.width = '';
    inline.style.top = '';
    placeholder?.replaceWith(inline);
    placeholder = null;
    following = false;
  };

  const updateFollow = () => {
    if (!desktop.matches) {
      exitFollow();
      return;
    }
    const headerH = header?.offsetHeight || 60;
    const topLimit = headerH + 16;

    if (!following) {
      if (inline.getBoundingClientRect().top > topLimit) return;
      enterFollow();
    } else if (placeholder && placeholder.getBoundingClientRect().top > topLimit) {
      exitFollow();
      return;
    }

    if (!placeholder) return;
    const pr = placeholder.getBoundingClientRect();
    inline.style.left = `${pr.left}px`;
    inline.style.width = `${pr.width}px`;
    let top = topLimit;
    if (offers) {
      const offersBottom = offers.getBoundingClientRect().bottom;
      top = Math.min(topLimit, offersBottom - inline.offsetHeight);
    }
    inline.style.top = `${top}px`;
  };

  let passed = false;
  const checkHero = () => {
    const next = inline.getBoundingClientRect().bottom < 0;
    float.classList.toggle('chat-hide', !next);
    if (next === passed) return;
    passed = next;
    if (!next) return;
    const handoff = document.activeElement === inlineInput && matchMedia('(pointer: fine)').matches;
    if (handoff) {
      const draft = inlineInput.value;
      inlineInput.value = '';
      fieldOf(float).value = draft;
      setOpen(true);
    } else {
      popFab('chat-attn');
    }
  };

  let ticking = false;
  const onViewportChange = () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => {
      ticking = false;
      updateFollow();
      checkHero();
    });
  };
  updateFollow();
  checkHero();
  addEventListener('scroll', onViewportChange, { passive: true });
  addEventListener('resize', onViewportChange, { passive: true });

  render();
}
