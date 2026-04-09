/* ══════════════════════════════════════════
   script.js — For My Pagoli 🌸
   ══════════════════════════════════════════ */

(function () {

    /* ────────────────────────────────────────
       Petal Rain
    ──────────────────────────────────────── */
    const symbols = ['🌸','💕','✨','💖','🌷','💗','🌺','⭐','💞','🌹','🎀'];

    for (let i = 0; i < 30; i++) {
        const el = document.createElement('div');
        el.className = 'petal';
        el.textContent = symbols[Math.floor(Math.random() * symbols.length)];
        el.style.left            = Math.random() * 100 + 'vw';
        el.style.animationDelay  = (Math.random() * 12) + 's';
        el.style.animationDuration = (7 + Math.random() * 9) + 's';
        el.style.fontSize        = (10 + Math.random() * 10) + 'px';
        document.body.appendChild(el);
    }

    /* ────────────────────────────────────────
       Password Gate
    ──────────────────────────────────────── */
    const modal   = document.getElementById('passwordModal');
    const welcome = document.getElementById('welcomeScreen');
    const main    = document.getElementById('mainContent');
    const inp     = document.getElementById('pwInput');
    const btn     = document.getElementById('openBtn');

    function tryOpen() {
        if (inp.value.toLowerCase().trim() === 'hmm hmm') {

            // 1 — fade out modal
            modal.style.opacity = '0';
            setTimeout(() => {
                modal.style.display = 'none';

                // 2 — show welcome screen
                welcome.style.display  = 'flex';
                welcome.style.opacity  = '1';

                // 3 — fade out welcome & show main
                setTimeout(() => {
                    welcome.style.transition = 'opacity 0.9s ease';
                    welcome.style.opacity    = '0';
                    setTimeout(() => {
                        welcome.style.display = 'none';
                        main.style.display    = 'block';
                    }, 900);
                }, 2800);
            }, 600);

        } else {
            // Wrong password feedback
            inp.value = '';
            inp.style.borderColor = '#ff4d6a';
            inp.style.background  = '#fff0f2';
            inp.placeholder = 'try again, my love… 💕';

            setTimeout(() => {
                inp.style.borderColor = '#f4b0c2';
                inp.style.background  = '#fff8fa';
                inp.placeholder       = 'our little secret…';
            }, 1800);
        }
    }

    btn.addEventListener('click', tryOpen);
    inp.addEventListener('keypress', e => {
        if (e.key === 'Enter') tryOpen();
    });

    /* ────────────────────────────────────────
       Tab Switching
    ──────────────────────────────────────── */
    document.querySelectorAll('.tab').forEach(tab => {
        tab.addEventListener('click', function () {
            // deactivate all
            document.querySelectorAll('.tab').forEach(t => t.classList.remove('active'));
            document.querySelectorAll('.tab-content').forEach(c => c.classList.remove('active'));
            // activate clicked
            this.classList.add('active');
            document.getElementById(this.dataset.tab).classList.add('active');
        });
    });

    /* ────────────────────────────────────────
       Love Letter Toggle
    ──────────────────────────────────────── */
    const letter  = document.getElementById('loveLetter');
    const tapHint = document.getElementById('tapHint');

    letter.addEventListener('click', () => {
        letter.classList.toggle('open');
        tapHint.textContent = letter.classList.contains('open')
            ? '👆 tap to close'
            : '👇 tap to open';
    });

})();