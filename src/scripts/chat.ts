type Entry = { r: 'u' | 'b'; t: string; h?: string; l?: string };
type Rule = { q: string[]; a: string };

type Config = {
  webhook: string;
  locale: string;
  questions: string[];
  answers: string[];
  closer: string;
  rules: Rule[];
  fallback: string;
  fallbackHref: string;
  error: string;
  errorCta: string;
  typing: string;
  open: string;
  close: string;
};

const pick = <T>(list: T[]) => list[Math.floor(Math.random() * list.length)];

export function initChat() {
  const configEl = document.getElementById('chat-config');
  const inline = document.querySelector<HTMLElement>('[data-chat="inline"]');
  const float = document.querySelector<HTMLElement>('[data-chat="float"]');
  if (!configEl || !inline || !float) return;

  const config = JSON.parse(configEl.textContent || '{}') as Config;

  const roots = [inline, float];
  const msgsOf = (root: HTMLElement) => root.querySelector<HTMLElement>('.chat-msgs')!;
  const inputOf = (root: HTMLElement) => root.querySelector<HTMLInputElement>('input[type="text"]')!;
  const sendOf = (root: HTMLElement) => root.querySelector<HTMLButtonElement>('[data-chat-send]')!;
  const fab = float.querySelector<HTMLButtonElement>('#chat-fab')!;

  let sessionId = '';
  try {
    sessionId = sessionStorage.getItem('chat-session') || crypto.randomUUID();
    sessionStorage.setItem('chat-session', sessionId);
  } catch {
    sessionId = 'anon-' + Math.random().toString(36).slice(2);
  }

  const thread: Entry[] = [
    { r: 'u', t: pick(config.questions) },
    { r: 'b', t: pick(config.answers) },
    { r: 'b', t: config.closer },
  ];
  let busy = false;
  let shown = -1;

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

  const render = () => {
    const prev = shown;
    shown = thread.length;
    for (const root of roots) {
      const msgs = msgsOf(root);
      msgs.replaceChildren(...thread.map((e, i) => entryNode(e, prev >= 0 && i >= prev)));
      if (busy) msgs.append(typingNode());
      msgs.scrollTop = msgs.scrollHeight;
    }
  };

  const markLive = () => roots.forEach((root) => root.classList.add('chat-live'));

  const escapeRe = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
  const rules = config.rules.map((r) => ({
    a: r.a,
    rx: new RegExp('(^|[^a-z])(' + r.q.map(escapeRe).join('|') + ')($|[^a-z])', 'i'),
  }));
  const localReply = (msg: string) => rules.find((r) => r.rx.test(msg))?.a || null;

  const send = async (text: string, input: HTMLInputElement) => {
    const message = text.trim();
    if (!message || busy) return;
    input.value = '';
    markLive();
    thread.push({ r: 'u', t: message });
    busy = true;
    roots.forEach((root) => (sendOf(root).disabled = true));
    render();

    try {
      let reply: string | null = null;
      if (config.webhook) {
        const res = await fetch(config.webhook, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message, sessionId, locale: config.locale }),
          signal: AbortSignal.timeout(60000),
        });
        const data = await res.json();
        const value = data.reply ?? data.output ?? data.text;
        if (typeof value === 'string' && value.trim()) reply = value;
      } else {
        reply = localReply(message);
      }
      if (reply) thread.push({ r: 'b', t: reply });
      else thread.push({ r: 'b', t: config.fallback, h: config.fallbackHref, l: config.errorCta });
    } catch {
      thread.push({ r: 'b', t: config.error, h: config.fallbackHref, l: config.errorCta });
    } finally {
      busy = false;
      roots.forEach((root) => (sendOf(root).disabled = false));
      render();
      input.focus();
    }
  };

  for (const root of roots) {
    const form = root.querySelector<HTMLFormElement>('form')!;
    const input = inputOf(root);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      send(input.value, input);
    });
    root.querySelectorAll<HTMLButtonElement>('[data-suggestion]').forEach((btn) => {
      btn.addEventListener('click', () => send(btn.dataset.suggestion || '', input));
    });
  }

  // Drag the inline card by its header, clamped to the viewport.
  if (inline) {
    const handle = inline.querySelector('header')!;
    let dx = 0;
    let dy = 0;
    let drag: { id: number; x: number; y: number; dx: number; dy: number; minX: number; maxX: number; minY: number; maxY: number } | null = null;
    handle.addEventListener('pointerdown', (e) => {
      if (e.pointerType === 'mouse' && e.button !== 0) return;
      e.preventDefault();
      const r = inline.getBoundingClientRect();
      drag = {
        id: e.pointerId,
        x: e.clientX,
        y: e.clientY,
        dx,
        dy,
        minX: dx - r.left,
        maxX: dx + innerWidth - r.right,
        minY: dy - r.top,
        maxY: dy + innerHeight - r.bottom,
      };
      handle.setPointerCapture(e.pointerId);
      inline.classList.add('dragging');
    });
    handle.addEventListener('pointermove', (e) => {
      if (!drag || e.pointerId !== drag.id) return;
      dx = Math.min(drag.maxX, Math.max(drag.minX, drag.dx + e.clientX - drag.x));
      dy = Math.min(drag.maxY, Math.max(drag.minY, drag.dy + e.clientY - drag.y));
      inline.style.transform = `translate(${dx}px, ${dy}px)`;
    });
    const end = (e: PointerEvent) => {
      if (!drag || e.pointerId !== drag.id) return;
      drag = null;
      inline.classList.remove('dragging');
    };
    handle.addEventListener('pointerup', end);
    handle.addEventListener('pointercancel', end);
    handle.addEventListener('lostpointercapture', end);
  }

  // Floating widget.
  const setOpen = (open: boolean) => {
    float.classList.toggle('chat-open', open);
    fab.setAttribute('aria-expanded', String(open));
    fab.setAttribute('aria-label', open ? config.close : config.open);
    if (open) {
      render();
      inputOf(float).focus();
    } else fab.focus();
  };
  fab.addEventListener('click', () => setOpen(!float.classList.contains('chat-open')));
  float.querySelector('[data-chat-close]')?.addEventListener('click', () => setOpen(false));
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && float.classList.contains('chat-open')) setOpen(false);
  });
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
      fab.classList.contains('chat-attn')
    )
      return;
    fab.classList.remove('chat-nudge');
    void fab.offsetWidth;
    fab.classList.add('chat-nudge');
  }, 7000);

  const inlineInput = inputOf(inline);
  let passed = false;
  const checkHero = () => {
    const next = inline.getBoundingClientRect().bottom < 0;
    float.classList.toggle('chat-hide', !next);
    if (next === passed) return;
    passed = next;
    if (!next) return;
    const handoff =
      document.activeElement === inlineInput && matchMedia('(pointer: fine)').matches;
    if (handoff) {
      const draft = inlineInput.value;
      inlineInput.value = '';
      inputOf(float).value = draft;
      setOpen(true);
    } else {
      fab.classList.remove('chat-attn');
      void fab.offsetWidth;
      fab.classList.add('chat-attn');
    }
  };
  checkHero();
  addEventListener('scroll', checkHero, { passive: true });
  addEventListener('resize', checkHero, { passive: true });

  render();
}
