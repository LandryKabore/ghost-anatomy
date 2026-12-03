// Small interface helpers: stroke icons (filled in from data-icon) and hover tooltips (data-tip),
// styled like a reading workstation rather than a web app.

export const ICONS = {
  camera: '<path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3z"/><circle cx="12" cy="13" r="3"/>',
  figure: '<circle cx="12" cy="4.5" r="1.5"/><path d="M6 8.5 12 10l6-1.5M12 10v4.5M9 21l3-6.5 3 6.5"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/><circle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  ribs: '<path d="M12 3v18M12 6c-3 0-6 1-7.5 3M12 6c3 0 6 1 7.5 3M12 10c-3 0-5.5 1-7 3M12 10c3 0 5.5 1 7 3M12 14c-2.5 0-4.5.8-6 2.5M12 14c2.5 0 4.5.8 6 2.5"/>',
  reset: '<path d="M3 12a9 9 0 1 0 3-6.7L3 8M3 3v5h5"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  fullscreen: '<path d="M8 3H3v5M21 8V3h-5M3 16v5h5M16 21h5v-5"/>',
  exitfull: '<path d="M8 3v3a2 2 0 0 1-2 2H3M21 8h-3a2 2 0 0 1-2-2V3M3 16h3a2 2 0 0 1 2 2v3M16 21v-3a2 2 0 0 1 2-2h3"/>',
  settings: '<path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6"/>',
  download: '<path d="M12 3v12M7 10l5 5 5-5M4 21h16"/>',
  music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>',
};

export const icon = (name) => `<svg class="ic" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${ICONS[name] || ''}</svg>`;

export function hydrateIcons(scope = document) {
  scope.querySelectorAll('i[data-icon]').forEach((n) => { n.outerHTML = icon(n.dataset.icon); });
}

// One tooltip for the page: shown for mouse pointers only, beneath the control, with the
// shortcut in parentheses ("Pose game (G)") set apart as a key.
export function setupTooltips() {
  const tip = document.createElement('div');
  tip.className = 'tip';
  tip.hidden = true;
  document.body.append(tip);
  let timer = 0;
  const hide = () => { clearTimeout(timer); tip.hidden = true; };
  document.addEventListener('pointerover', (e) => {
    const t = e.pointerType === 'mouse' && e.target instanceof Element && e.target.closest('[data-tip]');
    if (!t) return;
    clearTimeout(timer);
    timer = setTimeout(() => {
      const [, text, key] = /^(.*?)(?: \(([^)]+)\))?$/.exec(t.dataset.tip);
      tip.replaceChildren(text);
      if (key) tip.append(Object.assign(document.createElement('kbd'), { textContent: key }));
      tip.hidden = false;
      const r = t.getBoundingClientRect(), w = tip.offsetWidth;
      tip.style.left = `${Math.max(6, Math.min(innerWidth - w - 6, r.left + r.width / 2 - w / 2))}px`;
      tip.style.top = `${r.bottom + 6}px`;
    }, tip.hidden ? 350 : 0);
  });
  document.addEventListener('pointerout', (e) => { if (e.target instanceof Element && e.target.closest('[data-tip]')) hide(); });
  document.addEventListener('pointerdown', hide);
}
