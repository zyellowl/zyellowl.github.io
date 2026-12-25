(() => {
  const menu = document.querySelector('.menu');
  const nav = document.getElementById('contents');
  const narrow = matchMedia('(max-width: 900px)');
  function showMenu(open) {
    menu.setAttribute('aria-expanded', String(open));
    menu.textContent = open ? 'Close' : 'Menu';
  }
  menu.hidden = false;
  menu.addEventListener('click', () => showMenu(menu.getAttribute('aria-expanded') === 'false'));
  document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
      showMenu(false);
      menu.focus();
    }
  });
  for (const event of ['click', 'focusin']) {
    document.addEventListener(event, e => {
      if (e.target !== menu && !nav.contains(e.target)) showMenu(false);
    });
  }
  narrow.addEventListener('change', () => showMenu(false));
  window.addEventListener('pageshow', () => showMenu(false));
  document.addEventListener('DOMContentLoaded', () => {
    const toggle = document.querySelector('.theme-toggle');
    if (toggle) nav.querySelector('.edition').append(toggle);
  });

  // The mailto link also works without clipboard access.
  for (const button of document.querySelectorAll('.copy')) {
    const box = button.parentElement;
    const address = box.querySelector('a').textContent;
    button.hidden = !navigator.clipboard;
    let timeout;
    button.addEventListener('click', async () => {
      try {
        await navigator.clipboard.writeText(address);
        box.dataset.feedback = 'Copied ✓';
        button.setAttribute('aria-label', 'Email address copied');
        clearTimeout(timeout);
        timeout = setTimeout(() => {
          delete box.dataset.feedback;
          button.setAttribute('aria-label', 'Copy email address');
        }, 1600);
      } catch {
        const range = document.createRange();
        range.selectNodeContents(box.querySelector('a'));
        const selection = window.getSelection();
        selection.removeAllRanges();
        selection.addRange(range);
      }
    });
  }
  for (const screen of document.querySelectorAll('[data-switch]')) {
    const options = screen.querySelectorAll('.switch button');
    for (const option of options) {
      option.addEventListener('click', () => {
        for (const item of options) {
          item.setAttribute('aria-pressed', String(option === item));
          document.getElementById(item.getAttribute('aria-controls')).hidden = item !== option;
        }
      });
    }
  }

  if ('IntersectionObserver' in window) {
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        entry.target.classList.add('seen');
        observer.unobserve(entry.target);
      }
    }, { threshold: 0.2 });
    for (const panel of document.querySelectorAll('.screen')) observer.observe(panel);
  }

  // Schematic speech envelopes for the two diagrams. No recording is used.
  const bursts = {
    user: [[6, 124], [249, 342]],
    agent: [[115, 249]],
    video: [[96, 296]]
  };
  for (const path of document.querySelectorAll('[data-wave]')) {
    const track = path.dataset.wave;
    let d = '';
    for (const [start, end] of bursts[track]) {
      for (let x = start; x < end; x += 3.4) {
        const u = (x - start) / (end - start);
        const amplitude = Math.abs(Math.sin(x * 2.53) * Math.cos(u * 9) * Math.sin(u * Math.PI));
        const h = (3 + 24 * amplitude).toFixed(1);
        d += 'M' + x.toFixed(1) + ' ' + ((track === 'user' ? 49 : 120) - h) + 'v' + h * 2;
      }
    }
    path.setAttribute('d', d);
  }
})();
