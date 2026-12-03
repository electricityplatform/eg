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
html body nav.bottom-nav{position:relative;z-index:30;align-self:center;width:min(calc(100% - 28px),492px);margin:0 0 calc(12px + env(safe-area-inset-bottom,0px));padding:5px 4px;border-radius:26px;background:rgba(255,255,255,.97);border:1px solid var(--s3-line);box-shadow:0 18px 40px -12px rgba(0,0,0,.4);justify-content:space-around;align-items:center}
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
    return String(t || '').toLowerCase()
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
    const nq = s3Norm(q);
    let box = document.getElementById('s3SearchResults');
    if (!box) return;
    if (!nq) { box.hidden = true; box.innerHTML = ''; return; }
    let data;
    try { data = await s3LoadSearchData(); } catch (e) { console.error('Search data error:', e); return; }
    // الشاشة أو النص ممكن يكونوا اتغيّروا أثناء الجلب
    box = document.getElementById('s3SearchResults');
    const cur = document.querySelector('#appContainer .app-search-bar input');
    if (!box || (cur && s3Norm(cur.value) !== nq)) return;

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

    try {
        const { data, error } = await supabaseClient.rpc('get_main_menu', { p_user_id: currentUserId });
        if (error) {
            box.innerHTML = `<div class="text-center text-error text-sm py-4">تعذر تحميل القائمة</div>`;
            return;
        }

        let menuItems = [];
        if (Array.isArray(data)) {
            menuItems = data;
        } else if (typeof data === 'string') {
            try { menuItems = JSON.parse(data); } catch (e) {}
        }

        if (!menuItems || menuItems.length === 0) {
            box.innerHTML = `<div class="text-center text-base-content/50 text-sm py-4">لا توجد عناصر متاحة</div>`;
            return;
        }

        box.innerHTML = `<div class="flex flex-col gap-3 pb-4">` + menuItems.map(item => {
            let clickAction = `alert(${jsArg(item)})`;
            if (item.includes('بيانات المستخدمين')) {
                clickAction = "renderUserProfilesScreen()";
            } else if (item.includes('مركز البيانات')) {
                clickAction = "renderDataCenterScreen()";
            } else if (item.includes('مركز العمليات')) {
                clickAction = "renderOperationCenterScreen()";
            } else if (item.includes('المنتجات المعروضة للبيع')) {
                clickAction = "renderMyProductsScreen()";
            }
            return menuListCardHtml(item, clickAction);
        }).join('') + `</div>`;
    } catch (err) {
        box.innerHTML = `<div class="text-center text-error text-sm py-4">خطأ في الاتصال</div>`;
    }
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
    const loggedIn = !!(currentUserId && currentUserName);
    const avatar = loggedIn
        ? (typeof profileAvatarHtml === 'function' ? profileAvatarHtml() : uiIcon('user', 'w-6 h-6'))
        : ((typeof rememberedAvatarHtml === 'function' && rememberedAvatarHtml()) || uiIcon('user', 'w-6 h-6'));   // مفيش حد داخل: صورة "تذكرني" لو موجودة
    nav.innerHTML = `
        <button type="button" onclick="renderMainDashboard()" class="bottom-nav-item" aria-label="الرئيسية">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" stroke-width="1.8" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>
            <span class="bottom-nav-label">الرئيسية</span>
        </button>
        <button type="button" onclick="renderMenuScreen()" class="bottom-nav-item" aria-label="القائمة">
            ${uiIcon('menu', 'w-6 h-6')}
            <span class="bottom-nav-label">القائمة</span>
        </button>
        <button type="button" onclick="s3NavMic()" class="s3-mid" aria-label="بحث صوتي">
            ${uiIcon('mic', 'w-6 h-6')}
        </button>
        <button type="button" onclick="openFriendsScreen()" class="bottom-nav-item" aria-label="الأصدقاء">
            ${uiIcon('users', 'w-6 h-6')}
            <span class="bottom-nav-label">الأصدقاء</span>
        </button>
        <button type="button" onclick="openAccountScreen()" class="bottom-nav-item" aria-label="حسابي">
            <span class="user-avatar-btn">${avatar}</span>
            <span class="bottom-nav-label">حسابي</span>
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
        if (mq.length < 2) return origInput(q);          // ماركة أو قطعة بس: البحث العادي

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
    setTimeout(function () { try { loadModels().catch(function () {}); } catch (e) {} }, 3000);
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
            const cols = (R.hasW ? '1.5fr 1fr 1fr' : '1.5fr 1fr') + ' auto';
            const cell = function (v, span) { return '<div class="v" ' + (span ? 'style="grid-column:span 2"' : '') + ' dir="ltr">' + esc(fmt(v)) + '</div>'; };
            const rows = R.types.map(function (type) {
                const r = R.map[type];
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
                return '<div class="s3-pr" style="grid-template-columns:' + cols + '">'
                    + '<div class="n" dir="auto">' + esc(type || 'السعر') + '</div>' + cells + btn + '</div>';
            }).join('');
            const head = '<div class="s3-ph" style="grid-template-columns:' + cols + '"><div>النوع</div>'
                + (R.hasW ? '<div class="c">جملة</div>' : '') + '<div class="c">قطاعى</div><div></div></div>';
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
            const cols = (R.hasW ? '1.5fr 1fr 1fr' : '1.5fr 1fr') + (canBuy ? ' auto' : '');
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
                + head + rows + '</div>';
        }).join('');
        return '<div class="s3-seller"><div class="s3-seller-h">'
            + '<i><svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M5 10v10h14V10M4 10l1-6h14l1 6"></path></svg></i>'
            + '<b dir="auto">' + esc(seller.seller_name) + '</b></div>' + items + '</div>';
    }

    // dashboard.js بيتحمّل بعد layout.js، فنبدّل الدالة بعد تحميل الصفحة كلها
    window.addEventListener('load', function () { window.mprSellerCardHtml = sellerCard; });
})();
