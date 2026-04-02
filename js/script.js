/* script.js
    Example interactive widget:
    - live clock
    - random quote generator
    - light/dark theme toggle (persisted)

    -- this entire document is for display. Nothing is functional right now.
*/

(() => {
  'use strict';

  const QUOTES = [
     "Simplicity is the soul of efficiency. — Austin Freeman",
     "Code is like humor. When you have to explain it, it’s bad. — Cory House",
     "First, solve the problem. Then, write the code. — John Johnson",
     "Programs must be written for people to read, and only incidentally for machines to execute. — Harold Abelson"
  ];

  // Inject minimal styles
  const css = `
     #example-widget { font-family: system-ui, -apple-system, "Segoe UI", Roboto, Arial; position:fixed; right:20px; bottom:20px;
                             width:280px; box-shadow:0 6px 18px rgba(0,0,0,.12); border-radius:10px; overflow:hidden; z-index:9999; }
     #example-widget.light { background:#fff; color:#111; }
     #example-widget.dark { background:#111; color:#fff; }
     #example-header { display:flex; align-items:center; justify-content:space-between; padding:10px 12px; font-weight:600; }
     #example-body { padding:12px; font-size:14px; line-height:1.3; }
     #example-quote { min-height:48px; margin-bottom:8px; }
     #example-controls { display:flex; gap:8px; }
     .btn { cursor:pointer; border:0; padding:8px 10px; border-radius:6px; background:rgba(0,0,0,0.06); color:inherit; }
     .btn:active { transform:translateY(1px); }
     .dark .btn { background:rgba(255,255,255,0.06); }
     #clock { font-weight:700; }
  `;
  const style = document.createElement('style');
  style.textContent = css;
  document.head.appendChild(style);

  // Build DOM
  const widget = document.createElement('div');
  widget.id = 'example-widget';
  widget.className = localStorage.getItem('exampleWidgetTheme') || 'light';

  widget.innerHTML = `
     <div id="example-header">
        <div>Widget</div>
        <div id="clock">--:--:--</div>
     </div>
     <div id="example-body">
        <div id="example-quote">Click "Quote" to get one.</div>
        <div id="example-controls">
          <button id="quoteBtn" class="btn">Quote</button>
          <button id="themeBtn" class="btn">Toggle Theme</button>
          <button id="closeBtn" class="btn">Close</button>
        </div>
     </div>
  `;
  document.body.appendChild(widget);

  // Elements
  const quoteEl = widget.querySelector('#example-quote');
  const quoteBtn = widget.querySelector('#quoteBtn');
  const themeBtn = widget.querySelector('#themeBtn');
  const closeBtn = widget.querySelector('#closeBtn');
  const clockEl = widget.querySelector('#clock');

  // Clock
  function updateClock() {
     const d = new Date();
     const pad = n => n.toString().padStart(2, '0');
     clockEl.textContent = `${pad(d.getHours())}:${pad(d.getMinutes())}:${pad(d.getSeconds())}`;
  }
  updateClock();
  setInterval(updateClock, 1000);

  // Quote
  quoteBtn.addEventListener('click', () => {
     const q = QUOTES[Math.floor(Math.random() * QUOTES.length)];
     quoteEl.textContent = q;
  });

  // Theme toggle
  themeBtn.addEventListener('click', () => {
     widget.classList.toggle('dark');
     widget.classList.toggle('light');
     const theme = widget.classList.contains('dark') ? 'dark' : 'light';
     localStorage.setItem('exampleWidgetTheme', theme);
  });

  // Close (hides, but can be reopened by reloading the page)
  closeBtn.addEventListener('click', () => {
     widget.style.display = 'none';
  });

  // Make draggable
  (function makeDraggable(el) {
     let dragging = false, startX = 0, startY = 0, origX = 0, origY = 0;
     const header = el.querySelector('#example-header');
     header.style.cursor = 'move';

     function onDown(e) {
        dragging = true;
        startX = e.type === 'touchstart' ? e.touches[0].clientX : e.clientX;
        startY = e.type === 'touchstart' ? e.touches[0].clientY : e.clientY;
        const rect = el.getBoundingClientRect();
        origX = rect.left;
        origY = rect.top;
        document.addEventListener('mousemove', onMove);
        document.addEventListener('mouseup', onUp);
        document.addEventListener('touchmove', onMove, { passive: false });
        document.addEventListener('touchend', onUp);
     }

     function onMove(e) {
        if (!dragging) return;
        e.preventDefault();
        const clientX = e.type === 'touchmove' ? e.touches[0].clientX : e.clientX;
        const clientY = e.type === 'touchmove' ? e.touches[0].clientY : e.clientY;
        const dx = clientX - startX;
        const dy = clientY - startY;
        el.style.right = 'auto';
        el.style.left = Math.max(8, Math.min(window.innerWidth - el.offsetWidth - 8, origX + dx)) + 'px';
        el.style.top = Math.max(8, Math.min(window.innerHeight - el.offsetHeight - 8, origY + dy)) + 'px';
        el.style.position = 'fixed';
     }

     function onUp() {
        dragging = false;
        document.removeEventListener('mousemove', onMove);
        document.removeEventListener('mouseup', onUp);
        document.removeEventListener('touchmove', onMove);
        document.removeEventListener('touchend', onUp);
     }

     header.addEventListener('mousedown', onDown);
     header.addEventListener('touchstart', onDown, { passive: true });
  })(widget);

})();