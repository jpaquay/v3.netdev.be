import mermaid from 'https://cdn.jsdelivr.net/npm/mermaid@11/dist/mermaid.esm.min.mjs';

const THEMES = ['light', 'dark', 'crt'];
const THEME_LABELS = {
  light: 'Light (Warm Ivory)',
  dark: 'Dark (Midnight SRE)',
  crt: 'CRT (Amber Phosphor)',
};

const safeGet = (key) => {
  try {
    return localStorage.getItem(key);
  } catch {
    return null;
  }
};

const safeSet = (key, val) => {
  try {
    localStorage.setItem(key, val);
  } catch {
    /* noop */
  }
};

const announce = (msg) => {
  const el = document.getElementById('theme-announcer');
  if (el) el.textContent = msg;
};

const initThemeAndMotion = () => {
  const root = document.documentElement;
  const themeBtn = document.getElementById('v3-theme-toggle');
  const motionBtn = document.querySelector('[data-reduce-motion-toggle]');

  const applyTheme = (theme, shouldAnnounce) => {
    const next = THEMES.includes(theme) ? theme : 'light';
    root.dataset.theme = next;
    safeSet('netdev_theme', next);
    if (themeBtn) {
      const label = `Theme: ${THEME_LABELS[next]} (switch)`;
      themeBtn.textContent = next === 'light' ? '☀ Light' : next === 'dark' ? '☾ Dark' : '⌘ CRT';
      themeBtn.setAttribute('aria-label', label);
      themeBtn.setAttribute('title', label);
    }
    if (shouldAnnounce) {
      announce(`Theme changed to ${THEME_LABELS[next]}`);
    }
  };

  const applyMotion = (reduced, shouldAnnounce) => {
    const flag = reduced ? 'true' : 'false';
    root.dataset.reduceMotion = flag;
    safeSet('netdev_reduce_motion', flag);
    if (motionBtn) {
      motionBtn.setAttribute('aria-pressed', flag);
      motionBtn.textContent = reduced ? 'Motion: Reduced' : 'Reduce Motion';
    }
    if (shouldAnnounce) {
      announce(reduced ? 'Reduced motion enabled' : 'Reduced motion disabled');
    }
  };

  const curTheme = THEMES.includes(root.dataset.theme)
    ? root.dataset.theme
    : (safeGet('netdev_theme') || 'light');
  applyTheme(curTheme, false);

  const curMotion =
    root.dataset.reduceMotion === 'true' ||
    safeGet('netdev_reduce_motion') === 'true' ||
    (safeGet('netdev_reduce_motion') === null &&
      Boolean(window.matchMedia?.('(prefers-reduced-motion: reduce)').matches));
  applyMotion(curMotion, false);

  themeBtn?.addEventListener('click', () => {
    const current = THEMES.includes(root.dataset.theme) ? root.dataset.theme : 'light';
    const next = THEMES[(THEMES.indexOf(current) + 1) % THEMES.length];
    applyTheme(next, true);
  });

  motionBtn?.addEventListener('click', () => {
    const next = root.dataset.reduceMotion !== 'true';
    applyMotion(next, true);
  });
};

const getCleanHeadingText = (heading) => {
  if (!heading) return '';
  const clone = heading.cloneNode(true);
  clone.querySelectorAll('.v3-anchor').forEach((node) => node.remove());
  return (clone.textContent || '').trim();
};

const revealDetailsForTarget = (id) => {
  if (!id) return;
  const target = document.getElementById(id);
  if (!target) return;
  let node = target;
  while (node && node.id !== 'content') {
    if (node.tagName === 'DETAILS') {
      node.open = true;
    }
    node = node.parentElement;
  }
  const next = target.nextElementSibling;
  if (next && next.tagName === 'DETAILS') {
    next.open = true;
  }
};

const initTocAndAnchors = () => {
  const headings = Array.from(document.querySelectorAll('#content h2[id], #content h3[id]'));
  const desktopList = document.getElementById('v3-toc-desktop-list');
  const mobileList = document.getElementById('v3-toc-mobile-list');
  const mobileToc = document.getElementById('v3-toc-mobile');

  const items = [];
  for (const h of headings) {
    const text = getCleanHeadingText(h);
    if (!text) continue;
    items.push({ id: h.id, text, level: h.tagName.toLowerCase(), el: h });
  }

  const buildList = (targetList, closeMobileOnClick) => {
    if (!targetList) return;
    targetList.replaceChildren();
    for (const item of items) {
      const li = document.createElement('li');
      li.className = item.level === 'h3' ? 'v3-toc-item v3-toc-h3' : 'v3-toc-item v3-toc-h2';
      const a = document.createElement('a');
      a.href = `#${item.id}`;
      a.textContent = item.text;
      a.dataset.tocTarget = item.id;
      a.addEventListener('click', () => {
        revealDetailsForTarget(item.id);
        if (closeMobileOnClick && mobileToc) {
          mobileToc.open = false;
        }
      });
      li.appendChild(a);
      targetList.appendChild(li);
    }
  };

  buildList(desktopList, false);
  buildList(mobileList, true);

  if (window.location.hash) {
    revealDetailsForTarget(window.location.hash.slice(1));
  }
  window.addEventListener('hashchange', () => {
    if (window.location.hash) {
      revealDetailsForTarget(window.location.hash.slice(1));
    }
  });

  for (const item of items) {
    if (item.el.querySelector('.v3-anchor')) continue;
    const a = document.createElement('a');
    a.className = 'v3-anchor';
    a.href = `#${item.id}`;
    a.setAttribute('aria-label', `Section link: ${item.text}`);
    a.textContent = '#';
    item.el.appendChild(a);
  }

  if (desktopList && items.length && 'IntersectionObserver' in window) {
    const linksById = new Map();
    desktopList.querySelectorAll('a[data-toc-target]').forEach((a) => {
      linksById.set(a.dataset.tocTarget, a);
    });
    let activeId = items[0].id;
    const setActive = (id) => {
      if (!id || !linksById.has(id)) return;
      linksById.forEach((link, key) => {
        link.classList.toggle('is-active', key === id);
      });
    };
    setActive(activeId);

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((e) => e.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible.length) {
          activeId = visible[0].target.id;
          setActive(activeId);
        }
      },
      { rootMargin: '-80px 0px -65% 0px', threshold: 0.05 }
    );
    items.forEach((item) => observer.observe(item.el));
  }
};

const findNearestHeading = (node) => {
  let cur = node;
  while (cur && cur.id !== 'content') {
    let prev = cur.previousElementSibling;
    while (prev) {
      if (/^H[1-4]$/.test(prev.tagName)) {
        return getCleanHeadingText(prev);
      }
      const nested = prev.querySelectorAll('h1, h2, h3, h4');
      if (nested.length) {
        return getCleanHeadingText(nested[nested.length - 1]);
      }
      prev = prev.previousElementSibling;
    }
    cur = cur.parentElement;
  }
  return 'Architecture Topology';
};

const initMermaidDisclosures = async () => {
  const codeBlocks = Array.from(document.querySelectorAll('pre > code.language-mermaid'));
  if (!codeBlocks.length) return;

  mermaid.initialize({ startOnLoad: false, securityLevel: 'strict' });
  const immediateNodes = [];

  for (let idx = 0; idx < codeBlocks.length; idx += 1) {
    const code = codeBlocks[idx];
    const pre = code.parentElement;
    if (!pre) continue;

    const headingTitle = findNearestHeading(pre) || 'Architecture Diagram';
    const details = document.createElement('details');
    details.className = 'v3-mermaid-disclosure';
    details.open = idx === 0;

    const summary = document.createElement('summary');
    summary.className = 'v3-mermaid-summary';
    summary.textContent = `Diagram: ${headingTitle} (Show / Hide)`;

    const body = document.createElement('div');
    body.className = 'v3-mermaid-body';

    const container = document.createElement('div');
    container.className = 'mermaid';
    container.dataset.mermaidPending = 'true';
    container.textContent = code.textContent || '';

    body.appendChild(container);
    details.append(summary, body);
    pre.replaceWith(details);

    if (details.open) {
      immediateNodes.push(container);
    } else {
      details.addEventListener('toggle', async () => {
        if (details.open && container.dataset.mermaidPending === 'true') {
          delete container.dataset.mermaidPending;
          await mermaid.run({ nodes: [container] });
        }
      });
    }
  }

  if (immediateNodes.length) {
    immediateNodes.forEach((n) => delete n.dataset.mermaidPending);
    await mermaid.run({ nodes: immediateNodes });
  }
};

const boot = () => {
  initThemeAndMotion();
  initTocAndAnchors();
  initMermaidDisclosures();
};

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', boot, { once: true });
} else {
  boot();
}
