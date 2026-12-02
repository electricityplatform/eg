// ================= هيرو الشاشة الرئيسية بشكل 3S (بيحل محل لوحة الترحيب) =================
// 4 شرائح بتتبدل لوحدها: ترحيب بعلامة 3S، معرض الخدمات، أرقام المنصة، الخدمات.
const HERO_SLIDE_MS = [6500, 8500, 5500, 6000];
const heroStats = { brands: null, parts: null, services: null, loaded: false };
let heroTimer = null;

// ---------- ستايل الهيرو (بيتحقن مرة واحدة، مستقل عن theme.css) ----------
const S3H_CSS = `
.s3h{position:relative;isolation:isolate;overflow:hidden;border-radius:30px;margin:2px 0 14px;padding:18px 16px 34px;color:#0B0B0B;background:radial-gradient(circle at 15% 10%,#6CF0B0,transparent 45%),linear-gradient(135deg,#C8F000,#FFD400);box-shadow:0 18px 36px -22px rgba(255,212,0,.8)}
.s3h:before{content:"";position:absolute;width:220px;height:220px;left:-60px;bottom:-90px;border-radius:50%;background:rgba(255,255,255,.16);z-index:-1}
.s3h:after{content:"";position:absolute;width:120px;height:120px;left:60px;top:-50px;border-radius:50%;background:rgba(255,255,255,.12);z-index:-1}
.s3h-slides{display:grid}
.s3h-slide{grid-area:1/1;min-height:190px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:8px;text-align:center;opacity:0;visibility:hidden;transform:translateY(10px);transition:opacity .45s,transform .45s,visibility 0s .45s}
.s3h-slide.active{opacity:1;visibility:visible;transform:none;transition:opacity .45s,transform .45s}
.s3h-kicker{font-size:.85rem;font-weight:800;opacity:.85}
.s3h-logo{width:84px;height:84px;border-radius:22px;background:#0B0B0B;display:grid;place-items:center;font-size:38px;box-shadow:0 14px 26px -12px rgba(0,0,0,.6)}
.s3h-slide.active .s3h-logo{animation:s3hpop .6s cubic-bezier(.2,.8,.2,1) both}
@keyframes s3hpop{from{transform:scale(.6) rotate(-8deg);opacity:0}to{transform:none;opacity:1}}
.s3h-mk{direction:ltr;position:relative;display:inline-block;font:800 italic 1em/1 Cairo,"Arial Black",sans-serif;padding:.34em .12em .3em}
.s3h-mk b{background:linear-gradient(135deg,#C8F000,#FFD400);-webkit-background-clip:text;background-clip:text;color:transparent}
.s3h-mk u{text-decoration:none;-webkit-text-stroke:.045em #C8F000;color:transparent;margin-left:.05em}
.s3h-mk:before{content:"";position:absolute;top:0;left:50%;width:.9em;height:.16em;margin-left:-.45em;background:radial-gradient(circle,#C8F000 38%,transparent 42%) 0 0/.3em .16em repeat-x}
.s3h-mk:after{content:"";position:absolute;bottom:0;left:50%;width:1.2em;height:.1em;margin-left:-.6em;border-radius:1em;background:linear-gradient(135deg,#C8F000,#FFD400)}
.s3h-brand{font:800 italic 1.9rem/1.1 Cairo,sans-serif;letter-spacing:.14em;direction:ltr}
.s3h-brand u{text-decoration:none;color:transparent;-webkit-text-stroke:1.6px #fff}
.s3h-tag{font-size:.85rem;font-weight:800}
.s3h-cap{font-size:1rem;font-weight:800;margin-bottom:4px}
.s3h-panels{display:grid;grid-template-columns:repeat(4,1fr);gap:8px;width:100%}
.s3h-panel{display:flex;flex-direction:column;align-items:center;gap:5px;padding:10px 4px;border-radius:18px;background:rgba(0,0,0,.12);font-size:.66rem;font-weight:800;line-height:1.3}
.s3h-slide.active .s3h-panel{animation:s3hin .5s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i)*60ms)}
@keyframes s3hin{from{opacity:0;transform:translateY(14px) scale(.94)}to{opacity:1;transform:none}}
.s3h-ico{width:38px;height:38px;border-radius:13px;background:#fff;color:#6F8A00;display:grid;place-items:center;box-shadow:0 6px 14px -8px rgba(0,0,0,.4)}
.s3h-stats{display:grid;grid-template-columns:repeat(3,1fr);gap:8px;width:100%}
.s3h-stat{display:flex;flex-direction:column;align-items:center;gap:2px;padding:14px 4px;border-radius:22px;background:#0B0B0B;color:#fff}
.s3h-stat b{font-size:1.5rem;font-weight:800;color:#C8F000;line-height:1.2}
.s3h-stat span{font-size:.72rem;font-weight:700;opacity:.85}
.s3h-tiles{display:grid;grid-template-columns:1fr 1fr;gap:8px;width:100%}
.s3h-tile{display:flex;align-items:center;gap:9px;padding:10px;border-radius:20px;background:rgba(0,0,0,.12);font-size:.8rem;font-weight:800;text-align:start}
.s3h-slide.active .s3h-tile{animation:s3hin .5s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--d)*70ms)}
.s3h-dots{position:absolute;left:0;right:0;bottom:12px;display:flex;gap:6px;justify-content:center}
.s3h-dot{width:7px;height:7px;padding:0;border:0;border-radius:9px;background:rgba(0,0,0,.3);transition:.3s;cursor:pointer}
.s3h-dot.active{width:22px;background:#111}
@media (prefers-reduced-motion:reduce){.s3h-slide,.s3h-slide *{animation:none!important;transition:none!important}}
`;

function heroInjectStyles() {
    if (typeof document === 'undefined' || document.getElementById('s3-hero-style')) return;
    const s = document.createElement('style');
    s.id = 's3-hero-style';
    s.textContent = S3H_CSS;
    (document.head || document.documentElement).appendChild(s);
}
heroInjectStyles();

function homeHeroHtml() {
    heroInjectStyles();
    const panels = [
        ['camera', 'بحث بالكاميرا'], ['link', 'التوافقات'], ['bell', 'تنبيهات الصيانة'],
        ['store', 'المتاجر'], ['cog', 'محلات الصيانة'], ['bolt', 'جهّز متجرك'],
        ['device', 'الموديلات'], ['tag', 'الماركات']
    ].map(([ic, label], i) => `
        <div class="s3h-panel" style="--i:${i}">
            <span class="s3h-ico">${uiIcon(ic, 'w-5 h-5')}</span>
            <span>${label}</span>
        </div>`).join('');

    const tiles = [
        ['link', 'التوافقات'], ['camera', 'بحث بالكاميرا'], ['bell', 'تنبيهات الصيانة'], ['bolt', 'جهّز متجرك']
    ].map(([ic, label], i) => `
        <div class="s3h-tile" style="--d:${i}">
            <span class="s3h-ico">${uiIcon(ic, 'w-5 h-5')}</span>
            <span>${label}</span>
        </div>`).join('');

    const stats = [['brands', 'ماركة'], ['parts', 'قطعة غيار'], ['services', 'خدمة']].map(([k, label], i) => `
        <div class="s3h-stat hero-stat" data-key="${k}" style="--d:${i}">
            <b class="hero-count">0</b><span>${label}</span>
        </div>`).join('');

    return `
    <section id="homeHero" class="s3h" role="region" aria-roledescription="carousel" aria-label="تعريف بالمنصة">
        <div class="s3h-slides">
            <div class="s3h-slide hero-slide" data-slide="logo">
                <div class="s3h-kicker">أهلاً بك في</div>
                <div class="s3h-logo" aria-hidden="true"><span class="s3h-mk"><b>3</b><u>S</u></span></div>
                <div class="s3h-brand" aria-label="3S">3<u>S</u></div>
                <div class="s3h-tag">منصتك لقطع غيار الهواتف</div>
            </div>

            <div class="s3h-slide hero-slide" data-slide="gallery">
                <div class="s3h-cap">كل ما يحتاجه محلك في مكان واحد</div>
                <div class="s3h-panels" aria-hidden="true">${panels}</div>
            </div>

            <div class="s3h-slide hero-slide" data-slide="stats">
                <div class="s3h-cap">منصة بتكبر كل يوم</div>
                <div class="s3h-stats">${stats}</div>
            </div>

            <div class="s3h-slide hero-slide" data-slide="services">
                <div class="s3h-cap">خدماتنا</div>
                <div class="s3h-tiles">${tiles}</div>
            </div>
        </div>

        <div class="s3h-dots">
            <button type="button" class="s3h-dot hero-dot" aria-label="الشريحة 1"></button>
            <button type="button" class="s3h-dot hero-dot" aria-label="الشريحة 2"></button>
            <button type="button" class="s3h-dot hero-dot" aria-label="الشريحة 3"></button>
            <button type="button" class="s3h-dot hero-dot" aria-label="الشريحة 4"></button>
        </div>
    </section>`;
}

function initHomeHero() {
    const root = document.getElementById('homeHero');
    if (!root) return;
    const slides = Array.from(root.querySelectorAll('.hero-slide'));
    const dots = Array.from(root.querySelectorAll('.hero-dot'));
    let idx = 0;
    let paused = false;
    clearTimeout(heroTimer);

    function schedule() {
        clearTimeout(heroTimer);
        heroTimer = setTimeout(() => {
            if (!document.body.contains(root)) return;
            if (paused) { schedule(); return; }
            show(idx + 1);
        }, HERO_SLIDE_MS[idx] || 6000);
    }

    function show(n) {
        idx = (n + slides.length) % slides.length;
        slides.forEach((s, i) => s.classList.toggle('active', i === idx));
        dots.forEach((d, i) => {
            d.classList.toggle('active', i === idx);
            d.setAttribute('aria-current', i === idx ? 'true' : 'false');
        });
        if (slides[idx].dataset.slide === 'stats') heroAnimateCounts(root);
        schedule();
    }

    dots.forEach((d, i) => d.addEventListener('click', () => show(i)));
    root.addEventListener('mouseenter', () => { paused = true; });
    root.addEventListener('mouseleave', () => { paused = false; });

    let startX = null, startY = null;
    let multi = false;   // إصبعين على الشاشة (زووم): مفيش تبديل شرايح
    root.addEventListener('touchstart', e => {
        if (e.touches.length > 1) { multi = true; startX = startY = null; return; }
        multi = false;
        startX = e.touches[0].clientX; startY = e.touches[0].clientY; paused = true;
    }, { passive: true });
    root.addEventListener('touchend', e => {
        if (e.touches.length > 0) return;   // لسه فيه إصبع على الشاشة
        paused = false;
        if (multi) { multi = false; startX = startY = null; return; }
        if (startX === null) return;
        const dx = e.changedTouches[0].clientX - startX;
        const dy = e.changedTouches[0].clientY - startY;
        startX = startY = null;
        // تبديل الشريحة بس لو الحركة أفقية بوضوح، عشان التمرير لفوق وتحت ميبدلهاش
        if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.5) show(dx < 0 ? idx + 1 : idx - 1);
    }, { passive: true });
    root.addEventListener('touchcancel', () => { paused = false; multi = false; startX = startY = null; }, { passive: true });

    show(0);
    heroLoadStats(root);
}

function heroToArray(d) {
    if (Array.isArray(d)) return d;
    if (typeof d === 'string') {
        try { const p = JSON.parse(d); return Array.isArray(p) ? p : null; } catch (e) { return null; }
    }
    return null;
}

async function heroLoadStats(root) {
    if (heroStats.loaded) { heroAnimateCountsIfActive(root); return; }
    const count = async (fn) => {
        try {
            const { data, error } = await supabaseClient.rpc(fn);
            if (error) return null;
            const arr = heroToArray(data);
            return arr ? arr.length : null;
        } catch (e) { return null; }
    };
    const [brands, parts, services] = await Promise.all([count('get_brands'), count('get_spare_parts'), count('get_partitions')]);
    heroStats.brands = brands; heroStats.parts = parts; heroStats.services = services; heroStats.loaded = true;
    heroAnimateCountsIfActive(document.getElementById('homeHero'));
}

function heroAnimateCountsIfActive(root) {
    if (!root) return;
    const s = root.querySelector('.hero-slide[data-slide="stats"]');
    if (s && s.classList.contains('active')) heroAnimateCounts(root);
}

function heroAnimateCounts(root) {
    root.querySelectorAll('.hero-stat').forEach(el => {
        const out = el.querySelector('.hero-count');
        const val = heroStats[el.dataset.key];
        if (!heroStats.loaded) { out.textContent = '…'; return; }
        if (val === null) { el.style.display = 'none'; return; }
        const t0 = performance.now(), dur = 1200;
        const tick = (now) => {
            const p = Math.min(1, (now - t0) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            out.textContent = Math.round(val * eased).toLocaleString('ar-EG');
            if (p < 1 && document.body.contains(out)) requestAnimationFrame(tick);
        };
        requestAnimationFrame(tick);
    });
}
