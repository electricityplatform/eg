// ================= ستايل 3S للهيدر والبحث والشريط السفلي (بيتحقن مرة واحدة) =================
// الكلاسات الأصلية (app-topbar / app-search-bar / bottom-nav / bottom-nav-item) محفوظة لأن كود التمرير والتنقل بيعتمد عليها.
const S3L_CSS = `
:root{--s3-g:#C8F000;--s3-y:#FFD400;--s3-grad:linear-gradient(135deg,#C8F000,#FFD400);--s3-on:#0B0B0B;--s3-ink:#111111;--s3-sub:#6B6B60;--s3-line:#E8E8E0;--s3-card:#F7F7F2;--s3-t:#6F8A00;--s3-soft:#F6FADB;--s3-fld:#FFFFFF;--s3-bar:rgba(255,255,255,.97);--s3-pad:16px}
@media (min-width:640px){:root{--s3-pad:24px}}
html.dk,html.dark,html[data-theme="dark"],html[data-theme="night"],html[data-theme="dim"],html[data-theme="electricity-dark"]{--s3-ink:#F5F5F5;--s3-sub:#9A9A9A;--s3-line:#2A2A2A;--s3-card:#161616;--s3-t:#C8F000;--s3-soft:#26260F;--s3-fld:#1E1E1E;--s3-bar:rgba(18,18,18,.97)}
/* ---- أبعاد الموقع زي 3S: عمود أقصاه 520px في النص ---- */
@media (min-width:600px){html body main{max-width:520px;margin-inline:auto}}
/* ---- الهيدر (نفس عناصر الهيدر الأصلية، الشكل بالـ CSS بس) ---- */
#appContainer .app-topbar.s3-top{background:transparent;border:0;box-shadow:none;padding:calc(4px + env(safe-area-inset-top,0px)) 0 10px;min-height:0}
#appContainer .app-topbar.s3-top .navbar{position:relative;min-height:42px;justify-content:center}
#appContainer .app-topbar.s3-top .topbar-brand{display:none}
#appContainer .app-topbar.s3-top .brand-chip{position:relative;width:auto;min-width:58px;height:38px;padding:0 10px;border:0;border-radius:12px;background:#0B0B0B;display:grid;place-items:center;box-shadow:0 10px 20px -12px rgba(0,0,0,.7)}
#appContainer .app-topbar.s3-top .brand-chip img,#appContainer .app-topbar.s3-top .brand-chip .logo-img{display:none}
#appContainer .app-topbar.s3-top .brand-chip:before{content:"3S";direction:ltr;font:800 italic 19px/1 Cairo,"Arial Black",sans-serif;background:var(--s3-grad);-webkit-background-clip:text;background-clip:text;color:transparent}
.s3-tg{position:absolute;left:0;top:50%;transform:translateY(-50%);width:38px;height:38px;border-radius:12px;border:1px solid var(--s3-line);background:var(--s3-card);color:var(--s3-ink);display:grid;place-items:center;cursor:pointer}
.s3-tg svg{width:19px;height:19px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
.s3-tg .sn{display:none}html.dark .s3-tg .mn,html.dk .s3-tg .mn{display:none}html.dark .s3-tg .sn,html.dk .s3-tg .sn{display:block}
.s3-dl{position:absolute;left:46px;top:50%;transform:translateY(-50%);height:38px;padding:0 12px;border-radius:12px;background:var(--s3-grad);color:#0B0B0B;display:flex;align-items:center;gap:6px;font:800 .74rem Cairo,sans-serif;text-decoration:none;white-space:nowrap;box-shadow:0 10px 20px -12px rgba(255,212,0,.8)}
.s3-dl svg{width:17px;height:17px;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.s3-dl:active{transform:translateY(-50%) scale(.96)}
@media (display-mode:standalone){.s3-dl{display:none}}
/* ---- شريط البحث (نفس صندوق 3S) ---- */
/* --s3-bleed: قد إيه من الشريط يطلع برّه حواف الشاشة (0 = الحواف البيضاوية كاملة، رقم أكبر = بيختفي منها أكتر) */
.app-search-bar.s3-search{display:flex;align-items:center;gap:10px;padding:4px 0 10px;margin-inline:calc(14px - var(--s3-pad))}
.app-search-bar .s3-sbox{flex:1;min-width:0;display:flex;align-items:center;gap:10px;height:40px;min-height:40px;padding:0 16px;border-radius:9999px!important;border:1px solid var(--s3-line);background:color-mix(in srgb,var(--s3-bar) 55%,transparent);-webkit-backdrop-filter:blur(10px);backdrop-filter:blur(10px);color:var(--s3-sub);box-shadow:0 8px 20px -12px rgba(0,0,0,.35);outline:0;overflow:hidden}
.app-search-bar .s3-sbox:focus-within{border-color:var(--s3-g);outline:0;box-shadow:0 0 0 3px rgba(200,240,0,.28),0 18px 40px -12px rgba(0,0,0,.4)}
.app-search-bar .s3-sbox svg{width:21px;height:21px;flex:none;opacity:1;color:var(--s3-sub)}
.app-search-bar .s3-sbox input{flex:1;min-width:0;width:auto;height:auto;border:0;outline:0;background:none;font:600 .95rem Cairo,Amiri,sans-serif;color:var(--s3-ink);padding:0}
.app-search-bar .s3-mic.btn{width:54px;height:46px;min-height:46px;padding:0;flex:none;border:0;border-radius:17px;background:var(--s3-grad);color:#0B0B0B;display:grid;place-items:center;box-shadow:0 12px 22px -10px rgba(255,212,0,.7)}
.app-search-bar .s3-mic.btn:active{transform:scale(.96)}
.s3-sres{margin:-4px 0 12px;border:1px solid var(--s3-line);background:var(--s3-bar);border-radius:24px;overflow:hidden;box-shadow:0 18px 40px -12px rgba(0,0,0,.4)}
.s3-sres[hidden]{display:none}
.s3-sres button{display:flex;align-items:center;gap:10px;width:100%;padding:11px 14px;border:0;border-bottom:1px solid var(--s3-line);background:none;color:var(--s3-ink);text-align:start;cursor:pointer;font-weight:700;font-size:.9rem}
.s3-sres button:last-child{border-bottom:0}.s3-sres button:active{background:var(--s3-soft)}
.s3-sres .s3-sb{flex:none;font-size:.64rem;font-weight:800;padding:2px 9px;border-radius:20px;background:var(--s3-grad);color:#0B0B0B}
.s3-sres .s3-st{flex:1;min-width:0}
.s3-sres .s3-sn{padding:14px;text-align:center;color:var(--s3-sub);font-size:.82rem}
.app-search-bar .s3-mic.btn.listening{animation:s3mic 1s ease-in-out infinite}
@keyframes s3mic{0%,100%{box-shadow:0 0 0 0 rgba(255,212,0,.7)}50%{box-shadow:0 0 0 10px rgba(255,212,0,0)}}
.s3-scroll.home-scroll{margin-inline:calc(-1 * var(--s3-pad));padding-inline:var(--s3-pad);overflow-x:hidden}
/* ---- الشريط السفلي (نفس شريط 3S العائم + زر البحث المرتفع في النص) ---- */
html body nav.bottom-nav{position:relative;z-index:30;align-self:center;width:min(calc(100% - 28px),492px);margin:0 0 calc(12px + env(safe-area-inset-bottom,0px));padding:5px 4px;border-radius:26px;background:rgba(255,255,255,.97);border:1px solid var(--s3-line);box-shadow:0 18px 40px -12px rgba(0,0,0,.4);display:grid;grid-template-columns:1fr 1fr 64px 1fr 1fr;align-items:center;justify-items:center}
html.dark body nav.bottom-nav,html.dk body nav.bottom-nav,html[data-theme="electricity-dark"] body nav.bottom-nav{background:rgba(18,18,18,.97)}
html body nav.bottom-nav .bottom-nav-item{display:grid;justify-items:center;align-content:center;gap:1px;min-width:52px;padding:5px 10px;border:0;border-radius:18px;background:transparent;color:var(--s3-sub);font-weight:700;cursor:pointer;transition:.2s}
html body nav.bottom-nav .bottom-nav-label{font-size:.62rem;font-weight:700;line-height:1.3;color:inherit}
html body nav.bottom-nav .bottom-nav-item.active,html body nav.bottom-nav .bottom-nav-item.is-active,html body nav.bottom-nav .bottom-nav-item.on,html body nav.bottom-nav .bottom-nav-item[aria-current="page"]{color:var(--s3-t);background:var(--s3-soft)}
html body nav.bottom-nav .bottom-nav-item:active{transform:scale(.95)}
html body nav.bottom-nav .s3-mid{position:relative;flex:none;width:48px;height:48px;border-radius:18px;margin-top:-24px;padding:0;border:4px solid #fff;border-color:oklch(var(--b1));background:#0B0B0B;color:#fff;display:grid;place-items:center;box-shadow:0 14px 24px -8px rgba(0,0,0,.55),inset 0 0 0 2px #C8F000;cursor:pointer;-webkit-tap-highlight-color:transparent;transition:transform .18s}
html body nav.bottom-nav .s3-mid svg{width:24px;height:24px;color:#fff;transition:transform .2s}
html body nav.bottom-nav .s3-mid:before,html body nav.bottom-nav .s3-mid:after{content:"";position:absolute;inset:-2px;border-radius:20px;border:2px solid #C8F000;opacity:0;pointer-events:none}
html body nav.bottom-nav .s3-mid:active{transform:scale(.9)}
html body nav.bottom-nav .s3-mid.pressed{animation:s3pop .55s cubic-bezier(.2,.9,.3,1.4)}
html body nav.bottom-nav .s3-mid.pressed:before{animation:s3ring .6s ease-out}
html body nav.bottom-nav .s3-mid.listening{box-shadow:0 14px 24px -8px rgba(0,0,0,.55),inset 0 0 0 2px #FFD400}
html body nav.bottom-nav .s3-mid.listening:before{animation:s3ring 1.4s ease-out infinite}
html body nav.bottom-nav .s3-mid.listening:after{animation:s3ring 1.4s ease-out .7s infinite}
html body nav.bottom-nav .s3-mid.listening svg{animation:s3wave .9s ease-in-out infinite}
@keyframes s3pop{0%{transform:scale(.82)}55%{transform:scale(1.12)}100%{transform:scale(1)}}
@keyframes s3ring{0%{transform:scale(1);opacity:.75}100%{transform:scale(1.9);opacity:0}}
@keyframes s3wave{0%,100%{transform:scale(1)}50%{transform:scale(1.2)}}
@media (prefers-reduced-motion:reduce){html body nav.bottom-nav .s3-mid,html body nav.bottom-nav .s3-mid *,html body nav.bottom-nav .s3-mid:before,html body nav.bottom-nav .s3-mid:after{animation:none!important;transition:none!important}}
/* ---- عناوين وشاشة الحساب ---- */
.s3-hd{display:flex;align-items:center;justify-content:space-between;margin:2px 4px 12px}
.s3-title{font-size:1.02rem;font-weight:800;color:var(--s3-ink);line-height:1.4}
.s3-acct{width:100%;border-radius:28px;padding:20px 16px;background:radial-gradient(circle at 15% 10%,#6CF0B0,transparent 45%),linear-gradient(135deg,#C8F000,#FFD400);color:#0B0B0B;display:flex;flex-direction:column;align-items:center;gap:10px;position:relative;overflow:hidden;box-shadow:0 18px 36px -22px rgba(255,212,0,.8)}
.s3-acct:before{content:"";position:absolute;width:200px;height:200px;left:-60px;bottom:-90px;border-radius:50%;background:rgba(255,255,255,.16)}
.s3-acct>*{position:relative}
.s3-acct .acct-name{color:#0B0B0B;font-weight:800}
.s3-acct .acct-meta{color:rgba(0,0,0,.7)}
`;

function layoutInjectStyles() {
    if (typeof document === 'undefined' || document.getElementById('s3-layout-style')) return;
    const s = document.createElement('style');
    s.id = 's3-layout-style';
    s.textContent = S3L_CSS;
    (document.head || document.documentElement).appendChild(s);
}
layoutInjectStyles();

// تبديل الوضع الداكن (نفس نظام index.html: كلاس dark على html + مفتاح theme في localStorage)
function s3ToggleTheme() {
    const root = document.documentElement;
    const dark = !root.classList.contains('dark');
    root.classList.toggle('dark', dark);
    try { localStorage.setItem('theme', dark ? 'dark' : 'light'); } catch (e) {}
}

// ================= الهيدر العلوي بشكل 3S =================
// showSearch: يظهر البحث (كتابة / صوت / كاميرا) فقط داخل رحلة "شراء قطع الغيار"
function getHeaderTemplate(showSearch = false) {
    layoutInjectStyles();
    const headerHtml = `
        <header class="app-topbar s3-top flex-shrink-0${showSearch ? ' has-search' : ''}">
            <div class="navbar min-h-0 p-0 gap-3">
                <div class="flex flex-1 min-w-0 items-center justify-center gap-2.5 topbar-center">
                    <span class="topbar-brand">3S</span>
                    <span class="brand-chip">${logoImg()}</span>
                </div>
                <button type="button" class="s3-tg" onclick="s3ToggleTheme()" aria-label="تبديل الوضع الداكن">
                    <svg class="mn" viewBox="0 0 24 24" aria-hidden="true"><path d="M20 14.5A8 8 0 0 1 9.5 4 8 8 0 1 0 20 14.5z"/></svg>
                    <svg class="sn" viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5 19 19M5 19l1.5-1.5M17.5 6.5 19 5"/></svg>
                      </button>
                <a class="s3-dl" href="3S.apk" download="3S.apk" aria-label="تحميل التطبيق">
                    <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3v12M7 10l5 5 5-5M5 20h14"/></svg>
                    <span>حمّل التطبيق</span>
                </a>
            </div>
        </header>         
    `;
    // showSearch === true: البحث شريط منفصل تحت الهيدر (بيفضل ثابت فوق وانت بتنزل)
    // showSearch === 'home': الهيدر بس (والبحث بيتحط في الرئيسية تحت مجسم التليفون)
    renderBottomNav();   // الشريط السفلي (الرئيسية / القائمة / الأصدقاء / حسابي)
    return showSearch === true ? headerHtml + getSearchBarHtml() : headerHtml;
}

// ================= شريط البحث (كتابة / صوت) =================
function getSearchBarHtml() {
    layoutInjectStyles();
    return `
            <div class="search-sentinel" aria-hidden="true"></div>
            <div class="app-search-bar s3-search">
                <label class="input input-bordered flex items-center gap-2 flex-1 min-w-0 bg-base-100 s3-sbox">
                    ${uiIcon('search', 'w-5 h-5')}
                    <input type="text" class="grow w-0 min-w-0" placeholder="ابحث عن قطعة أو موديل" aria-label="ابحث" autocomplete="off" oninput="s3SearchInput(this.value)">
                </label>
            </div>
            <div id="s3SearchResults" class="s3-sres" hidden></div>
    `;
}


// ================= البحث (كتابة / صوت): ماركات وقطع غيار =================
// بيستعمل نفس دوال الموقع الحالية (get_brands / get_spare_parts) من غير أي تعديل في قاعدة البيانات.
function s3Norm(t) {
    return s3Plus(t || '')
        .replace(/[٠-٩]/g, d => String(d.charCodeAt(0) - 1632))
        .replace(/[۰-۹]/g, d => String(d.charCodeAt(0) - 1776))
        .replace(/[\u064B-\u0652\u0640]/g, '')
        .replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/ؤ/g, 'و').replace(/ئ/g, 'ي')
        .replace(/\s+/g, ' ').trim();
}

// مسافة التعديل بين كلمتين (حرف زيادة/ناقص/غلط، أو حرفين متبدّلين = تعديل واحد)
function s3Dist(a, b) {
    const m = a.length, n = b.length;
    if (!m) return n;
    if (!n) return m;
    const d = [];
    for (let i = 0; i <= m; i++) d[i] = [i];
    for (let j = 0; j <= n; j++) d[0][j] = j;
    for (let i = 1; i <= m; i++) {
        for (let j = 1; j <= n; j++) {
            const c = a[i - 1] === b[j - 1] ? 0 : 1;
            d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + c);
            if (i > 1 && j > 1 && a[i - 1] === b[j - 2] && a[i - 2] === b[j - 1]) d[i][j] = Math.min(d[i][j], d[i - 2][j - 2] + 1);
        }
    }
    return d[m][n];
}

async function s3LoadSearchData() {
    if (window.__s3Data) return window.__s3Data;
    const toArr = d => {
        if (Array.isArray(d)) return d;
        if (typeof d === 'string') { try { const p = JSON.parse(d); return Array.isArray(p) ? p : []; } catch (e) { return []; } }
        return [];
    };
    const [b, p] = await Promise.all([supabaseClient.rpc('get_brands'), supabaseClient.rpc('get_spare_parts')]);
    window.__s3Data = { brands: toArr(b && b.data).map(String), parts: toArr(p && p.data).map(String) };
    return window.__s3Data;
}

async function s3SearchInput(q) {
    // "ال سي دي" و "l c d" = lcd
    const nq = s3Norm(q).replace(/(^| )(ال ?سي ?دي|l c d)(?= |$)/g, '$1lcd');
    let box = document.getElementById('s3SearchResults');
    if (!box) return;
    if (!nq) { box.hidden = true; box.innerHTML = ''; return; }
    let data;
    try { data = await s3LoadSearchData(); } catch (e) { console.error('Search data error:', e); return; }
    // الشاشة أو النص ممكن يكونوا اتغيّروا أثناء الجلب
    box = document.getElementById('s3SearchResults');
    const cur = document.querySelector('#appContainer .app-search-bar input');
    if (!box || (cur && cur.value !== q)) return;

    // كلمات شائعة بالعربي بتقابل الاسم الإنجليزي (بعد التطبيع)
    const syn = { 'سامسونج': 'samsung', 'سامسونغ': 'samsung', 'ايفون': 'iphone', 'ابل': 'apple', 'شاومي': 'xiaomi', 'هواوي': 'huawei',
        'اوبو': 'oppo', 'ريلمي': 'realme', 'فيفو': 'vivo', 'نوكيا': 'nokia', 'انفينكس': 'infinix', 'تكنو': 'tecno',
        'شاشه': 'screen', 'بطاريه': 'battery', 'كاميرا': 'camera', 'سماعه': 'speaker', 'شاحن': 'charger' };
    const synKeys = Object.keys(syn).map(k => [s3Norm(k), syn[k]]);
    // الغلطات المسموحة: كلمة قصيرة (3-5 حروف) غلطة واحدة، والأطول غلطتين
    const thr = n => n <= 2 ? 0 : (n <= 5 ? 1 : 2);
    const toks = nq.split(' ').filter(Boolean);
    // بدائل كل كلمة: هي نفسها + اسمها الإنجليزي لو كلمة شائعة (حتى لو متكتبة غلط)
    const alts = toks.map(t => {
        const a = [t];
        // في الصيانة LCD معناها شاشة (سواء اسم القطعة متسجل عربي أو إنجليزي)
        if (t === 'lcd') return a.concat('screen', s3Norm('شاشة'));
        for (const [k, v] of synKeys) {
            if (k === t || (t.length >= 3 && s3Dist(t, k) <= thr(k.length))) { a.push(v); break; }
        }
        return a;
    });
    const wordsOf = item => s3Norm(item).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
    const tokScore = (t, ws) => {
        let best = Infinity;
        const th = thr(t.length);
        for (const w of ws) {
            if (w.includes(t)) return 0;                                    // مطابقة تامة أو جزء من الكلمة
            if (th > 0) {
                const d = Math.min(s3Dist(t, w), s3Dist(t, w.slice(0, t.length)));   // كلمة كاملة أو بداية كلمة بغلطة
                if (d <= th && d < best) best = d;
            }
        }
        return best;
    };
    const scoreItem = item => {
        const ws = wordsOf(item);
        let total = 0;
        for (const a of alts) {
            let b = Infinity;
            for (const t of a) b = Math.min(b, tokScore(t, ws));
            if (b === Infinity) return Infinity;
            total += b;
        }
        return total;
    };
    const rank = (arr, kind) => arr.map((x, i) => ({ kind, x, i, sc: scoreItem(x) })).filter(o => o.sc !== Infinity);
    const all = rank(data.brands, 'brand').concat(rank(data.parts, 'part'))
        .sort((p, q) => p.sc - q.sc || (p.kind === q.kind ? p.i - q.i : (p.kind === 'brand' ? -1 : 1)))
        .slice(0, 8);
    let list = all;
    let nearMode = false;
    if (!list.length) {
        // مفيش تطابق (ولا حتى بغلطة): نجيب أقرب الأسماء شبهًا بكلامك
        const simTok = (t, ws) => {
            let best = 0;
            for (const w of ws) {
                let cp = 0;
                while (cp < t.length && cp < w.length && t[cp] === w[cp]) cp++;   // الحروف المتطابقة من أول الكلمة
                const full = 1 - s3Dist(t, w) / Math.max(t.length, w.length) + cp * 0.03;
                const pre = w.length > t.length ? (1 - s3Dist(t, w.slice(0, t.length)) / t.length) * 0.95 : 0;
                best = Math.max(best, Math.min(1, full), pre);
            }
            return Math.max(0, best);
        };
        const near = (arr, kind) => arr.map((x, i) => {
            const ws = wordsOf(x);
            let tot = 0;
            for (const a of alts) { let b = 0; for (const t of a) b = Math.max(b, simTok(t, ws)); tot += b; }
            return { kind, x, i, sim: tot / alts.length };
        });
        list = near(data.brands, 'brand').concat(near(data.parts, 'part'))
            .filter(o => o.sim >= 0.2)
            .sort((p, q) => q.sim - p.sim)
            .slice(0, 3);
        nearMode = list.length > 0;
    }
    const res = list.map(o => [o.kind, o.x]);
    const fuzzyOnly = !nearMode && list.length > 0 && list.every(o => o.sc > 0);
    window.__s3Res = res;
    const label = x => (typeof bilingualLabelHtml === 'function') ? bilingualLabelHtml(x) : escapeHtmlValue(x);
    box.hidden = false;
    const noteTxt = nearMode ? 'مفيش تطابق تام، دي أقرب النتائج لكلامك:' : (fuzzyOnly ? 'نتائج قريبة من كلامك…' : '');
    const note = noteTxt ? '<div class="s3-sn" style="padding:8px 14px 2px;font-size:.72rem;text-align:start">' + noteTxt + '</div>' : '';
    box.innerHTML = res.length
        ? note + res.map((r, i) => `<button type="button" onclick="s3PickSearch(${i})"><span class="s3-sb">${r[0] === 'brand' ? 'ماركة' : 'قطعة'}</span><span class="s3-st" dir="auto">${label(r[1])}</span></button>`).join('')
        : '<div class="s3-sn">لا توجد نتائج مطابقة. جرّب اسم الماركة أو القطعة.</div>';
}

function s3PickSearch(i) {
    const r = (window.__s3Res || [])[i];
    if (!r) return;
    if (r[0] === 'brand' && typeof renderModelsScreen === 'function') renderModelsScreen(r[1]);
    else if (r[0] === 'part' && typeof selectFlowPart === 'function') selectFlowPart(r[1]);
}

// البحث الصوتي: بيستخدم SpeechRecognition بتاع المتصفح (عربي مصري) وبيكتب الكلام في خانة البحث
function s3VoiceSearch() {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    if (!SR) { alert('البحث الصوتي غير مدعوم في هذا المتصفح. جرّب Chrome.'); return; }
    if (window.isSecureContext === false) { alert('البحث الصوتي يحتاج اتصال آمن (HTTPS).'); return; }
    const inp = document.querySelector('#appContainer .app-search-bar input');
    const mic = document.querySelector('nav.bottom-nav .s3-mid');
    if (!inp) return;
    if (window.__s3Rec) { try { window.__s3Rec.stop(); } catch (e) {} return; }   // ضغطة تانية = إيقاف
    let rec;
    try { rec = new SR(); } catch (e) { alert('تعذر تشغيل البحث الصوتي.'); return; }
    rec.lang = 'ar-EG';
    rec.interimResults = true;
    rec.continuous = false;
    rec.maxAlternatives = 1;
    window.__s3Rec = rec;
    if (mic) mic.classList.add('listening');
    try { inp.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (e) {}
    rec.onresult = function (e) {
        let t = '';
        for (let i = 0; i < e.results.length; i++) t += e.results[i][0].transcript;
        inp.value = t;
        s3SearchInput(t);
    };
    rec.onerror = function (e) {
        if (e && (e.error === 'not-allowed' || e.error === 'service-not-allowed')) {
            alert('لازم تسمح للموقع باستخدام الميكروفون من إعدادات المتصفح.');
        }
    };
    rec.onend = function () {
        window.__s3Rec = null;
        document.querySelectorAll('nav.bottom-nav .s3-mid').forEach(function (b) { b.classList.remove('listening'); });
    };
    try { rec.start(); } catch (e) { window.__s3Rec = null; if (mic) mic.classList.remove('listening'); }
}

// ================= أيقونة عنصر القائمة الجانبية =================
function menuIconFor(item) {
    if (item.includes('حسابي')) return 'user';
    if (item.includes('البيانات الشخصية')) return 'user';
    if (item.includes('المستخدمين')) return 'users';
    if (item.includes('مركز البيانات')) return 'database';
    if (item.includes('الإعدادات')) return 'cog';
    if (item.includes('المنتجات')) return 'tag';
    if (item.includes('خروج')) return 'logout';
    return 'bolt';
}

// ================= القائمة الجانبية الديناميكية (DaisyUI menu) =================
// القائمة الجانبية القديمة اتلغت (القائمة بقت صفحة من الشريط السفلي). الدالة فاضية عشان الشاشات القديمة بتناديها.
function loadDynamicMenuIntoSidebar() {}

// ================= صفحة القائمة =================
// البيانات الشخصية + الإعدادات العامة + تسجيل الخروج اتنقلوا للشريط السفلي، فهنا مجرد تنبيه.
async function renderMenuScreen() {
    document.getElementById('appContainer').innerHTML = `
        ${getHeaderTemplate()}
        <div class="s3-hd flex-shrink-0">
            <h2 class="s3-title">القائمة</h2>
        </div>
        <div id="menuPageContent" class="flex-1 p-1">
            <div class="text-center text-base-content/50 text-sm py-8"><span class="loading loading-dots loading-sm"></span></div>
        </div>
    `;
    const box = document.getElementById('menuPageContent');

    // الخيارات اللي بتتخبى من القائمة (إخفاء من العرض بس)
    const HIDE_MENU = ['البيع المعلقه', 'الشراء المنتهيه', 'الشراء المعلقه', 'البيع المنتهيه', 'اصدقاء'].map(s3Norm);

    let menuItems = [];
    try {
        const { data, error } = await supabaseClient.rpc('get_main_menu', { p_user_id: currentUserId });
        if (!error) {
            if (Array.isArray(data)) menuItems = data;
            else if (typeof data === 'string') { try { menuItems = JSON.parse(data); } catch (e) {} }
        }
    } catch (err) {
        box.innerHTML = `<div class="text-center text-error text-sm py-4">خطأ في الاتصال</div>`;
        return;
    }

    menuItems = (menuItems || []).filter(item => {
        const n = s3Norm(item);
        return !HIDE_MENU.some(h => n.includes(h));
    });

    box.innerHTML = `<div class="flex flex-col gap-3 pb-4">`
        + menuListCardHtml('حسابي', 'openAccountScreen()')
        + menuItems.map(item => {
            let clickAction = `alert(${jsArg(item)})`;
            if (item.includes('بيانات المستخدمين')) clickAction = "renderUserProfilesScreen()";
            else if (item.includes('مركز البيانات')) clickAction = "renderDataCenterScreen()";
            else if (item.includes('مركز العمليات')) clickAction = "renderOperationCenterScreen()";
            else if (item.includes('المنتجات المعروضة للبيع')) clickAction = "renderMyProductsScreen()";
            return menuListCardHtml(item, clickAction);
        }).join('')
        + `</div>`;
}
// ================= الإعدادات (من الشريط السفلي) =================
function openSettingsScreen() {
    if (typeof renderGeneralSettingsScreen === 'function') renderGeneralSettingsScreen();
    else alert('الإعدادات العامة');
}

// ================= صفحة حسابي: الصورة + البيانات الشخصية + تسجيل الخروج =================
function openAccountScreen() {
    if (!currentUserId) { renderLoginScreen(); return; }   // الزائر: يروح لشاشة الدخول
    renderAccountScreen();
}

// الإجراء المرتبط بكل عنصر من إعدادات الحساب (الاسم جاي من جدول account_settings)
function accountActionFor(name) {
    if (name.includes('البيانات الشخصية')) return 'renderPersonalProfileScreen()';
    if (name.includes('الإعدادات العامة')) return 'openSettingsScreen()';
    if (name.includes('خروج')) return 'logoutUser()';
    return `alert(${jsArg(name)})`;
}

async function loadAccountSettingsCards() {
    const box = document.getElementById('accountSettingsContainer');
    if (!box) return;
    let items = [];
    try {
        const { data, error } = await supabaseClient.rpc('get_account_settings');
        if (error) throw error;
        if (Array.isArray(data)) items = data;
        else if (typeof data === 'string') { try { items = JSON.parse(data); } catch (e) {} }
    } catch (err) {
        console.error('Account settings load error:', err);
        const el = document.getElementById('accountSettingsContainer');
        if (el) el.innerHTML = '<div class="text-center text-error text-sm py-4">تعذر تحميل إعدادات الحساب</div>';
        return;
    }
    // الشاشة ممكن تكون اتغيّرت أثناء الجلب
    const target = document.getElementById('accountSettingsContainer');
    if (!target) return;
    target.innerHTML = items.length
        ? items.map(name => menuListCardHtml(name, accountActionFor(name))).join('')
        : '<div class="text-center text-base-content/50 text-sm py-4">لا توجد عناصر متاحة</div>';
}

function renderAccountScreen() {
    const avatar = typeof profileAvatarHtml === 'function'
        ? profileAvatarHtml()
        : `<div class="avatar placeholder"><div class="bg-neutral text-neutral-content w-9 rounded-full"><span class="text-sm font-bold">${escapeHtmlValue(String(currentUserName || '').trim().charAt(0))}</span></div></div>`;

    document.getElementById('appContainer').innerHTML = `
        ${getHeaderTemplate()}
        <div class="flex-1 p-1 flex flex-col items-center gap-4 pt-2">
            <div class="s3-acct">
                <button type="button" class="user-avatar-btn user-avatar-lg" onclick="openProfilePhotoSheet()" aria-label="عرض الصورة الشخصية">${avatar}</button>
                <div class="text-center">
                    <div class="font-bold text-lg acct-name" dir="auto">${escapeHtmlValue(currentUserName)}</div>
                    ${currentUserRole ? `<div class="text-sm acct-meta" dir="auto">${escapeHtmlValue(currentUserRole)}</div>` : ''}
                    ${currentUserPhone ? `<div class="text-sm acct-meta" dir="ltr">${escapeHtmlValue(currentUserPhone)}</div>` : ''}
                </div>
            </div>
            ${typeof myStatsButtonHtml === 'function' ? myStatsButtonHtml() : ''}
            ${typeof storeAdminButtonHtml === 'function' ? storeAdminButtonHtml() : ''}
            <div id="accountSettingsContainer" class="w-full flex flex-col gap-3 pb-4">
                <div class="text-center text-base-content/50 text-sm py-4"><span class="loading loading-dots loading-sm"></span></div>
            </div>
        </div>
    `;
    loadAccountSettingsCards();
}


// زر الميكروفون اللي في نص الشريط السفلي: لو مفيش شريط بحث في الشاشة بيفتح الرئيسية الأول (فيها البحث) وبعدين يبدأ يسمع
function s3NavMic() {
    if (!document.querySelector('#appContainer .app-search-bar input') && typeof renderMainDashboard === 'function') {
        renderMainDashboard();   // بترسم الشاشة (وفيها شريط البحث) قبل أول انتظار، فنقدر نبدأ الصوت على طول
    }
    // حركة الضغط (بنجيب الزر بعد الرسم لأن الشريط السفلي بيتعاد بناؤه مع الشاشة)
    const m = document.querySelector('nav.bottom-nav .s3-mid');
    if (m) {
        m.classList.remove('pressed');
        void m.offsetWidth;
        m.classList.add('pressed');
        setTimeout(function () { m.classList.remove('pressed'); }, 650);
    }
    try { if (navigator.vibrate) navigator.vibrate(15); } catch (e) {}
    s3VoiceSearch();
}

// ================= الشريط السفلي: الرئيسية | القائمة | [ميكروفون] | الأصدقاء | حسابي =================
function renderBottomNav() {
    const nav = document.querySelector('.bottom-nav');
    if (!nav) return;
    layoutInjectStyles();
    nav.innerHTML = `
        <button type="button" onclick="renderMainDashboard()" class="bottom-nav-item" aria-label="الرئيسية">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
            <span class="bottom-nav-label">الرئيسية</span>
        </button>
        <button type="button" onclick="nkOpen()" class="bottom-nav-item" aria-label="سلة النواقص">
            ${uiIcon('cart', 'w-6 h-6')}
            <span class="bottom-nav-label">النواقص</span>
        </button>
        <button type="button" onclick="s3NavMic()" class="s3-mid" aria-label="بحث صوتي">
            ${uiIcon('mic', 'w-6 h-6')}
        </button>
        <button type="button" onclick="s3OpenOrders()" class="bottom-nav-item" aria-label="الطلبات">
            ${uiIcon('bell', 'w-6 h-6')}
            <span class="bottom-nav-label">الطلبات</span>
        </button>
        <button type="button" onclick="renderMenuScreen()" class="bottom-nav-item" aria-label="القائمة">
            ${uiIcon('menu', 'w-6 h-6')}
            <span class="bottom-nav-label">القائمة</span>
        </button>
    `;
}
function filterSideMenu(q) {
    q = (q || '').trim();
    document.querySelectorAll('#sidebarContent .side-item').forEach(el => {
        el.style.display = !q || (el.dataset.label || '').includes(q) ? '' : 'none';
    });
}


// ================= ارتفاع الهيدر الثابت (عشان شريط البحث يتعلق تحته مباشرة) =================
(function () {
    function syncTopbarHeight() {
        const bar = document.querySelector('#appContainer .app-topbar');
        if (bar) document.documentElement.style.setProperty('--topbar-h', bar.offsetHeight + 'px');
    }
    const host = document.getElementById('appContainer');
    if (host) new MutationObserver(syncTopbarHeight).observe(host, { childList: true });
    window.addEventListener('resize', syncTopbarHeight);
    window.addEventListener('load', syncTopbarHeight);
    syncTopbarHeight();
})();


// ================= الهيدر يختفي لما شريط البحث يوصله (بمسافة واضحة بينهم) =================
// بينفع في الرئيسية وشاشات الرحلات (اللي فيها شريط بحث). شريط البحث بيفضل ثابت تحت الهيدر بمسافة GAP،
// ولما يوصل للمسافة دي الهيدر بيبدأ يختفي وشريط البحث بيطلع مكانه، ولما ترجع لفوق الهيدر بيرجع.
(function () {
    const GAP = 6;   // المسافة بين الهيدر وشريط البحث وهو ثابت (قريب جداً من غير ما يلزق)
    let ticking = false;
    function update() {
        ticking = false;
        const bar = document.querySelector('#appContainer .app-topbar');
        if (!bar) return;
        const sentinel = document.querySelector('#appContainer .search-sentinel');
        const root = document.documentElement;
        if (!sentinel) {
            bar.classList.remove('topbar-hidden');
            root.style.removeProperty('--search-top');
            return;
        }
        const h = bar.offsetHeight;
        // هستريسيس: الهيدر يختفي عند h+GAP، ومايرجعش إلا لما نبعد عن الحد ده بـ 24px (عشان الشريط والأزرار ما يرعشوش عند الحد)
        const wasHidden = bar.classList.contains('topbar-hidden');
        const top = sentinel.getBoundingClientRect().top;
        const scrolled = (window.scrollY || document.documentElement.scrollTop || 0) > 2;
        const hide = scrolled && (wasHidden ? top <= h + GAP + 24 : top <= h + GAP);
        bar.classList.toggle('topbar-hidden', hide);
        root.style.setProperty('--search-top', hide ? '.5rem' : (h + GAP) + 'px');
    }
    function schedule() {
        if (!ticking) { ticking = true; requestAnimationFrame(update); }
    }
    window.addEventListener('scroll', schedule, { passive: true, capture: true });
    window.addEventListener('resize', schedule);
    const host = document.getElementById('appContainer');
    if (host) new MutationObserver(schedule).observe(host, { childList: true });
    schedule();
})();
// ================= البحث الذكي: قطعة + ماركة + موديل (كتابة وصوت) =================
(function () {
    const origInput = s3SearchInput;
    const origPick = s3PickSearch;

    // أسماء الحروف والأرقام زي ما بتتقال بالصوت
const LET = { 'اي':'a','ايه':'a','بي':'b','سي':'c','دي':'d','اف':'f','ايف':'f','جي':'g','جيه':'g','اتش':'h','اش':'h','ايتش':'h','جاي':'j','كي':'k','ال':'l','ايل':'l','ام':'m','ايم':'m','ان':'n','او':'o','اوه':'o','بيه':'p','كيو':'q','ار':'r','اس':'s','ايس':'s','تي':'t','يو':'u','في':'v','دبليو':'w','اكس':'x','ايكس':'x','واي':'y','زد':'z' };
    const WORDS = { 'صفر':'0','واحد':'1','اتنين':'2','اثنين':'2','تلاته':'3','ثلاثه':'3','اربعه':'4','خمسه':'5','سته':'6','سبعه':'7','تمانيه':'8','ثمانيه':'8','تسعه':'9','عشره':'10','عشرين':'20','تلاتين':'30','ثلاثين':'30','اربعين':'40','خمسين':'50','ستين':'60','سبعين':'70','تمانين':'80','ثمانين':'80','تسعين':'90','ميه':'100','مئه':'100',
        'جالكسي':'galaxy','جالاكسي':'galaxy','جلاكسي':'galaxy','ايفون':'iphone','نوت':'note','برو':'pro','ماكس':'max','بلس':'plus','الترا':'ultra','لايت':'lite','بوكو':'poco','سبارك':'spark','ميت':'mate','نوفا':'nova','هوت':'hot','سمارت':'smart','كاميون':'camon','فانتوم':'phantom' };

    const cmp = t => s3Norm(t).replace(/[^\p{L}\p{N}]/gu, '');
    const wordsOf = s => s3Norm(s).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
    const esc = x => escapeHtmlValue(String(x == null ? '' : x));

    // الكلمة تطابق اسم ماركة/قطعة؟ (كلمة كاملة، أو بداية كلمة، أو غلطة واحدة في الكلمات الطويلة)
    function tokHit(t, ws) {
        for (const w of ws) {
            if (w === t) return true;
            if (t.length >= 4 && w.startsWith(t)) return true;
            if (t.length >= 5 && s3Dist(t, w) <= 1) return true;
        }
        return false;
    }

    async function loadModels() {
        if (window.__s3Models) return window.__s3Models;
        if (!window.__s3ModelsP) {
            window.__s3ModelsP = (async function () {
                const r = await supabaseClient.rpc('get_all_models');
                if (r.error) throw r.error;
                let d = r.data;
                if (typeof d === 'string') d = JSON.parse(d);
                window.__s3Models = (Array.isArray(d) ? d : []).map(function (a) {
                    return { brand: String(a[0] || ''), name: a[1] || '', code: a[2] || '', batt: a[3] || '',
                             keys: [cmp(a[1]), cmp(a[2]), cmp(a[3])] };
                });
                return window.__s3Models;
            })().catch(function (e) { window.__s3ModelsP = null; throw e; });
        }
        return window.__s3ModelsP;
    }

    function matchModels(models, q, brands) {
        function run(list) {
            const ex = [];
            for (const m of list) {
                let s = Infinity;
                for (const k of m.keys) {
                    if (!k) continue;
                    const i = k.indexOf(q);
                    if (i >= 0) s = Math.min(s, (k.length - q.length) * 0.01 + i * 0.001);
                }
                if (s !== Infinity) ex.push([s, m]);
            }
            if (ex.length || q.length < 4) return ex;
            // مفيش تطابق تام: نسمح بغلطة (أو اتنين في الكلمات الطويلة)
            const th = q.length >= 7 ? 2 : 1;
            const fz = [];
            for (const m of list) {
                let best = Infinity;
                for (const k of m.keys) {
                    if (!k) continue;
                    const last = Math.max(0, k.length - q.length);
                    for (let i = 0; i <= last; i++) {
                        const d = s3Dist(q, k.substr(i, q.length));
                        if (d < best) best = d;
                    }
                }
                if (best <= th) fz.push([1 + best, m]);
            }
            return fz;
        }
        let out = brands.size ? run(models.filter(m => brands.has(m.brand))) : run(models);
        if (!out.length && brands.size) out = run(models);
        return out.sort((a, b) => a[0] - b[0]).map(x => x[1]);
    }

    function showItems(box, items, replace) {
        if (replace || !box.querySelector('button')) box.innerHTML = '';
        box.hidden = false;
        const res = window.__s3Res = replace ? [] : (window.__s3Res || []);
        let html = '';
        items.forEach(function (it) {
            const idx = res.length;
            res.push(['model', it]);
            const bEn = it.brand.split('-').pop().trim();
            const lead = it.part ? esc(it.part.split('-')[0].trim()) + ' • ' : '';
            const code = it.code ? ' (' + esc(it.code) + ')' : '';
            const batt = it.batt ? ' 🔋 ' + esc(it.batt) : '';
            html += '<button type="button" onclick="s3PickSearch(' + idx + ')">'
                + '<span class="s3-sb">' + (it.part ? 'قطعة' : 'موديل') + '</span>'
                + '<span class="s3-st" dir="auto">' + lead + esc(bEn) + ' ' + esc(it.name) + code + batt + '</span></button>';
        });
        box.insertAdjacentHTML('beforeend', html);
    }

    window.s3SearchInput = async function (q) {
        const nq = s3Norm(q);
        if (!nq) return origInput(q);
        const stale = function () {
            const c = document.querySelector('#appContainer .app-search-bar input');
            return !c || s3Norm(c.value) !== nq;
        };

        let base;
        try { base = await s3LoadSearchData(); } catch (e) { return origInput(q); }

        // نفصل الجملة: ماركة / قطعة / الباقي = الموديل
        const toks = nq.replace(/(\d)(\D)/g, '$1 $2').replace(/(\D)(\d)/g, '$1 $2').split(' ').filter(Boolean);
        const brandHits = new Set(), partHits = [], rest = [];
        for (const t of toks) {
            if (t.length >= 3) {
                const bs = base.brands.filter(b => tokHit(t, wordsOf(b)));
                if (bs.length) { bs.forEach(b => brandHits.add(b)); continue; }
                const ps = base.parts.filter(p => tokHit(t, wordsOf(p)));
                if (ps.length) { ps.forEach(p => partHits.push(p)); continue; }
            }
            rest.push(t);
        }
        const mq = rest.map(t => LET[t] || WORDS[t] || t).join('').replace(/[^\p{L}\p{N}]/gu, '');
                if (!mq || (mq.length < 2 && !brandHits.size)) return origInput(q);
        let models;
        try { models = await loadModels(); }
        catch (e) { console.error('Models load error:', e); return origInput(q); }
        if (stale()) return;

        const found = matchModels(models, mq, brandHits);
        if (!found.length) return origInput(q);          // مفيش موديل: ماركات/قطع قريبة

        const box = document.getElementById('s3SearchResults');
        if (!box) return;
        const hasCtx = brandHits.size > 0 || partHits.length > 0;
        if (!hasCtx) {
            await origInput(q);                          // ماركات وقطع أولاً ثم الموديلات
            if (stale()) return;
            return showItems(box, found.slice(0, 6).map(m => Object.assign({ part: '' }, m)), false);
        }
        const part = partHits.length ? partHits.slice().sort((a, b) => wordsOf(a).length - wordsOf(b).length)[0] : '';
        showItems(box, found.slice(0, 8).map(m => Object.assign({ part: part }, m)), true);
    };

    // فتح النتيجة: دلوقتي بيفتح موديلات الماركة. (ربطه بشاشة السعر مباشرة محتاج ملف الرحلة)
    window.s3OpenModel = function (it) {
        if (typeof renderModelsScreen === 'function') renderModelsScreen(it.brand);
    };

    window.s3PickSearch = function (i) {
        const r = (window.__s3Res || [])[i];
        if (r && r[0] === 'model') return window.s3OpenModel(r[1]);
        origPick(i);
    };

    // تحميل مسبق للموديلات عشان أول بحث يبقى فوري
       document.addEventListener('focusin', function f(e) { if (e.target && e.target.closest && e.target.closest('.app-search-bar')) { document.removeEventListener('focusin', f); try { loadModels().catch(function () {}); } catch (x) {} } }); 
})();
// ================= البحث يختصر الرحلة الأصلية (من غير شاشات جديدة) =================
(function () {
    window.__s3Pending = null;   // موديل مختار من البحث وبانتظار اختيار القطعة

    function jumpToFinal(it, part) {
        currentFlow = 'buy';
        selectedBrand = it.brand;
        selectedPart = part;
        // نفس اللي بيحصل لما تدوس على الموديل في الرحلة العادية
        renderPartsScreenAfterModel(it.name, encodeURIComponent(it.code || ''), '', encodeURIComponent(it.batt || ''));
    }

    window.s3OpenModel = function (it) {
        try {
            if (!it) return;
            if (it.part) {
                window.__s3Pending = null;
                jumpToFinal(it, it.part);
            } else {
                // نفتح شاشة قطع الغيار الأصلية، وأول اختيار يروح للأسعار مباشرة
                window.__s3Pending = it;
                currentFlow = 'buy';
                selectedPart = '';
                renderFlowPartsScreen();
            }
        } catch (e) {
            console.error(e);
            alert('خطأ في فتح النتيجة: ' + (e && e.message ? e.message : e));
        }
    };

    window.addEventListener('load', function () {
        // لو الموديل مختار من البحث: اختيار القطعة يفتح الأسعار مباشرة
        const origSelect = window.selectFlowPart;
        window.selectFlowPart = function (part) {
            const p = window.__s3Pending;
            if (p) {
                window.__s3Pending = null;
                try { return jumpToFinal(p, part); }
                catch (e) { console.error(e); alert('خطأ: ' + (e && e.message ? e.message : e)); return; }
            }
            return origSelect(part);
        };
        // أي بداية رحلة عادية تلغي الاختيار المعلّق
        ['renderMainDashboard', 'startBuyFlow', 'startMaintenanceAlertsFlow', 'startCompatFlow'].forEach(function (n) {
            const f = window[n];
            if (typeof f !== 'function') return;
            window[n] = function () { window.__s3Pending = null; return f.apply(this, arguments); };
        });
    });
})();
// ================= طلبات الشراء: معلق ← تأكيد التاجر ← إشعار للمشتري =================
(function () {
    const esc = x => escapeHtmlValue(String(x == null ? '' : x));
    const ar = x => String(x || '').split(/\s+[-–—]\s+/)[0].trim();
    const fmt = v => (v === undefined || v === null) ? '—' : Number(v).toLocaleString('en-US');
    const parse = d => { if (typeof d === 'string') { try { return JSON.parse(d); } catch (e) { return null; } } return d; };
    window.__s3Buy = [];
    window.__s3Badge = { seller: 0, buyer: 0 };
    let tab = 'out';
    let badgeInit = false;

    const st = document.createElement('style');
    st.textContent = `
.s3-buy{flex:none;font:800 .72rem Cairo,sans-serif;padding:7px 13px;border-radius:12px;border:0;background:var(--s3-g);color:#0B0B0B;cursor:pointer;text-decoration:none;display:inline-block;text-align:center}
.s3-buy:active{transform:scale(.95)}.s3-buy[disabled]{opacity:.7;cursor:default}
.s3-buy.alt{background:var(--s3-soft);color:var(--s3-t);border:1px solid var(--s3-line)}
.s3-buy.no{background:var(--s3-redbg);color:var(--s3-red)}
.s3-bell{position:absolute;right:0;top:50%;transform:translateY(-50%);width:38px;height:38px;border-radius:12px;border:1px solid var(--s3-line);background:var(--s3-card);color:var(--s3-ink);display:grid;place-items:center;cursor:pointer}
.s3-bell b{position:absolute;top:-6px;left:-6px;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#D93025;color:#fff;font-size:.65rem;display:grid;place-items:center}
.s3-bell b[hidden]{display:none}
.s3-tabs{display:flex;gap:8px;margin-bottom:12px}
.s3-tab{flex:1;padding:10px 6px;border-radius:14px;border:1px solid var(--s3-line);background:var(--s3-card);color:var(--s3-ink);font:800 .85rem Cairo,sans-serif;cursor:pointer;position:relative}
.s3-tab.on{background:var(--s3-g);color:#0B0B0B;border-color:transparent}
.s3-tab i{position:absolute;top:-5px;left:-5px;min-width:17px;height:17px;padding:0 4px;border-radius:9px;background:#D93025;color:#fff;font-size:.62rem;font-style:normal;display:grid;place-items:center}
.s3-req{margin-bottom:10px}
.s3-req.new{border-color:var(--s3-g);box-shadow:0 0 0 1px var(--s3-g)}
.s3-req-t{font-size:.88rem;line-height:1.8;color:var(--s3-ink)}
.s3-req-d{font-size:.76rem;color:var(--s3-sub);margin-top:2px;line-height:1.7}
.s3-req-m{font-size:.7rem;color:var(--s3-sub);margin-top:6px}
.s3-req-a{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.s3-ok{margin-top:8px;padding:9px 12px;border-radius:14px;background:var(--s3-soft);color:var(--s3-t);font-weight:800;font-size:.84rem}
.s3-bad{margin-top:8px;padding:9px 12px;border-radius:14px;background:var(--s3-redbg);color:var(--s3-red);font-weight:800;font-size:.84rem}
.s3-wait{margin-top:8px;padding:9px 12px;border-radius:14px;background:var(--s3-card);border:1px dashed var(--s3-line);color:var(--s3-sub);font-weight:800;font-size:.84rem}
.s3-toast{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(90px + env(safe-area-inset-bottom,0px));z-index:100;background:#0B0B0B;color:#C8F000;padding:10px 18px;border-radius:16px;font-weight:800;font-size:.85rem;box-shadow:0 12px 30px -10px rgba(0,0,0,.6);max-width:88vw;text-align:center}`;
    document.head.appendChild(st);

    function toast(msg) {
        const t = document.createElement('div');
        t.className = 's3-toast'; t.textContent = msg;
        document.body.appendChild(t);
        setTimeout(function () { t.remove(); }, 4000);
    }

    // ---------- كارت التاجر في شاشة الشراء + زرار "اشتري" جنب كل سعر ----------
    function rowsOf(prices) {
        const types = [], map = {};
        let hasW = false;
        (prices || []).forEach(function (p) {
            const m = String(p.label).match(/^\s*سعر\s*(.*?)\s*"(جملة|قطاعى)"\s*$/);
            const type = m ? m[1].trim() : String(p.label);
            const kind = m ? m[2] : 'سعر';
            if (kind === 'جملة') hasW = true;
            if (!(type in map)) { map[type] = {}; types.push(type); }
            map[type][kind] = p.value;
        });
        return { types: types, map: map, hasW: hasW };
    }

    function sellerCard(seller, groupBased) {
        const mine = !!currentUserId && String(seller.seller_id) === String(currentUserId);
        const items = (seller.items || []).map(function (it) {
            const R = rowsOf(it.prices);
            const cell = function (label, v) { return '<div class="pc"><small>' + label + '</small><b dir="ltr">' + esc(fmt(v)) + '</b></div>'; };
            const rows = R.types.map(function (type) {
                const r = R.map[type];
                let cells, info;
                if (r['سعر'] !== undefined) {
                    cells = cell('سعر', r['سعر']);
                    info = fmt(r['سعر']);
                } else {
                    cells = (R.hasW ? cell('جملة', r['جملة']) : '') + cell('قطاعى', r['قطاعى']);
                    const a = [];
                    if (R.hasW && r['جملة'] !== undefined) a.push('جملة ' + fmt(r['جملة']));
                    if (r['قطاعى'] !== undefined) a.push('قطاعى ' + fmt(r['قطاعى']));
                    info = a.join(' / ');
                }
                let btn = '<div></div>';
                if (!mine) {
                    const idx = window.__s3Buy.push({
                        seller_id: seller.seller_id,
                        seller_name: seller.seller_name,
                        type: [groupBased && it.key ? it.key : '', type].filter(Boolean).join(' - '),
                        info: info
                    }) - 1;
                    btn = '<button type="button" class="s3-buy" onclick="s3Buy(' + idx + ',this)">اشتري</button>';
                }
                return '<div class="s3-pr s3-pr2"><div class="n" dir="auto">' + esc(type || 'السعر') + '</div>'
                    + '<div class="pcs">' + cells + '</div>' + btn + '</div>';
            }).join('');
            const head = '';
            return '<div class="s3-item">'
                + (groupBased && it.key ? '<div class="s3-chips">' + mprChipHtml(it.key) + '</div>' : '')
                + head + rows + '</div>';
        }).join('');
        return '<div class="s3-seller"><div class="s3-seller-h">'
            + '<i><svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M5 10v10h14V10M4 10l1-6h14l1 6"></path></svg></i>'
            + '<b dir="auto">' + esc(seller.seller_name) + '</b></div>' + items + '</div>';
    }

    // dashboard.js بيتحمّل بعد layout.js، فنبدّل الدالة بعد تحميل الصفحة كلها
    window.addEventListener('load', function () { window.mprSellerCardHtml = sellerCard; });

    // ---------- المشتري يدوس "اشتري" ----------
    window.s3Buy = async function (i, btn) {
        const it = window.__s3Buy[i];
        if (!it) return;
        if (!currentUserId) { alert('سجّل دخولك أولاً'); return; }
        const msg = 'تأكيد طلب الشراء من ' + it.seller_name + '؟\n\n'
            + 'القطعة: ' + ar(selectedPart) + '\nالموديل: ' + selectedModel
            + (it.type ? '\nالنوع: ' + it.type : '') + (it.info ? '\nالسعر: ' + it.info : '')
            + '\n\nالطلب هيفضل معلق لحد ما التاجر يأكده.';
        if (!confirm(msg)) return;
        btn.disabled = true;
        try {
            const r = await supabaseClient.rpc('create_purchase_request', {
                p_buyer_id: currentUserId,
                p_seller_id: it.seller_id,
                p_brand: selectedBrand || '',
                p_model_name: selectedModel || '',
                p_part: selectedPart || '',
                p_price_type: it.type || '',
                p_price_info: it.info || ''
            });
            if (r.error) throw r.error;
            const d = parse(r.data);
            if (d && d.success === false) { alert(d.message || 'تعذر إرسال الطلب'); btn.disabled = false; return; }
            btn.textContent = 'الطلب معلق ⏳';
            btn.className = 's3-buy alt';
            toast(d && d.duplicate ? 'طلبك معلق بالفعل في انتظار تأكيد التاجر' : 'تم إرسال طلبك، في انتظار تأكيد التاجر');
        } catch (e) {
            console.error(e);
            alert('تعذر إرسال الطلب: ' + (e && e.message ? e.message : e));
            btn.disabled = false;
        }
    };

    // ---------- جرس الإشعارات في الهيدر ----------
    function setBadge() {
        const b = document.querySelector('.s3-bell b');
        if (!b) return;
        const n = (window.__s3Badge.seller || 0) + (window.__s3Badge.buyer || 0);
        b.textContent = n > 99 ? '99+' : String(n);
        b.hidden = !n;
    }

    function ensureBell() {
        const nav = document.querySelector('#appContainer .app-topbar .navbar');
        if (!nav || !currentUserId || nav.querySelector('.s3-bell')) return;
        const b = document.createElement('button');
        b.type = 'button'; b.className = 's3-bell';
        b.setAttribute('aria-label', 'الطلبات');
        b.onclick = function () { window.s3OpenOrders(); };
        b.innerHTML = uiIcon('bell', 'w-5 h-5') + '<b hidden></b>';
        nav.appendChild(b);
        setBadge();
    }
    const host = document.getElementById('appContainer');
    if (host) new MutationObserver(ensureBell).observe(host, { childList: true });

    async function refreshBadge() {
        if (!currentUserId || document.hidden) return;
        try {
            const r = await supabaseClient.rpc('get_orders_badge', { p_user_id: currentUserId });
            if (r.error) return;
            const d = parse(r.data) || {};
            const nb = { seller: Number(d.seller) || 0, buyer: Number(d.buyer) || 0 };
            if (badgeInit) {
                if (nb.seller > window.__s3Badge.seller) toast('وصلك طلب شراء جديد 🔔');
                else if (nb.buyer > window.__s3Badge.buyer) toast('فيه تحديث على طلبك 🔔');
            }
            window.__s3Badge = nb; badgeInit = true;
            setBadge();
        } catch (e) {}
    }
    window.s3RefreshBadge = refreshBadge;
    setInterval(refreshBadge, 20000);
    setTimeout(refreshBadge, 2500);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) refreshBadge(); });

    // ---------- شاشة الطلبات ----------
    function waLink(n, text) {
        let d = String(n || '').replace(/\D/g, '');
        if (d.indexOf('00') === 0) d = d.slice(2);
        else if (d.charAt(0) === '0') d = '20' + d.slice(1);
        return d ? 'https://wa.me/' + d + '?text=' + encodeURIComponent(text) : '';
    }
    function when(t) {
        try { return t ? new Date(t).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' }) : ''; } catch (e) { return ''; }
    }
    function statusChip(s) {
        if (s === 'confirmed') return '<span class="s3-count">مؤكد ✓</span>';
        if (s === 'rejected') return '<span class="s3-chip">مرفوض</span>';
        return '<span class="s3-chip">معلق ⏳</span>';
    }
    function details(r) {
        const a = [];
        if (r.price_type) a.push(esc(r.price_type));
        if (r.price_info) a.push('السعر: ' + esc(r.price_info));
        return a.length ? '<div class="s3-req-d" dir="auto">' + a.join(' • ') + '</div>' : '';
    }
    function contactBtns(phone, wa, text) {
        const w = waLink(wa || phone, text);
        return (phone ? '<a class="s3-buy" href="tel:' + esc(phone) + '">اتصال</a>' : '')
            + (w ? '<a class="s3-buy alt" href="' + esc(w) + '" target="_blank" rel="noopener">واتساب</a>' : '');
    }

    // طلب وارد للتاجر
    function inCard(r) {
        const what = ar(r.part) + ' لموديل ' + r.model_name;
        let foot = '';
        if (r.status === 'pending') {
            foot = '<div class="s3-req-a"><button type="button" class="s3-buy" onclick="s3Respond(' + r.id + ',\'confirm\',this)">تأكيد الطلب</button>'
                + '<button type="button" class="s3-buy no" onclick="s3Respond(' + r.id + ',\'reject\',this)">رفض</button></div>';
        } else if (r.status === 'confirmed') {
            foot = '<div class="s3-ok">أكدت الطلب، المشتري اتبلغ إنه في الطريق</div>'
                + '<div class="s3-req-a">' + contactBtns(r.buyer_phone, r.buyer_whatsapp, 'أهلاً ' + (r.buyer_name || '') + '، بخصوص طلبك: ' + what) + '</div>';
        } else {
            foot = '<div class="s3-bad">رفضت هذا الطلب</div>';
        }
        return '<div class="s3-sec s3-req' + (!r.seller_seen ? ' new' : '') + '">'
            + '<div class="s3-sec-h"><b dir="auto">' + esc(r.buyer_name || 'مشتري') + '</b>' + statusChip(r.status) + '</div>'
            + '<div class="s3-req-t" dir="auto">' + esc(r.buyer_name || 'مشتري') + ' طلب منك ' + esc(what) + '</div>'
            + details(r) + '<div class="s3-req-m">' + esc(when(r.created_at)) + '</div>' + foot + '</div>';
    }

    // طلب المشتري
    function outCard(r) {
        const what = ar(r.part) + ' لموديل ' + r.model_name;
        let foot = '';
        if (r.status === 'pending') {
            foot = '<div class="s3-wait">طلبك معلق في انتظار تأكيد التاجر ⏳</div>';
        } else if (r.status === 'confirmed') {
            foot = '<div class="s3-ok">تم تأكيد طلبك، هو الآن في الطريق 🚚</div>'
                + '<div class="s3-req-a">' + contactBtns(r.seller_phone, r.seller_whatsapp, 'أهلاً، بخصوص طلبي: ' + what) + '</div>';
        } else {
            foot = '<div class="s3-bad">عذراً، التاجر لم يتمكن من تنفيذ هذا الطلب</div>';
        }
        return '<div class="s3-sec s3-req' + (!r.buyer_seen ? ' new' : '') + '">'
            + '<div class="s3-sec-h"><b dir="auto">' + esc(r.seller_name || 'تاجر') + '</b>' + statusChip(r.status) + '</div>'
            + '<div class="s3-req-t" dir="auto">' + esc(what) + '</div>'
            + details(r) + '<div class="s3-req-m">' + esc(when(r.created_at)) + '</div>' + foot + '</div>';
    }

    async function renderOrders() {
        if (!currentUserId) { if (typeof renderLoginScreen === 'function') renderLoginScreen(); return; }
        const tabBtn = function (key, label, n) {
            return '<button type="button" class="s3-tab' + (tab === key ? ' on' : '') + '" onclick="s3OpenOrders(\'' + key + '\')">' + label
                + (n ? '<i>' + n + '</i>' : '') + '</button>';
        };
        document.getElementById('appContainer').innerHTML = getHeaderTemplate()
            + s3BarHtml('renderMainDashboard()', 'الطلبات')
            + '<div class="s3-scroll"><div class="s3-tabs">'
            + tabBtn('out', 'طلباتي', window.__s3Badge.buyer) + tabBtn('in', 'طلبات واردة', window.__s3Badge.seller)
            + '</div><div id="s3OrdersBody"><div class="s3-empty">جاري التحميل...</div></div></div>';

        const role = tab === 'in' ? 'seller' : 'buyer';
        let list = [], err = '';
        try {
            const r = await supabaseClient.rpc(tab === 'in' ? 'get_my_purchase_requests' : 'get_my_orders', { p_user_id: currentUserId });
            if (r.error) throw r.error;
            const d = parse(r.data);
            list = Array.isArray(d) ? d : [];
        } catch (e) { err = e && e.message ? e.message : String(e); }

        const box = document.getElementById('s3OrdersBody');
        if (!box || tab !== (role === 'seller' ? 'in' : 'out')) return;
        if (err) { box.innerHTML = '<div class="s3-errt">تعذر تحميل الطلبات: ' + esc(err) + '</div>'; return; }
        box.innerHTML = list.length
            ? list.map(tab === 'in' ? inCard : outCard).join('')
            : '<div class="s3-empty">' + (tab === 'in' ? 'لا توجد طلبات واردة حتى الآن' : 'لم تطلب أي قطعة حتى الآن') + '</div>';

        // الإشعارات اتشافت: نصفّر العدّاد
        try { await supabaseClient.rpc('mark_orders_seen', { p_user_id: currentUserId, p_role: role }); } catch (e) {}
        window.__s3Badge[role === 'seller' ? 'seller' : 'buyer'] = 0;
        setBadge();
        const cur = document.querySelector('.s3-tab.on i');
        if (cur) cur.remove();
    }

    window.s3OpenOrders = function (which) {
        if (which) tab = which;
        else if ((window.__s3Badge.seller || 0) > 0) tab = 'in';
        else if ((window.__s3Badge.buyer || 0) > 0) tab = 'out';
        renderOrders();
    };

    // التاجر يأكد أو يرفض
    window.s3Respond = async function (id, action, btn) {
        if (action === 'reject' && !confirm('تأكيد رفض الطلب؟')) return;
        if (action === 'confirm' && !confirm('تأكيد الطلب؟ المشتري هيتبلغ إن الطلب في الطريق.')) return;
        if (btn) btn.disabled = true;
        try {
            const r = await supabaseClient.rpc('respond_to_purchase_request', { p_user_id: currentUserId, p_id: id, p_action: action });
            if (r.error) throw r.error;
            const d = parse(r.data);
            if (d && d.success === false) { alert(d.message || 'تعذر تنفيذ الإجراء'); }
            else toast(action === 'confirm' ? 'تم تأكيد الطلب وإبلاغ المشتري ✓' : 'تم رفض الطلب');
        } catch (e) {
            console.error(e);
            alert('حدث خطأ: ' + (e && e.message ? e.message : e));
        }
        tab = 'in';
        renderOrders();
    };
})();
// ================= عرض وصف كل نوع سعر في كارت التاجر =================
(function () {
    const esc = x => escapeHtmlValue(String(x == null ? '' : x));
    const fmt = v => (v === undefined || v === null) ? '—' : Number(v).toLocaleString('en-US');
    window.__s3Buy = window.__s3Buy || [];

    const st = document.createElement('style');
    st.textContent = '.s3-pdesc{grid-column:1/-1;margin:0;padding:2px 0 4px;font-size:.76rem;line-height:1.7;color:var(--s3-sub)}';
    document.head.appendChild(st);

    function rowsOf(prices) {
        const types = [], map = {};
        let hasW = false;
        (prices || []).forEach(function (p) {
            const m = String(p.label).match(/^\s*سعر\s*(.*?)\s*"(جملة|قطاعى)"\s*$/);
            const type = m ? m[1].trim() : String(p.label);
            const kind = m ? m[2] : 'سعر';
            if (kind === 'جملة') hasW = true;
            if (!(type in map)) { map[type] = {}; types.push(type); }
            map[type][kind] = p.value;
        });
        return { types: types, map: map, hasW: hasW };
    }

    function sellerCard(seller, groupBased) {
        const canBuy = typeof window.s3Buy === 'function';
        const mine = !!currentUserId && String(seller.seller_id) === String(currentUserId);
        const items = (seller.items || []).map(function (it) {
            const R = rowsOf(it.prices);
            const dmap = {};
            (it.descs || []).forEach(function (d) { dmap[d.label] = d.value; });
            const cols = (R.hasW ? '1.5fr 1fr 1fr' : '1.5fr 1fr') + (canBuy ? ' 70px' : '');
            const cell = function (v, span) { return '<div class="v" ' + (span ? 'style="grid-column:span 2"' : '') + ' dir="ltr">' + esc(fmt(v)) + '</div>'; };
            const rows = R.types.map(function (type) {
                const r = R.map[type];
                const desc = dmap[type ? 'وصف ' + type : 'الوصف'] || dmap['الوصف'] || '';
                let cells, info;
                if (r['سعر'] !== undefined) {
                    cells = cell(r['سعر'], R.hasW);
                    info = fmt(r['سعر']);
                } else {
                    cells = (R.hasW ? cell(r['جملة']) : '') + cell(r['قطاعى']);
                    const a = [];
                    if (R.hasW && r['جملة'] !== undefined) a.push('جملة ' + fmt(r['جملة']));
                    if (r['قطاعى'] !== undefined) a.push('قطاعى ' + fmt(r['قطاعى']));
                    info = a.join(' / ');
                }
                let btn = '';
                if (canBuy) {
                    btn = '<div></div>';
                    if (!mine) {
                        const idx = window.__s3Buy.push({
                            seller_id: seller.seller_id,
                            seller_name: seller.seller_name,
                            type: [groupBased && it.key ? it.key : '', type, desc ? '(' + desc + ')' : ''].filter(Boolean).join(' - '),
                            info: info
                        }) - 1;
                        btn = '<button type="button" class="s3-buy" onclick="s3Buy(' + idx + ',this)">اشتري</button>';
                    }
                }
                return '<div class="s3-pr" style="grid-template-columns:' + cols + '">'
                    + '<div class="n" dir="auto">' + esc(type || 'السعر') + '</div>' + cells + btn
                    + (desc ? '<div class="s3-pdesc" dir="auto">📝 ' + esc(desc) + '</div>' : '')
                    + '</div>';
            }).join('');
            const head = '<div class="s3-ph" style="grid-template-columns:' + cols + '"><div>النوع</div>'
                + (R.hasW ? '<div class="c">جملة</div>' : '') + '<div class="c">قطاعى</div>' + (canBuy ? '<div></div>' : '') + '</div>';
            return '<div class="s3-item">'
                + (groupBased && it.key ? '<div class="s3-chips">' + mprChipHtml(it.key) + '</div>' : '')
                + '<div class="s3-tbl">' + head + rows + '</div></div>';
        }).join('');
        return '<div class="s3-seller" data-seller="' + esc(seller.seller_id) + '"><div class="s3-seller-h">'
            + '<i><svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M5 10v10h14V10M4 10l1-6h14l1 6"></path></svg></i>'
            + '<b dir="auto">' + esc(seller.seller_name) + '</b></div>' + items + '</div>';
    }

    // dashboard.js بيتحمّل بعد layout.js، فنبدّل الدالة بعد تحميل الصفحة كلها
    window.addEventListener('load', function () { window.mprSellerCardHtml = sellerCard; });
})();
// ================= سلة النواقص: تجميع النواقص وطلبها من تاجر تاني =================
(function () {
    const esc = x => escapeHtmlValue(String(x == null ? '' : x));
    const parse = d => { if (typeof d === 'string') { try { return JSON.parse(d); } catch (e) { return null; } } return d; };
    const ar = x => String(x || '').split(/\s+[-–—]\s+/)[0].trim();
    const fmt = v => (v === undefined || v === null || v === '') ? '—' : Number(v).toLocaleString('en-US');
    const rpc = async (fn, args) => { const r = await supabaseClient.rpc(fn, args); if (r.error) throw r.error; return parse(r.data); };
    const isAdmin = () => typeof isDataCenterRowManager === 'function' && isDataCenterRowManager();
    // الترتيب: الماركة ← الشاشات الأول ← أبجدي بالموديل
    const isScreen = it => /شاش|screen|lcd/i.test(String(it.part_label || it.part || ''));
    const sortItems = arr => (arr || []).slice().sort((a, b) =>
        String(ar(a.brand_label || a.brand)).localeCompare(String(ar(b.brand_label || b.brand)), 'ar')
        || (isScreen(b) - isScreen(a))
        || String(a.model_name || '').localeCompare(String(b.model_name || ''), 'ar', { numeric: true }));

    let nkBrand = null;
    function groupParts(items) {
        const g = {};
        items.forEach(it => { const p = ar(it.part_label || it.part); (g[p] = g[p] || []).push(it); });
        return Object.keys(g)
            .sort((a, b) => (isScreen({ part_label: b }) - isScreen({ part_label: a })) || a.localeCompare(b, 'ar'))
            .map(p => [p, g[p].slice().sort((x, y) => String(x.model_name || '').localeCompare(String(y.model_name || ''), 'ar', { numeric: true }))]);
    }
    function basketText(items, owner) {
        const g = {};
        sortItems(items).forEach(it => { const b = ar(it.brand_label || it.brand); (g[b] = g[b] || []).push(it); });
        let out = '🧺 ' + (owner ? 'نواقص ' + owner : 'سلة النواقص');
        Object.keys(g).forEach(b => {
            out += '\n\n━━ ' + b + ' ━━\nالموديل | النوع | العداد | الجودة';
            groupParts(g[b]).forEach(pp => {
                out += '\n\n' + pp[0];
                pp[1].forEach(it => {
                    out += '\n' + it.model_name + ' | ' + ar(it.part_label || it.part) + ' | ' + it.qty + ' | ' + (it.price_type || '—') + (it.note ? ' | ' + it.note : '');
                });
            });
        });
        return out;
    }
    async function copyText(text) {
        try { await navigator.clipboard.writeText(text); }
        catch (e) {
            const t = document.createElement('textarea');
            t.value = text; t.style.cssText = 'position:fixed;opacity:0';
            document.body.appendChild(t); t.select(); document.execCommand('copy'); t.remove();
        }
        toast('تم نسخ السلة ✓');
    }
    function nkAskQuality() {
        return new Promise(function (resolve) {
            const ov = document.createElement('div');
            ov.className = 'nk-ov';
            ov.innerHTML = '<div class="nk-dlg"><div class="nk-dt">الجودة في الـ PDF</div>'
                + '<div class="nk-dd">تحب تظهر الجودة (اقتصادية / عادي ...) جنب كل صنف في الملف؟</div>'
                + '<div class="nk-da"><button type="button" class="nk-btn" data-v="1">مع الجودة</button>'
                + '<button type="button" class="nk-btn alt" data-v="0">من غير جودة</button></div>'
                + '<button type="button" class="nk-btn no block" data-v="x">إلغاء</button></div>';
            ov.addEventListener('click', function (e) {
                const b = e.target.closest('button');
                if (!b && e.target !== ov) return;
                const v = b ? b.dataset.v : 'x';
                ov.remove();
                resolve(v === '1' ? true : (v === '0' ? false : null));
            });
            document.body.appendChild(ov);
        });
    }
    const nkTypesCache = {};
    window.nkPickType = async function (id) {
        const it = basket.find(x => x.id === id);
        if (!it) return;
        const head = '<div class="nk-dt" dir="auto">' + esc(ar(it.part_label || it.part)) + ' — ' + esc(it.model_name) + '</div>';
        const ov = document.createElement('div');
        ov.className = 'nk-ov';
        ov.innerHTML = '<div class="nk-dlg">' + head + '<div class="nk-dd">جاري جلب الجودات المتاحة...</div></div>';
        ov.addEventListener('click', function (e) { if (e.target === ov) ov.remove(); });
        document.body.appendChild(ov);
        const key = [it.brand, it.part, it.model_name].join('|');
        let types = nkTypesCache[key];
        if (!types) {
            try { types = typesOf(await priceSellersForItem(it)).filter(Boolean); nkTypesCache[key] = types; }
            catch (e) { console.error(e); types = []; }
        }
        if (!ov.isConnected) return;
        const cur = it.price_type || '';
        const opts = [''].concat(types);
        if (cur && opts.indexOf(cur) < 0) opts.push(cur);
        const dlg = ov.querySelector('.nk-dlg');
        dlg.innerHTML = head + '<div class="nk-opts">' + opts.map(function (t, i) {
            return '<button type="button" class="nk-opt' + (t === cur ? ' on' : '') + '" data-i="' + i + '" dir="auto">' + (t ? esc(t) : 'أي جودة (بدون تحديد)') + '</button>';
        }).join('') + '</div><button type="button" class="nk-btn alt block" data-c="1">إغلاق</button>';
        dlg.onclick = async function (e) {
            const b = e.target.closest('button');
            if (!b) return;
            if (b.dataset.c) { ov.remove(); return; }
            const t = opts[Number(b.dataset.i)];
            ov.remove();
            if (t === cur) return;
            try {
                const r = await rpc('set_shortage_item_type', { p_user_id: currentUserId, p_id: id, p_type: t });
                if (r && r.success === false) { alert(r.message || 'تعذر تعديل الجودة'); return; }
                renderCart('cart');
            } catch (e2) { console.error(e2); alert('تعذر تعديل الجودة: ' + (e2 && e2.message ? e2.message : e2)); }
        };
    };
    window.nkCopyMine = async function (brand) {
        const list = brand ? basket.filter(x => ar(x.brand_label || x.brand) === brand) : basket;
        if (!list.length) return;
        const withQ = await nkAskQuality();
        if (withQ === null) return;

        const g = {};
        sortItems(list).forEach(it => { const b = ar(it.brand_label || it.brand); (g[b] = g[b] || []).push(it); });
        let body = '';
        Object.keys(g).forEach(b => {
            body += '<h2>' + esc(b) + '</h2>';
            groupParts(g[b]).forEach(pp => {
                body += '<h3>' + esc(pp[0]) + '</h3><table><tr><th>الموديل / المجموعة</th><th>النوع</th><th>العداد</th>' + (withQ ? '<th>الجودة</th>' : '') + '<th>ملاحظة</th></tr>'
                    + pp[1].map(it => '<tr><td>' + esc(it.model_name) + '</td><td>' + esc(ar(it.part_label || it.part)) + '</td><td>'
                        + esc(it.qty) + '</td>' + (withQ ? '<td>' + esc(it.price_type || '—') + '</td>' : '') + '<td>' + esc(it.note || '') + '</td></tr>').join('')
                    + '</table>';
            });
        });
        const html = '<!DOCTYPE html><html lang="ar" dir="rtl"><head><meta charset="utf-8"><title>نواقص ' + esc(currentUserName || '') + '</title>'
            + '<style>body{font-family:Cairo,Tahoma,Arial,sans-serif;padding:16px;color:#111}'
            + 'h1{font-size:18px;margin:0 0 4px}.m{color:#666;font-size:12px;margin-bottom:14px}'
            + 'h2{background:#C8F000;padding:6px 10px;border-radius:8px;font-size:15px;margin:18px 0 6px}'
            + 'h3{font-size:14px;margin:12px 0 4px}'
            + 'table{width:100%;border-collapse:collapse;margin-bottom:6px;font-size:13px}'
            + 'th,td{border:1px solid #ccc;padding:5px 8px;text-align:right}th{background:#f2f2f2}'
            + 'tr{page-break-inside:avoid}</style></head><body>'
            + '<h1>🧺 نواقص ' + esc(currentUserName || '') + '</h1>'
            + '<div class="m">' + esc(new Date().toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' })) + '</div>'
            + body + '</body></html>';

        const f = document.createElement('iframe');
        f.style.cssText = 'position:fixed;right:0;bottom:0;width:0;height:0;border:0';
        document.body.appendChild(f);
        f.contentDocument.open();
        f.contentDocument.write(html);
        f.contentDocument.close();
        setTimeout(function () {
            try { f.contentWindow.focus(); f.contentWindow.print(); } catch (e) { console.error(e); alert('تعذر فتح الطباعة'); }
            setTimeout(function () { f.remove(); }, 60000);
        }, 400);
        toast('اختار "حفظ كـ PDF" من شاشة الطباعة');

        try {
            await rpc('log_shortage_copy', {
                p_user_id: String(currentUserId),
                p_owner_name: String(currentUserName || ''),
                p_phone: String((typeof currentUserPhone !== 'undefined' && currentUserPhone) || ''),
                p_brand: brand || '',
                p_items: list.length,
                p_pieces: list.reduce((s, x) => s + (Number(x.qty) || 0), 0)
            });
        } catch (e) { console.error('copy log error', e); }
    };
    window.nkCopyBrand = () => window.nkCopyMine(nkBrand);
    window.__nkAdminBaskets = [];
    window.nkCopyAdmin = i => { const b = window.__nkAdminBaskets[i]; if (b) copyText(basketText(b.items, b.owner_name)); };
    let tab = 'cart';
    let basket = [];
    let badge = { in: 0, out: 0 };
    let badgeInit = false;
    window.__nkCand = [];

    const st = document.createElement('style');
    st.textContent = `
.nk-cartbtn{position:absolute;left:46px;top:50%;transform:translateY(-50%);width:38px;height:38px;border-radius:12px;border:1px solid var(--s3-line);background:var(--s3-card);color:var(--s3-ink);display:grid;place-items:center;cursor:pointer}
.nk-cartbtn b{position:absolute;top:-6px;right:-6px;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#D93025;color:#fff;font-size:.65rem;display:grid;place-items:center}
.nk-cartbtn b[hidden]{display:none}
.nk-tabs{display:flex;gap:6px;overflow-x:auto;margin-bottom:12px;padding:8px 4px 4px}
.nk-tab{flex:none;padding:9px 14px;border-radius:14px;border:1px solid var(--s3-line);background:var(--s3-card);color:var(--s3-ink);font:800 .8rem Cairo,sans-serif;cursor:pointer;position:relative;white-space:nowrap}
.nk-tab.on{background:var(--s3-g);color:#0B0B0B;border-color:transparent}
.nk-tab i{position:absolute;top:-6px;left:-4px;min-width:17px;height:17px;padding:0 4px;border-radius:9px;background:#D93025;color:#fff;font-size:.62rem;font-style:normal;display:grid;place-items:center}
.nk-form{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
.nk-in{flex:1;min-width:110px;height:40px;padding:0 12px;border-radius:12px;border:1px solid var(--s3-line);background:var(--s3-card);color:var(--s3-ink);font:600 .85rem Cairo,sans-serif}
.nk-qty{flex:none;width:76px;min-width:0;text-align:center}
.nk-btn{flex:none;font:800 .8rem Cairo,sans-serif;padding:10px 16px;border-radius:13px;border:0;background:var(--s3-g);color:#0B0B0B;cursor:pointer;text-decoration:none;display:inline-block;text-align:center}
.nk-btn:active{transform:scale(.97)}.nk-btn[disabled]{opacity:.6;cursor:default}
.nk-btn.alt{background:var(--s3-soft);color:var(--s3-t);border:1px solid var(--s3-line)}
.nk-btn.no{background:var(--s3-redbg);color:var(--s3-red)}
.nk-btn.block{display:block;width:100%;margin-top:10px}
.nk-item,.nk-seller,.nk-order{margin-bottom:10px}
.nk-row{display:flex;align-items:center;justify-content:space-between;gap:8px}
.nk-t{font-size:.9rem;line-height:1.7;color:var(--s3-ink);min-width:0}
.nk-d{font-size:.74rem;color:var(--s3-sub);margin:2px 0 8px}
.nk-x{flex:none;width:30px;height:30px;border-radius:10px;border:0;background:var(--s3-redbg);color:var(--s3-red);font-weight:800;cursor:pointer}
.nk-ctl{gap:10px}
.nk-step{display:flex;align-items:center;gap:2px;flex:none;border:1px solid var(--s3-line);border-radius:12px;overflow:hidden}
.nk-step button{width:34px;height:38px;border:0;background:var(--s3-soft);color:var(--s3-ink);font-size:1.1rem;font-weight:800;cursor:pointer}
.nk-step span{min-width:34px;text-align:center;font-weight:800;color:var(--s3-ink)}
.nk-line{display:flex;align-items:center;gap:8px;padding:8px 0;border-bottom:1px solid var(--s3-line);font-size:.82rem;color:var(--s3-ink)}
.nk-line:last-of-type{border-bottom:0}
.nk-line small{color:var(--s3-sub)}
.nk-ln{flex:1;min-width:0;line-height:1.6}
.nk-pr{flex:none;font-family:ui-monospace,Menlo,monospace;font-weight:800;text-align:end}
.nk-pr small{font-family:Cairo,sans-serif;font-weight:700;color:var(--s3-sub)}
.nk-total{margin-top:8px;padding:9px 12px;border-radius:14px;background:var(--s3-soft);color:var(--s3-ink);font-weight:800;font-size:.85rem;display:flex;justify-content:space-between}
.nk-okm{color:#1a8f4a;font-weight:800}.nk-nom{color:var(--s3-red);font-weight:800}
.nk-ok{margin-top:8px;padding:9px 12px;border-radius:14px;background:var(--s3-soft);color:var(--s3-t);font-weight:800;font-size:.84rem}
.nk-no{margin-top:8px;padding:9px 12px;border-radius:14px;background:var(--s3-redbg);color:var(--s3-red);font-weight:800;font-size:.84rem}
.nk-wait{margin-top:8px;padding:9px 12px;border-radius:14px;background:var(--s3-card);border:1px dashed var(--s3-line);color:var(--s3-sub);font-weight:800;font-size:.84rem}
.nk-acts{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}
.nk-meta{font-size:.7rem;color:var(--s3-sub);margin-top:6px}
.nk-det summary{cursor:pointer;font-weight:800;color:var(--s3-ink);list-style:none;display:flex;justify-content:space-between;gap:8px}
.nk-det summary::-webkit-details-marker{display:none}
.nk-addbar{display:flex;align-items:center;justify-content:center;gap:8px;cursor:pointer;font-weight:800;font-size:.9rem;color:var(--s3-ink);text-align:center;margin-bottom:10px;-webkit-tap-highlight-color:transparent}
.nk-addbar:active{transform:scale(.98)}
.nk-addbar.busy{opacity:.6;pointer-events:none}
.nk-addbar.dup{background:var(--s3-redbg,#FDE7E5)!important;border-color:#D93025!important;color:var(--s3-red,#D93025)!important;cursor:default}
.nk-brandcard{display:flex;align-items:center;justify-content:space-between;gap:8px;cursor:pointer;font-size:.95rem;font-weight:800;color:var(--s3-ink)}
.nk-brandcard:active{transform:scale(.98)}
.nk-tbl{padding-bottom:6px}
.nk-tt{font-weight:800;font-size:.9rem;color:var(--s3-ink);margin-bottom:6px}
.nk-tr{display:grid;grid-template-columns:1.3fr 1fr auto 1fr 28px;gap:6px;align-items:center;padding:7px 0;border-bottom:1px solid var(--s3-line);font-size:.78rem;color:var(--s3-ink)}
.nk-tr:last-child{border-bottom:0}
.nk-th{font-weight:800;color:var(--s3-sub);font-size:.68rem}
.nk-tr .nk-step button{width:26px;height:28px;font-size:1rem}
.nk-tr .nk-step span{min-width:24px}
.nk-tr .nk-x{width:26px;height:26px}
.nk-rn{grid-column:1/-1;font-size:.7rem;color:var(--s3-sub)}
.nk-toast{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(90px + env(safe-area-inset-bottom,0px));z-index:100;background:#0B0B0B;color:#C8F000;padding:10px 18px;border-radius:16px;font-weight:800;font-size:.85rem;box-shadow:0 12px 30px -10px rgba(0,0,0,.6);max-width:88vw;text-align:center}`;
    document.head.appendChild(st);
    const stq = document.createElement('style');
    stq.textContent = `
.nk-q{border:1px solid var(--s3-line);background:var(--s3-soft);color:var(--s3-ink);border-radius:10px;padding:4px 6px;font:700 .72rem Cairo,sans-serif;cursor:pointer;max-width:100%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.nk-q.empty{border-style:dashed;color:var(--s3-sub)}
.nk-ov{position:fixed;inset:0;z-index:120;background:rgba(0,0,0,.55);display:grid;place-items:center;padding:18px}
.nk-dlg{width:min(100%,380px);max-height:80vh;overflow-y:auto;background:var(--s3-card);color:var(--s3-ink);border:1px solid var(--s3-line);border-radius:22px;padding:16px;box-shadow:0 24px 60px -20px rgba(0,0,0,.7)}
.nk-dt{font-weight:800;font-size:.95rem;margin-bottom:6px}
.nk-dd{font-size:.8rem;color:var(--s3-sub);margin-bottom:12px;line-height:1.7}
.nk-da{display:flex;gap:8px;margin-bottom:8px}.nk-da .nk-btn{flex:1}
.nk-opts{display:flex;flex-direction:column;gap:8px;margin:10px 0}
.nk-bf{display:flex;flex-direction:column;gap:8px;margin-bottom:10px}.nk-bf .nk-sel,.nk-bs{flex:none;width:100%}.nk-dlg [hidden]{display:none!important}
.nk-opt{border:1.5px solid var(--s3-line);background:var(--s3-fld);color:var(--s3-ink);border-radius:14px;padding:10px 12px;font:700 .85rem Cairo,sans-serif;cursor:pointer;text-align:start}
.nk-opt.on{background:var(--s3-g);color:#0B0B0B;border-color:transparent}
.nk-ol{flex-wrap:wrap}.nk-ol .nk-ln{flex:1 1 100%}
.nk-sel{flex:1;min-width:0;height:36px;border-radius:10px;border:1px solid var(--s3-line);background:var(--s3-fld);color:var(--s3-ink);font:700 .78rem Cairo,sans-serif;padding:0 8px}`;
    document.head.appendChild(stq);
    const stn = document.createElement('style');
    stn.textContent = `
.nk-tbl{border-radius:26px;padding:14px 12px 8px;margin-bottom:14px;background:linear-gradient(180deg,rgba(255,255,255,.05),rgba(255,255,255,0)),var(--s3-card);box-shadow:0 18px 34px -22px rgba(0,0,0,.7)}
.nk-tt{display:flex;align-items:center;gap:8px;font-size:1.05rem;padding:0 4px 10px;margin-bottom:2px;border-bottom:1px solid var(--s3-line)}
.nk-ic{font-size:1.2rem;line-height:1}
.nk-tr{grid-template-columns:1.25fr .8fr auto 1fr auto;gap:6px;padding:10px 0}
.nk-x{width:34px;height:34px;border-radius:50%;background:#D93025;color:#fff;font-size:.9rem}
.nk-step{gap:0;border:0;background:var(--s3-soft);border-radius:14px}
.nk-tr .nk-step button{width:28px;height:36px;background:transparent;font-size:1.15rem}
.nk-qin{width:34px;height:36px;border:0;border-radius:0;background:var(--s3-card);color:var(--s3-ink);text-align:center;font:800 .95rem Cairo,sans-serif;outline:0;padding:0;-moz-appearance:textfield}
.nk-qin::-webkit-outer-spin-button,.nk-qin::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}
.nk-qin:focus{box-shadow:inset 0 0 0 2px var(--s3-g)}
.nk-q{border-radius:14px;padding:9px 8px}
.nk-q:not(.empty)::after{content:" ⌄"}
.nk-bar{display:flex;gap:10px;margin-top:4px}
.nk-bar .nk-btn{flex:1;padding:14px 12px;border-radius:18px}
.nk-btn.main{background:var(--s3-g);color:#0B0B0B;box-shadow:0 0 18px -6px var(--s3-g)}
.nk-clear{position:relative;overflow:hidden;display:block;width:100%;margin-top:12px;padding:13px;border-radius:16px;border:1px solid #D93025;background:transparent;color:#D93025;font:800 .82rem Cairo,sans-serif;-webkit-user-select:none;user-select:none;touch-action:manipulation;-webkit-touch-callout:none;cursor:pointer}
.nk-clear::before{content:"";position:absolute;inset:0;background:rgba(217,48,37,.35);transform:scaleX(0);transform-origin:right}
.nk-clear.hold::before{transform:scaleX(1);transition:transform 1.5s linear}
.nk-clear span{position:relative}
.nk-tr.nk-wt{opacity:.75;background:color-mix(in srgb,#FFD400 14%,transparent);border-radius:12px}`;
    document.head.appendChild(stn);

    function toast(msg) {
        const t = document.createElement('div');
        t.className = 'nk-toast'; t.textContent = msg;
        document.body.appendChild(t);
        setTimeout(function () { t.remove(); }, 4000);
    }
    function when(t) {
        try { return t ? new Date(t).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' }) : ''; } catch (e) { return ''; }
    }
    function waLink(n, text) {
        let d = String(n || '').replace(/\D/g, '');
        if (d.indexOf('00') === 0) d = d.slice(2);
        else if (d.charAt(0) === '0') d = '20' + d.slice(1);
        return d ? 'https://wa.me/' + d + '?text=' + encodeURIComponent(text) : '';
    }
    function contactBtns(phone, wa, text) {
        const w = waLink(wa || phone, text);
        return (phone ? '<a class="nk-btn" href="tel:' + esc(phone) + '">اتصال</a>' : '')
            + (w ? '<a class="nk-btn alt" href="' + esc(w) + '" target="_blank" rel="noopener">واتساب</a>' : '');
    }

    // ---------- أنواع الأسعار والأسعار ----------
    function parseLabel(label) {
        const m = String(label).match(/^\s*سعر\s*(.*?)\s*"(جملة|قطاعى)"\s*$/);
        return m ? { type: m[1].trim(), kind: m[2] } : { type: String(label).trim(), kind: 'سعر' };
    }
    async function priceSellers(brand, part, model) {
        const d = await rpc('get_spare_part_prices_for_buyers', { p_brand: brand, p_part: part, p_model_name: model, p_user_id: currentUserId });
        return d && Array.isArray(d.sellers) ? d.sellers : [];
    }
    const GROUP_PARTS = ['screen', 'battery', 'internal_speaker', 'external_speaker', 'socket'];
    async function priceSellersForItem(it) {
        if (GROUP_PARTS.includes(String(it.part))) {
            try {
                const d = await rpc('get_spare_part_prices_for_group', { p_brand: it.brand, p_part: it.part, p_group: it.model_name, p_user_id: currentUserId });
                const s = d && Array.isArray(d.sellers) ? d.sellers : [];
                if (s.length) return s;
            } catch (e) { console.error(e); }
        }
        return priceSellers(it.brand, it.part, it.model_name);
    }
    function typesOf(sellers) {
        const out = [];
        sellers.forEach(s => (s.items || []).forEach(it => (it.prices || []).forEach(p => {
            const t = parseLabel(p.label).type;
            if (!out.includes(t)) out.push(t);
        })));
        return out;
    }
    // جملة لو متاحة (تاجر/مندوب/مدير)، وإلا قطاعى (الفني). السيرفر هو اللي بيخفي الجملة عن الفني.
    function pickPrice(seller, type) {
        let w = null, r = null, s = null;
        (seller.items || []).forEach(it => (it.prices || []).forEach(p => {
            const L = parseLabel(p.label);
            if (L.type !== (type || '')) return;
            const v = Number(p.value);
            if (!isFinite(v)) return;
            if (L.kind === 'جملة' && w === null) w = v;
            else if (L.kind === 'قطاعى' && r === null) r = v;
            else if (L.kind === 'سعر' && s === null) s = v;
        }));
        if (w !== null) return { value: w, kind: 'جملة' };
        if (r !== null) return { value: r, kind: 'قطاعى' };
        if (s !== null) return { value: s, kind: 'سعر' };
        return null;
    }

    // ---------- كارت "أضف للنواقص" في شاشة القطعة ----------
    async function injectAddCard(partName) {
        if (!currentUserId) return;
        const box = document.getElementById('mprBox');
        if (!box || box.querySelector('#nkAddCard')) return;
        const brandSlug = sdcBrandSlug(selectedBrand), partSlug = sdcPartSuffix(partName);
        if (!brandSlug || !partSlug) return;
        let have = [];   // الجودات المسجلة ناقصة بالفعل لهذا الموديل ('' = كل الجودات)
        try {
            const mine = await rpc('get_my_shortage_items', { p_user_id: currentUserId });
            const list = Array.isArray(mine) ? mine : [];
            const typesFor = function (n) {
                return list.filter(function (x) {
                    return String(x.brand) === String(brandSlug) && String(x.part) === String(partSlug)
                        && String(x.model_name).trim() === String(n).trim();
                }).map(function (x) { return String(x.price_type || ''); });
            };
            let names = [selectedModel];
            if (GROUP_PARTS.includes(String(partSlug))) {
                const g = await rpc('get_model_part_groups', { p_brand: brandSlug, p_part: partSlug, p_model_name: selectedModel });
                const groups = Array.isArray(g) ? g.map(String) : [];
                if (groups.length) names = names.concat(groups);
            }
            names.forEach(function (n) { typesFor(n).forEach(function (t) { if (have.indexOf(t) < 0) have.push(t); }); });
        } catch (e) { console.error('nk exists check', e); }
        const exists = have.indexOf('') >= 0;
        const box2 = document.getElementById('mprBox');
        if (!box2 || box2.querySelector('#nkAddCard') || selectedPart !== partName) return;

        const el = document.createElement('div');
        el.className = 's3-sec nk-addbar';
        el.id = 'nkAddCard';
        el.setAttribute('role', 'button');
        el.tabIndex = 0;
        el.dataset.type = '';
        nkSetAddState(el, have);
        el.onclick = function () { nkAdd(el); };

        const place = function () {
            const secs = Array.from(box2.querySelectorAll('.s3-sec')).filter(function (x) {
                return x !== el && /توافق|توفيق/.test(x.textContent.slice(0, 80));
            });
            const compat = secs[secs.length - 1];
            if (compat) { if (compat.nextElementSibling !== el) compat.insertAdjacentElement('afterend', el); }
            else if (box2.lastElementChild !== el) box2.appendChild(el);
        };
        box2.appendChild(el);
        place();
        new MutationObserver(place).observe(box2, { childList: true, subtree: true });
    }
    // حالة زرار الإضافة حسب الجودات المسجلة ناقصة ('' = كل الجودات)
    function nkSetAddState(el, have) {
        el.dataset.have = JSON.stringify(have || []);
        const all = (have || []).indexOf('') >= 0;
        const some = (have || []).filter(Boolean);
        el.classList.toggle('dup', all);
        const pg = document.getElementById('mprBox');
        if (pg) pg.classList.toggle('nk-allout', all);   // نور أحمر خفيف على الصفحة لما كل الجودات تتضاف
        const s = el.querySelector('span') || el.appendChild(document.createElement('span'));
        s.textContent = all ? '⛔ موجودة بالفعل في سلة النواقص (كل الجودات)'
            : (some.length ? '🧺 ناقص عندك: ' + some.join('، ') + ' • أضف جودة أخرى' : '🧺 أضف لنواقص المحل');
    }
    // قائمة اختيار الجودات الناقصة (متعددة). بترجّع مصفوفة الجودات المختارة ('' = كل الجودات) أو null لو اتلغت
    function nkPickTypes(types, have) {
        return new Promise(function (resolve) {
            const opts = [''].concat(types);
            (have || []).forEach(function (h) { if (h && opts.indexOf(h) < 0) opts.push(h); });
            const ov = document.createElement('div');
            ov.className = 'nk-ov';
            ov.innerHTML = '<div class="nk-dlg"><div class="nk-dt">إيه الجودة الناقصة عندك؟</div>'
                + '<div class="nk-dd">علّم على الجودات الناقصة (تقدر تختار أكتر من واحدة). «كل الجودات» بتخفي سعرك لهذا الموديل بالكامل.</div>'
                + '<div class="nk-opts">' + opts.map(function (t, i) {
                    const done = t !== '' && (have || []).indexOf(t) >= 0;
                    return '<label class="nk-opt" style="display:flex;align-items:center;gap:8px"><input type="checkbox" data-i="' + i + '"'
                        + (done ? ' checked disabled' : '') + '><span dir="auto">' + (t ? esc(t) : 'كل الجودات') + (done ? ' (مسجلة)' : '') + '</span></label>';
                }).join('') + '</div>'
                + '<div class="nk-da"><button type="button" class="nk-btn" data-ok="1">إضافة</button>'
                + '<button type="button" class="nk-btn alt" data-no="1">إلغاء</button></div></div>';
            const boxes = function () { return Array.from(ov.querySelectorAll('input[type=checkbox]')); };
            ov.addEventListener('change', function (e) {
                const c = e.target;
                if (!c || c.type !== 'checkbox') return;
                if (c.dataset.i === '0') {
                    boxes().forEach(function (b) { if (b !== c && !(b.checked && b.disabled)) { b.checked = false; b.disabled = c.checked; } });
                }
            });
            ov.addEventListener('click', function (e) {
                if (e.target === ov || (e.target.closest && e.target.closest('[data-no]'))) { ov.remove(); resolve(null); return; }
                if (e.target.closest && e.target.closest('[data-ok]')) {
                    const picked = boxes().filter(function (b) { return b.checked && !b.disabled; })
                        .map(function (b) { return opts[Number(b.dataset.i)]; });
                    if (!picked.length) { toast('علّم على جودة واحدة على الأقل'); return; }
                    ov.remove();
                    resolve(picked);
                }
            });
            document.body.appendChild(ov);
        });
    }
    window.nkAdd = async function (el) {
        if (el.classList.contains('dup')) { toast('القطعة دي موجودة بالفعل في السلة (كل الجودات)'); return; }
        if (el.classList.contains('busy')) return;
        el.classList.add('busy');
        try {
            const brandSlug = sdcBrandSlug(selectedBrand), partSlug = sdcPartSuffix(selectedPart);
            let have = [];
            try { have = JSON.parse(el.dataset.have || '[]'); } catch (e) {}
            let types = [];
            try { types = typesOf(await priceSellersForItem({ brand: brandSlug, part: partSlug, model_name: selectedModel })).filter(Boolean); }
            catch (e) { console.error(e); }
            // لو مفيش جودات معروفة للموديل ده نضيفه بدون تحديد جودة (زي الأول)
            const chosen = types.length ? await nkPickTypes(types, have) : [''];
            if (!chosen || !chosen.length) { el.classList.remove('busy'); return; }
            let fail = null;
            for (const t of chosen) {
                const r = await rpc('add_shortage_item', {
                    p_user_id: currentUserId,
                    p_brand: brandSlug, p_brand_label: selectedBrand,
                    p_model: selectedModel,
                    p_part: partSlug, p_part_label: selectedPart,
                    p_price_type: t,
                    p_qty: 1,
                    p_note: null
                });
                if (r && r.success === false) { fail = r.message || 'تعذر الإضافة'; break; }
                if (have.indexOf(t) < 0) have.push(t);
            }
            nkSetAddState(el, have);
            if (fail) alert(fail); else toast('تمت الإضافة لسلة النواقص ✓');
        } catch (e) { console.error(e); alert('تعذر الإضافة: ' + (e && e.message ? e.message : e)); }
        el.classList.remove('busy');
    };

    window.addEventListener('load', function () {
        const orig = window.renderBuyPartScreen;
        if (typeof orig === 'function') {
            window.renderBuyPartScreen = async function (partName) {
                await orig.apply(this, arguments);
                try { await injectAddCard(partName); } catch (e) { console.error(e); }
            };
        }
    });

    // ---------- زرار السلة في الهيدر + العدّاد ----------
    function paintBadge() {
        const b = document.querySelector('.nk-cartbtn b');
        if (!b) return;
        const n = (badge.in || 0) + (badge.out || 0);
        b.textContent = n > 99 ? '99+' : String(n);
        b.hidden = !n;
    }
    function ensureCartBtn() {
        const nav = document.querySelector('#appContainer .app-topbar .navbar');
        if (!nav || !currentUserId || nav.querySelector('.nk-cartbtn')) return;
        const b = document.createElement('button');
        b.type = 'button'; b.className = 'nk-cartbtn';
        b.setAttribute('aria-label', 'سلة النواقص');
        b.onclick = function () { window.nkOpen(); };
        b.innerHTML = uiIcon('cart', 'w-5 h-5') + '<b hidden></b>';
        nav.appendChild(b);
        paintBadge();
    }
    const host = document.getElementById('appContainer');
    if (host) new MutationObserver(ensureCartBtn).observe(host, { childList: true });
    ensureCartBtn();

    async function refreshBadge() {
        if (!currentUserId || document.hidden) return;
        try {
            const d = (await rpc('get_shortage_badge', { p_user_id: currentUserId })) || {};
            const nb = { in: Number(d.in) || 0, out: Number(d.out) || 0 };
            if (badgeInit) {
                if (nb.in > badge.in) toast('وصلك طلب نواقص جديد 🔔');
                else if (nb.out > badge.out) toast('فيه رد على طلب النواقص بتاعك 🔔');
            }
            badge = nb; badgeInit = true;
            paintBadge();
        } catch (e) {}
    }
    setInterval(refreshBadge, 20000);
    setTimeout(refreshBadge, 3000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) refreshBadge(); });

    // ---------- الشاشة الرئيسية للسلة ----------
    async function render() {
        if (!currentUserId) { if (typeof renderLoginScreen === 'function') renderLoginScreen(); return; }
        const tabs = [['cart', 'السلة'], ['out', 'طلباتي'], ['in', 'واردة']];
        if (isAdmin()) tabs.push(['ab', 'سلات التجار'], ['ac', 'سجل النسخ'], ['ao', 'كل الطلبات']);
        if (!tabs.some(t => t[0] === tab)) tab = 'cart';
        const my = tab;
        document.getElementById('appContainer').innerHTML = getHeaderTemplate()
            + s3BarHtml('renderMenuScreen()', 'سلة النواقص')
            + '<div class="s3-scroll"><div class="nk-tabs">'
            + tabs.map(t => '<button type="button" class="nk-tab' + (t[0] === my ? ' on' : '') + '" onclick="nkOpen(\'' + t[0] + '\')">' + t[1]
                + (t[0] === 'in' && badge.in ? '<i>' + badge.in + '</i>' : '')
                + (t[0] === 'out' && badge.out ? '<i>' + badge.out + '</i>' : '') + '</button>').join('')
            + '</div><div id="nkBody"><div class="s3-empty">جاري التحميل...</div></div></div>';
        try {
            if (my === 'cart') await renderCart(my);
            else if (my === 'out' || my === 'in') await renderOrders(my);
            else if (my === 'ab') await renderAdminBaskets(my);
            else if (my === 'ac') await renderAdminCopies(my);
            else await renderAdminOrders(my);
        } catch (e) {
            const b = document.getElementById('nkBody');
            if (b && tab === my) b.innerHTML = '<div class="s3-errt">تعذر التحميل: ' + esc(e && e.message ? e.message : e) + '</div>';
        }
    }
    window.nkOpen = function (which) {
        if (which) tab = which;
        else if (badge.in > 0) tab = 'in';
        else if (badge.out > 0) tab = 'out';
        else tab = 'cart';
        render();
    };

    // ---------- إضافة نواقص بالجملة من داخل السلة: القطعة ← الجودة ← الماركة ----------
    const nkNamesCache = {};
    const nkList = d => Array.isArray(d) ? d : [];
    async function nkPool(list, size, fn) {
        let i = 0;
        await Promise.all(Array.from({ length: size }, async () => { while (i < list.length) await fn(list[i++]); }));
    }
    // القطع اللي ليها مجموعات بترجّع أسماء المجموعات، والباقي أسماء الموديلات
    async function nkNames(brand, part, progress) {
        const key = brand + '|' + part;
        if (nkNamesCache[key]) return nkNamesCache[key];
        const models = [...new Set(nkList(await rpc('get_models', { p_brand: brand })).map(r => r.model_name).filter(Boolean))];
        let names = models, skipped = 0;
        if (GROUP_PARTS.includes(part)) {
            const found = new Set();
            let done = 0;
            await nkPool(models, 8, async m => {
                const g = nkList(await rpc('get_model_part_groups', { p_brand: brand, p_part: part, p_model_name: m }));
                if (g.length) g.forEach(x => found.add(String(x).trim())); else skipped++;
                progress(++done, models.length);
            });
            names = [...found];
        }
        names.sort((a, b) => a.localeCompare(b, 'ar', { numeric: true }));
        return (nkNamesCache[key] = { names: names, skipped: skipped });
    }
    window.nkBulkOpen = async function () {
        const ov = document.createElement('div');
        ov.className = 'nk-ov';
        ov.innerHTML = '<div class="nk-dlg"><div class="nk-dt">أضف المزيد من النواقص</div>'
            + '<div class="nk-bf"><select class="nk-sel" data-f="part" aria-label="القطعة"><option value="">١. اختار القطعة</option></select>'
            + '<select class="nk-sel" data-f="type" aria-label="الجودة"><option value="">٢. الجودة (اختياري)</option></select>'
            + '<select class="nk-sel" data-f="brand" aria-label="الماركة"><option value="">٣. اختار الماركة</option></select></div>'
            + '<div class="nk-da" hidden data-modes><button type="button" class="nk-btn" data-mode="need">أحدد الناقص</button>'
            + '<button type="button" class="nk-btn alt" data-mode="have">أحدد الموجود عندي</button></div>'
            + '<div class="nk-dd" data-msg></div><input class="nk-sel nk-bs" data-q type="search" placeholder="ابحث في القائمة" hidden>'
            + '<div class="nk-opts" data-items></div>'
            + '<div class="nk-da"><button type="button" class="nk-btn" data-save disabled>إضافة للسلة</button>'
            + '<button type="button" class="nk-btn alt" data-close>إغلاق</button></div></div>';
        document.body.appendChild(ov);
        const $ = q => ov.querySelector(q);
        const part = $('[data-f=part]'), type = $('[data-f=type]'), brand = $('[data-f=brand]');
        const msg = $('[data-msg]'), box = $('[data-items]'), save = $('[data-save]'), search = $('[data-q]');
        let mode = 'need', names = [], mine = [], marked = new Set(), run = 0, busy = false, ready = false;

        const slugs = () => ({ b: sdcBrandSlug(brand.value), p: sdcPartSuffix(part.value) });
        const inCart = n => {
            const k = slugs();
            return mine.some(x => String(x.brand) === k.b && String(x.part) === k.p && String(x.model_name).trim() === n
                && (!type.value || !x.price_type || x.price_type === type.value));
        };
        const missing = () => names.filter(n => !inCart(n) && (mode === 'need' ? marked.has(n) : !marked.has(n)));
        function count() {
            // في وضع "الموجود عندي" لازم تعلّم على حاجة واحدة على الأقل، عشان ما نضيفش القايمة كلها بالغلط
            const n = ready && marked.size ? missing().length : 0;
            save.disabled = busy || !n;
            save.textContent = n ? 'إضافة ' + n + ' للسلة' : 'إضافة للسلة';
        }
        function draw() {
            const q = search.value.trim().toLowerCase();
            box.innerHTML = names.map((n, i) => {
                const had = inCart(n);
                return n.toLowerCase().includes(q) ? '<label class="nk-opt" style="display:flex;gap:8px"><input type="checkbox" data-i="' + i + '"'
                    + (had ? ' disabled' : (marked.has(n) ? ' checked' : '')) + '><span dir="auto">' + esc(n) + (had ? ' (في السلة)' : '') + '</span></label>' : '';
            }).join('');
            ov.querySelectorAll('[data-mode]').forEach(b => b.classList.toggle('alt', b.dataset.mode !== mode));
            msg.textContent = !ready ? '' : (mode === 'need' ? 'علّم على الناقص عندك.' : 'علّم على الموجود عندك، وأي حاجة من غير علامة هتتضاف للنواقص.')
                + (nkNamesCache[slugs().b + '|' + slugs().p].skipped ? ' (فيه موديلات من غير مجموعة للقطعة دي ومش ظاهرة.)' : '');
            count();
        }
        async function load() {
            const my = ++run;
            ready = false; names = []; marked = new Set(); search.value = '';
            type.length = 1;
            $('[data-modes]').hidden = search.hidden = true;
            draw();
            if (!part.value || !brand.value) return;
            const k = slugs();
            if (!k.b || !k.p) { msg.textContent = 'القطعة أو الماركة دي مش معروفة.'; return; }
            msg.textContent = 'جاري التحميل...';
            try {
                const res = await nkNames(k.b, k.p, (d, t) => { if (my === run) msg.textContent = 'جاري جلب المجموعات ' + d + ' / ' + t; });
                mine = nkList(await rpc('get_my_shortage_items', { p_user_id: currentUserId }));
                if (my !== run) return;
                names = res.names; ready = true;
                $('[data-modes]').hidden = search.hidden = !names.length;
                draw();
                if (!names.length) { msg.textContent = 'مفيش مجموعات أو موديلات للاختيار ده.'; return; }
                // الجودات المتاحة (من أول 30 صنف) بتتحمّل في الخلفية
                const seen = new Set();
                await nkPool(names.slice(0, 30), 4, async n => {
                    if (my !== run) return;
                    try {
                        typesOf(await priceSellersForItem({ brand: k.b, part: k.p, model_name: n })).forEach(t => {
                            if (my === run && t && !seen.has(t)) { seen.add(t); type.add(new Option(t, t)); }
                        });
                    } catch (e) { console.error(e); }
                });
            } catch (e) { console.error(e); if (my === run) msg.textContent = 'تعذر التحميل: ' + (e.message || e); }
        }
        ov.addEventListener('change', e => {
            const t = e.target;
            if (t === part || t === brand) load();
            else if (t === type) draw();
            else if (t.dataset.i !== undefined) { const n = names[t.dataset.i]; t.checked ? marked.add(n) : marked.delete(n); count(); }
        });
        search.oninput = draw;
        ov.addEventListener('click', async e => {
            const b = e.target.closest('button');
            if (!b || busy) return;
            if (b.hasAttribute('data-close')) { run++; ov.remove(); return; }
            if (b.dataset.mode) { if (mode !== b.dataset.mode) { mode = b.dataset.mode; marked = new Set(); draw(); } return; }
            if (!b.hasAttribute('data-save')) return;
            const list = missing();
            if (!confirm('هيتضاف ' + list.length + ' صنف لسلة النواقص. تمام؟')) return;
            busy = true; count();
            ov.querySelectorAll('select,input,button').forEach(x => x.disabled = true);
            const k = slugs();
            let added = 0, fail = '';
            try {
                for (const n of list) {
                    const r = await rpc('add_shortage_item', { p_user_id: currentUserId, p_brand: k.b, p_brand_label: brand.value,
                        p_model: n, p_part: k.p, p_part_label: part.value, p_price_type: type.value, p_qty: 1, p_note: null });
                    if (r && r.success === false) { fail = r.message || 'تعذر الإضافة'; break; }
                    msg.textContent = 'جاري الإضافة ' + (++added) + ' / ' + list.length;
                }
            } catch (err) { console.error(err); fail = err.message || String(err); }
            ov.remove();
            if (fail) alert('اتضاف ' + added + ' من ' + list.length + '. ' + fail); else toast('تمت إضافة ' + added + ' صنف ✓');
            if (tab === 'cart') renderCart('cart');
        });
        try {
            const [parts, brands] = await Promise.all([rpc('get_spare_parts'), rpc('get_brands')]);
            nkList(parts).forEach(x => part.add(new Option(ar(x), x)));
            nkList(brands).forEach(x => brand.add(new Option(x, x)));
        } catch (e) { console.error(e); msg.textContent = 'تعذر تحميل القطع والماركات: ' + (e.message || e); }
    };
    const nkBulkBtn = '<button type="button" class="nk-btn main block" style="margin-bottom:10px" onclick="nkBulkOpen()">➕ أضف المزيد من النواقص</button>';

    // ---------- تاب السلة (الشكل الجديد) ----------
    function brandsView() {
        const g = {};
        basket.forEach(x => {
            const b = ar(x.brand_label || x.brand);
            const o = g[b] = g[b] || { n: 0, q: 0 };
            o.n++; o.q += Number(x.qty) || 0;
        });
        const names = Object.keys(g).sort((a, b) => a.localeCompare(b, 'ar'));
        window.__nkBrands = names;
        const pieces = basket.reduce((s, x) => s + (Number(x.qty) || 0), 0);
        return '<div class="nk-sum"><div><b>' + basket.length + '</b>صنف</div><div><b>' + pieces + '</b>قطعة</div></div>'
            + '<div class="nk-d" style="text-align:center">اختار الماركة عشان تشوف نواقصها</div>'
            + names.map((b, i) => '<div class="s3-sec nk-brandcard" onclick="nkPickBrand(' + i + ')"><span dir="auto">' + esc(b) + '</span>'
                + '<span class="s3-count">' + g[b].n + ' صنف • ' + g[b].q + ' قطعة</span></div>').join('')
            + '<button type="button" class="nk-clear" onpointerdown="nkHoldStart(this)" onpointerup="nkHoldEnd(this)" onpointerleave="nkHoldEnd(this)" onpointercancel="nkHoldEnd(this)" oncontextmenu="return false"><span>🗑️ تفريغ سلة النواقص كلها (اضغط مطولاً)</span></button>'
            + '<div class="nk-bar" style="margin-top:12px"><button type="button" class="nk-btn alt" onclick="nkCopyMine()">📄 PDF للكل</button>'
            + '<button type="button" class="nk-btn main" onclick="nkChoose()">اطلب من تاجر</button></div>';
    }
    function brandView(b) {
        const list = basket.filter(x => ar(x.brand_label || x.brand) === b);
        let html = '<button type="button" class="nk-btn alt" style="margin-bottom:10px" onclick="nkPickBrand(-1)">← الماركات</button>'
            + '<div class="nk-brand"><b dir="auto">' + esc(b) + '</b><span>' + list.length + '</span></div>';
        groupParts(list).forEach(pp => {
            html += '<div class="s3-sec nk-tbl"><div class="nk-tt"><span class="nk-ic">' + nkPartIcon(pp[0]) + '</span><span dir="auto">' + esc(pp[0]) + '</span></div>'
                + '<div class="nk-tr nk-th"><span>الموديل / المجموعة</span><span>النوع</span><span>العداد</span><span>الجودة</span><span></span></div>'
                + pp[1].map(it => '<div class="nk-tr' + (it.pending_order_id ? ' nk-wt' : '') + '" id="nk-i-' + it.id + '">'
                    + '<span dir="auto">' + esc(it.model_name) + '</span>'
                    + '<span dir="auto">' + esc(ar(it.part_label || it.part)) + '</span>'
                    + '<span class="nk-step"><button type="button" onclick="nkQty(' + it.id + ',-1)">−</button>'
                    + '<input type="text" inputmode="numeric" enterkeyhint="next" class="nk-qin" id="nk-q-' + it.id + '" value="' + it.qty + '" onfocus="this.select()" onchange="nkQtySet(' + it.id + ',this)" onkeydown="nkQtyKey(event,this)" aria-label="العدد">'
                    + '<button type="button" onclick="nkQty(' + it.id + ',1)">+</button></span>'
                    + '<button type="button" class="nk-q' + (it.price_type ? '' : ' empty') + '" onclick="nkPickType(' + it.id + ')" dir="auto">' + esc(it.price_type || 'اختر ▾') + '</button>'
                    + '<button type="button" class="nk-x" onclick="nkDel(' + it.id + ')" aria-label="حذف">✕</button>'
                    + (it.pending_order_id ? '<div class="nk-rn" style="color:#b8860b;font-weight:800">⏳ في انتظار رد التاجر، لسه ناقص</div>' : '')
                    + (it.note ? '<div class="nk-rn" dir="auto">📝 ' + esc(it.note) + '</div>' : '')
                    + '</div>').join('')
                + '</div>';
        });
        return html + '<div class="nk-bar"><button type="button" class="nk-btn alt" onclick="nkCopyBrand()">📄 PDF ' + esc(b) + '</button>'
            + '<button type="button" class="nk-btn main" onclick="nkChoose()">اطلب من تاجر</button></div>';
    }
    window.nkPickBrand = function (i) {
        nkBrand = i < 0 ? null : ((window.__nkBrands || [])[i] || null);
        renderCart('cart');
    };
    let nkWaiting = [];
    let nkOrdSt = {};
    let nkLocked = [];
    // يعرض بس الأصناف اللي التاجر أكدها (في الطريق). المعلّق بيفضل في جدول الماركة.
    function nkLockedHtml() {
        if (!nkLocked.length) return '';
        const g = {};
        nkLocked.forEach(it => { (g[it.pending_order_id] = g[it.pending_order_id] || []).push(it); });
        return '<div class="nk-d" style="text-align:center;margin-top:14px">🚚 أصناف أكدها التاجر وفي الطريق. مش هتتطلب تاني لحد ما تأكد الاستلام</div>'
            + Object.keys(g).map(oid => '<div class="s3-sec nk-order">'
                + g[oid].map(it => '<div class="nk-line"><span class="nk-ln" dir="auto">' + esc(ar(it.part_label || it.part)) + ' — ' + esc(it.model_name)
                    + (it.price_type ? ' (' + esc(it.price_type) + ')' : '') + ' × ' + esc(it.qty) + '</span></div>').join('')
                + '<div class="nk-acts"><button type="button" class="nk-btn" onclick="nkReceived(' + oid + ',true,this)">تم الاستلام</button>'
                + '<button type="button" class="nk-btn no" onclick="nkReceived(' + oid + ',false,this)">لم يصلني</button></div></div>').join('');
    }
    async function renderCart(my) {
        const d = await rpc('get_my_shortage_items', { p_user_id: currentUserId });
        const all = sortItems(Array.isArray(d) ? d : []);
        const pend = all.filter(x => x.pending_order_id);
        nkOrdSt = {};
        if (pend.length) {
            try {
                const od = await rpc('get_shortage_orders', { p_user_id: currentUserId, p_box: 'out' });
                (Array.isArray(od) ? od : []).forEach(o => { nkOrdSt[o.id] = o; });
            } catch (e) { console.error('orders status', e); }
        }
        // المعلّق (لسه التاجر ماردش) يفضل ظاهر في السلة. بس المؤكد (في الطريق) هو اللي يتقفل
        const isWaiting = x => x.pending_order_id && (nkOrdSt[x.pending_order_id] || {}).status !== 'confirmed';
        nkWaiting = all.filter(isWaiting);
        basket = all.filter(x => !x.pending_order_id || isWaiting(x));
        nkLocked = all.filter(x => x.pending_order_id && !isWaiting(x));
        const body = document.getElementById('nkBody');
        if (!body || tab !== my) return;
        if (!basket.length) {
            nkBrand = null;
            body.innerHTML = nkBulkBtn + '<div class="s3-empty">سلة النواقص فاضية.<br>افتح أي قطعة من «شراء قطع الغيار» واضغط «أضف لنواقص المحل».</div>' + nkLockedHtml();
            return;
        }
        if (nkBrand && !basket.some(x => ar(x.brand_label || x.brand) === nkBrand)) nkBrand = null;
        body.innerHTML = nkBulkBtn + (nkBrand ? brandView(nkBrand) : brandsView()) + nkLockedHtml();
        nkMarkLast();
    }
    async function saveItem(it) {
        try { await rpc('update_shortage_item', { p_user_id: currentUserId, p_id: it.id, p_qty: it.qty, p_note: it.note || null }); }
        catch (e) { console.error(e); alert('تعذر حفظ التعديل'); }
    }
    window.nkQty = function (id, delta) {
        const it = basket.find(x => x.id === id);
        if (!it) return;
        it.qty = Math.max(1, Math.min(999, (Number(it.qty) || 1) + delta));
        const s = document.getElementById('nk-q-' + id);
        if (s) s.value = it.qty;
        saveItem(it);
    };
    function nkPartIcon(n) {
        n = String(n || '');
        if (/شاش|screen|lcd/i.test(n)) return '📱';
        if (/بطار|battery/i.test(n)) return '🔋';
        if (/سماع|speaker/i.test(n)) return '🔊';
        return '🔧';
    }
    const nkToNum = v => Number(String(v).replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632).replace(/[^\d]/g, ''));
    window.nkQtySet = function (id, el) {
        const it = basket.find(x => x.id === id);
        if (!it) return;
        let n = nkToNum(el.value);
        if (!n || n < 1) n = 1;
        n = Math.min(999, n);
        el.value = n;
        if (Number(it.qty) === n) return;
        it.qty = n;
        saveItem(it);
    };
    window.nkQtyKey = function (e, el) {
        if (e.key !== 'Enter') return;
        e.preventDefault();
        const all = Array.from(document.querySelectorAll('.nk-qin'));
        const nx = all[all.indexOf(el) + 1];
        if (nx) { nx.focus(); nx.select(); } else el.blur();
    };
    function nkMarkLast() {
        const a = document.querySelectorAll('.nk-qin');
        a.forEach((x, i) => x.setAttribute('enterkeyhint', i === a.length - 1 ? 'done' : 'next'));
    }
    let nkHoldT = null;
    window.nkHoldStart = function (btn) {
        clearTimeout(nkHoldT);
        btn.classList.add('hold');
        nkHoldT = setTimeout(function () { nkHoldT = null; btn.classList.remove('hold'); nkClearAll(); }, 1500);
    };
    window.nkHoldEnd = function (btn) {
        if (!nkHoldT) return;
        clearTimeout(nkHoldT); nkHoldT = null;
        btn.classList.remove('hold');
        toast('اضغط مطولاً لتفريغ السلة');
    };
    async function nkClearAll() {
        // الأصناف المعلقة (في طلب عند تاجر) ما بتتمسحش
        const ids = basket.filter(x => !x.pending_order_id).map(x => x.id);
        if (!ids.length) return;
        try {
            await Promise.all(ids.map(id => rpc('delete_shortage_item', { p_user_id: currentUserId, p_id: id })));
            toast('تم تفريغ سلة النواقص');
        } catch (e) { console.error(e); alert('تعذر تفريغ السلة'); }
        nkBrand = null;
        renderCart('cart');
    }
    window.nkNote = function (id, val) {
        const it = basket.find(x => x.id === id);
        if (!it) return;
        it.note = String(val || '').trim();
        saveItem(it);
    };
    window.nkDel = async function (id) {
        if (!confirm('حذف الصنف من السلة؟')) return;
        try {
            await rpc('delete_shortage_item', { p_user_id: currentUserId, p_id: id });
            renderCart('cart');
        } catch (e) { console.error(e); alert('تعذر الحذف'); }
    };
    // ---------- اختيار التاجر (السعر قدام كل صنف: جملة للتاجر، قطاعى للفني) ----------
    window.nkChoose = async function () {
        const avail = basket.filter(x => !x.pending_order_id);   // المعلّق مش بيتطلب تاني
        if (!avail.length) { toast('كل أصنافك معلقة عند تاجر، استنى رده'); return; }
        const my = 'cart';
        const body = document.getElementById('nkBody');
        if (body) body.innerHTML = '<div class="s3-empty">جاري جلب أسعار التجار...</div>';

        const combos = {};
        avail.forEach(it => { const k = [it.brand, it.part, it.model_name].join('|'); (combos[k] = combos[k] || []).push(it); });
        const keys = Object.keys(combos);
        const byCombo = {};
        let idx = 0;
        async function worker() {
            while (idx < keys.length) {
                const k = keys[idx++], f = combos[k][0];
                try { byCombo[k] = await priceSellersForItem(f); } catch (e) { byCombo[k] = []; }
            }
        }
        await Promise.all([worker(), worker(), worker(), worker()]);
        if (tab !== my) return;

        const cand = {};
        avail.forEach(it => {
            const k = [it.brand, it.part, it.model_name].join('|');
            (byCombo[k] || []).forEach(s => {
                if (String(s.seller_id) === String(currentUserId)) return;
                const opts = wholesaleOptions(s);
                if (!opts.length) return;
                let sel;
                if (it.price_type) {
                    const m = opts.find(o => o.type === it.price_type);
                    if (!m) return;
                    sel = m.type;
                } else {
                    sel = opts.slice().sort((x, y) => x.value - y.value)[0].type;
                }
                const c = cand[s.seller_id] = cand[s.seller_id] || { id: s.seller_id, name: s.seller_name, lines: [] };
                c.lines.push({ it: it, opts: opts, sel: sel });
            });
        });
        const list = Object.values(cand);
        list.forEach(c => { c.total = candTotal(c); });
        list.sort((x, y) => y.lines.length - x.lines.length || x.total - y.total);
        window.__nkCand = list;
        nkDrawCands();
    };

    // الجملة بس: بنعرض أسعار الجملة (أو السعر الموحّد) ونتجاهل القطاعى
    function wholesaleOptions(seller) {
        const out = [];
        (seller.items || []).forEach(si => (si.prices || []).forEach(p => {
            const L = parseLabel(p.label);
            if (L.kind === 'قطاعى') return;
            const v = Number(p.value);
            if (!isFinite(v)) return;
            if (out.some(o => o.type === L.type)) return;
            out.push({ type: L.type, value: v, kind: L.kind });
        }));
        return out;
    }
    const curOpt = l => l.opts.find(o => o.type === l.sel) || l.opts[0];
    const candTotal = c => c.lines.reduce((t, l) => t + curOpt(l).value * (Number(l.it.qty) || 1), 0);

    function nkDrawCands() {
        const b = document.getElementById('nkBody');
        if (!b || tab !== 'cart') return;
        const back = '<button type="button" class="nk-btn alt" style="margin-bottom:10px" onclick="nkOpen(\'cart\')">← رجوع للسلة</button>';
        const all = window.__nkCand || [];
        const list = all.filter(c => c.lines.length);
        const total = basket.filter(x => !x.pending_order_id).length;
        if (!list.length) {
            b.innerHTML = back + '<div class="s3-empty">' + (all.length ? 'شلت كل الأصناف من العرض، ارجع للسلة.' : 'مفيش تاجر عنده سعر جملة لأي صنف في سلتك حالياً.') + '</div>';
            return;
        }
        b.innerHTML = back + list.map(c => {
            const ci = all.indexOf(c);
            return '<div class="s3-sec nk-seller">'
                + '<div class="s3-sec-h"><b dir="auto">' + esc(c.name) + '</b><span class="s3-count">' + c.lines.length + ' / ' + total + '</span></div>'
                + c.lines.map((l, li) => {
                    const o = curOpt(l);
                    return '<div class="nk-line nk-ol"><span class="nk-ln" dir="auto">' + esc(ar(l.it.part_label || l.it.part)) + ' — ' + esc(l.it.model_name) + ' × ' + esc(l.it.qty) + '</span>'
                        + '<select class="nk-sel" onchange="nkLineType(' + ci + ',' + li + ',this.value)">'
                        + l.opts.map((op, oi) => '<option value="' + oi + '"' + (op.type === o.type ? ' selected' : '') + '>' + esc(op.type || 'السعر') + ' — ' + fmt(op.value) + '</option>').join('')
                        + '</select>'
                        + '<span class="nk-pr" dir="ltr">' + fmt(o.value) + ' <small>' + esc(o.kind) + '</small></span>'
                        + '<button type="button" class="nk-x" onclick="nkLineDrop(' + ci + ',' + li + ')" aria-label="شيل من الطلب">✕</button></div>';
                }).join('')
                + '<div class="nk-total"><span>الإجمالي</span><b dir="ltr">' + fmt(candTotal(c)) + '</b></div>'
                + '<button type="button" class="nk-btn block" onclick="nkSend(' + ci + ',this)">اطلب هذه الأصناف (' + c.lines.length + ') من هذا التاجر</button></div>';
        }).join('')
            + '<div class="nk-meta" style="text-align:center">الصنف اللي تشيله (✕) أو مش مسعّر عند التاجر بيفضل في سلتك تطلبه من تاجر تاني.</div>';
    }
    window.nkLineType = function (ci, li, oi) {
        const c = (window.__nkCand || [])[ci];
        const l = c && c.lines[li];
        if (!l || !l.opts[Number(oi)]) return;
        l.sel = l.opts[Number(oi)].type;
        nkDrawCands();
    };
    window.nkLineDrop = function (ci, li) {
        const c = (window.__nkCand || [])[ci];
        if (!c) return;
        c.lines.splice(li, 1);
        nkDrawCands();
    };

    window.nkSend = async function (i, btn) {
        const c = (window.__nkCand || [])[i];
        if (!c || !c.lines.length) return;
        if (!confirm('إرسال ' + c.lines.length + ' صنف إلى ' + c.name + '؟\nالإجمالي: ' + fmt(candTotal(c)) + '\nالأصناف الأخرى هتفضل في سلتك.')) return;
        btn.disabled = true;
        try {
            const r = await rpc('send_shortage_order', {
                p_user_id: currentUserId, p_to_id: c.id,
                p_prices: c.lines.map(l => { const o = curOpt(l); return { id: l.it.id, unit_price: o.value, price_kind: o.kind, price_type: o.type }; })
            });
            if (r && r.success) { toast('تم إرسال الطلب، في انتظار رد التاجر'); tab = 'out'; render(); }
            else { alert((r && r.message) || 'تعذر إرسال الطلب'); btn.disabled = false; }
        } catch (e) { console.error(e); alert('تعذر إرسال الطلب: ' + (e && e.message ? e.message : e)); btn.disabled = false; }
    };

    // ---------- كارت الطلب (واردة / طلباتي / المدير) ----------
    function statusChip(s) {
        if (s === 'confirmed') return '<span class="s3-count">مؤكد ✓</span>';
        if (s === 'rejected') return '<span class="s3-chip">مرفوض</span>';
        return '<span class="s3-chip">معلق ⏳</span>';
    }
    function nkChip(o) {
        if (o.status === 'cancelled') return '<span class="s3-chip">ملغي</span>';
        return statusChip(o.status);
    }
    function orderCard(o, mode) {
        const items = Array.isArray(o.items) ? o.items : [];
        const pending = o.status === 'pending';
        const done = o.status === 'confirmed';
        let total = 0;
        const lines = items.map(function (it) {
            const price = it.unit_price == null ? null : Number(it.unit_price);
            if (price !== null && (pending || it.ok === true)) total += price * (Number(it.qty) || 1);
            const checkable = mode === 'in' && pending;
            const lead = checkable ? '<input type="checkbox" class="nk-av" data-o="' + o.id + '" checked>'
                : (pending ? '' : (it.ok === true ? '<span class="nk-okm">✓</span>' : '<span class="nk-nom">✗</span>'));
            return '<' + (checkable ? 'label' : 'div') + ' class="nk-line">' + lead
                + '<span class="nk-ln" dir="auto">' + esc(ar(it.part_label || it.part)) + ' — ' + esc(it.model_name)
                + (it.price_type ? ' (' + esc(it.price_type) + ')' : '') + ' × ' + esc(it.qty)
                + (it.note ? '<br><small>📝 ' + esc(it.note) + '</small>' : '') + '</span>'
                + '<span class="nk-pr" dir="ltr">' + (price === null ? '—' : fmt(price)) + (it.price_kind ? ' <small>' + esc(it.price_kind) + '</small>' : '') + '</span></' + (checkable ? 'label' : 'div') + '>';
        }).join('');

        let title, foot = '';
        if (mode === 'in') {
            title = o.from_name || 'تاجر';
            if (pending) foot = '<div class="nk-wait">علّم على الأصناف المتوفرة عندك، والباقي هيرجع لسلة صاحب الطلب.</div>'
                + '<div class="nk-acts"><button type="button" class="nk-btn" onclick="nkRespond(' + o.id + ',\'confirm\',this)">تأكيد المتوفر</button>'
                + '<button type="button" class="nk-btn no" onclick="nkRespond(' + o.id + ',\'reject\',this)">رفض الكل</button></div>';
            else if (done) foot = '<div class="nk-ok">أكدت الطلب</div>'
                + (o.received_status === 'awaiting' ? '<div class="nk-wait">بانتظار تأكيد المشتري للاستلام ⏳</div>'
                    : o.received_status === 'received' ? '<div class="nk-ok">المشتري أكّد الاستلام ✓</div>'
                    : o.received_status === 'not_received' ? '<div class="nk-no">المشتري سجّل إن الطلب لم يصله</div>' : '')
                + '<div class="nk-acts">' + contactBtns(o.other_phone, o.other_whatsapp, 'أهلاً، بخصوص طلب النواقص رقم ' + o.id) + '</div>';
            else if (o.status === 'cancelled') foot = '<div class="nk-no">المشتري ألغى هذا الطلب</div>';
            else foot = '<div class="nk-no">رفضت هذا الطلب</div>';
        } else if (mode === 'out') {
            title = o.to_name || 'تاجر';
            if (pending) foot = '<div class="nk-wait">في انتظار رد التاجر ⏳</div>'
                + '<div class="nk-acts"><button type="button" class="nk-btn no" onclick="nkCancel(' + o.id + ',this)">إلغاء الطلب</button></div>';
            else if (done) {
                const contact = '<div class="nk-acts">' + contactBtns(o.other_phone, o.other_whatsapp, 'أهلاً، بخصوص طلب النواقص رقم ' + o.id) + '</div>';
                if (o.received_status === 'awaiting') foot = '<div class="nk-ok">أكد التاجر الأصناف المعلّمة ✓ وهي في سلتك بعلامة «في الطريق 🚚». أكّد لما تستلمها. غير المتوفر رجع لسلتك.</div>'
                    + '<div class="nk-acts"><button type="button" class="nk-btn" onclick="nkReceived(' + o.id + ',true,this)">تم الاستلام</button>'
                    + '<button type="button" class="nk-btn no" onclick="nkReceived(' + o.id + ',false,this)">لم يصلني</button></div>' + contact;
                else if (o.received_status === 'received') foot = '<div class="nk-ok">تم الاستلام ✓</div>' + contact;
                else if (o.received_status === 'not_received') foot = '<div class="nk-no">سجّلت إنها لم تصلك، ورجعت لسلتك تطلبها من تاجر تاني.</div>' + contact;
                else foot = '<div class="nk-ok">تم تأكيد الأصناف المعلّمة ✓. غير المتوفر رجع لسلتك عشان تطلبه من تاجر تاني.</div>' + contact;
            }
            else if (o.status === 'cancelled') foot = '<div class="nk-no">ألغيت هذا الطلب، والأصناف رجعت لسلتك.</div>';
            else foot = '<div class="nk-no">التاجر مش عنده الأصناف دي، ورجعت لسلتك.</div>';
        } else {
            title = (o.from_name || '؟') + ' ← ' + (o.to_name || '؟');
            foot = '<div class="nk-meta" dir="auto">الطالب: ' + (o.from_phone ? '<a href="tel:' + esc(o.from_phone) + '">' + esc(o.from_phone) + '</a>' : '—')
                + ' • المطلوب منه: ' + (o.to_phone ? '<a href="tel:' + esc(o.to_phone) + '">' + esc(o.to_phone) + '</a>' : '—') + '</div>';
        }
        return '<div class="s3-sec nk-order" data-oid="shortage:' + o.id + '">'
            + '<div class="s3-sec-h"><b dir="auto">' + esc(title) + '</b>' + nkChip(o) + '</div>'
            + lines + '<div class="nk-total"><span>' + (pending ? 'إجمالي الطلب' : 'إجمالي المتوفر') + '</span><b dir="ltr">' + fmt(total) + '</b></div>'
            + '<div class="nk-meta">' + esc(when(o.created_at)) + '</div>' + foot + '</div>';
    }

    async function renderOrders(my) {
        const d = await rpc('get_shortage_orders', { p_user_id: currentUserId, p_box: my });
        const list = Array.isArray(d) ? d : [];
        const body = document.getElementById('nkBody');
        if (!body || tab !== my) return;
        body.innerHTML = list.length ? list.map(o => orderCard(o, my)).join('')
            : '<div class="s3-empty">' + (my === 'in' ? 'لا توجد طلبات واردة حتى الآن' : 'لم ترسل أي طلب نواقص حتى الآن') + '</div>';
        try { await supabaseClient.rpc('mark_shortage_seen', { p_user_id: currentUserId, p_box: my }); } catch (e) {}
        badge[my] = 0; paintBadge();
        const cur = document.querySelector('.nk-tab.on i');
        if (cur) cur.remove();
    }

    window.nkRespond = async function (id, action, btn) {
        let avail = null;
        if (action === 'confirm') {
            avail = Array.from(document.querySelectorAll('.nk-av[data-o="' + id + '"]')).map(c => c.checked);
            if (!avail.some(Boolean)) { alert('علّم على صنف واحد على الأقل متوفر، أو اضغط «رفض الكل».'); return; }
            if (!confirm('تأكيد الأصناف المعلّمة؟ الباقي هيرجع لسلة صاحب الطلب.')) return;
        } else if (!confirm('رفض الطلب كله؟')) return;
        btn.disabled = true;
        try {
            const r = await rpc('respond_shortage_order', { p_user_id: currentUserId, p_id: id, p_action: action, p_avail: avail });
            if (r && r.success === false) alert(r.message || 'تعذر تنفيذ الإجراء');
            else toast(action === 'confirm' ? 'تم تأكيد الطلب وإبلاغ صاحبه ✓' : 'تم رفض الطلب');
        } catch (e) { console.error(e); alert('حدث خطأ: ' + (e && e.message ? e.message : e)); }
        tab = 'in';
        render();
    };

    window.nkCancel = async function (id, btn) {
        if (!confirm('إلغاء الطلب؟ الأصناف هترجع لسلتك.')) return;
        btn.disabled = true;
        try {
            const r = await rpc('cancel_pending_order', { p_user_id: currentUserId, p_type: 'shortage', p_id: id });
            if (r && r.success === false) alert(r.message || 'تعذر الإلغاء');
            else toast('تم إلغاء الطلب ورجعت الأصناف لسلتك');
        } catch (e) { console.error(e); alert('حدث خطأ: ' + (e && e.message ? e.message : e)); }
        render();
    };
    window.nkReceived = async function (id, ok, btn) {
        if (!confirm(ok ? 'تأكيد إنك استلمت الأصناف؟' : 'تسجيل إن الأصناف لم تصلك؟ هترجع لسلتك.')) return;
        btn.disabled = true;
        try {
            const r = await rpc('shortage_confirm_received', { p_user_id: currentUserId, p_id: id, p_received: ok });
            if (r && r.success === false) alert(r.message || 'تعذر تنفيذ الإجراء');
            else toast(ok ? 'تم تأكيد الاستلام ✓' : 'رجعت الأصناف لسلتك');
        } catch (e) { console.error(e); alert('حدث خطأ: ' + (e && e.message ? e.message : e)); }
        render();
    };
    // ---------- شاشات المدير (قراءة فقط) ----------
    async function renderAdminBaskets(my) {
        const d = await rpc('get_all_shortage_baskets', { p_user_id: currentUserId });
        const body = document.getElementById('nkBody');
        if (!body || tab !== my) return;
        if (!d || d.success === false) { body.innerHTML = '<div class="s3-errt">' + esc((d && d.message) || 'غير مسموح') + '</div>'; return; }
        const list = d.baskets || [];
        window.__nkAdminBaskets = list;
        body.innerHTML = list.length ? list.map((b, i) => '<details class="s3-sec nk-seller nk-det"><summary><span dir="auto">' + esc(b.owner_name)
            + (b.phone_number ? ' <small dir="ltr">' + esc(b.phone_number) + '</small>' : '') + '</span><span class="s3-count">' + b.items_count + '</span></summary>'
            + sortItems(b.items).map(it => '<div class="nk-line"><span class="nk-ln" dir="auto">' + esc(ar(it.part_label)) + ' — ' + esc(it.model_name)
                + (it.price_type ? ' (' + esc(it.price_type) + ')' : '') + ' <small>' + esc(ar(it.brand_label)) + '</small>'
                + (it.note ? '<br><small>📝 ' + esc(it.note) + '</small>' : '') + '</span><span class="nk-pr" dir="ltr">× ' + esc(it.qty) + '</span></div>').join('')
            + '<button type="button" class="nk-btn alt block" onclick="nkCopyAdmin(' + i + ')">📋 نسخ سلة ' + esc(b.owner_name) + '</button>'
            + '</details>').join('')
            : '<div class="s3-empty">لا توجد سلات نواقص حالياً</div>';
    }
    async function renderAdminCopies(my) {
        const d = await rpc('get_shortage_copy_log', { p_user_id: currentUserId });
        const body = document.getElementById('nkBody');
        if (!body || tab !== my) return;
        if (!d || d.success === false) { body.innerHTML = '<div class="s3-errt">' + esc((d && d.message) || 'غير مسموح') + '</div>'; return; }
        const list = d.logs || [];
        body.innerHTML = list.length ? list.map(function (l) {
            return '<div class="s3-sec nk-order"><div class="s3-sec-h"><b dir="auto">' + esc(l.owner_name || '؟') + '</b>'
                + '<span class="s3-count">' + esc(l.items_count) + ' صنف • ' + esc(l.pieces_count) + ' قطعة</span></div>'
                + '<div class="nk-t" dir="auto">نسخ ' + (l.brand ? 'نواقص ماركة ' + esc(l.brand) : 'سلته كاملة') + '</div>'
                + '<div class="nk-meta">🕒 ' + esc(when(l.copied_at)) + (l.phone ? ' • <a href="tel:' + esc(l.phone) + '">' + esc(l.phone) + '</a>' : '') + '</div></div>';
        }).join('') : '<div class="s3-empty">لا توجد عمليات نسخ حتى الآن</div>';
    }
    async function renderAdminOrders(my) {
        const d = await rpc('get_all_shortage_orders', { p_user_id: currentUserId });
        const body = document.getElementById('nkBody');
        if (!body || tab !== my) return;
        if (!d || d.success === false) { body.innerHTML = '<div class="s3-errt">' + esc((d && d.message) || 'غير مسموح') + '</div>'; return; }
        const list = d.orders || [];
        body.innerHTML = list.length ? list.map(o => orderCard(o, 'admin')).join('') : '<div class="s3-empty">لا توجد طلبات نواقص بين التجار بعد</div>';
    }
})();
// ================= التجار: كروت جنب بعض (سحب) بألوان الموقع =================
(function () {
    const COLORS = ['#C8F000', '#FFD400', '#6CF0B0', '#FFB800'];
    const SEL = '.s3-seller, .nk-seller';

    const st = document.createElement('style');
    st.textContent =
        '.s3-sellers-box{display:flex;gap:10px;overflow-x:auto;overflow-y:visible;padding:4px 2px 12px;margin-bottom:8px;'
        + 'scroll-snap-type:x mandatory;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain;scrollbar-width:none}'
        + '.s3-sellers-box::-webkit-scrollbar{display:none}'
        + '.s3-sellers-box>.s3-seller,.s3-sellers-box>.nk-seller{flex:0 0 86%;min-width:0;margin:0!important;scroll-snap-align:center}'
        + '.s3-sellers-box>[data-sc]{border:1px solid color-mix(in srgb,var(--sc) 60%,transparent)!important;border-radius:20px;'
        + 'background:color-mix(in srgb,var(--sc) 20%,var(--s3-card))!important;box-shadow:0 10px 24px -16px var(--sc)}'
        + '.s3-sellers-box>[data-sc] .s3-seller-h,.s3-sellers-box>[data-sc] .s3-sec-h{background:var(--sc)!important;color:#0B0B0B!important;'
        + 'border-radius:14px;padding:7px 12px;margin-bottom:8px}'
        + '.s3-sellers-box>[data-sc] .s3-seller-h b,.s3-sellers-box>[data-sc] .s3-sec-h b,.s3-sellers-box>[data-sc] .s3-seller-h i{color:#0B0B0B!important}'
        + '.s3-sellers-box>[data-sc] .s3-sec-h .s3-count{background:#0B0B0B;color:var(--sc)}';
    document.head.appendChild(st);

    let queued = false;
    function run() {
        queued = false;
        document.querySelectorAll('#appContainer .s3-seller, #appContainer .nk-seller').forEach(function (s) {
            if (s.closest('.s3-sellers-box') || s.closest('details')) return;
            const box = document.createElement('div');
            box.className = 's3-sellers-box';
            s.parentNode.insertBefore(box, s);
            let n = s;
            while (n && n.matches && n.matches(SEL)) { const nx = n.nextElementSibling; box.appendChild(n); n = nx; }
        });
        document.querySelectorAll('.s3-sellers-box').forEach(function (box) {
            Array.from(box.children).forEach(function (c, i) {
                if (c.hasAttribute('data-sc')) return;
                c.setAttribute('data-sc', '1');
                c.style.setProperty('--sc', COLORS[i % COLORS.length]);
            });
        });
    }
    const host = document.getElementById('appContainer');
    if (host) new MutationObserver(function () {
        if (!queued) { queued = true; requestAnimationFrame(run); }
    }).observe(host, { childList: true, subtree: true });
    run();
})();
// ================= حركة تلقائية لكروت التجار في شاشة الشراء =================
(function () {
    const EVERY = 4500;       // المدة بين كل تاجر والتاني
    const AFTER_TOUCH = 9000; // بعد ما المستخدم يلمس الكروت نستنى شوية
    const hold = function (e) {
        const box = e.target.closest && e.target.closest('.s3-sellers-box, .s3-hero .s3-ads');
        if (box) box._wait = Date.now() + AFTER_TOUCH;
    };
    ['pointerdown', 'touchstart', 'touchmove', 'touchend', 'wheel', 'focusin'].forEach(function (n) {
        document.addEventListener(n, hold, { passive: true, capture: true });
    });
    setInterval(function () {
        if (document.hidden || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        document.querySelectorAll('#mprBox .s3-sellers-box, .s3-hero .s3-ads').forEach(function (box) {
            const cards = box.children;
            if (cards.length < 2 || (box._wait || 0) > Date.now()) return;
            const b = box.getBoundingClientRect();
            if (b.bottom < 80 || b.top > innerHeight - 80) return;   // مش باينة على الشاشة
            const off = function (c) { const r = c.getBoundingClientRect(); return r.left + r.width / 2 - (b.left + b.width / 2); };
            let cur = 0;
            for (let i = 1; i < cards.length; i++) if (Math.abs(off(cards[i])) < Math.abs(off(cards[cur]))) cur = i;
            const last = cards[cards.length - 1].getBoundingClientRect();
            const atEnd = last.left >= b.left - 2 && last.right <= b.right + 2;
            box.scrollBy({ left: off(cards[atEnd ? 0 : (cur + 1) % cards.length]), behavior: 'smooth' });
        });
    }, EVERY);
})();
// ================= الميك: اضغط وكلّم، سيب = يبحث (Push-to-talk) =================
(function () {
    const SR = window.SpeechRecognition || window.webkitSpeechRecognition;
    let rec = null, held = false, finalTxt = '', startT = 0, sid = 0;

    const st = document.createElement('style');
    st.textContent = 'nav.bottom-nav .s3-mid{touch-action:none;-webkit-user-select:none;user-select:none;-webkit-touch-callout:none}'
        + 'nav.bottom-nav .s3-mid.held{transform:scale(1.18);transition:transform .12s}';
    document.head.appendChild(st);

    const getInp = () => document.querySelector('#appContainer .app-search-bar input');
    const getMic = () => document.querySelector('nav.bottom-nav .s3-mid');
    const setUi = on => { const m = getMic(); if (m) { m.classList.toggle('listening', on); m.classList.toggle('held', on); } };

    function hint(msg) {
        const t = document.createElement('div');
        t.className = 's3-toast'; t.textContent = msg;
        document.body.appendChild(t);
        setTimeout(() => t.remove(), 1800);
    }

    function show(txt) {
        const i = getInp();
        if (!i) return;
        i.value = txt;
        if (typeof s3SearchInput === 'function') s3SearchInput(txt);
    }

    function startRec(mySid) {
        let r;
        try { r = new SR(); } catch (e) { return; }
        rec = r;
        r.lang = 'ar-EG';
        r.continuous = true;        // ما يقفلش لما تسكت ثانية وانت ضاغط
        r.interimResults = true;
        r.maxAlternatives = 1;
        r.onresult = function (e) {
            let interim = '';
            for (let i = e.resultIndex; i < e.results.length; i++) {
                const tr = e.results[i][0].transcript;
                if (e.results[i].isFinal) finalTxt += tr + ' '; else interim += tr;
            }
            show((finalTxt + interim).trim());
        };
        r.onerror = function (e) {
            if (e && (e.error === 'not-allowed' || e.error === 'service-not-allowed')) {
                held = false;
                alert('لازم تسمح للموقع باستخدام الميكروفون من إعدادات المتصفح.');
            }
        };
        r.onend = function () {
            if (held && mySid === sid) {            // المتصفح قفل لوحده وانت لسه ضاغط: كمّل
                try { startRec(mySid); return; } catch (e) {}
            }
            if (mySid === sid) { rec = null; setUi(false); }
        };
        try { r.start(); } catch (e) { rec = null; }
    }

    function begin(e) {
        const btn = e.target.closest && e.target.closest('nav.bottom-nav .s3-mid');
        if (!btn) return;
        e.preventDefault();
        if (!SR) { alert('البحث الصوتي غير مدعوم في هذا المتصفح. جرّب Chrome.'); return; }
        if (window.isSecureContext === false) { alert('البحث الصوتي يحتاج اتصال آمن (HTTPS).'); return; }
        if (held) return;
        held = true; startT = Date.now(); finalTxt = ''; sid++;
        if (!getInp() && typeof renderMainDashboard === 'function') renderMainDashboard();
        setUi(true);
        try { if (navigator.vibrate) navigator.vibrate(12); } catch (x) {}
        const inp = getInp();
        if (inp) { inp.value = ''; try { inp.scrollIntoView({ block: 'center', behavior: 'smooth' }); } catch (x) {} }
        startRec(sid);
    }

    function end() {
        if (!held) return;
        held = false;
        setUi(false);
        try { if (navigator.vibrate) navigator.vibrate(8); } catch (x) {}
        if (Date.now() - startT < 300) hint('اضغط مع الاستمرار وكلّم 🎤');
        if (rec) { try { rec.stop(); } catch (x) {} }   // stop (مش abort) عشان آخر كلمة تتسجل
    }

    document.addEventListener('pointerdown', begin, true);
    window.addEventListener('pointerup', end, true);
    window.addEventListener('pointercancel', end, true);
    window.addEventListener('blur', end);
    document.addEventListener('contextmenu', function (e) {
        if (e.target.closest && e.target.closest('nav.bottom-nav .s3-mid')) e.preventDefault();
    });

    // الضغطة العادية (onclick القديم) تبقى بدون أثر
    window.s3NavMic = function () {};
})();
// ================= لون مميز لكل تاجر =================
(function () {
    const HUES = [152, 210, 28, 280, 340, 48, 182, 250, 10, 100];
    const st = document.createElement('style');
    st.textContent =
        '.s3-seller[data-sc],.nk-seller[data-sc]{border:2px solid var(--sc)!important;border-radius:20px;'
        + 'background:color-mix(in srgb,var(--sc) 9%,var(--s3-card))!important;'
        + 'box-shadow:0 8px 22px -14px var(--sc)}'
        + '.s3-seller[data-sc] .s3-seller-h,.nk-seller[data-sc] .s3-sec-h{background:color-mix(in srgb,var(--sc) 24%,transparent);'
        + 'border-radius:14px;padding:6px 10px}'
        + '.s3-seller[data-sc] .s3-seller-h i{color:var(--sc)}'
        + '.s3-seller[data-sc] .s3-seller-h b,.nk-seller[data-sc] .s3-sec-h b{color:var(--s3-ink)}';
    document.head.appendChild(st);

    function nameOf(el) {
        const b = el.querySelector('.s3-seller-h b, .s3-sec-h b');
        return b ? b.textContent.trim() : '';
    }
    function hash(s) { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; }

    let queued = false;
    function paint() {
        queued = false;
        document.querySelectorAll('#appContainer .s3-seller:not([data-sc]), #appContainer .nk-seller:not([data-sc])').forEach(function (el) {
            const n = nameOf(el);
            if (!n) return;
            const hue = HUES[hash(n) % HUES.length];
            el.setAttribute('data-sc', '1');
            el.style.setProperty('--sc', 'hsl(' + hue + ' 65% 45%)');
        });
    }
    const host = document.getElementById('appContainer');
    if (host) new MutationObserver(function () {
        if (!queued) { queued = true; requestAnimationFrame(paint); }
    }).observe(host, { childList: true, subtree: true });
    paint();
})();
// ================= إخفاء "مجموعة توافق الشاشة" (إخفاء فقط، مش حذف) =================
(function () {
    const HIDE = ['مجموعة توافق الشاشة'].map(s3Norm);
    let queued = false;
    function run() {
        queued = false;
        document.querySelectorAll('#appContainer .s3-sec').forEach(function (sec) {
            if (sec.hasAttribute('data-s3hid')) return;
            const h = sec.querySelector('.s3-sec-h') || sec.firstElementChild;
            const t = s3Norm(h ? h.textContent : '');
            if (HIDE.some(x => t.includes(x))) {
                sec.setAttribute('data-s3hid', '1');
                sec.style.setProperty('display', 'none', 'important');
            }
        });
    }
    const host = document.getElementById('appContainer');
    if (host) new MutationObserver(function () {
        if (!queued) { queued = true; requestAnimationFrame(run); }
    }).observe(host, { childList: true, subtree: true });
    run();
})();
// ================= كلمات عربي ← إنجليزي للبحث (رينو / ريدمي / كور) =================
(function () {
    const origNorm = s3Norm;
    const ALIAS = {
        'رينو': 'reno', 'رنو': 'reno', 'رينوا': 'reno', 'ريانو': 'reno', 'رينوه': 'reno',
        'ريدمي': 'redmi', 'ردمي': 'redmi', 'ريدمى': 'redmi', 'ريمي': 'redmi', 'ريدمبي': 'redmi',
        'كور': 'core', 'كورر': 'core', 'كوور': 'core', 'كورا': 'core'
    };
    s3Norm = function (t) {
        let n = origNorm(t);
        n = n.replace(/(^| )ري?د مي(?= |$)/g, '$1ريدمي');
        return n.split(' ').map(function (w) { return ALIAS[w] || w; }).join(' ');
    };
})();
// ================= تحويل ريدمي / رينو / كور لإنجليزي في أول البحث =================
(function () {
    const prev = window.s3SearchInput;
    const MAP = [
        [/(^|\s)(ريدمي|ريدمى|ردمي|ريمي|ريدمبي)(?=\s|$)/g, '$1redmi'],
        [/(^|\s)ري?د\s+مي(?=\s|$)/g, '$1redmi'],
        [/(^|\s)(رينو|رنو|رينوا|ريانو|رينوه)(?=\s|$)/g, '$1reno'],
        [/(^|\s)(كور|كوور|كورر|كورا)(?=\s|$)/g, '$1core']
    ];
    window.s3SearchInput = function (q) {
        let t = String(q == null ? '' : q);
        let c = t;
        MAP.forEach(function (m) { c = c.replace(m[0], m[1]); });
        if (c !== t) {
            const i = document.querySelector('#appContainer .app-search-bar input');
            if (i) i.value = c;
            q = c;
        }
        return prev(q);
    };
})();
// ================= تحويل ردمي / ريدمي / رينو / كور لإنجليزي وقت الكتابة =================
(function () {
    const MAP = [
        [/(^|\s)(ريدمي|ريدمى|ردمي|ردمى|ريمي|ريدمبي)(?=\s|$)/g, '$1redmi'],
        [/(^|\s)ري?د\s+مي(?=\s|$)/g, '$1redmi'],
        [/(^|\s)(رينو|رنو|رينوا|ريانو|رينوه)(?=\s|$)/g, '$1reno'],
        [/(^|\s)(كور|كوور|كورر|كورا)(?=\s|$)/g, '$1core']
    ];
    function fix(v) {
        let c = String(v == null ? '' : v);
        MAP.forEach(function (m) { c = c.replace(m[0], m[1]); });
        return c;
    }
    document.addEventListener('input', function (e) {
        const i = e.target;
        if (!i || !i.closest || !i.closest('.app-search-bar')) return;
        const c = fix(i.value);
        if (c !== i.value) i.value = c;
    }, true);
    const prev = window.s3SearchInput;
    window.s3SearchInput = function (q) { return prev(fix(q)); };
})();
// ================= بحث ذكي نهائي: مش بيفرق الترتيب + بيرتب بالأقرب (يتحط في آخر الملف) =================
(function () {
    const esc = x => escapeHtmlValue(String(x == null ? '' : x));
    const AR = /[\u0600-\u06FF]/;
    const cmp = t => s3Norm(t).replace(/[^\p{L}\p{N}]/gu, '');
    const wordsOf = s => s3Norm(s).split(/[^\p{L}\p{N}]+/u).filter(Boolean);
    const splitDL = s => String(s).replace(/(\d)(\D)/g, '$1 $2').replace(/(\D)(\d)/g, '$1 $2').split(' ').filter(Boolean);

    // كلمات بتتقال بالصوت أو بالعربي وتقابل الإنجليزي
    const MAP = {
        'اي':'a','ايه':'a','بي':'b','سي':'c','دي':'d','اف':'f','ايف':'f','جي':'g','جيه':'g','اتش':'h','اش':'h','ايتش':'h','جاي':'j','كي':'k','ال':'l','ايل':'l','ام':'m','ايم':'m','ان':'n','اوه':'o','بيه':'p','كيو':'q','ار':'r','اس':'s','ايس':'s','تي':'t','يو':'u','دبليو':'w','اكس':'x','ايكس':'x','واي':'y','زد':'z',
        'صفر':'0','واحد':'1','اتنين':'2','اثنين':'2','تلاته':'3','ثلاثه':'3','اربعه':'4','خمسه':'5','سته':'6','سبعه':'7','تمانيه':'8','ثمانيه':'8','تسعه':'9','عشره':'10','عشرين':'20','تلاتين':'30','ثلاثين':'30','اربعين':'40','خمسين':'50',
        'جالكسي':'galaxy','جالاكسي':'galaxy','جلاكسي':'galaxy','ايفون':'iphone','نوت':'note','برو':'pro','ماكس':'max','بلس':'plus','الترا':'ultra','لايت':'lite','بوكو':'poco','سبارك':'spark','ميت':'mate','نوفا':'nova','هوت':'hot','سمارت':'smart','كاميون':'camon','فانتوم':'phantom',
        'سامسونج':'samsung','سامسونغ':'samsung','ابل':'apple','شاومي':'xiaomi','هواوي':'huawei','ريلمي':'realme','فيفو':'vivo','نوكيا':'nokia','انفينكس':'infinix','تكنو':'tecno'
    };

    // كلام زيادة الناس بتقوله وهي بتدور: بنتجاهله
    const FILLER = new Set(('عايز عاوز عايزه عاوزه عايزين محتاج محتاجه اريد يا ياعم عم معلم يامعلم ياخو ياخويا يخويا اخو اخويا خويا اخي صاحبي حبيبي '
        + 'باشا ياباشا ريس ياريس اسطي يسطا ياسطا برنس كبير لو سمحت ممكن من فضلك هات هاتلي وريني ابحث دور دورلي عن علي عندك عندكم فيه '
        + 'بتاع بتاعت بتاعه بتوع موبايل محمول تليفون تلفون جهاز بكام سعر كام').split(' ').map(s3Norm));
    // حرف V بيتكتب بالصوت "في"
    const V_WORDS = new Set(['في', 'ڤي', 'ڤ', 'فيي']);
    const JOINED = { 'فيواي': 'v y', 'فيوي': 'v y' };
    function cleanToks(nq) {
        // نفصل الحروف عن الأرقام الأول ("واي20")، وبعدين نشيل الكلام الزيادة
        const raw = nq.replace(/([\u0621-\u064A\u06A4])(\d)/g, '$1 $2').replace(/(\d)([\u0621-\u064A\u06A4])/g, '$1 $2')
            .split(' ').filter(Boolean).flatMap(t => (JOINED[t] || t).split(' ')).filter(t => !FILLER.has(t));
        const out = [];
        raw.forEach((t, i) => {
            if (!V_WORDS.has(t)) return out.push(MAP[t] || t);
            const next = MAP[raw[i + 1]] || raw[i + 1] || '';
            if (out[out.length - 1] === 'vivo' || /^([a-z]|\d+)$/.test(next)) out.push('v');   // غير كده "في" حرف جر
        });
        return out;
    }

    // درجة تشابه كلمة مكتوبة مع كلمة في الاسم (الأقل = الأقرب)
    function wScore(t, w) {
        if (w === t) return 0;
        const ar = AR.test(t);
        if (w.startsWith(t) && (ar ? t.length >= 3 : t.length >= 4)) return 0.3 + (w.length - t.length) * 0.01;
        if (ar ? t.length >= 3 : t.length >= 5) { const d = s3Dist(t, w); if (d <= 1) return 1 + d; }
        return Infinity;
    }
    function bestOf(t, arr) {
        let b = Infinity;
        for (const x of arr) for (const w of wordsOf(x)) { const s = wScore(t, w); if (s < b) b = s; }
        return b;
    }
    // كل الكلمات لازم تطابق (ماركة / قطعة)
    function itemScore(toks, item) {
        const ws = wordsOf(item);
        let tot = 0;
        for (const t of toks) {
            let b = Infinity;
            for (const w of ws) { const s = wScore(t, w); if (s < b) b = s; }
            if (b === Infinity) return Infinity;
            tot += b;
        }
        return tot + ws.length * 0.001;
    }

    async function loadModels() {
        if (window.__s3Models) return window.__s3Models;
        if (!window.__s3M2) {
            window.__s3M2 = (async function () {
                const r = await supabaseClient.rpc('get_all_models');
                if (r.error) throw r.error;
                let d = r.data;
                if (typeof d === 'string') d = JSON.parse(d);
                window.__s3Models = (Array.isArray(d) ? d : []).map(function (a) {
                    return { brand: String(a[0] || ''), name: a[1] || '', code: a[2] || '', batt: a[3] || '' };
                });
                return window.__s3Models;
            })().catch(function (e) { window.__s3M2 = null; throw e; });
        }
        return window.__s3M2;
    }
    const fold = s => String(s).replace(/p/g, 'b');
    function prep(m) {
        if (!m._p) m._p = {
            k: [cmp(m.name), cmp(m.code), cmp(m.batt)],
                      w: wordsOf(String(m.name || '') + ' ' + String(m.code || '')).flatMap(splitDL),
            nw: wordsOf(String(m.name || '')).flatMap(splitDL)
        };
        return m._p;
    }
    // الموديل: تطابق متصل أولاً، وبعده تطابق الكلمات بأي ترتيب، وبعده غلطة بسيطة
    function modelScore(m, mt, Q) {
        const p = prep(m);
        let best = Infinity;
               for (const k of (Q.length >= 3 ? p.k : [])) {
            if (!k) continue;
            const i = k.indexOf(Q);
            if (i >= 0) best = Math.min(best, i * 0.001 + (k.length - Q.length) * 0.01);
        }
        if (best !== Infinity) return best;
        // بي بالعربي ممكن تكون B أو P (زي BLP): بنقارن بيهم كحرف واحد
        if (Q.length >= 3) {
            const fq = fold(Q);
            for (const k of p.k) {
                if (!k) continue;
                const i = fold(k).indexOf(fq);
                if (i >= 0) best = Math.min(best, 0.5 + i * 0.001 + (k.length - Q.length) * 0.01);
            }
            if (best !== Infinity) return best;
        }
        let tot = 10;
        for (const t of mt) {
            let b = Infinity;
                        for (const w of (/^\d+$/.test(t) ? p.nw : p.w)) {
                if (w === t) { b = 0; break; }
                if (t.length >= 4) { const d = s3Dist(t, w); if (d <= (t.length >= 7 ? 2 : 1) && 1 + d < b) b = 1 + d; }
            }
            if (b === Infinity && t.length >= 3 && p.k[0].indexOf(t) >= 0) b = 0.5;
            if (b === Infinity) return Infinity;
            tot += b;
        }
        return tot + Math.max(0, p.w.length - mt.length) * 0.05;
    }

    window.s3SearchInput = async function (q) {
        const nq = s3Norm(q);
        let box = document.getElementById('s3SearchResults');
        if (!box) return;
        if (!nq) { box.hidden = true; box.innerHTML = ''; return; }
        const stale = function () {
            const c = document.querySelector('#appContainer .app-search-bar input');
            return !c || s3Norm(c.value) !== nq;
        };
        let base;
        try { base = await s3LoadSearchData(); } catch (e) { console.error('Search data error:', e); return; }
        if (stale()) return;

        // نصنّف كل كلمة: ماركة / قطعة / موديل (من غير ما الترتيب يفرق)
        const toks = cleanToks(nq);
        if (!toks.length) { box.hidden = true; box.innerHTML = ''; return; }
        const brandT = [], partT = [], modelT = [];
        for (const t of toks) {
            if (t.length >= 3 && !/\d/.test(t)) {
                const bb = bestOf(t, base.brands), pp = bestOf(t, base.parts);
                if (bb !== Infinity && bb <= pp) { brandT.push(t); continue; }
                if (pp !== Infinity) { partT.push(t); continue; }
            }
            modelT.push(t);
        }
        const pick = function (tk, arr) {
            if (!tk.length) return [];
            let r = arr.filter(x => itemScore(tk, x) !== Infinity);
            if (!r.length) r = arr.filter(x => tk.some(t => wordsOf(x).some(w => wScore(t, w) !== Infinity)));
            const sc = x => { const s = itemScore(tk, x); return s === Infinity ? 99 : s; };
            return r.sort((a, b) => sc(a) - sc(b));
        };
        const brandHits = pick(brandT, base.brands);
        const partHits = pick(partT, base.parts);

        const mt = modelT.flatMap(splitDL);
        const Q = mt.join('');
        let out = [], allModels = [], modelPart = '';

        if (Q && (Q.length >= 2 || brandHits.length)) {
            let models = [];
            try { models = await loadModels(); } catch (e) { console.error('Models load error:', e); }
            if (stale()) return;
            const ctx = window.s3SearchContext ? window.s3SearchContext() : {};
            const bset = new Set(brandHits.length ? brandHits : (ctx.brand ? [ctx.brand] : []));
            const run = list => list.map(m => [modelScore(m, mt, Q), m]).filter(x => x[0] !== Infinity).sort((a, b) => a[0] - b[0]);
            let f = run(bset.size ? models.filter(m => bset.has(m.brand)) : models);
            if (!f.length && bset.size && brandHits.length) f = run(models);
            const part = partHits[0] || ctx.part || '';
            allModels = f.map(x => x[1]); modelPart = part;
            out = f.slice(0, 8).map(x => ['model', Object.assign({ part: part }, x[1])]);
        }

        if (!out.length) {
            if (!modelT.length) {
                // ماركة و/أو قطعة بس
                out = brandHits.slice(0, 5).map(x => ['brand', x]).concat(partHits.slice(0, 5).map(x => ['part', x])).slice(0, 8);
            } else {
                // مفيش موديل: أقرب ماركات/قطع (من غير رسالة)
                const near = (arr, kind) => arr.map(function (x) {
                    const ws = wordsOf(x);
                    let n = 0, s = 0;
                    for (const t of toks) {
                        let b = Infinity;
                        for (const w of ws) { const v = wScore(t, w); if (v < b) b = v; }
                        if (b !== Infinity) { n++; s += b; }
                    }
                    return { kind: kind, x: x, n: n, s: s };
                }).filter(o => o.n > 0);
                out = near(base.brands, 'brand').concat(near(base.parts, 'part'))
                    .sort((a, b) => b.n - a.n || a.s - b.s).slice(0, 5).map(o => [o.kind, o.x]);
            }
        }

        box = document.getElementById('s3SearchResults');
        if (!box || stale()) return;
        window.__s3Res = out;
        box.hidden = false;
        const label = x => (typeof bilingualLabelHtml === 'function') ? bilingualLabelHtml(x) : esc(x);
        // خط تحت الجزء اللي طابق البحث (بيتجاهل المسافات والشرطات وحالة الحروف)
        const mark = function (text) {
            const s = String(text || ''), at = [];
            let flat = '';
            for (let k = 0; k < s.length; k++) if (/[\p{L}\p{N}]/u.test(s[k])) { flat += s[k].toLowerCase(); at.push(k); }
                else if (s[k] === '+' && k && /[\p{L}\p{N}]/u.test(s[k - 1])) for (const c of 'plus') { flat += c; at.push(k); }
            const on = new Array(s.length).fill(false);
            const paint = (i, n) => { for (let k = at[i]; k <= at[i + n - 1]; k++) on[k] = true; };
            let hit = false;
            if (Q.length >= 2) for (let i = flat.indexOf(Q); i >= 0; i = flat.indexOf(Q, i + Q.length)) { paint(i, Q.length); hit = true; }
            if (!hit) mt.forEach(function (t) {
                const same = /^\d+$/.test(t) ? /\d/ : /[a-z]/;
                for (let i = flat.indexOf(t); i >= 0; i = flat.indexOf(t, i + 1)) {
                    // ما نعلّمش جزء من رقم أو كلمة أطول (إلا لو الكلمة 3 حروف أو أكتر)
                    const glued = k => k >= 0 && k < flat.length && same.test(flat[k]) && Math.abs(at[k] - at[k < i ? i : i + t.length - 1]) === 1;
                    if (t.length < 3 && (glued(i - 1) || glued(i + t.length))) continue;
                    paint(i, t.length);
                }
            });
            let out = '', k = 0;
            while (k < s.length) {
                let j = k; while (j < s.length && on[j] === on[k]) j++;
                out += on[k] ? '<mark class="s3-hit">' + esc(s.slice(k, j)) + '</mark>' : esc(s.slice(k, j));
                k = j;
            }
            return out;
        };
        // شكل النتيجة: كل معلومة في سطر
        const line = (cls, text) => text ? '<span class="' + cls + '" dir="auto">' + text + '</span>' : '';
        const html = function (r, i) {
            if (r[0] === 'model') {
                const it = r[1];
                return '<button type="button" class="s3-m" onclick="s3PickSearch(' + i + ')">'
                    + '<span class="s3-m-top"><b dir="auto">' + esc(String(it.brand).split('-').pop().trim()) + '</b><span class="s3-sb">' + esc(it.part ? String(it.part).split('-').pop().trim() : 'موديل') + '</span></span>'
                    + line('s3-m-l', it.batt ? '🔋 كود البطارية: <bdi>' + mark(it.batt) + '</bdi>' : '')
                    + line('s3-m-name', mark(it.name))
                    + line('s3-m-l', it.code ? 'رقم الطراز: <bdi>' + mark(it.code) + '</bdi>' : '')
                    + '</button>';
            }
            return '<button type="button" onclick="s3PickSearch(' + i + ')"><span class="s3-sb">' + (r[0] === 'brand' ? 'ماركة' : 'قطعة') + '</span>'
                + '<span class="s3-st" dir="auto">' + label(r[1]) + '</span></button>';
        };
        // نتايج كتير من أكتر من ماركة: نطلب تحديد الماركة، والاختيار بيتكتب في البحث
        const short = b => String(b).split('-').pop().trim();
        window.__s3Res = out;
        const brands = [...new Set(allModels.map(m => m.brand))];
        const pickBrand = brands.length > 1 && allModels.length > 3
            ? '<div class="s3-pick"><span>حدد الماركة:</span>' + brands.map(b => '<span role="button" tabindex="0" class="s3-chipb" data-b="' + esc(short(b)) + '">' + esc(short(b)) + '</span>').join('') + '</div>' : '';
        box.innerHTML = out.length ? pickBrand + out.map(html).join('') : '<div class="s3-sn">لا توجد نتائج مطابقة. جرّب اسم الماركة أو القطعة.</div>';
        box.querySelectorAll('.s3-chipb').forEach(function (c) {
            c.onclick = function () {
                const input = document.querySelector('#appContainer .app-search-bar input');
                if (!input) return;
                input.value = c.dataset.b + ' ' + input.value.trim();
                const desk = document.querySelector('nav.bottom-nav .dk-search input');
                if (desk) desk.value = input.value;
                window.s3SearchInput(input.value);
                (desk || input).focus();
            };
        });
    };
})();
// ================= الشريط السفلي: النواقص + الطلبات | وعمليات البيع والشراء في القائمة (يتحط في آخر الملف) =================
(function () {
    const esc = x => escapeHtmlValue(String(x == null ? '' : x));
    const ar = x => String(x || '').split(/\s+[-–—]\s+/)[0].trim();
    const parse = d => { if (typeof d === 'string') { try { return JSON.parse(d); } catch (e) { return null; } } return d; };
    const rpc = async (fn, args) => { const r = await supabaseClient.rpc(fn, args); if (r.error) throw r.error; return parse(r.data); };
    const when = t => { try { return t ? new Date(t).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' }) : ''; } catch (e) { return ''; } };

    // ---------- ستايل ----------
    const st = document.createElement('style');
    st.textContent =
        '#appContainer .app-topbar .s3-bell,#appContainer .app-topbar .nk-cartbtn{display:none!important}'
        + 'html body nav.bottom-nav .bottom-nav-item{position:relative;min-width:44px;padding:5px 6px}'
        + '.s3-nbadge{position:absolute;top:0;right:2px;min-width:16px;height:16px;padding:0 4px;border-radius:8px;background:#D93025;color:#fff;font-size:.6rem;font-weight:800;display:grid;place-items:center}'
        + '.s3-nbadge[hidden]{display:none}';
    document.head.appendChild(st);

    // ---------- نسخ العدّادات من أزرار الهيدر (المخفية) لأزرار الشريط السفلي ----------
    function setB(sel, src) {
        if (!src) return;
        document.querySelectorAll(sel).forEach(function (b) { if (b.textContent !== src.textContent) b.textContent = src.textContent; if (b.hidden !== src.hidden) b.hidden = src.hidden; });
    }
    function sync() {
        setB('.s3-nb-orders', document.querySelector('.app-topbar .s3-bell b'));
        setB('.s3-nb-cart', document.querySelector('.app-topbar .nk-cartbtn b'));
    }
    setInterval(sync, 500);

    // ---------- الشريط السفلي: الرئيسية | القائمة | ميك | النواقص | الطلبات | حسابي ----------
    window.renderBottomNav = function () {
        const nav = document.querySelector('.bottom-nav');
        if (!nav) return;
        layoutInjectStyles();

        // الترتيب هنا من اليمين للشمال: الرئيسية | طلباتي | ميك | سلة الطلبات | القائمة
        nav.setAttribute('dir', 'rtl');
        nav.innerHTML = `
            <button type="button" onclick="renderMainDashboard()" class="bottom-nav-item" data-tab="home" aria-label="الرئيسية">
                <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
                <span class="bottom-nav-label">الرئيسية</span>
            </button>
            <button type="button" onclick="s3OpenOrders()" class="bottom-nav-item" data-tab="orders" aria-label="طلباتي">
                ${uiIcon('bell', 'w-6 h-6')}
                <b class="s3-nbadge s3-nb-orders" hidden></b>
                <span class="bottom-nav-label">طلباتي</span>
            </button>
            <button type="button" onclick="s3NavMic()" class="s3-mid" aria-label="بحث صوتي">
                ${uiIcon('mic', 'w-6 h-6')}
            </button>
            <button type="button" onclick="bkOpenCart()" class="bottom-nav-item" data-tab="cart" aria-label="سلة الطلبات">
                ${uiIcon('cart', 'w-6 h-6')}
                <span class="bottom-nav-label">سلة الطلبات</span>
            </button>
            <button type="button" onclick="renderMenuScreen()" class="bottom-nav-item" data-tab="menu" aria-label="القائمة">
                ${uiIcon('menu', 'w-6 h-6')}
                <b class="s3-nbadge s3-nb-cart" hidden></b>
                <span class="bottom-nav-label">القائمة</span>
            </button>
        `;
        sync();
    };

    // ---------- شاشة عمليات البيع / الشراء (تمت | لم تتم) ----------
    let opsKind = 'sales', opsTab = 'done', opsTok = 0;

    function normPR(r, sales) {
        return {
            src: 'شراء قطعة',
            who: sales ? (r.buyer_name || 'مشتري') : (r.seller_name || 'تاجر'),
            text: ar(r.part) + ' لموديل ' + (r.model_name || ''),
            detail: [r.price_type, r.price_info ? 'السعر: ' + r.price_info : ''].filter(Boolean).join(' • '),
            status: r.status, t: r.created_at
        };
    }
    function normSO(o, sales) {
        const items = Array.isArray(o.items) ? o.items : [];
        const ok = items.filter(i => i.ok === true).length;
        return {
            src: 'نواقص',
            who: sales ? (o.from_name || 'تاجر') : (o.to_name || 'تاجر'),
            text: items.length + ' صنف',
            detail: o.status === 'confirmed' ? ok + ' من ' + items.length + ' متوفر' : '',
            status: o.status, t: o.created_at
        };
    }
    function opCard(o) {
        const chip = o.status === 'confirmed' ? '<span class="s3-count">تمت ✓</span>'
            : (o.status === 'rejected' ? '<span class="s3-chip">مرفوضة</span>' : '<span class="s3-chip">معلقة ⏳</span>');
        return '<div class="s3-sec s3-req"><div class="s3-sec-h"><b dir="auto">' + esc(o.who) + '</b>' + chip + '</div>'
            + '<div class="s3-req-t" dir="auto"><small>' + esc(o.src) + '</small> • ' + esc(o.text) + '</div>'
            + (o.detail ? '<div class="s3-req-d" dir="auto">' + esc(o.detail) + '</div>' : '')
            + '<div class="s3-req-m">' + esc(when(o.t)) + '</div></div>';
    }

    async function renderOps() {
        if (!currentUserId) { if (typeof renderLoginScreen === 'function') renderLoginScreen(); return; }
        const my = ++opsTok;
        const sales = opsKind === 'sales';
        document.getElementById('appContainer').innerHTML = getHeaderTemplate()
            + s3BarHtml('renderMenuScreen()', sales ? 'عمليات البيع' : 'عمليات الشراء')
            + '<div class="s3-scroll"><div class="s3-tabs" id="s3OpsTabs"></div>'
            + '<div id="s3OpsBody"><div class="s3-empty">جاري التحميل...</div></div></div>';

        let list = [], fails = 0;
        try {
            const d = await rpc(sales ? 'get_my_purchase_requests' : 'get_my_orders', { p_user_id: currentUserId });
            (Array.isArray(d) ? d : []).forEach(r => list.push(normPR(r, sales)));
        } catch (e) { fails++; console.error(e); }
        try {
            const d = await rpc('get_shortage_orders', { p_user_id: currentUserId, p_box: sales ? 'in' : 'out' });
            (Array.isArray(d) ? d : []).forEach(o => list.push(normSO(o, sales)));
        } catch (e) { fails++; console.error(e); }
        if (my !== opsTok) return;

        const body = document.getElementById('s3OpsBody'), tabs = document.getElementById('s3OpsTabs');
        if (!body || !tabs) return;
        if (fails >= 2) { body.innerHTML = '<div class="s3-errt">تعذر تحميل العمليات</div>'; return; }
        list.sort((a, b) => new Date(b.t || 0) - new Date(a.t || 0));
        const done = list.filter(o => o.status === 'confirmed');
        const rest = list.filter(o => o.status !== 'confirmed');
        const cur = opsTab === 'done' ? done : rest;
        tabs.innerHTML = '<button type="button" class="s3-tab' + (opsTab === 'done' ? ' on' : '') + '" onclick="s3OpsTab(\'done\')">تمت (' + done.length + ')</button>'
            + '<button type="button" class="s3-tab' + (opsTab === 'rest' ? ' on' : '') + '" onclick="s3OpsTab(\'rest\')">لم تتم (' + rest.length + ')</button>';
        body.innerHTML = cur.length ? cur.map(opCard).join('')
            : '<div class="s3-empty">' + (opsTab === 'done' ? 'لا توجد عمليات تمت حتى الآن' : 'لا توجد عمليات معلقة') + '</div>';
    }
    window.s3OpsSales = function () { opsKind = 'sales'; opsTab = 'done'; renderOps(); };
    window.s3OpsBuys = function () { opsKind = 'buys'; opsTab = 'done'; renderOps(); };
    window.s3OpsTab = function (t) { opsTab = t; renderOps(); };

    // ---------- إضافة الكروت لصفحة القائمة ----------
    window.addEventListener('load', function () {
        const orig = window.renderMenuScreen;
        if (typeof orig !== 'function' || orig.__s3ops) return;
        window.renderMenuScreen = async function () {
            await orig.apply(this, arguments);
            try {
                const box = document.getElementById('menuPageContent');
                if (!box || !currentUserId || box.querySelector('[data-s3ops]')) return;
                let col = box.querySelector('.flex.flex-col');
                if (!col) { col = document.createElement('div'); col.className = 'flex flex-col gap-3 pb-4'; box.appendChild(col); }
                col.insertAdjacentHTML('beforeend', '<div data-s3ops class="flex flex-col gap-3">'
                    + menuListCardHtml('عمليات البيع', 's3OpsSales()')
                    + menuListCardHtml('عمليات الشراء', 's3OpsBuys()')
                    + menuListCardHtml('الأصدقاء', 'openFriendsScreen()')
                    + '</div>');
            } catch (e) { console.error(e); }
        };
        window.renderMenuScreen.__s3ops = true;
    });
})();
// ================= لوحة إعلانات التجار في الرئيسية (نفس فكرة اللوحة اللي فوق في 3S__4_.html) =================
// حطها في آخر layout.js. بتظهر تحت الهيدر في الشاشة الرئيسية بس (اللي فيها #partitionsContainer).
// الإعلانات بتتجاب من get_active_ads، ولو الدالة مش موجودة أو مفيش إعلانات بتظهر كروت "مثال".
(function () {
    const esc = x => escapeHtmlValue(String(x == null ? '' : x));
    const parse = d => { if (typeof d === 'string') { try { return JSON.parse(d); } catch (e) { return null; } } return d; };

    const CATS = [
        ['screen', 'الشاشات', '📱'], ['battery', 'البطاريات', '🔋'], ['board', 'البوردات', '🧩'],
        ['cam', 'الكاميرات', '📷'], ['port', 'منافذ الشحن', '🔌'], ['back', 'الأغطية الخلفية', '🛡️']
    ];
    const PLACES = ['الواجهة الرئيسية', 'داخل القسم', 'الاتنين'];
    const DURS = ['3 أيام', 'أسبوع', 'شهر'];
    const DEMO = [
        { demo: true, store_name: 'اسم المتجر', headline: 'شاشات أصلية بضمان', sub: 'مساحة لعرض التاجر: وصف قصير للعرض.', category: 'screen' },
        { demo: true, store_name: 'اسم المتجر', headline: 'بطاريات بجودة عالية', sub: 'مساحة لعرض التاجر: وصف قصير للعرض.', category: 'battery' }
    ];
    const catIcon = c => (CATS.find(x => x[0] === c) || CATS[0])[2];

    // ---------- ستايل ----------
    const st = document.createElement('style');
    st.textContent = `
.s3-hero{position:relative;isolation:isolate;margin:-10px calc(-1 * var(--s3-pad)) 14px;padding:14px 0 12px;border-radius:0 0 30px 30px;background:var(--s3-grad);color:#0B0B0B;overflow:hidden;box-shadow:0 18px 36px -22px rgba(255,212,0,.8)}
.s3-hero:before{content:"";position:absolute;z-index:-1;width:220px;height:220px;left:-70px;bottom:-100px;border-radius:50%;background:rgba(255,255,255,.16)}
.s3-hero-h{display:flex;align-items:center;justify-content:space-between;padding:0 14px;margin-bottom:10px}
.s3-hero-h h3{font-size:1.02rem;font-weight:800;color:#0B0B0B}
.s3-adl{border:0;background:#111;color:#C8F000;font:800 .74rem Cairo,sans-serif;padding:6px 14px;border-radius:14px;cursor:pointer}
.s3-ads{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding:0 14px 4px;-webkit-overflow-scrolling:touch;overscroll-behavior-x:contain}
.s3-ads::-webkit-scrollbar{display:none}
.s3-adc{flex:0 0 80%;scroll-snap-align:center;border-radius:24px;background:var(--s3-card);border:1px solid var(--s3-line);overflow:hidden;display:flex;flex-direction:column;box-shadow:0 14px 28px -20px rgba(0,0,0,.5);color:var(--s3-ink)}
.s3-adc .am{height:112px;display:grid;place-items:center;background:linear-gradient(135deg,#F6FADB,#FFF8CC);position:relative;overflow:hidden;font-size:3.2rem}
html.dark .s3-adc .am,html.dk .s3-adc .am{background:linear-gradient(135deg,#1A1A12,#14140C)}
.s3-adc .am img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.s3-adb{position:absolute;top:10px;right:10px;background:var(--s3-fld);color:var(--s3-t);font-size:.62rem;font-weight:800;padding:2px 9px;border-radius:20px;border:1px solid var(--s3-line);z-index:1}
.s3-ex{position:absolute;top:10px;left:10px;background:rgba(0,0,0,.6);color:#fff;font-style:normal;font-size:.6rem;font-weight:700;padding:2px 8px;border-radius:20px;z-index:1}
.s3-adt{padding:12px 13px 13px}
.s3-ast{display:flex;align-items:center;gap:8px;font-size:.72rem;font-weight:700;color:var(--s3-sub)}
.s3-ast i{width:24px;height:24px;border-radius:8px;background:var(--s3-grad);color:#0B0B0B;display:grid;place-items:center;font-style:normal;font-size:.72rem}
.s3-adt h4{font-size:.95rem;font-weight:800;margin:8px 0 2px;color:var(--s3-ink)}
.s3-adt p{font-size:.74rem;color:var(--s3-sub);line-height:1.5;margin:0}
.s3-acts{display:flex;gap:8px;margin-top:10px}
.s3-acts button{flex:1;height:38px;border-radius:12px;border:0;background:var(--s3-grad);color:#0B0B0B;font:800 .8rem Cairo,sans-serif;cursor:pointer}
.s3-acts .wa{flex:0 0 42px;background:#25D366}
.s3-adn{flex:0 0 80%;scroll-snap-align:center;border-radius:24px;border:2px dashed rgba(0,0,0,.55);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:20px;text-align:center;min-height:230px;cursor:pointer;color:#0B0B0B}
.s3-adn .pl{width:52px;height:52px;border-radius:18px;background:#111;color:#C8F000;display:grid;place-items:center;font-size:1.8rem}
.s3-adn b{font-size:1rem}.s3-adn small{color:rgba(0,0,0,.75);font-size:.74rem;line-height:1.6}
.s3-adn .go{margin-top:4px;background:#111;color:#C8F000;font-weight:800;font-size:.8rem;padding:8px 20px;border-radius:13px}
.s3-dots{display:flex;gap:6px;justify-content:center;margin-top:10px}
.s3-dots i{width:7px;height:7px;border-radius:9px;background:rgba(0,0,0,.3);transition:.3s}
.s3-dots i.on{width:22px;background:#111}
/* شاشة "أعلن هنا" */
.s3-aov{position:fixed;inset:0;z-index:90;background:#fff;overflow-y:auto;opacity:0;pointer-events:none;transform:translateY(24px);transition:.35s}
html.dark .s3-aov,html.dk .s3-aov{background:#0A0A0A}
.s3-aov.on{opacity:1;pointer-events:auto;transform:none}
.s3-aovh{background:var(--s3-grad);color:#0B0B0B;display:flex;align-items:center;justify-content:space-between;padding:calc(12px + env(safe-area-inset-top,0px)) 16px 16px;font-size:1.1rem;font-weight:800}
.s3-aovh button{width:40px;height:40px;border-radius:14px;border:0;background:rgba(0,0,0,.14);color:#0B0B0B;font-size:1.6rem;line-height:1;cursor:pointer}
.s3-aovh span{width:40px}
.s3-aovc{max-width:520px;margin:auto;padding:16px 18px 60px;color:var(--s3-ink)}
.s3-aovc h4{font-size:1.2rem;font-weight:800;margin-bottom:6px}
.s3-fl{display:block;font-size:.78rem;font-weight:800;margin:14px 0 6px}
.s3-fi{width:100%;height:46px;border-radius:15px;border:1.5px solid var(--s3-line);background:var(--s3-card);color:var(--s3-ink);padding:0 14px;font:600 .9rem Cairo,sans-serif;outline:0}
.s3-fi:focus{border-color:var(--s3-g)}.s3-fi.err{border-color:#E5484D}
.s3-cs{display:flex;flex-wrap:wrap;gap:8px}
.s3-cs button{border:1.5px solid var(--s3-line);background:var(--s3-card);color:var(--s3-ink);border-radius:14px;padding:8px 14px;font:700 .8rem Cairo,sans-serif;cursor:pointer}
.s3-cs button.on{background:var(--s3-grad);color:#0B0B0B;border-color:transparent}
.s3-up{display:flex;align-items:center;justify-content:center;gap:8px;height:46px;margin-top:16px;border-radius:15px;border:1.5px dashed var(--s3-t);color:var(--s3-t);font-weight:800;font-size:.85rem;cursor:pointer}
.s3-pvh{margin:22px 0 10px}
.s3-pvc .s3-adc{flex:auto}
.s3-sb2{width:100%;height:50px;margin-top:18px;border:0;border-radius:17px;background:var(--s3-grad);color:#0B0B0B;font:800 .95rem Cairo,sans-serif;box-shadow:0 12px 22px -10px rgba(255,212,0,.7);cursor:pointer}
.s3-sb2[disabled]{opacity:.6}
.s3-done{display:none;text-align:center;padding-top:50px}.s3-done.on{display:block}
.s3-done .ck{width:72px;height:72px;border-radius:50%;background:var(--s3-grad);color:#0B0B0B;display:grid;place-items:center;font-size:2rem;margin:0 auto 14px}
.s3-done p{color:var(--s3-sub);font-size:.85rem;margin:6px 0}
@media (min-width:900px){.s3-adc,.s3-adn{flex-basis:46%}}`;
    document.head.appendChild(st);

    function toast(msg) {
        const t = document.createElement('div');
        t.className = 's3-toast'; t.textContent = msg;
        document.body.appendChild(t);
        setTimeout(function () { t.remove(); }, 3000);
    }
    function waLink(n, text) {
        let d = String(n || '').replace(/\D/g, '');
        if (d.indexOf('00') === 0) d = d.slice(2);
        else if (d.charAt(0) === '0') d = '20' + d.slice(1);
        return d ? 'https://wa.me/' + d + '?text=' + encodeURIComponent(text) : '';
    }

    // ---------- جلب الإعلانات ----------
    let cache = null, cacheT = 0;
    async function loadAds() {
        if (cache && Date.now() - cacheT < 60000) return cache;
        let list = [];
        try {
            const r = await supabaseClient.rpc('get_active_ads', { p_placement: 'home' });
            if (!r.error) { const d = parse(r.data); if (Array.isArray(d)) list = d; }
        } catch (e) { console.error('Ads load error:', e); }
        cache = list.length ? list : DEMO;
        cacheT = Date.now();
        return cache;
    }

    window.s3AdsReset = function () { cache = null; };   // المدير بيستعملها بعد الموافقة/الترتيب عشان الرئيسية تتحدّث

    // ---------- كارت إعلان ----------
    window.__s3Ads = [];
    function cardHtml(ad, preview) {
        const idx = preview ? -1 : window.__s3Ads.push(ad) - 1;
        const name = String(ad.store_name || '');
        const media = ad.image ? '<img src="' + esc(ad.image) + '" alt="">' : esc(catIcon(ad.category));
        return '<div class="s3-adc"><div class="am">' + media + '<span class="s3-adb">إعلان</span>'
            + (ad.demo ? '<i class="s3-ex">مثال</i>' : '') + '</div>'
            + '<div class="s3-adt"><div class="s3-ast"><i>' + esc(name.trim().charAt(0) || 'م') + '</i><span dir="auto">' + esc(name || 'اسم متجرك') + '</span></div>'
            + '<h4 dir="auto">' + esc(ad.headline || 'عنوان إعلانك') + '</h4>'
            + '<p dir="auto">' + esc(ad.sub || 'وصف قصير يظهر هنا') + '</p>'
            + '<div class="s3-acts"><button type="button" onclick="s3AdOrder(' + idx + ')">اطلب الآن</button>'
            + '<button type="button" class="wa" aria-label="واتساب" onclick="s3AdOrder(' + idx + ')">💬</button></div></div></div>';
    }
    window.s3AdOrder = function (i) {
        const ad = window.__s3Ads[i];
        if (!ad || ad.demo) { toast('ده إعلان تجريبي. اضغط «أعلن هنا» لإضافة إعلانك'); return; }
        const w = waLink(ad.whatsapp, 'أهلاً، شفت إعلانك على 3S: ' + (ad.headline || ''));
        if (w) window.open(w, '_blank', 'noopener');
        else toast('التاجر لم يضف رقم واتساب');
    };

    function railHtml(list) {
        window.__s3Ads = [];
        return list.map(a => cardHtml(a, false)).join('')
            + '<div class="s3-adn" onclick="s3OpenAdForm()"><span class="pl">+</span><b>أعلن هنا</b>'
            + '<small>اعرض قطعك قدام الفنيين وأصحاب المحلات</small><span class="go">ابدأ إعلانك</span></div>';
    }
    function fillHero(hero, list) {
        const rail = hero.querySelector('.s3-ads'), dots = hero.querySelector('.s3-dots');
        rail.innerHTML = railHtml(list);
        const n = rail.children.length;
        dots.innerHTML = Array.from({ length: n }, (_, i) => '<i' + (i === 0 ? ' class="on"' : '') + '></i>').join('');
        rail.onscroll = function () {
            const c = rail.children[0], step = c ? c.offsetWidth + 12 : 1;
            const i = Math.min(n - 1, Math.round(Math.abs(rail.scrollLeft) / step));
            Array.from(dots.children).forEach((d, k) => d.classList.toggle('on', k === i));
        };
    }

    // ---------- تركيب اللوحة تحت الهيدر في الرئيسية ----------
    let busy = false;
    async function mount() {
        const host = document.getElementById('appContainer');
        if (!host || !host.querySelector('#partitionsContainer') || host.querySelector('.s3-hero')) return;
        const bar = host.querySelector('.app-topbar');
        if (!bar) return;
        const hero = document.createElement('section');
        hero.className = 's3-hero';
        hero.innerHTML = '<div class="s3-hero-h"><h3>إعلانات التجار</h3><button type="button" class="s3-adl" onclick="s3OpenAdForm()">+ أعلن هنا</button></div>'
            + '<div class="s3-ads"></div><div class="s3-dots"></div>';
        bar.insertAdjacentElement('afterend', hero);
        fillHero(hero, cache || DEMO);
        if (busy) return;
        busy = true;
        try {
            const list = await loadAds();
            if (hero.isConnected) fillHero(hero, list);
        } finally { busy = false; }
    }
    const appHost = document.getElementById('appContainer');
    if (appHost) new MutationObserver(function () { requestAnimationFrame(mount); }).observe(appHost, { childList: true });
    mount();

    // ---------- شاشة "أعلن هنا" ----------
    const F = { cat: 'screen', place: PLACES[0], dur: DURS[0], image: '' };

    function chipsHtml(id, list) {
        return '<div class="s3-cs" id="' + id + '">' + list.map((x, i) =>
            '<button type="button" data-v="' + esc(Array.isArray(x) ? x[0] : x) + '"' + (i === 0 ? ' class="on"' : '') + '>' + esc(Array.isArray(x) ? x[1] : x) + '</button>').join('') + '</div>';
    }
    function buildOverlay() {
        if (document.getElementById('s3AdOv')) return;
        const ov = document.createElement('div');
        ov.className = 's3-aov'; ov.id = 's3AdOv';
        ov.innerHTML = '<div class="s3-aovh"><button type="button" id="s3AdBack" aria-label="رجوع">›</button><b>إعلان جديد</b><span></span></div>'
            + '<div class="s3-aovc"><div id="s3AdForm"><h4>جهّز إعلانك</h4>'
            + '<label class="s3-fl">اسم المتجر</label><input class="s3-fi" id="s3f-name" placeholder="اسم متجرك">'
            + '<label class="s3-fl">عنوان الإعلان</label><input class="s3-fi" id="s3f-head" placeholder="مثال: شاشات أصلية بضمان">'
            + '<label class="s3-fl">وصف قصير</label><input class="s3-fi" id="s3f-sub" placeholder="سطر واحد يوضح العرض">'
            + '<label class="s3-fl">رقم الواتساب</label><input class="s3-fi" id="s3f-wa" type="tel" dir="ltr" placeholder="01xxxxxxxxx">'
            + '<label class="s3-fl">القسم</label>' + chipsHtml('s3f-cat', CATS)
            + '<label class="s3-fl">مكان الظهور</label>' + chipsHtml('s3f-pl', PLACES)
            + '<label class="s3-fl">مدة الإعلان</label>' + chipsHtml('s3f-du', DURS)
            + '<label class="s3-up" for="s3f-img">📷 ارفع صورة الإعلان</label><input type="file" id="s3f-img" accept="image/*" hidden>'
            + '<h4 class="s3-pvh">معاينة إعلانك</h4><div class="s3-pvc" id="s3Pv"></div>'
            + '<button type="button" class="s3-sb2" id="s3f-go">أرسل الإعلان للمراجعة</button></div>'
            + '<div class="s3-done" id="s3AdDone"><div class="ck">✓</div><h4>تم إرسال إعلانك</h4>'
            + '<p>هيظهر في الواجهة بعد المراجعة والموافقة عليه.</p><button type="button" class="s3-sb2" id="s3f-close">تمام</button></div></div>';
        document.body.appendChild(ov);

        const $ = id => document.getElementById(id);
        const refresh = function () {
            $('s3Pv').innerHTML = cardHtml({
                store_name: $('s3f-name').value.trim(), headline: $('s3f-head').value.trim(),
                sub: $('s3f-sub').value.trim(), category: F.cat, image: F.image
            }, true);
        };
        ['s3f-name', 's3f-head', 's3f-sub'].forEach(function (id) {
            $(id).addEventListener('input', function () { $(id).classList.remove('err'); refresh(); });
        });
        [['s3f-cat', 'cat'], ['s3f-pl', 'place'], ['s3f-du', 'dur']].forEach(function (p) {
            const g = $(p[0]);
            g.querySelectorAll('button').forEach(function (b) {
                b.onclick = function () {
                    g.querySelectorAll('button').forEach(x => x.classList.toggle('on', x === b));
                    F[p[1]] = b.dataset.v; refresh();
                };
            });
        });
        // تصغير الصورة قبل الإرسال عشان ما تتقلش
        $('s3f-img').addEventListener('change', function (e) {
            const f = e.target.files[0];
            if (!f) return;
            const rd = new FileReader();
            rd.onload = function () {
                const im = new Image();
                im.onload = function () {
                    const w = Math.min(640, im.width), h = Math.round(im.height * w / im.width);
                    const c = document.createElement('canvas');
                    c.width = w; c.height = h;
                    c.getContext('2d').drawImage(im, 0, 0, w, h);
                    F.image = c.toDataURL('image/jpeg', 0.72);
                    refresh();
                };
                im.src = rd.result;
            };
            rd.readAsDataURL(f);
        });
        $('s3AdBack').onclick = $('s3f-close').onclick = function () { ov.classList.remove('on'); };
        $('s3f-go').onclick = async function () {
            const n = $('s3f-name'), h = $('s3f-head');
            let bad = false;
            [n, h].forEach(function (x) { if (!x.value.trim()) { x.classList.add('err'); bad = true; } });
            if (bad) { (n.value.trim() ? h : n).focus(); return; }
            const btn = $('s3f-go');
            btn.disabled = true;
            try {
                const r = await supabaseClient.rpc('create_ad', {
                    p_user_id: String(currentUserId),
                    p_store_name: n.value.trim(), p_headline: h.value.trim(),
                    p_sub: $('s3f-sub').value.trim(), p_whatsapp: $('s3f-wa').value.trim(),
                    p_category: F.cat, p_placement: F.place, p_duration: F.dur, p_image: F.image || null
                });
                if (r.error) throw r.error;
                const d = parse(r.data);
                if (d && d.success === false) throw new Error(d.message || 'تعذر إرسال الإعلان');
                $('s3AdForm').style.display = 'none';
                $('s3AdDone').classList.add('on');
                ov.scrollTop = 0;
            } catch (e) {
                console.error(e);
                alert('تعذر إرسال الإعلان: ' + (e && e.message ? e.message : e));
            }
            btn.disabled = false;
        };
        ov._refresh = refresh;
    }

    window.s3OpenAdForm = function () {
        if (!currentUserId) { if (typeof renderLoginScreen === 'function') renderLoginScreen(); return; }
        buildOverlay();
        const ov = document.getElementById('s3AdOv');
        document.getElementById('s3AdForm').style.display = '';
        document.getElementById('s3AdDone').classList.remove('on');
        ov._refresh();
        ov.classList.add('on');
        ov.scrollTop = 0;
    };
})();
// ================= إدارة الإعلانات (للمدير): قبول / رفض / ترتيب العرض =================
// حطه في آخر layout.js بعد s3-ads-hero.js. بيظهر كارت "إدارة الإعلانات" في القائمة للمدير بس.
(function () {
    const esc = x => escapeHtmlValue(String(x == null ? '' : x));
    const parse = d => { if (typeof d === 'string') { try { return JSON.parse(d); } catch (e) { return null; } } return d; };
    const rpc = async (fn, args) => { const r = await supabaseClient.rpc(fn, args); if (r.error) throw r.error; return parse(r.data); };
    const isAdmin = () => typeof isDataCenterRowManager === 'function' && isDataCenterRowManager();
    const ICON = { screen: '📱', battery: '🔋', board: '🧩', cam: '📷', port: '🔌', back: '🛡️' };
    const reqDays = d => /شهر/.test(d || '') ? 30 : (/أسبوع/.test(d || '') ? 7 : 3);
    const when = t => { try { return t ? new Date(t).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' }) : ''; } catch (e) { return ''; } };
    let tab = 'pending', list = [];

    function toast(msg) {
        const t = document.createElement('div');
        t.className = 's3-toast'; t.textContent = msg;
        document.body.appendChild(t);
        setTimeout(function () { t.remove(); }, 3000);
    }
    const approved = () => list.filter(a => a.status === 'approved')
        .sort((a, b) => (a.sort_order == null) - (b.sort_order == null) || a.sort_order - b.sort_order || new Date(b.created_at) - new Date(a.created_at));

    function card(a, pos, total) {
        const media = a.image ? '<img src="' + esc(a.image) + '" alt="" style="width:100%;height:110px;object-fit:cover;border-radius:14px;margin-bottom:8px">'
            : '<div style="font-size:2.4rem;text-align:center;margin-bottom:4px">' + (ICON[a.category] || '📱') + '</div>';
        const expired = a.status === 'approved' && a.expires_at && new Date(a.expires_at) < new Date();
        const chip = a.status === 'approved' ? '<span class="s3-count">' + (expired ? 'منتهي' : 'معروض #' + (pos + 1)) + '</span>'
            : (a.status === 'rejected' ? '<span class="s3-chip">مرفوض</span>' : '<span class="s3-chip">معلق ⏳</span>');
        let acts = '';
        if (a.status === 'approved') {
            acts = '<div class="s3-req-a">'
                + '<button type="button" class="s3-buy alt"' + (pos === 0 ? ' disabled' : '') + ' onclick="s3AdmMove(' + a.id + ',-1)">▲ قدّم</button>'
                + '<button type="button" class="s3-buy alt"' + (pos === total - 1 ? ' disabled' : '') + ' onclick="s3AdmMove(' + a.id + ',1)">▼ أخّر</button>'
                + '<button type="button" class="s3-buy no" onclick="s3AdmReject(' + a.id + ')">إيقاف</button></div>'
                + '<div class="s3-req-m">ينتهي: ' + esc(when(a.expires_at) || 'بدون انتهاء') + '</div>';
        } else {
            const d0 = reqDays(a.duration);
            acts = '<div class="s3-req-a"><select id="adm-d-' + a.id + '" class="nk-in" style="flex:none;min-width:0;width:auto">'
                + [3, 7, 30].map(d => '<option value="' + d + '"' + (d === d0 ? ' selected' : '') + '>' + (d === 3 ? '3 أيام' : d === 7 ? 'أسبوع' : 'شهر') + '</option>').join('') + '</select>'
                + '<button type="button" class="s3-buy" onclick="s3AdmApprove(' + a.id + ')">قبول وعرض</button>'
                + (a.status === 'pending' ? '<button type="button" class="s3-buy no" onclick="s3AdmReject(' + a.id + ')">رفض</button>' : '')
                + '<button type="button" class="s3-buy no" onclick="s3AdmDel(' + a.id + ')">حذف</button></div>';
        }
        const wa = a.whatsapp ? ' • <span dir="ltr">' + esc(a.whatsapp) + '</span>' : '';
        return '<div class="s3-sec s3-req"><div class="s3-sec-h"><b dir="auto">' + esc(a.store_name) + '</b>' + chip + '</div>' + media
            + '<div class="s3-req-t" dir="auto"><b>' + esc(a.headline) + '</b></div>'
            + (a.sub ? '<div class="s3-req-d" dir="auto">' + esc(a.sub) + '</div>' : '')
            + '<div class="s3-req-m">المطلوب: ' + esc(a.placement || '') + ' • ' + esc(a.duration || '') + wa + ' • ' + esc(when(a.created_at)) + '</div>' + acts + '</div>';
    }

    function draw() {
        const body = document.getElementById('s3AdmBody'), tabs = document.getElementById('s3AdmTabs');
        if (!body || !tabs) return;
        const pend = list.filter(a => a.status === 'pending');
        const appr = approved();
        const rest = list.filter(a => a.status === 'rejected');
        const T = [['pending', 'معلقة', pend.length], ['approved', 'معروضة', appr.length], ['rejected', 'مرفوضة', rest.length]];
        tabs.innerHTML = T.map(t => '<button type="button" class="s3-tab' + (tab === t[0] ? ' on' : '') + '" onclick="s3AdmOpen(\'' + t[0] + '\')">' + t[1] + ' (' + t[2] + ')</button>').join('');
        const cur = tab === 'pending' ? pend : (tab === 'approved' ? appr : rest);
        body.innerHTML = cur.length ? cur.map((a, i) => card(a, i, cur.length)).join('')
            : '<div class="s3-empty">لا توجد إعلانات هنا</div>';
    }

    async function load() {
        const d = await rpc('get_all_ads', { p_user_id: String(currentUserId) });
        if (!d || d.success === false) throw new Error((d && d.message) || 'غير مسموح');
        list = Array.isArray(d.ads) ? d.ads : [];
        draw();
    }

    async function render() {
        if (!currentUserId) { if (typeof renderLoginScreen === 'function') renderLoginScreen(); return; }
        if (!isAdmin()) { alert('غير مسموح'); return; }
        document.getElementById('appContainer').innerHTML = getHeaderTemplate()
            + s3BarHtml('renderMenuScreen()', 'إدارة الإعلانات')
            + '<div class="s3-scroll"><div class="s3-tabs" id="s3AdmTabs"></div><div id="s3AdmBody"><div class="s3-empty">جاري التحميل...</div></div></div>';
        try { await load(); }
        catch (e) {
            const b = document.getElementById('s3AdmBody');
            if (b) b.innerHTML = '<div class="s3-errt">تعذر التحميل: ' + esc(e && e.message ? e.message : e) + '</div>';
        }
    }
    window.s3AdmOpen = function (t) { if (t) tab = t; if (document.getElementById('s3AdmBody')) draw(); else render(); };

    async function act(fn, args, okMsg) {
        try {
            const r = await rpc(fn, Object.assign({ p_user_id: String(currentUserId) }, args));
            if (r && r.success === false) { alert(r.message || 'تعذر التنفيذ'); return; }
            if (typeof window.s3AdsReset === 'function') window.s3AdsReset();
            toast(okMsg);
            await load();
        } catch (e) { console.error(e); alert('حدث خطأ: ' + (e && e.message ? e.message : e)); }
    }
    window.s3AdmApprove = function (id) {
        const sel = document.getElementById('adm-d-' + id);
        act('moderate_ad', { p_id: id, p_action: 'approve', p_days: Number(sel ? sel.value : 3) }, 'تم قبول الإعلان وهو معروض الآن ✓');
    };
    window.s3AdmReject = function (id) {
        if (confirm('إيقاف/رفض الإعلان؟')) act('moderate_ad', { p_id: id, p_action: 'reject', p_days: 0 }, 'تم الإيقاف');
    };
    window.s3AdmDel = function (id) {
        if (confirm('حذف الإعلان نهائيًا؟')) act('moderate_ad', { p_id: id, p_action: 'delete', p_days: 0 }, 'تم الحذف');
    };
    window.s3AdmMove = function (id, dir) {
        const ids = approved().map(a => a.id), i = ids.indexOf(id), j = i + dir;
        if (i < 0 || j < 0 || j >= ids.length) return;
        const t = ids[i]; ids[i] = ids[j]; ids[j] = t;
        act('set_ads_order', { p_ids: ids }, 'تم تعديل الترتيب ✓');
    };

    // ---------- كارت في القائمة للمدير ----------
    window.addEventListener('load', function () {
        const orig = window.renderMenuScreen;
        if (typeof orig !== 'function' || orig.__s3ads) return;
        window.renderMenuScreen = async function () {
            await orig.apply(this, arguments);
            try {
                const box = document.getElementById('menuPageContent');
                if (!box || !currentUserId || !isAdmin() || box.querySelector('[data-s3ads]')) return;
                let col = box.querySelector('.flex.flex-col');
                if (!col) { col = document.createElement('div'); col.className = 'flex flex-col gap-3 pb-4'; box.appendChild(col); }
    col.insertAdjacentHTML('beforeend', '<div data-s3ads class="flex flex-col gap-3">' + menuListCardHtml('إدارة الإعلانات', "s3AdmOpen('pending')") + '</div>');
            } catch (e) { console.error(e); }
        };
        window.renderMenuScreen.__s3ads = true;
    });
})();

// ================= البحث يعرف انت فين في الرحلة (القطعة / الماركة المختارة) =================
(function () {
    window.__s3Screen = '';
    // الشاشة اللي فيها شريط البحث: parts (اختيار القطعة) | brands (اختيار الماركة) | models (اختيار الموديل)
    window.s3SearchContext = function () {
        if (!document.querySelector('#appContainer .app-search-bar')) return {};
        if (window.__s3Screen === 'brands' && selectedPart) return { part: selectedPart };
        if (window.__s3Screen === 'models' && selectedPart) return { part: selectedPart, brand: selectedBrand };
        return {};
    };

    window.addEventListener('load', function () {
        const mark = function (name, val) {
            const f = window[name];
            if (typeof f !== 'function') return;
            window[name] = function () { window.__s3Screen = val; return f.apply(this, arguments); };
        };
        mark('renderFlowPartsScreen', 'parts');
        mark('renderBrandsScreen', 'brands');
        mark('renderModelsScreen', 'models');
        ['renderMainDashboard', 'renderPartDetailsFinal', 'renderBuyPartScreen', 'renderModelPartResultScreen', 'renderMenuScreen']
            .forEach(function (n) { mark(n, ''); });
    });

    // لو انت جوه رحلة وقطعتها معروفة: اختيار الموديل من البحث بيفتح الصفحة النهائية على طول
    // ومن غير ما يغيّر الرحلة (شراء / تنبيهات / توافقات) اللي انت فيها
    const prevOpen = window.s3OpenModel;
    window.s3OpenModel = function (it) {
        const ctx = window.s3SearchContext();
        if (ctx.part && it) {
            try {
                window.__s3Pending = null;
                selectedBrand = it.brand;
                selectedPart = it.part || ctx.part;
                return renderPartsScreenAfterModel(it.name, encodeURIComponent(it.code || ''), '', encodeURIComponent(it.batt || ''));
            } catch (e) {
                console.error(e);
                alert('خطأ في فتح النتيجة: ' + (e && e.message ? e.message : e));
                return;
            }
        }
        return prevOpen(it);
    };
})();
// ================= حسابي مع التجار =================
(function () {
    const esc = x => escapeHtmlValue(String(x == null ? '' : x));
    const parse = d => { if (typeof d === 'string') { try { return JSON.parse(d); } catch (e) { return null; } } return d; };
    const rpc = async (fn, args) => { const r = await supabaseClient.rpc(fn, args); if (r.error) throw r.error; return parse(r.data); };
    const fmt = v => Number(v || 0).toLocaleString('en-US', { maximumFractionDigits: 2 });
    const ar = x => String(x || '').split(/\s+[-–—]\s+/)[0].trim();
    const when = t => { try { return t ? new Date(t).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' }) : ''; } catch (e) { return ''; } };
    const toNum = v => Number(String(v).replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632).replace(/[^\d.]/g, '')) || 0;
    const waLink = n => {
        let d = String(n || '').replace(/\D/g, '');
        if (d.indexOf('00') === 0) d = d.slice(2); else if (d.charAt(0) === '0') d = '20' + d.slice(1);
        return d ? 'https://wa.me/' + d : '';
    };
    let cur = null, tok = 0, entries = [], couriers = null;

    const st = document.createElement('style');
    st.textContent = `
.lg-sum{display:flex;gap:8px;margin-bottom:12px}
.lg-box{flex:1;padding:10px 6px;border-radius:16px;background:var(--s3-soft);text-align:center;font-weight:800;color:var(--s3-ink)}
.lg-box small{display:block;font-size:.68rem;color:var(--s3-sub);font-weight:700;margin-bottom:2px}
.lg-owe{color:var(--s3-red,#D93025)}.lg-get{color:#1a8f4a}
.lg-link{background:none;border:0;padding:0;font:inherit;font-weight:800;color:var(--s3-t);text-decoration:underline;cursor:pointer}
.lg-card{cursor:pointer;margin-bottom:10px}
.lg-pay{display:flex;gap:8px;align-items:center;flex-wrap:wrap;margin-top:8px}
.lg-pay .nk-in{flex:1;min-width:90px}
.lg-line{display:flex;justify-content:space-between;gap:8px;padding:6px 0;border-bottom:1px solid var(--s3-line);font-size:.8rem;color:var(--s3-ink)}
.lg-line:last-child{border-bottom:0}`;
    document.head.appendChild(st);

    function toast(msg) {
        const t = document.createElement('div');
        t.className = 's3-toast'; t.textContent = msg;
        document.body.appendChild(t);
        setTimeout(function () { t.remove(); }, 3500);
    }
    function dlg(html) {
        const ov = document.createElement('div');
        ov.className = 'nk-ov';
        ov.innerHTML = '<div class="nk-dlg">' + html + '</div>';
        ov.addEventListener('click', function (e) { if (e.target === ov) ov.remove(); });
        document.body.appendChild(ov);
        return ov;
    }

    // ---------- قائمة التجار ----------
    async function renderList() {
        if (!currentUserId) { if (typeof renderLoginScreen === 'function') renderLoginScreen(); return; }
        cur = null;
        const my = ++tok;
        document.getElementById('appContainer').innerHTML = getHeaderTemplate()
            + s3BarHtml('renderMenuScreen()', 'حسابي مع التجار')
            + '<div class="s3-scroll"><div id="lgBody"><div class="s3-empty">جاري التحميل...</div></div></div>';
        let list = [];
        try { const d = await rpc('ledger_summary', { p_user_id: currentUserId }); list = Array.isArray(d) ? d : []; }
        catch (e) {
            const b = document.getElementById('lgBody');
            if (b && my === tok) b.innerHTML = '<div class="s3-errt">تعذر التحميل: ' + esc(e && e.message ? e.message : e) + '</div>';
            return;
        }
        const body = document.getElementById('lgBody');
        if (!body || my !== tok) return;
        const owe = list.reduce((s, x) => s + Number(x.i_owe || 0), 0);
        const get = list.reduce((s, x) => s + Number(x.they_owe || 0), 0);
        body.innerHTML = '<div class="lg-sum"><div class="lg-box"><small>عليك</small><span class="lg-owe" dir="ltr">' + fmt(owe) + '</span></div>'
            + '<div class="lg-box"><small>ليك</small><span class="lg-get" dir="ltr">' + fmt(get) + '</span></div></div>'
            + (list.length ? list.map(function (x) {
                return '<div class="s3-sec s3-req lg-card" onclick="ledgerOpenWith(\'' + esc(x.other_id) + '\')">'
                    + '<div class="s3-sec-h"><b dir="auto">' + esc(x.name) + '</b>'
                    + (x.pending_for_me > 0 ? '<span class="s3-chip">' + x.pending_for_me + ' دفعة تنتظر ردك</span>' : '') + '</div>'
                    + '<div class="lg-sum" style="margin:6px 0 0"><div class="lg-box"><small>عليك</small><span class="lg-owe" dir="ltr">' + fmt(x.i_owe) + '</span></div>'
                    + '<div class="lg-box"><small>ليك</small><span class="lg-get" dir="ltr">' + fmt(x.they_owe) + '</span></div></div></div>';
            }).join('') : '<div class="s3-empty">لا توجد معاملات مع التجار حتى الآن</div>');
    }

    // ---------- كشف حساب تاجر ----------
    (function () {
        if (document.getElementById('lgFltCss')) return;
        const st = document.createElement('style'); st.id = 'lgFltCss';
        st.textContent = '.lg-flt{display:flex;gap:6px;overflow-x:auto;padding:4px 2px 10px;scrollbar-width:none}.lg-flt::-webkit-scrollbar{display:none}'
            + '.lg-fc{flex:none;border:1px solid var(--s3-line,rgba(255,255,255,.14));background:transparent;color:inherit;border-radius:999px;padding:6px 12px;font-size:.8rem;font-weight:700;cursor:pointer}'
            + '.lg-fc b{margin-inline-start:4px;opacity:.75;font-weight:800}.lg-fc.on{background:#22A559;border-color:transparent;color:#fff}.lg-fc.al:not(.on){border-color:#F59E0B;color:#F59E0B}'
            + '.lg-sech{display:flex;justify-content:space-between;align-items:center;margin:14px 2px 6px;font-size:.9rem}.lg-sech span{font-size:.75rem;opacity:.7}'
            + '.lg-st{display:grid;grid-template-columns:repeat(3,1fr);gap:6px;margin:0 0 10px}.lg-st .lg-box{padding:8px 6px}.lg-note{margin-top:6px;font-size:.78rem;opacity:.85;word-break:break-word}';
        document.head.appendChild(st);
    })();
    let lgPays = [], lgRets = {}, lgFlow = {}, lgFilter = 'all', lgPcs = [], lgName = '';
    function entryOid(e) {
        const t = e.source || e.order_type || 'purchase';
        const id = e.source_id != null ? e.source_id : e.order_id;
        return t === 'purchase' && id != null ? Number(id) : null;
    }
    function entryQty(e) {
        const d = e.details;
        if (d && !Array.isArray(d) && d.qty) return Number(d.qty) || 1;
        const m = String(e.title || '').match(/^(\d+)\s*×/);
        return m ? Number(m[1]) : 1;
    }
    function retPendingHtml(x) {
        const why = x.reason ? ' — ' + esc(x.reason) : '';
        if (x.mine_as === 'seller') {
            return '<div class="s3-wait">↩️ طلب مرتجع ' + x.qty + ' قطعة (' + fmt(x.refund) + ')' + why + '</div>'
                + '<div class="s3-req-a"><button type="button" class="s3-buy" onclick="ledgerReturnRespond(' + x.id + ',true,this)">تأكيد المرتجع</button>'
                + '<button type="button" class="s3-buy no" onclick="ledgerReturnRespond(' + x.id + ',false,this)">رفض</button></div>';
        }
        return '<div class="s3-wait">↩️ طلب المرتجع (' + x.qty + ' قطعة — ' + fmt(x.refund) + ') معلّق على تأكيد التاجر ⏳</div>'
            + '<div class="s3-req-a"><button type="button" class="s3-buy no" onclick="ledgerReturnCancel(' + x.id + ',this)">إلغاء طلب المرتجع</button></div>';
    }
    function retControls(e, i) {
        const oid = entryOid(e); if (oid == null) return '';
        const list = lgRets[oid] || []; let out = '', pending = false;
        list.forEach(x => {
            if (x.status === 'confirmed') out += '<div class="s3-ok">↩️ مرتجع ' + x.qty + ' قطعة — ' + fmt(x.refund) + ' ✓</div>';
            else if (x.status === 'pending') { pending = true; out += retPendingHtml(x); }
        });
        const f = lgFlow[oid];
        const eligible = f ? (f.stage === 'delivered' || f.stage === 'received') : true;
        const used = list.filter(x => x.status === 'confirmed' || x.status === 'pending').reduce((s, x) => s + Number(x.qty || 0), 0);
        const left = Math.max(entryQty(e) - used, 0);
        if (eligible && !pending && left > 0 && Number(e.amount) > 0) {
            out += '<div class="s3-req-a"><button type="button" class="s3-buy alt" onclick="ledgerReturn(' + i + ',' + left + ')">'
                + (e.i_am_seller ? 'عمل مرتجع' : 'طلب مرتجع') + '</button></div>';
        }
        return out;
    }
    function retCard(x) {
        const lab = { confirmed: 'مؤكد', pending: 'معلّق', rejected: 'مرفوض', cancelled: 'ملغي' }[x.status] || x.status;
        return '<div class="s3-sec s3-req' + (x.status === 'pending' && x.mine_as === 'seller' ? ' new' : '') + '" data-oid="purchase:' + x.order_id + '">'
            + '<div class="s3-sec-h"><b>↩️ مرتجع ' + x.qty + ' قطعة</b><span class="s3-chip">' + lab + '</span></div>'
            + '<div class="s3-req-t">القيمة: <b dir="ltr">' + fmt(x.refund) + '</b></div>'
            + (x.reason ? '<div class="lg-note" dir="auto">📝 ' + esc(x.reason) + '</div>' : '')
            + '<div class="s3-req-m">' + esc(when(x.created_at)) + ' • ' + (x.initiated_by === 'seller' ? 'من التاجر' : 'طلب من المشتري') + '</div>'
            + (x.status === 'pending' ? retPendingHtml(x) : '') + '</div>';
    }
    function entryCard(e, i) {
        const rem = Number(e.amount) - Number(e.paid_amount);
        let how;
        if (e.pay_method === 'courier') {
            how = '<div class="s3-ok">تم الدفع للمندوب <button type="button" class="lg-link" onclick="ledgerCourier(' + i + ')">' + esc(e.courier_name || 'مندوب') + '</button></div>';
        } else if (rem <= 0) {
            how = '<div class="s3-ok">تم السداد ✓</div>';
        } else {
            how = '<div class="s3-wait">آجل: متبقي <b dir="ltr">' + fmt(rem) + '</b>' + (e.paid_amount > 0 ? ' (مدفوع ' + fmt(e.paid_amount) + ')' : '') + '</div>';
        }
        const edited = e.edited ? ' <small>(معدّل من ' + fmt(e.original_amount) + ')</small>' : '';
        const oid = entryOid(e);
        return '<div class="s3-sec s3-req"' + (oid != null ? ' data-oid="purchase:' + oid + '"' : '') + '><div class="s3-sec-h"><b dir="auto">' + esc(e.title || 'طلب') + '</b>'
            + '<span class="s3-chip">' + (e.i_am_seller ? 'بعت له' : 'اشتريت منه') + '</span></div>'
            + '<div class="s3-req-t">المبلغ: <b dir="ltr">' + fmt(e.amount) + '</b>' + edited + '</div>' + how
            + '<div class="s3-req-m">' + esc(when(e.created_at)) + '</div>'
            + retControls(e, i)
            + '<div class="s3-req-a"><button type="button" class="s3-buy alt" onclick="ledgerDetails(' + i + ')">تفاصيل الطلب</button>'
            + (e.i_am_seller ? '<button type="button" class="s3-buy alt" onclick="ledgerEdit(' + i + ')">تعديل المبلغ / الدفع</button>' : '')
            + '</div></div>';
    }
    function payCard(p) {
        let foot = '';
        if (p.status === 'confirmed') foot = '<div class="s3-ok">مؤكدة ✓</div>';
        else if (p.status === 'rejected') foot = '<div class="s3-bad">مرفوضة</div>';
        else if (p.needs_my_response) foot = '<div class="s3-req-a"><button type="button" class="s3-buy" onclick="ledgerRespond(' + p.id + ',true,this)">تأكيد</button>'
            + '<button type="button" class="s3-buy no" onclick="ledgerRespond(' + p.id + ',false,this)">رفض</button></div>';
        else foot = '<div class="s3-wait">في انتظار تأكيد الطرف الآخر ⏳</div>';
        return '<div class="s3-sec s3-req' + (p.needs_my_response ? ' new' : '') + '" data-pid="' + p.id + '"><div class="s3-sec-h"><b>دفعة <span dir="ltr">' + fmt(p.amount) + '</span></b>'
            + '</div>' + (p.note ? '<div class="lg-note" dir="auto">📝 ' + esc(p.note) + '</div>' : '')
            + '<div class="s3-req-m">' + esc(when(p.created_at)) + '</div>' + foot + '</div>';
    }
    const lgSec = (label, n, sub) => '<div class="lg-sech"><b>' + label + '</b><span>' + n + (sub ? ' • ' + sub : '') + '</span></div>';
    function drawDetail() {
        const body = document.getElementById('lgBody'); if (!body) return;
        const owe = entries.filter(e => !e.i_am_seller).reduce((s, e) => s + Number(e.amount) - Number(e.paid_amount), 0);
        const get = entries.filter(e => e.i_am_seller).reduce((s, e) => s + Number(e.amount) - Number(e.paid_amount), 0);
        const retAll = [];
        Object.keys(lgRets).forEach(k => lgRets[k].forEach(x => retAll.push(x)));
        retAll.sort((a, b) => String(b.created_at).localeCompare(String(a.created_at)));
        const retDone = retAll.filter(x => x.status === 'confirmed').reduce((s, x) => s + Number(x.refund || 0), 0);
        const totAmt = entries.reduce((s, e) => s + Number(e.amount || 0), 0);
        const payOk = lgPays.filter(p => p.status === 'confirmed').reduce((s, p) => s + Number(p.amount || 0), 0);
        const pendPays = lgPays.filter(p => p.status !== 'confirmed' && p.status !== 'rejected');
        const pendRets = retAll.filter(x => x.status === 'pending');
        const needMe = lgPays.filter(p => p.needs_my_response).length + pendRets.filter(x => x.mine_as === 'seller').length;
        const pendN = pendPays.length + pendRets.length + lgPcs.length;
        const chips = [['all', 'الكل', entries.length + lgPays.length + retAll.length], ['orders', 'الطلبات', entries.length],
            ['pays', 'المدفوعات', lgPays.length], ['rets', 'المرتجعات', retAll.length], ['wait', 'معلّق', pendN]];
        const form = function (role, label, btn, color) {
            return '<div class="s3-sec s3-req"><div class="s3-sec-h"><b>' + label + ' <span class="' + color + '" dir="ltr">' + fmt(role === 'buyer' ? owe : get) + '</span></b></div>'
                + '<div class="lg-pay"><input class="nk-in" id="lgAmt-' + role + '" type="text" inputmode="decimal" placeholder="المبلغ (جزء أو الكل)">'
                + '<button type="button" class="s3-buy" onclick="ledgerPay(\'' + role + '\',this)">' + btn + '</button></div>'
                + '<input class="nk-in" id="lgNote-' + role + '" type="text" maxlength="200" placeholder="ملاحظة (اختياري)" style="margin-top:6px"></div>';
        };
        const pcHtml = lgPcs.map(q => '<div class="s3-sec s3-req"><div class="s3-sec-h"><b>⏳ طلب تغيير دفع بانتظار المندوب</b></div>'
            + '<div class="s3-req-d" dir="auto">' + esc(q.summary || '') + ' • ' + fmt(q.amount) + ' • إلى ' + (q.to_method === 'courier' ? 'على المندوب' : 'آجل') + '</div>'
            + '<div class="s3-req-a"><button type="button" class="s3-buy alt" onclick="ledgerCancelPc(' + q.id + ',this)">إلغاء الطلب</button></div></div>').join('');
        const ordersH = entries.length ? lgSec('الطلبات', entries.length, 'إجمالي ' + fmt(totAmt)) + entries.map(entryCard).join('') : '';
        const paysH = lgPays.length ? lgSec('المدفوعات', lgPays.length, 'مؤكد ' + fmt(payOk)) + lgPays.map(payCard).join('') : '';
        const retsH = retAll.length ? lgSec('المرتجعات', retAll.length, 'مؤكد ' + fmt(retDone)) + retAll.map(retCard).join('') : '';
        let list;
        if (lgFilter === 'orders') list = ordersH || '<div class="s3-empty">لا توجد طلبات</div>';
        else if (lgFilter === 'pays') list = paysH || '<div class="s3-empty">لا توجد مدفوعات</div>';
        else if (lgFilter === 'rets') list = retsH || '<div class="s3-empty">لا توجد مرتجعات</div>';
        else if (lgFilter === 'wait') {
            list = (pcHtml + (pendPays.length ? lgSec('دفعات معلّقة', pendPays.length) + pendPays.map(payCard).join('') : '')
                + (pendRets.length ? lgSec('مرتجعات معلّقة', pendRets.length) + pendRets.map(retCard).join('') : '')) || '<div class="s3-empty">مفيش حاجة معلّقة ✓</div>';
        } else list = (ordersH + paysH + retsH) || '<div class="s3-empty">لا توجد قيود</div>';
        body.innerHTML = '<div class="s3-hd"><h2 class="s3-title" dir="auto">' + esc(lgName || 'تاجر') + '</h2></div>'
            + '<div class="lg-sum"><div class="lg-box"><small>عليك</small><span class="lg-owe" dir="ltr">' + fmt(owe) + '</span></div>'
            + '<div class="lg-box"><small>ليك</small><span class="lg-get" dir="ltr">' + fmt(get) + '</span></div></div>'
            + '<div class="lg-st"><div class="lg-box"><small>الطلبات</small><span dir="ltr">' + fmt(totAmt) + '</span></div>'
            + '<div class="lg-box"><small>المدفوعات</small><span dir="ltr">' + fmt(payOk) + '</span></div>'
            + '<div class="lg-box"><small>المرتجعات</small><span dir="ltr">' + fmt(retDone) + '</span></div></div>'
            + (lgFilter === 'all' || lgFilter === 'wait' ? '' : pcHtml)
            + (owe > 0 ? form('buyer', 'مستحق عليك', 'تم دفع المبلغ', 'lg-owe') : '')
            + (get > 0 ? form('seller', 'مستحق ليك', 'استلمت المبلغ', 'lg-get') : '')
            + '<div class="lg-flt">' + chips.map(c => '<button type="button" class="lg-fc' + (lgFilter === c[0] ? ' on' : '') + (c[0] === 'wait' && needMe > 0 ? ' al' : '') + '" onclick="ledgerFilter(\'' + c[0] + '\')">' + c[1] + ' <b>' + c[2] + '</b></button>').join('') + '</div>'
            + (lgFilter === 'all' ? pcHtml : '') + list;
    }
    window.ledgerFilter = function (k) { lgFilter = k; drawDetail(); };
    async function renderDetail(otherId) {
        cur = otherId;
        const my = ++tok;
        document.getElementById('appContainer').innerHTML = getHeaderTemplate()
            + s3BarHtml('ledgerOpen()', 'كشف الحساب')
            + '<div class="s3-scroll"><div id="lgBody"><div class="s3-empty">جاري التحميل...</div></div></div>';
        let d;
        try { d = await rpc('ledger_statement', { p_user_id: currentUserId, p_other_id: otherId }); }
        catch (e) {
            const b = document.getElementById('lgBody');
            if (b && my === tok) b.innerHTML = '<div class="s3-errt">تعذر التحميل: ' + esc(e && e.message ? e.message : e) + '</div>';
            return;
        }
        const body = document.getElementById('lgBody');
        if (!body || my !== tok || !d) return;
        entries = Array.isArray(d.entries) ? d.entries : [];
        lgPays = Array.isArray(d.payments) ? d.payments : [];
        lgName = d.name || '';
        const ex = await Promise.all([
            rpc('my_pay_changes', { p_user_id: currentUserId }).catch(() => []),
            rpc('my_returns', { p_user_id: currentUserId }).catch(() => []),
            rpc('get_order_flow_map', { p_user_id: currentUserId }).catch(() => [])
        ]);
        if (my !== tok) return;
        lgPcs = (Array.isArray(ex[0]) ? ex[0] : []).filter(q => q.mine_as === 'seller' && String(q.buyer_id) === String(otherId));
        const oids = new Set(entries.map(entryOid).filter(x => x != null));
        lgRets = {};
        (Array.isArray(ex[1]) ? ex[1] : []).forEach(x => {
            if (x.order_type === 'purchase' && oids.has(Number(x.order_id))) (lgRets[x.order_id] = lgRets[x.order_id] || []).push(x);
        });
        lgFlow = {};
        (Array.isArray(ex[2]) ? ex[2] : []).forEach(f => { if (f.order_type === 'purchase') lgFlow[f.order_id] = f; });
        drawDetail();
    }
    window.ledgerReturn = async function (i, left) {
        const e = entries[i]; if (!e) return;
        const oid = entryOid(e); if (oid == null) return;
        let q = 1;
        if (left > 1) {
            const v = prompt('كام قطعة ترجّع؟ (المتاح: ' + left + ')', String(left));
            if (v === null) return;
            q = Math.floor(toNum(v));
            if (!(q >= 1 && q <= left)) { alert('اكتب عدد من 1 إلى ' + left); return; }
        }
        const why = prompt('سبب المرتجع (اختياري):', '');
        if (why === null) return;
        const seller = !!e.i_am_seller;
        if (!confirm(seller ? 'هتسجّل مرتجع ' + q + ' قطعة، وقيمتها هتتخصم من الحساب فوراً. تكمل؟'
                            : 'هتبعت طلب مرتجع ' + q + ' قطعة للتاجر، ومش هيتطبق غير لما يوافق. تكمل؟')) return;
        try {
            const r = await rpc(seller ? 'seller_create_return' : 'buyer_request_return',
                { p_user_id: currentUserId, p_type: 'purchase', p_id: oid, p_qty: q, p_reason: why ? why : null });
            if (r && r.success === false) { alert(r.message || 'تعذر تنفيذ المرتجع'); return; }
            toast(seller ? 'تم تسجيل المرتجع ✓' : 'اتبعت طلب المرتجع للتاجر، بانتظار موافقته ⏳');
        } catch (x) { console.error(x); alert('حدث خطأ: ' + (x && x.message ? x.message : x)); }
        renderDetail(cur);
    };
    window.ledgerReturnRespond = async function (id, ok, btn) {
        if (!confirm(ok ? 'تأكّد المرتجع؟ هيتخصم من الحساب.' : 'ترفض طلب المرتجع؟')) return;
        btn.disabled = true;
        try {
            const r = await rpc('seller_respond_return', { p_user_id: currentUserId, p_id: id, p_accept: !!ok });
            if (r && r.success === false) alert(r.message || 'تعذر التنفيذ');
            else toast(ok ? 'تم تأكيد المرتجع ✓' : 'تم رفض المرتجع');
        } catch (x) { console.error(x); alert('حدث خطأ: ' + (x && x.message ? x.message : x)); }
        renderDetail(cur);
    };
    window.ledgerReturnCancel = async function (id, btn) {
        if (!confirm('تلغي طلب المرتجع؟')) return;
        btn.disabled = true;
        try {
            const r = await rpc('buyer_cancel_return', { p_user_id: currentUserId, p_id: id });
            if (r && r.success === false) alert(r.message || 'تعذر الإلغاء');
            else toast('تم إلغاء طلب المرتجع');
        } catch (x) { console.error(x); alert('حدث خطأ: ' + (x && x.message ? x.message : x)); }
        renderDetail(cur);
    };
    window.ledgerCancelPc = async function (id, btn) {
        if (!confirm('تلغي طلب تغيير طريقة الدفع؟')) return;
        btn.disabled = true;
        try {
            const r = await rpc('seller_cancel_pay_change', { p_user_id: currentUserId, p_id: id });
            if (r && r.success === false) { alert(r.message || 'تعذر الإلغاء'); btn.disabled = false; return; }
            toast('اتلغى الطلب ✓');
        } catch (x) { console.error(x); alert('حدث خطأ: ' + (x && x.message ? x.message : x)); btn.disabled = false; return; }
        renderDetail(cur);
    };
    window.ledgerOpen = renderList;
    window.ledgerOpenWith = renderDetail;

    // ---------- تسديد ورد ----------
    window.ledgerPay = async function (role, btn) {
        const inp = document.getElementById('lgAmt-' + role);
        const amt = toNum(inp ? inp.value : 0);
        if (!amt || amt <= 0) { alert('اكتب المبلغ'); return; }
        const msg = role === 'buyer' ? 'تسجيل إنك دفعت ' + fmt(amt) + ' للتاجر؟ هيتأكد لما التاجر يوافق.'
                                     : 'تسجيل إنك استلمت ' + fmt(amt) + '؟ هيتأكد لما الطرف الآخر يوافق.';
        if (!confirm(msg)) return;
        btn.disabled = true;
        try {
            const noteEl = document.getElementById('lgNote-' + role);
            const note = noteEl && noteEl.value ? noteEl.value.trim() : '';
            const args = { p_user_id: currentUserId, p_other_id: cur, p_role: role, p_amount: amt };
            if (note) args.p_note = note;
            const r = await rpc('ledger_request_payment', args);
            if (r && r.success === false) { alert(r.message || 'تعذر التسجيل'); btn.disabled = false; return; }
            toast('تم إرسال الدفعة للتأكيد');
        } catch (e) { console.error(e); alert('حدث خطأ: ' + (e && e.message ? e.message : e)); }
        renderDetail(cur);
    };
    window.ledgerRespond = async function (id, ok, btn) {
        if (!confirm(ok ? 'تأكيد الدفعة؟ هتنزل من الحساب.' : 'رفض الدفعة؟')) return;
        btn.disabled = true;
        try {
            const r = await rpc('ledger_respond_payment', { p_user_id: currentUserId, p_payment_id: id, p_accept: ok });
            if (r && r.success === false) alert(r.message || 'تعذر التنفيذ');
            else toast(ok ? 'تم التأكيد ونزلت من الحساب ✓' : 'تم الرفض');
        } catch (e) { console.error(e); alert('حدث خطأ: ' + (e && e.message ? e.message : e)); }
        renderDetail(cur);
    };

    // ---------- المندوب وتفاصيل الطلب ----------
    function detailsHtml(e) {
        const d = e.details;
        if (Array.isArray(d)) {
            const ok = d.filter(x => x.ok !== false);
            return ok.map(x => '<div class="lg-line"><span dir="auto">' + esc(ar(x.part_label || x.part)) + ' — ' + esc(x.model_name)
                + (x.price_type ? ' (' + esc(x.price_type) + ')' : '') + ' × ' + esc(x.qty) + '</span><b dir="ltr">'
                + (x.unit_price == null ? '—' : fmt(x.unit_price)) + '</b></div>').join('') || '<div class="nk-dd">لا توجد تفاصيل</div>';
        }
        if (d && typeof d === 'object') {
            return '<div class="lg-line"><span>القطعة</span><b dir="auto">' + esc(ar(d.part)) + '</b></div>'
                + '<div class="lg-line"><span>الموديل</span><b dir="auto">' + esc(d.model_name) + '</b></div>'
                + (d.price_type ? '<div class="lg-line"><span>النوع</span><b dir="auto">' + esc(d.price_type) + '</b></div>' : '')
                + (d.price_info ? '<div class="lg-line"><span>السعر المسجل</span><b dir="auto">' + esc(d.price_info) + '</b></div>' : '');
        }
        return '<div class="nk-dd">لا توجد تفاصيل</div>';
    }
    window.ledgerDetails = function (i) {
        const e = entries[i]; if (!e) return;
        dlg('<div class="nk-dt" dir="auto">' + esc(e.title || 'الطلب') + '</div>' + detailsHtml(e)
            + '<div class="lg-line"><span>المبلغ</span><b dir="ltr">' + fmt(e.amount) + '</b></div>'
            + '<button type="button" class="nk-btn alt block" onclick="this.closest(\'.nk-ov\').remove()">إغلاق</button>');
    };
    window.ledgerCourier = function (i) {
        const e = entries[i]; if (!e) return;
        const w = waLink(e.courier_phone);
        dlg('<div class="nk-dt" dir="auto">المندوب: ' + esc(e.courier_name || '—') + '</div>'
            + '<div class="lg-line"><span>الرقم</span><b dir="ltr">' + esc(e.courier_phone || '—') + '</b></div>'
            + '<div class="nk-dt" style="margin-top:12px">تفاصيل الطلب</div>' + detailsHtml(e)
            + '<div class="nk-da" style="margin-top:10px">'
            + (e.courier_phone ? '<a class="nk-btn" href="tel:' + esc(e.courier_phone) + '">اتصال</a>' : '')
            + (w ? '<a class="nk-btn alt" href="' + esc(w) + '" target="_blank" rel="noopener">واتساب</a>' : '') + '</div>'
            + '<button type="button" class="nk-btn alt block" onclick="this.closest(\'.nk-ov\').remove()">إغلاق</button>');
    };

    // ---------- تعديل القيد (التاجر البائع) ----------
    window.ledgerEdit = async function (i) {
        const e = entries[i]; if (!e) return;
        if (!couriers) { try { const d = await rpc('ledger_list_couriers', {}); couriers = Array.isArray(d) ? d : []; } catch (x) { couriers = []; } }
        const ov = dlg('<div class="nk-dt" dir="auto">' + esc(e.title || 'تعديل') + '</div>'
            + '<label class="nk-dd">المبلغ' + (e.paid_amount > 0 && e.pay_method !== 'courier' ? ' (لا يقل عن المدفوع ' + fmt(e.paid_amount) + ')' : '') + '</label>'
            + '<input class="nk-in" id="lgE-amt" style="width:100%" type="text" inputmode="decimal" value="' + esc(e.amount) + '">'
            + '<label class="nk-dd" style="margin-top:10px;display:block">طريقة الدفع</label>'
            + '<select class="nk-sel" id="lgE-m" style="width:100%"><option value="credit"' + (e.pay_method === 'credit' ? ' selected' : '') + '>آجل</option>'
            + '<option value="courier"' + (e.pay_method === 'courier' ? ' selected' : '') + '>تم الدفع لمندوب</option></select>'
            + '<div id="lgE-cw" style="margin-top:10px;display:' + (e.pay_method === 'courier' ? 'block' : 'none') + '">'
            + '<label class="nk-dd" style="display:block">المندوب</label>'
            + '<select class="nk-sel" id="lgE-c" style="width:100%"><option value="">— اختر —</option>'
            + couriers.map(c => '<option value="' + esc(c.id) + '"' + (c.id === e.courier_id ? ' selected' : '') + '>' + esc(c.name) + '</option>').join('')
            + '</select></div>'
            + '<div class="nk-da" style="margin-top:14px"><button type="button" class="nk-btn" id="lgE-ok">حفظ</button>'
            + '<button type="button" class="nk-btn alt" onclick="this.closest(\'.nk-ov\').remove()">إلغاء</button></div>');
        const m = ov.querySelector('#lgE-m');
        m.onchange = function () { ov.querySelector('#lgE-cw').style.display = m.value === 'courier' ? 'block' : 'none'; };
        ov.querySelector('#lgE-ok').onclick = async function () {
            const btn = this;
            const amt = toNum(ov.querySelector('#lgE-amt').value);
            const method = m.value;
            const cid = method === 'courier' ? (ov.querySelector('#lgE-c').value || null) : null;
            if (method === 'courier' && !cid) { alert('اختر المندوب'); return; }
            btn.disabled = true;
            try {
                const r = await rpc('ledger_update_entry', { p_user_id: currentUserId, p_entry_id: e.id, p_amount: amt, p_pay_method: method, p_courier_id: cid });
                if (r && r.success === false) { alert(r.message || 'تعذر الحفظ'); btn.disabled = false; return; }
                ov.remove(); toast(r && r.pending ? (r.message || 'اتبعت للمندوب للموافقة') : 'تم الحفظ ✓');
            } catch (x) { console.error(x); alert('حدث خطأ: ' + (x && x.message ? x.message : x)); btn.disabled = false; return; }
            renderDetail(cur);
        };
    };

    // ---------- كارت في القائمة ----------
    window.addEventListener('load', function () {
        const orig = window.renderMenuScreen;
        if (typeof orig !== 'function' || orig.__s3ledger) return;
        window.renderMenuScreen = async function () {
            await orig.apply(this, arguments);
            try {
                const box = document.getElementById('menuPageContent');
                if (!box || !currentUserId || box.querySelector('[data-s3ledger]')) return;
                let col = box.querySelector('.flex.flex-col');
                if (!col) { col = document.createElement('div'); col.className = 'flex flex-col gap-3 pb-4'; box.appendChild(col); }
                col.insertAdjacentHTML('beforeend', '<div data-s3ledger class="flex flex-col gap-3">' + menuListCardHtml('حسابي مع التجار', 'ledgerOpen()') + '</div>');
            } catch (e) { console.error(e); }
        };
        window.renderMenuScreen.__s3ledger = true;
    });
})();
// ================= سلة الطلبات + نافذة الشراء + متابعة المدير =================
(function () {
    const esc = x => escapeHtmlValue(String(x == null ? '' : x));
    const parse = d => { if (typeof d === 'string') { try { return JSON.parse(d); } catch (e) { return null; } } return d; };
    const rpc = async (fn, args) => { const r = await supabaseClient.rpc(fn, args); if (r.error) throw r.error; return parse(r.data); };
    const fmt = v => Number(v || 0).toLocaleString('en-US', { maximumFractionDigits: 2 });
    const ar = x => String(x || '').split(/\s+[-–—]\s+/)[0].trim();
    const when = t => { try { return t ? new Date(t).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' }) : ''; } catch (e) { return ''; } };
    const isAdmin = () => typeof isDataCenterRowManager === 'function' && isDataCenterRowManager();
    // نفس منطق السيرفر: جملة لو موجودة، وإلا قطاعى، وإلا أول رقم
    const unitOf = info => {
        const s = String(info || '').replace(/,/g, '');
        const m = s.match(/جملة[^0-9]*([0-9]+(?:\.[0-9]+)?)/) || s.match(/قطاعى[^0-9]*([0-9]+(?:\.[0-9]+)?)/) || s.match(/([0-9]+(?:\.[0-9]+)?)/);
        return m ? Number(m[1]) : 0;
    };
    const clampQ = n => Math.max(1, Math.min(999, Math.floor(Number(n)) || 1));
    const digits = v => String(v).replace(/[٠-٩]/g, d => d.charCodeAt(0) - 1632).replace(/[^\d]/g, '');

    const st = document.createElement('style');
    st.textContent = `
.bk-ov{position:fixed;inset:0;z-index:130;background:rgba(0,0,0,.55);display:grid;place-items:end center;padding:0}
@media(min-width:600px){.bk-ov{place-items:center;padding:18px}}
.bk-dlg{width:min(100%,440px);max-height:92vh;overflow-y:auto;background:var(--s3-card);color:var(--s3-ink);border:1px solid var(--s3-line);border-radius:26px 26px 0 0;padding:18px 16px calc(16px + env(safe-area-inset-bottom,0px));box-shadow:0 -18px 50px -20px rgba(0,0,0,.7);animation:bkup .25s ease-out}
@media(min-width:600px){.bk-dlg{border-radius:26px}}
@keyframes bkup{from{transform:translateY(40px);opacity:0}to{transform:none;opacity:1}}
.bk-h{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:12px}
.bk-h b{font-size:1.05rem;font-weight:800}
.bk-h span{font-size:.78rem;font-weight:800;padding:4px 12px;border-radius:20px;background:var(--s3-grad);color:#0B0B0B;max-width:55%;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.bk-rows{border:1px solid var(--s3-line);border-radius:16px;padding:4px 12px;margin-bottom:12px;background:var(--s3-soft)}
.bk-rows>div{display:flex;justify-content:space-between;gap:10px;padding:8px 0;border-bottom:1px solid var(--s3-line);font-size:.82rem}
.bk-rows>div:last-child{border-bottom:0}
.bk-rows span{color:var(--s3-sub);flex:none}.bk-rows b{text-align:end;min-width:0}
.bk-q{display:flex;align-items:center;justify-content:space-between;margin:6px 0 10px;font-weight:800}
.bk-step{display:flex;align-items:center;background:var(--s3-soft);border-radius:16px;overflow:hidden}
.bk-step button{width:44px;height:44px;border:0;background:transparent;color:var(--s3-ink);font-size:1.3rem;font-weight:800;cursor:pointer}
.bk-step button:active{background:var(--s3-line)}
.bk-step input{width:56px;height:44px;border:0;background:var(--s3-card);color:var(--s3-ink);text-align:center;font:800 1.05rem Cairo,sans-serif;outline:0;padding:0}
.bk-total{display:flex;justify-content:space-between;padding:10px 12px;border-radius:14px;background:var(--s3-soft);font-weight:800;font-size:.88rem;margin-bottom:6px}
.bk-note{font-size:.72rem;color:var(--s3-sub);margin:2px 2px 12px;line-height:1.7}
.bk-btn{display:block;width:100%;margin-top:8px;padding:14px;border-radius:16px;border:0;font:800 .9rem Cairo,sans-serif;cursor:pointer}
.bk-btn:active{transform:scale(.98)}.bk-btn[disabled]{opacity:.6}
.bk-btn.main{background:var(--s3-grad);color:#0B0B0B;box-shadow:0 12px 22px -12px rgba(255,212,0,.8)}
.bk-btn.alt{background:var(--s3-soft);color:var(--s3-t);border:1.5px solid var(--s3-line)}
.bk-btn.ghost{background:transparent;color:var(--s3-sub)}
.bk-it{padding:10px 0;border-bottom:1px solid var(--s3-line)}.bk-it:last-of-type{border-bottom:0}
.bk-it-t{font-size:.86rem;line-height:1.7;color:var(--s3-ink)}
.bk-it-d{font-size:.74rem;color:var(--s3-sub)}
.bk-it-a{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-top:6px}
.bk-it .bk-step button{width:36px;height:36px}.bk-it .bk-step input{width:44px;height:36px}
.bk-del{width:34px;height:34px;border-radius:50%;border:0;background:#D93025;color:#fff;font-weight:800;cursor:pointer}
.bk-line{display:flex;justify-content:space-between;gap:8px;padding:5px 0;font-size:.8rem}
.bk-f{margin:6px 0 10px}.bk-f>label{display:block;font-size:.76rem;font-weight:800;color:var(--s3-sub);margin-bottom:5px}
.bk-ta{width:100%;min-height:58px;resize:vertical;padding:10px 12px;border-radius:14px;border:1px solid var(--s3-line);background:var(--s3-soft);color:var(--s3-ink);font:600 .82rem Cairo,sans-serif;outline:0;box-sizing:border-box}
.bk-ship{display:flex;gap:8px}.bk-ship label{flex:1;margin:0;display:flex;align-items:center;justify-content:center;gap:6px;padding:11px 6px;border-radius:14px;border:1.5px solid var(--s3-line);background:var(--s3-soft);color:var(--s3-ink);font-size:.8rem;font-weight:800;cursor:pointer;text-align:center}
.bk-ship input{display:none}.bk-ship label:has(input:checked){border-color:var(--s3-t);background:var(--s3-card);box-shadow:inset 0 0 0 1px var(--s3-t)}`;
    document.head.appendChild(st);

    function toast(msg) {
        const t = document.createElement('div');
        t.className = 's3-toast'; t.textContent = msg;
        document.body.appendChild(t);
        setTimeout(function () { t.remove(); }, 3500);
    }
    function stepper(id, q) {
        return '<div class="bk-step"><button type="button" data-d="-1">−</button>'
            + '<input type="text" inputmode="numeric" id="' + id + '" value="' + q + '" aria-label="العدد" onfocus="this.select()">'
            + '<button type="button" data-d="1">+</button></div>';
    }

    function extraFields(note, ship) {
        const sh = ship === 'seller' ? 'seller' : 'app';
        return '<div class="bk-f"><label>طريقة الشحن</label><div class="bk-ship">'
            + '<label><input type="radio" name="bkShip" value="app"' + (sh === 'app' ? ' checked' : '') + '>🛵 مندوب</label>'
            + '<label><input type="radio" name="bkShip" value="seller"' + (sh === 'seller' ? ' checked' : '') + '>🏪 عن طريق التاجر</label></div></div>'
            + '<div class="bk-f"><label>ملاحظة للتاجر (اختياري)</label>'
            + '<textarea class="bk-ta" id="bkNote" maxlength="500" placeholder="مثال: عايزها أصلي، أو ابعتها قبل المغرب">' + esc(note || '') + '</textarea></div>';
    }
    function readExtra(ov) {
        const r = ov.querySelector('input[name="bkShip"]:checked');
        const n = ov.querySelector('#bkNote');
        return { ship: r ? r.value : 'app', note: n ? n.value.trim() : '' };
    }

    // ---------- نافذة الشراء ----------
    function openBuyDialog(it, btn) {
        const unit = unitOf(it.info);
        const ov = document.createElement('div');
        ov.className = 'bk-ov';
        const row = (k, v) => v ? '<div><span>' + k + '</span><b dir="auto">' + esc(v) + '</b></div>' : '';
        ov.innerHTML = '<div class="bk-dlg"><div class="bk-h"><b>تأكيد الشراء</b><span dir="auto">' + esc(it.seller_name) + '</span></div>'
            + '<div class="bk-rows">' + row('القطعة', ar(it.part)) + row('الموديل', it.model) + row('النوع', it.type) + row('السعر', it.info) + '</div>'
            + '<div class="bk-q"><span>العدد</span>' + stepper('bkQty', 1) + '</div>'
            + (unit > 0 ? '<div class="bk-total"><span>الإجمالي التقريبي</span><b dir="ltr" id="bkTot">' + fmt(unit) + '</b></div>' : '')
            + extraFields('', 'app')
            + '<div class="bk-note">التاجر ممكن يعدّل المبلغ قبل الشحن، وتقدر تتابعه من «حسابي مع التجار».</div>'
            + '<button type="button" class="bk-btn main" data-act="now">طلب مباشر</button>'
            + '<button type="button" class="bk-btn alt" data-act="cart">🛒 أضف لسلة الطلبات</button>'
            + '<button type="button" class="bk-btn ghost" data-act="x">إلغاء</button></div>';
        document.body.appendChild(ov);
        const inp = ov.querySelector('#bkQty');
        const qty = () => clampQ(digits(inp.value));
        const upd = () => { const t = ov.querySelector('#bkTot'); if (t) t.textContent = fmt(unit * qty()); };
        inp.addEventListener('input', function () { inp.value = digits(inp.value); upd(); });
        inp.addEventListener('blur', function () { inp.value = qty(); upd(); });
        ov.addEventListener('click', async function (e) {
            if (e.target === ov) { ov.remove(); return; }
            const b = e.target.closest('button');
            if (!b) return;
            if (b.dataset.d) { inp.value = clampQ(qty() + Number(b.dataset.d)); upd(); return; }
            const act = b.dataset.act;
            if (act === 'x') { ov.remove(); return; }
            if (!act) return;
            const q = qty();
            const ex = readExtra(ov);
            ov.querySelectorAll('button').forEach(x => x.disabled = true);
            try {
                if (act === 'now') {
                    const r = await rpc('create_purchase_request', {
                        p_buyer_id: currentUserId, p_seller_id: it.seller_id,
                        p_brand: it.brand || '', p_model_name: it.model || '', p_part: it.part || '',
                        p_price_type: it.type || '', p_price_info: it.info || '', p_qty: q,
                        p_note: ex.note || null, p_ship_pref: ex.ship
                    });
                    if (r && r.success === false) { alert(r.message || 'تعذر إرسال الطلب'); ov.querySelectorAll('button').forEach(x => x.disabled = false); return; }
                    if (btn) { btn.textContent = 'الطلب معلق ⏳'; btn.className = 's3-buy alt'; }
                    toast(r && r.merged ? 'اتزوّد العدد في طلبك المعلق (' + r.qty + ')' : 'تم إرسال طلبك، في انتظار تأكيد التاجر');
                } else {
                    const r = await rpc('cart_add', {
                        p_user_id: currentUserId, p_seller_id: it.seller_id,
                        p_brand: it.brand || '', p_model_name: it.model || '', p_part: it.part || '',
                        p_price_type: it.type || '', p_price_info: it.info || '', p_qty: q,
                        p_note: ex.note || null, p_ship_pref: ex.ship
                    });
                    if (r && r.success === false) { alert(r.message || 'تعذر الإضافة'); ov.querySelectorAll('button').forEach(x => x.disabled = false); return; }
                    toast('تمت الإضافة لسلة الطلبات 🛒');
                }
                ov.remove();
            } catch (x) {
                console.error(x);
                alert('حدث خطأ: ' + (x && x.message ? x.message : x));
                ov.querySelectorAll('button').forEach(y => y.disabled = false);
            }
        });
    }
    // استبدال رسالة التأكيد القديمة (الزرار بيستدعي s3Buy)
    window.s3Buy = function (i, btn) {
        const it = (window.__s3Buy || [])[i];
        if (!it) return;
        if (!currentUserId) { alert('سجّل دخولك أولاً'); return; }
        openBuyDialog({
            seller_id: it.seller_id, seller_name: it.seller_name, type: it.type, info: it.info,
            brand: (typeof selectedBrand !== 'undefined' && selectedBrand) || '',
            model: (typeof selectedModel !== 'undefined' && selectedModel) || '',
            part: (typeof selectedPart !== 'undefined' && selectedPart) || ''
        }, btn);
    };

    // ---------- شاشة سلة الطلبات ----------
    let cart = [], cTok = 0;
    function itemsOf(sid) { return cart.filter(x => String(x.seller_id) === String(sid)); }
    const totalOf = list => list.reduce((s, x) => s + Number(x.unit || 0) * Number(x.qty || 1), 0);

    function drawCart() {
        const body = document.getElementById('bkBody');
        if (!body) return;
        if (!cart.length) { body.innerHTML = '<div class="s3-empty">سلة الطلبات فاضية.<br>من صفحة أي قطعة اضغط «اشتري» ثم «أضف لسلة الطلبات».</div>'; return; }
        const sellers = [];
        cart.forEach(x => { if (!sellers.some(s => String(s.id) === String(x.seller_id))) sellers.push({ id: x.seller_id, name: x.seller_name }); });
        const allBox = sellers.length >= 2
            ? '<div class="s3-sec s3-req"><div class="s3-sec-h"><b>كل التجار</b><span class="s3-count">' + sellers.length + ' تجار • ' + cart.length + ' صنف</span></div>'
              + '<div class="bk-note">كل تاجر يستلم رسالة واحدة. لو تجار جهزوا قبل غيرهم هنسألك: ابعت المندوب بالجاهز / استنى / ألغي. ولو كلهم أكدوا كامل، المندوب يستلم علطول.</div>'
              + '<button type="button" class="bk-btn main" data-sendall="1">اطلب من كل التجار</button></div>'
            : '';
        body.innerHTML = allBox + sellers.map(function (s) {
            const items = itemsOf(s.id);
            const total = totalOf(items);
            return '<div class="s3-sec s3-req"><div class="s3-sec-h"><b dir="auto">' + esc(s.name) + '</b><span class="s3-count">' + items.length + ' صنف</span></div>'
                + items.map(function (x) {
                    return '<div class="bk-it" data-id="' + x.id + '"><div class="bk-it-t" dir="auto">' + esc(ar(x.part)) + ' — ' + esc(x.model_name) + '</div>'
                        + '<div class="bk-it-d" dir="auto">' + esc([x.price_type, x.price_info].filter(Boolean).join(' • ')) + '</div>'
                        + '<div class="bk-it-a">' + stepper('bkq-' + x.id, x.qty)
                        + '<b dir="ltr">' + (x.unit > 0 ? fmt(x.unit * x.qty) : '—') + '</b>'
                        + '<button type="button" class="bk-del" data-del="' + x.id + '" aria-label="حذف">✕</button></div></div>';
                }).join('')
                + (total > 0 ? '<div class="bk-total" style="margin-top:8px"><span>الإجمالي التقريبي</span><b dir="ltr">' + fmt(total) + '</b></div>' : '')
                + '<button type="button" class="bk-btn main" data-send="' + esc(s.id) + '">اطلب من هذا التاجر</button></div>';
        }).join('');
    }
    async function setQty(id, q) {
        const x = cart.find(c => String(c.id) === String(id));
        if (!x) return;
        x.qty = clampQ(q);
        drawCart();
        try { await rpc('cart_set_qty', { p_user_id: currentUserId, p_id: id, p_qty: x.qty }); } catch (e) { console.error(e); toast('تعذر حفظ العدد'); }
    }
    function confirmSend(sid) {
        const items = itemsOf(sid);
        if (!items.length) return;
        const total = totalOf(items);
        const ov = document.createElement('div');
        ov.className = 'bk-ov';
        ov.innerHTML = '<div class="bk-dlg"><div class="bk-h"><b>إرسال الطلب</b><span dir="auto">' + esc(items[0].seller_name) + '</span></div>'
            + '<div class="bk-rows">' + items.map(x => '<div><span dir="auto">' + esc(ar(x.part)) + ' — ' + esc(x.model_name) + '</span><b dir="ltr">× ' + x.qty + '</b></div>').join('') + '</div>'
            + (total > 0 ? '<div class="bk-total"><span>الإجمالي التقريبي</span><b dir="ltr">' + fmt(total) + '</b></div>' : '')
            + extraFields((items.find(x => x.note) || {}).note || '', (items.find(x => x.ship_pref) || {}).ship_pref || 'app')
            + '<div class="bk-note">التاجر هيرد على كل صنف لوحده، وبيتسجل في حسابك لما الطلب يتشحن.</div>'
            + '<button type="button" class="bk-btn main" data-go="1">تأكيد الإرسال</button>'
            + '<button type="button" class="bk-btn ghost" data-x="1">إلغاء</button></div>';
        document.body.appendChild(ov);
        ov.addEventListener('click', async function (e) {
            if (e.target === ov || (e.target.closest && e.target.closest('[data-x]'))) { ov.remove(); return; }
            const b = e.target.closest && e.target.closest('[data-go]');
            if (!b) return;
            ov.querySelectorAll('button').forEach(x => x.disabled = true);
            try {
                const ex = readExtra(ov);
                const r = await rpc('cart_checkout', { p_user_id: currentUserId, p_seller_id: sid, p_note: ex.note || null, p_ship_pref: ex.ship });
                if (r && r.success === false) { alert(r.message || 'تعذر الإرسال'); ov.querySelectorAll('button').forEach(x => x.disabled = false); return; }
                ov.remove();
                toast('تم إرسال ' + (r && r.count ? r.count : '') + ' صنف للتاجر');
                if (typeof s3OpenOrders === 'function') s3OpenOrders('out'); else renderCart();
            } catch (x) {
                console.error(x);
                alert('حدث خطأ: ' + (x && x.message ? x.message : x));
                ov.querySelectorAll('button').forEach(y => y.disabled = false);
            }
        });
    }
    function confirmSendAll() {
        if (!cart.length) return;
        const sellers = [];
        cart.forEach(x => { if (!sellers.some(s => String(s.id) === String(x.seller_id))) sellers.push({ id: x.seller_id, name: x.seller_name }); });
        const ov = document.createElement('div');
        ov.className = 'bk-ov';
        ov.innerHTML = '<div class="bk-dlg"><div class="bk-h"><b>إرسال الطلب لكل التجار</b><span>' + sellers.length + ' تجار</span></div>'
            + '<div class="bk-rows">' + sellers.map(s => '<div><span dir="auto">' + esc(s.name) + '</span><b dir="ltr">× ' + itemsOf(s.id).length + '</b></div>').join('') + '</div>'
            + extraFields((cart.find(x => x.note) || {}).note || '', (cart.find(x => x.ship_pref) || {}).ship_pref || 'app')
            + '<div class="bk-note">الشحن والملاحظة هيتطبقوا على كل التجار. هتستلم إشعار لما التجار يردوا.</div>'
            + '<button type="button" class="bk-btn main" data-go="1">تأكيد الإرسال</button>'
            + '<button type="button" class="bk-btn ghost" data-x="1">إلغاء</button></div>';
        document.body.appendChild(ov);
        ov.addEventListener('click', async function (e) {
            if (e.target === ov || (e.target.closest && e.target.closest('[data-x]'))) { ov.remove(); return; }
            const b = e.target.closest && e.target.closest('[data-go]');
            if (!b) return;
            ov.querySelectorAll('button').forEach(x => x.disabled = true);
            try {
                const ex = readExtra(ov);
                const r = await rpc('cart_checkout_all', { p_user_id: currentUserId, p_note: ex.note || null, p_ship_pref: ex.ship });
                if (r && r.success === false) { alert(r.message || 'تعذر الإرسال'); ov.querySelectorAll('button').forEach(x => x.disabled = false); return; }
                ov.remove();
                toast('تم إرسال ' + (r && r.count ? r.count : '') + ' صنف لـ ' + (r && r.sellers ? r.sellers : '') + ' تجار');
                if (typeof s3OpenOrders === 'function') s3OpenOrders('out'); else renderCart();
            } catch (x) {
                console.error(x);
                alert('حدث خطأ: ' + (x && x.message ? x.message : x));
                ov.querySelectorAll('button').forEach(y => y.disabled = false);
            }
        });
    }
    async function renderCart() {
        if (!currentUserId) { if (typeof renderLoginScreen === 'function') renderLoginScreen(); return; }
        const my = ++cTok;
        document.getElementById('appContainer').innerHTML = getHeaderTemplate()
            + s3BarHtml('renderMainDashboard()', 'سلة الطلبات')
            + '<div class="s3-scroll"><div id="bkBody"><div class="s3-empty">جاري التحميل...</div></div></div>';
        try { const d = await rpc('cart_list', { p_user_id: currentUserId }); cart = Array.isArray(d) ? d : []; }
        catch (e) {
            const b = document.getElementById('bkBody');
            if (b && my === cTok) b.innerHTML = '<div class="s3-errt">تعذر التحميل: ' + esc(e && e.message ? e.message : e) + '</div>';
            return;
        }
        if (my !== cTok) return;
        drawCart();
        const body = document.getElementById('bkBody');
        if (!body) return;
        body.addEventListener('click', function (e) {
            const del = e.target.closest('[data-del]');
            if (del) {
                const id = del.dataset.del;
                cart = cart.filter(c => String(c.id) !== String(id));
                drawCart();
                rpc('cart_delete', { p_user_id: currentUserId, p_id: id }).catch(function () { toast('تعذر الحذف'); });
                return;
            }
            if (e.target.closest('[data-sendall]')) { confirmSendAll(); return; }
            const send = e.target.closest('[data-send]');
            if (send) { confirmSend(send.dataset.send); return; }
            const step = e.target.closest('.bk-step button');
            if (step) {
                const id = step.closest('.bk-it').dataset.id;
                const x = cart.find(c => String(c.id) === String(id));
                if (x) setQty(id, Number(x.qty) + Number(step.dataset.d));
            }
        });
        body.addEventListener('change', function (e) {
            const inp = e.target.closest && e.target.closest('.bk-step input');
            if (inp) setQty(inp.closest('.bk-it').dataset.id, clampQ(digits(inp.value)));
        });
    }
    window.bkOpenCart = renderCart;

    // ---------- شاشة المدير: الطلبات / السلات / الحسابات ----------
    let aTab = 'orders', aData = null;
    const ST = { pending: ['معلق ⏳', 's3-chip'], confirmed: ['مؤكد ✓', 's3-count'], rejected: ['مرفوض', 's3-chip'] };
    function drawAdmin() {
        const body = document.getElementById('bkaBody'), tabs = document.getElementById('bkaTabs');
        if (!body || !tabs || !aData) return;
        const T = [['orders', 'الطلبات', aData.orders.length], ['carts', 'السلات', aData.carts.length], ['ledger', 'الحسابات', aData.ledger.length]];
        tabs.innerHTML = T.map(t => '<button type="button" class="s3-tab' + (aTab === t[0] ? ' on' : '') + '" onclick="bkAdmTab(\'' + t[0] + '\')">' + t[1] + ' (' + t[2] + ')</button>').join('');
        let html = '';
        if (aTab === 'orders') {
            html = aData.orders.map(function (o) {
                const s = ST[o.status] || [o.status, 's3-chip'];
                return '<div class="s3-sec s3-req"><div class="s3-sec-h"><b dir="auto">' + esc(o.buyer_name) + ' ← ' + esc(o.seller_name) + '</b><span class="' + s[1] + '">' + s[0] + '</span></div>'
                    + '<div class="s3-req-t" dir="auto">' + (o.qty > 1 ? o.qty + ' × ' : '') + esc(ar(o.part)) + ' لموديل ' + esc(o.model_name) + '</div>'
                    + '<div class="s3-req-d" dir="auto">' + esc([o.price_type, o.price_info].filter(Boolean).join(' • ')) + '</div>'
                    + '<div class="s3-req-m">' + esc(when(o.created_at)) + (o.group_id ? ' • ضمن سلة' : '') + '</div></div>';
            }).join('');
        } else if (aTab === 'carts') {
            html = aData.carts.map(function (c) {
                return '<div class="s3-sec s3-req"><div class="s3-sec-h"><b dir="auto">' + esc(c.buyer_name) + ' ← ' + esc(c.seller_name) + '</b><span class="s3-chip">في السلة</span></div>'
                    + '<div class="s3-req-t" dir="auto">' + c.qty + ' × ' + esc(ar(c.part)) + ' لموديل ' + esc(c.model_name) + '</div>'
                    + '<div class="s3-req-d" dir="auto">' + esc([c.price_type, c.price_info].filter(Boolean).join(' • ')) + '</div>'
                    + '<div class="s3-req-m">' + esc(when(c.created_at)) + '</div></div>';
            }).join('');
        } else {
            html = aData.ledger.map(function (e) {
                const rem = Number(e.amount) - Number(e.paid_amount);
                const pay = e.pay_method === 'courier' ? 'مدفوع للمندوب ' + esc(e.courier_name || '') + (e.courier_phone ? ' (' + esc(e.courier_phone) + ')' : '')
                    : (Number(e.amount) <= 0 ? 'المبلغ غير محدد' : (rem <= 0 ? 'تم السداد ✓' : 'آجل: متبقي ' + fmt(rem)));
                return '<div class="s3-sec s3-req"><div class="s3-sec-h"><b dir="auto">' + esc(e.buyer_name) + ' ← ' + esc(e.seller_name) + '</b><span class="s3-count" dir="ltr">' + fmt(e.amount) + '</span></div>'
                    + '<div class="s3-req-t" dir="auto">' + esc(e.title) + '</div><div class="s3-req-d">' + pay + '</div>'
                    + '<div class="s3-req-m">' + esc(when(e.created_at)) + '</div></div>';
            }).join('');
        }
        body.innerHTML = html || '<div class="s3-empty">لا توجد بيانات</div>';
    }
    window.bkAdmTab = function (t) { aTab = t; drawAdmin(); };
    async function renderAdmin() {
        if (!currentUserId) { if (typeof renderLoginScreen === 'function') renderLoginScreen(); return; }
        if (!isAdmin()) { alert('غير مسموح'); return; }
        document.getElementById('appContainer').innerHTML = getHeaderTemplate()
            + s3BarHtml('renderMenuScreen()', 'متابعة الشراء')
            + '<div class="s3-scroll"><div class="s3-tabs" id="bkaTabs"></div><div id="bkaBody"><div class="s3-empty">جاري التحميل...</div></div></div>';
        try {
            const d = await rpc('admin_buy_overview', { p_user_id: currentUserId });
            if (!d || d.success === false) throw new Error((d && d.message) || 'غير مسموح');
            aData = { orders: d.orders || [], carts: d.carts || [], ledger: d.ledger || [] };
            drawAdmin();
        } catch (e) {
            const b = document.getElementById('bkaBody');
            if (b) b.innerHTML = '<div class="s3-errt">تعذر التحميل: ' + esc(e && e.message ? e.message : e) + '</div>';
        }
    }
    window.bkOpenAdmin = renderAdmin;

    // ---------- كروت القائمة ----------
    window.addEventListener('load', function () {
        const orig = window.renderMenuScreen;
        if (typeof orig !== 'function' || orig.__s3bk) return;
        window.renderMenuScreen = async function () {
            await orig.apply(this, arguments);
            try {
                const box = document.getElementById('menuPageContent');
                if (!box || !currentUserId || box.querySelector('[data-s3bk]')) return;
                let col = box.querySelector('.flex.flex-col');
                if (!col) { col = document.createElement('div'); col.className = 'flex flex-col gap-3 pb-4'; box.appendChild(col); }
                col.insertAdjacentHTML('beforeend', '<div data-s3bk class="flex flex-col gap-3">'
                    + menuListCardHtml('سلة النواقص', 'nkOpen()')
                    + (isAdmin() ? menuListCardHtml('متابعة الشراء', 'bkOpenAdmin()') : '')
                    + '</div>');
            } catch (e) { console.error(e); }
        };
        window.renderMenuScreen.__s3bk = true;
    });
})();
// ================= البحث يستنى لحظة بعد آخر حرف (أسلس في الكتابة) =================
(function () {
    const search = window.s3SearchInput;
    let timer = null;
    window.s3SearchInput = function (q) {
        clearTimeout(timer);
        timer = setTimeout(function () { search(q); }, String(q || '').trim() ? 180 : 0);
    };
})();

// ================= شكل نتائج البحث: قايمة منبثقة من تحت شريط البحث أينما كان =================
(function () {
    const st = document.createElement('style');
    st.textContent = `
html body #appContainer .s3-sres:not([hidden]){position:fixed!important;margin:0!important;max-width:none!important;overflow-y:auto;overscroll-behavior:contain;z-index:90}
html body #appContainer .s3-sres button.s3-m{flex-direction:column;align-items:stretch;gap:2px;line-height:1.7}
.s3-m-top{display:flex;justify-content:space-between;align-items:center;gap:8px;font-size:.78rem;color:var(--s3-sub)}
.s3-m-name{font-size:.95rem;font-weight:800}
.s3-m-l{font-size:.75rem;color:var(--s3-sub);overflow-wrap:anywhere}
.s3-sres mark.s3-hit{background:rgba(200,240,0,.22);color:inherit;border-radius:3px;text-decoration:underline;text-decoration-color:#8DB600;text-decoration-thickness:3px;text-underline-offset:3px}
.s3-pick{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:10px 14px;border-bottom:1px solid var(--s3-line);font-weight:800;font-size:.8rem}
.s3-chipb{cursor:pointer;padding:3px 11px;border-radius:20px;border:1px solid var(--s3-line)}
.s3-chipb.on{background:var(--s3-g);color:#0B0B0B;border-color:transparent}`;
    document.head.appendChild(st);

    const q = s => document.querySelector('#appContainer ' + s);
    function place() {
        const box = document.getElementById('s3SearchResults');
        let bar = q('.app-search-bar .s3-sbox') || q('.app-search-bar');
        // على الكمبيوتر خانة البحث دي مخفية، والخانة الظاهرة هي اللي في الشريط اللي فوق
        const desk = !bar || !bar.getClientRects().length;
        if (desk) bar = document.querySelector('nav.bottom-nav .dk-search');
        if (!box || !bar || box.hidden) return;
        const r = bar.getBoundingClientRect(), nav = document.querySelector('nav.bottom-nav');
        const n = nav && nav.getBoundingClientRect();
        const floor = n && n.top > r.bottom + 100 ? n.top : window.innerHeight;   // الشريط لو تحت
        const top = r.bottom + 6;
        const width = desk ? Math.min(640, window.innerWidth - 24) : r.width;
        const left = desk ? Math.max(12, Math.min(r.left + (r.width - width) / 2, window.innerWidth - width - 12)) : r.left;
        Object.assign(box.style, { top: top + 'px', left: left + 'px', width: width + 'px', maxHeight: Math.max(160, floor - top - 8) + 'px', transform: 'none', boxSizing: 'border-box' });
        const b = box.getBoundingClientRect();   // لو فيه أب بيحرّك مكان العنصر الثابت، نعوّض الفرق
        if (Math.abs(b.top - top) > 1) box.style.top = (2 * top - b.top) + 'px';
        if (Math.abs(b.left - left) > 1) box.style.left = (2 * left - b.left) + 'px';
    }
    const host = document.getElementById('appContainer');
    if (host) new MutationObserver(place).observe(host, { subtree: true, childList: true, attributes: true, attributeFilter: ['hidden'] });
    window.addEventListener('resize', place);
    window.addEventListener('scroll', place, { passive: true, capture: true });
    // الضغط برّه القايمة بيقفلها، والرجوع للخانة بيفتحها
    document.addEventListener('pointerdown', e => {
        const box = document.getElementById('s3SearchResults');
        if (box && !box.hidden && !e.target.closest('.s3-sres, .app-search-bar, nav.bottom-nav')) box.hidden = true;
    });
    document.addEventListener('focusin', e => {
        const box = document.getElementById('s3SearchResults');
        if (box && e.target.closest && e.target.closest('.app-search-bar') && box.innerHTML && e.target.value) box.hidden = false;
    });
})();
