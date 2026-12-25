// تسعير سريع: تحديد أكتر من موديل وتطبيق سعر/وصف واحد عليهم (فوق شيت أسعار التاجر)
let sdcQ = { cat: '', sub: '', view: 'all', sel: new Set() };

// بيانات الموديلات (اسم، رقم الطراز، كود البطارية) من نفس دالة البحث في الموقع
let sdcQModels = [];
const sdcQKey = s => String(s || '').toLowerCase().replace(/^\s*(samsung|xiaomi|infinix|tecno|itel)\s*/, '').replace(/^galaxy/, '').replace(/[\s\-_]+/g, '');

async function sdcQLoadModels() {
    if (sdcQModels.length) return;
    try {
        const { data, error } = await supabaseClient.rpc('get_all_models');
        if (error) throw error;
        const d = typeof data === 'string' ? JSON.parse(data) : data;
        sdcQModels = (Array.isArray(d) ? d : []).map(a => ({ brand: String(a[0] || '').toLowerCase(), name: a[1] || '', code: a[2] || '', batt: a[3] || '' }));
    } catch (e) { console.error('quick pricing models:', e); }
}

// فهرس سريع بيتبني مرة واحدة لكل ماركة (بدل البحث في كل الموديلات مع كل صف)
let sdcQIdx = null;
const sdcQCache = new Map();

function sdcQIndex() {
    const slug = String(sdcBrandSlug(sdcBrand)).toLowerCase();
    if (sdcQIdx && sdcQIdx.slug === slug && sdcQIdx.size === sdcQModels.length) return sdcQIdx;
    const same = sdcQModels.filter(m => m.brand === slug);
    const names = new Map(), batts = new Map();
    (same.length ? same : sdcQModels).forEach(m => {
        const k = sdcQKey(m.name);
        if (!names.has(k)) names.set(k, m);
        String(m.batt).split(/[,،\/]/).map(sdcQKey).filter(Boolean).forEach(x => { if (!batts.has(x)) batts.set(x, m); });
    });
    sdcQCache.clear();
    sdcQIdx = { slug, size: sdcQModels.length, names, batts };
    return sdcQIdx;
}

const sdcQShort = n => String(n || '').replace(/^\s*(samsung|xiaomi|infinix|tecno|itel)\s*/i, '');
const sdcQCompare = (a, b) => sdcQShort(a).localeCompare(sdcQShort(b), 'en', { numeric: true, sensitivity: 'base' });
const sdcQCatsOf = r => {
    const c = sdcQInfo(r).devices.flatMap(d => sdcQCats(d.name));
    return c.length ? c : [{ cat: 'أخرى', sub: '' }];
};

// أجهزة الصف: كل جزء من الاسم ممكن يكون اسم موديل أو كود بطارية
function sdcQInfo(row) {
    const idx = sdcQIndex();
    const text = String(row[sdcSearchCol] || '');
    let devices = sdcQCache.get(text);
    if (!devices) {
        devices = text.split(/[,،\/|\n]| \+ /).map(p => p.trim()).filter(Boolean)
            .map(p => idx.names.get(sdcQKey(p)) || idx.batts.get(sdcQKey(p)) || { name: p, code: '', batt: '' });
        devices.sort((a, b) => sdcQCompare(a.name, b.name));
        sdcQCache.set(text, devices);
    }
    const battery = /batter|بطاري/i.test(sdcPart + ' ' + sdcPartSuffix(sdcPart));
    return { devices, battery };
}

// "Galaxy Note 20 Ultra 5G" ← الاسم + (5G أو السنة) في السطر الصغير
function sdcQSplit(name) {
    const short = sdcQShort(name).trim();
    const m = short.match(/^(.*?)\s*\(?\b(4G|5G|20\d\d)\)?$/i);
    return m && m[1] ? [m[1], m[2]] : [short, ''];
}

function sdcQLabel(row) {
    const { devices, battery } = sdcQInfo(row);
    const shown = battery ? devices.slice(0, 1) : devices;
    return shown.map(d => {
        const [name, tag] = sdcQSplit(d.name);
        const sub = [tag, d.code, battery ? d.batt : ''].filter(Boolean).join(' · ');
        return `<span class="sq-name" dir="ltr">${sdcEsc(name)}</span>${sub ? `<span class="sq-sub" dir="ltr">${sdcEsc(sub)}</span>` : ''}`;
    }).join('')
        + (battery && devices.length > 1 ? `<span class="sq-sub">+${devices.length - 1} أجهزة بنفس البطارية</span>` : '');
}

// الأعمدة متجمعة حسب الجودة: جملة / وصف / قطاعي
// توحيد كتابة اسم الخامة: (أ/ا)، (ى/ي)، (ة/ه)، التشكيل، "ال"، وترتيب الكلمات
const sdcQFold = t => String(t).toLowerCase()
    .replace(/[\u064B-\u065F\u0670\u0640\u200c-\u200f"'()]/g, '')
    .replace(/[أإآ]/g, 'ا').replace(/ى/g, 'ي').replace(/ة/g, 'ه')
    .split(/[_\-\s]+/)
    .filter(w => w && !/^(wholesale|retail|description|descr|desc|price|prices|(ال|و|ب)?(سعر|وصف|جمله|قطاعي))$/.test(w))
    .map(w => w.replace(/^ال(?=.{3})/, ''))
    .sort().join(' ');

function sdcQGroups(cols) {
    const g = new Map();
    cols.filter(c => !sdcIsReadonlyCol(c)).forEach(c => {
        const s = String(c).toLowerCase();
        const kind = /desc|وصف/.test(s) ? 'd' : /wholesale|جمل/.test(s) ? 'w' : /retail|قطاع/.test(s) ? 'r' : 'p';
        const key = sdcQFold(s);
        // الاسم المعروض: زي ما هو مكتوب في أول عمود للخامة
        const label = s.replace(/["'“”«»]/g, ' ').split(/[_\-\s]+/).filter(w => !/^(wholesale|retail|description|descr|desc|price|prices|(ال)?(سعر|وصف|جملة|جمله|قطاعى|قطاعي))$/.test(w)).join(' ').trim();
        if (!g.has(key)) g.set(key, { label, cols: [] });
        g.get(key).cols.push({ col: c, kind });
    });
    return [...g.values()].map(x => [x.label, x.cols]);
}

// فئات الصف من اسمه (صف المجموعة ممكن يبقى في أكتر من فئة)
function sdcQCats(name) {
    return String(name || '').split(/[,،\/|\n]| \+ /).map(p => {
        const t = p.trim().replace(/^(samsung|xiaomi|infinix|tecno|itel)\s*/i, '').replace(/^galaxy\s*/i, '');
        const known = t.match(/^(redmi note|redmi k|redmi a|redmi|poco|note|camon|spark|pova|pop|phantom|hot|smart|zero|gt|mi)(?![a-z])/i);
        const m = known || t.match(/^([a-z]{1,2})[\s-]?\d/i);
        if (!m) return null;
        const cat = m[1].toUpperCase();
        const n = t.slice(m[1].length).match(/^[\s-]?(\d+)/);
        return { cat, sub: n ? `${cat} ${Math.floor(Number(n[1]) / 10)}x` : '' };
    }).filter(Boolean);
}

const sdcQPriced = r => sdcTableCols.some(c => !sdcIsReadonlyCol(c) && !/desc|وصف/i.test(c) && sdcNorm(r[c]) !== '');

function sdcQShown() {
    return sdcWorkRows.map((r, i) => i).filter(i => {
        const r = sdcWorkRows[i], cats = sdcQCatsOf(r);
        if (sdcQ.cat && !cats.some(c => c.cat === sdcQ.cat && (!sdcQ.sub || c.sub === sdcQ.sub))) return false;
        return sdcQ.view === 'all' || (sdcQ.view === 'yes') === sdcQPriced(r);
    });
}

async function sdcQOpen() {
    const body = document.getElementById('sdcBody');
    if (!body) return;
    sdcSyncInputs();
    const tbody = document.getElementById('sdcTableBody');
    if (tbody) tbody.innerHTML = '';
    sdcQ = { cat: '', sub: '', view: 'all', find: '', sel: new Set() };
    document.getElementById('sdcQBox')?.remove();
    [...body.children].forEach(el => { el.style.display = 'none'; });
    const box = document.createElement('div');
    box.id = 'sdcQBox';
    document.body.appendChild(box);
    const watch = new MutationObserver(() => {
        if (body.isConnected && box.isConnected) return;
        box.remove();
        watch.disconnect();
    });
    watch.observe(document.getElementById('appContainer'), { childList: true });
    box.innerHTML = sdcQHead('خطوة ١ من ٢: اختار الأجهزة') + '<p class="sq-wait"><span class="loading loading-spinner"></span></p>';
    box.onclick = e => { if (e.target.closest('[data-a="exit"]')) sdcQExit(); };
    sdcQFit(true);
    await sdcQLoadModels();
    if (box.isConnected) sdcQList();
}

// الصفحة بتغطي الشاشة: في الخطوة ١ بتسيب الشريط السفلي ظاهر، وفي الخطوة ٢ بتغطيه
function sdcQFit(keepNav) {
    const box = document.getElementById('sdcQBox');
    if (!box) return;
    const nav = keepNav && document.querySelector('nav.bottom-nav');
    const top = nav && nav.offsetHeight ? nav.getBoundingClientRect().top : 0;
    // الزرار الأوسط في الشريط طالع لفوق، فبنسيب له مساحة
    box.style.bottom = top ? `${Math.max(0, window.innerHeight - top + 26)}px` : '0px';
    box.style.zIndex = keepNav ? '25' : '40';
}
window.addEventListener('resize', () => {
    if (document.getElementById('sdcQBox')) sdcQFit(!document.querySelector('#sdcQBox [data-a="save"]'));
});

const sdcQNum = n => Number(n).toLocaleString('ar-EG');
const sdcQTitle = () => {
    const ar = { samsung: 'سامسونج', apple: 'أيفون', redmi: 'ريدمي', xiaomi: 'شاومي', huawei: 'هواوي', honor: 'هونر', oppo: 'أوبو', realme: 'ريلمي', itel: 'آيتل', nokia: 'نوكيا', vivo: 'فيفو', techno: 'تكنو', infinix: 'إنفينكس', htc: 'HTC' };
    return `${sdcPart} ${ar[sdcBrandSlug(sdcBrand)] || sdcBrand}`;
};

function sdcQHead(step, title, back = 'exit', table = true) {
    return `<header class="sq-head">
        <button type="button" class="sq-sq" data-a="${back}" aria-label="رجوع">›</button>
        <div class="sq-titles"><h2>${sdcEsc(title || sdcQTitle())}</h2><p>${sdcEsc(step)}</p></div>
        ${table ? `<button type="button" class="sq-sq" data-a="table" aria-label="عرض الجدول">
            <svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 3h18v18H3zM3 9h18M3 15h18M9 3v18M15 3v18"/></svg></button>` : ''}
    </header>`;
}

// رجوع من الخطوة ١: نفس زرار رجوع التطبيق (عشان history يفضل مظبوط)
function sdcQExit() {
    document.querySelector('#appContainer button[onclick^="sdcOpenBrand"]')?.click();
}

// زر رجوع التليفون (بتناديه utils.js): في الخطوة ٢ بيرجع للخطوة ١
function sdcQBack() {
    const back = document.querySelector('#sdcQBox [data-a="back"]');
    back?.click();
    return !!back;
}

function sdcQShowTable() {
    document.getElementById('sdcQBox')?.remove();
    [...document.getElementById('sdcBody').children].forEach(el => { el.style.display = ''; });
    sdcSetTableVisible(true);
}

// المعروض: بعد الفلاتر والبحث، ومترتب أبجدياً (والأرقام بالترتيب الصح)
function sdcQSorted() {
    const needle = sdcQKey(sdcQ.find);
    const name = i => sdcQInfo(sdcWorkRows[i]).devices[0]?.name || '';
    let list;
    if (needle) {
        list = sdcWorkRows.map((r, i) => i).filter(i => [String(sdcWorkRows[i][sdcSearchCol] || ''),
            ...sdcQInfo(sdcWorkRows[i]).devices.flatMap(d => [d.name, d.code, d.batt])].some(t => sdcQKey(t).includes(needle)));
    } else list = sdcQShown();
    return list.sort((a, b) => sdcQCompare(name(a), name(b)));
}

let sdcQVisible = [], sdcQDrawn = 0;

// الجودة المعروضة: صف صغير لكل جهاز (جملة وقطاعي للجودة المختارة بس)
function sdcQCurrent() {
    const g = sdcQGroups(sdcTableCols);
    return g.find(([q]) => q === sdcQ.q) || g[0] || ['', []];
}

function sdcQRow(i) {
    const r = sdcWorkRows[i];
    const cols = sdcQCurrent()[1];
    const val = k => sdcEsc(cols.filter(c => c.kind === k).map(c => sdcNorm(r[c.col])).filter(Boolean).join(' ') || '—');
    const desc = cols.filter(c => c.kind === 'd').map(c => sdcNorm(r[c.col])).filter(Boolean).join(' ');
    const single = cols.some(c => c.kind === 'p');
    return `<label class="sq-grid sq-row">
        <input type="checkbox" class="sq-check" value="${i}" ${sdcQ.sel.has(i) ? 'checked' : ''}>
        <span class="sq-body">${sdcQLabel(r)}${desc ? `<span class="sq-sub" dir="auto">${sdcEsc(desc)}</span>` : ''}</span>
        <span class="sq-num">${val(single ? 'p' : 'w')}</span><span class="sq-num">${single ? '' : val('r')}</span></label>`;
}

function sdcQMore() {
    const list = document.getElementById('sdcQRows');
    list.querySelector('[data-a="more"]')?.remove();
    list.insertAdjacentHTML('beforeend', sdcQVisible.slice(sdcQDrawn, sdcQDrawn + 60).map(sdcQRow).join(''));
    sdcQDrawn += 60;
    const left = sdcQVisible.length - sdcQDrawn;
    if (left > 0) list.insertAdjacentHTML('beforeend', `<button type="button" class="sq-more" data-a="more">عرض المزيد (باقي ${sdcQNum(left)})</button>`);
}

function sdcQRows() {
    const list = document.getElementById('sdcQRows');
    sdcQVisible = sdcQSorted();
    sdcQDrawn = 0;
    list.innerHTML = sdcQVisible.length ? '' : '<p class="sq-wait">مفيش أجهزة مطابقة، غيّر البحث أو الفلتر</p>';
    sdcQMore();
    sdcQCount();
}

function sdcQChips(key, items, cls) {
    return `<div class="${cls}">${items.map(([v, l]) =>
        `<button type="button" data-k="${key}" data-v="${sdcEsc(v)}" class="${sdcQ[key] === v ? 'on' : ''}" aria-pressed="${sdcQ[key] === v}">${sdcEsc(l)}</button>`).join('')}</div>`;
}

function sdcQList() {
    const box = document.getElementById('sdcQBox');
    const all = sdcWorkRows.flatMap(sdcQCatsOf);
    const counts = {};
    sdcWorkRows.forEach(r => new Set(sdcQCatsOf(r).map(c => c.cat)).forEach(c => { counts[c] = (counts[c] || 0) + 1; }));
    const uniq = a => [...new Set(a)].filter(Boolean).sort((x, y) => x.localeCompare(y, 'en', { numeric: true }));
    sdcQ.q = sdcQCurrent()[0];
    const scroll = box.querySelector('.sq-scroll')?.scrollTop || 0;
    box.innerHTML = sdcQHead('خطوة ١ من ٢: اختار الأجهزة') + `
        <div class="sq-scroll">
            <input id="sdcQFind" type="search" class="sq-find" placeholder="اسم الجهاز أو رقم الطراز" aria-label="بحث" dir="auto">
            ${sdcQChips('cat', [['', 'الكل'], ...uniq(all.map(c => c.cat)).map(v => [v, `${v} ${counts[v]}`])], 'sq-chips')}
            ${sdcQ.cat ? sdcQChips('sub', [['', 'الكل'], ...uniq(all.filter(c => c.cat === sdcQ.cat).map(c => c.sub)).map(v => [v, v])], 'sq-chips sq-small') : ''}
            ${sdcQChips('view', [['all', 'الكل'], ['no', 'لسه ماتسعرش'], ['yes', 'أسعاري']], 'sq-seg')}
            <label class="sq-pick"><span>عرض أسعار</span>
                <select id="sdcQSel">${sdcQGroups(sdcTableCols).map(([q]) => `<option value="${sdcEsc(q)}" ${q === sdcQ.q ? 'selected' : ''}>${sdcEsc(sdcQName(q))}</option>`).join('')}</select></label>
            <div class="sq-info"><button type="button" data-a="all"></button><span id="sdcQTotal"></span></div>
            <div class="sq-grid sq-th"><span></span><span>الجهاز</span><span>جملة</span><span>قطاعي</span></div>
            <div id="sdcQRows"></div>
        </div>
        <footer class="sq-foot sq-actions">
            <button type="button" class="sq-ghost" data-a="clear">إلغاء</button>
            <button type="button" class="sq-main" data-a="card"></button>
        </footer>`;
    sdcQFit(true);
    const list = box.querySelector('#sdcQRows');
    const find = box.querySelector('#sdcQFind');
    find.value = sdcQ.find;
    let timer = 0;
    find.oninput = e => {
        sdcQ.find = e.target.value;
        clearTimeout(timer);
        timer = setTimeout(() => { if (list.isConnected) sdcQRows(); }, 200);
    };
    sdcQRows();
    box.querySelector('.sq-scroll').scrollTop = scroll;
    box.onclick = e => {
        const b = e.target.closest('button');
        if (!b) return;
        const { k, v, a } = b.dataset;
        if (k) { sdcQ[k] = v; if (k === 'cat') sdcQ.sub = ''; sdcQList(); }
        else if (a === 'exit') sdcQExit();
        else if (a === 'table') sdcQShowTable();
        else if (a === 'more') sdcQMore();
        else if (a === 'all') {
            const vis = sdcQSorted(), off = vis.every(i => sdcQ.sel.has(i));
            vis.forEach(i => off ? sdcQ.sel.delete(i) : sdcQ.sel.add(i));
            sdcQList();
        }
        else if (a === 'clear') { sdcQ.sel.clear(); sdcQList(); }
        else if (a === 'card') sdcQCard();
    };
    box.onchange = e => {
        if (e.target.id === 'sdcQSel') { sdcQ.q = e.target.value; sdcQList(); return; }
        if (e.target.type !== 'checkbox') return;
        e.target.checked ? sdcQ.sel.add(Number(e.target.value)) : sdcQ.sel.delete(Number(e.target.value));
        sdcQCount();
    };
}

function sdcQCount() {
    const box = document.getElementById('sdcQBox');
    const b = box.querySelector('[data-a="card"]');
    b.textContent = sdcQ.sel.size ? `سعّر المحدد (${sdcQ.sel.size})` : 'حدد الأجهزة الأول';
    b.disabled = !sdcQ.sel.size;
    box.querySelector('[data-a="clear"]').disabled = !sdcQ.sel.size;
    const every = sdcQVisible.length && sdcQVisible.every(i => sdcQ.sel.has(i));
    box.querySelector('[data-a="all"]').textContent = every ? 'إلغاء تحديد المعروض' : 'تحديد كل المعروض';
    box.querySelector('#sdcQTotal').textContent = `${sdcQNum(sdcQVisible.length)} جهاز`;
}

// ---------- الخطوة ٢: التسعير ----------
const sdcQName = q => (q || 'السعر').replace(/oled/i, 'OLED').replace(/incell/i, 'Incell');
const sdcQCountTitle = n => n === 1 ? 'تسعير جهاز واحد' : n === 2 ? 'تسعير جهازين'
    : `تسعير ${sdcQNum(n)} ${n % 100 >= 3 && n % 100 <= 10 ? 'أجهزة' : 'جهاز'}`;
function sdcQCard() {
    const box = document.getElementById('sdcQBox');
    const names = { d: 'الوصف', w: 'جملة (ج.م)', r: 'قطاعي (ج.م)', p: 'السعر (ج.م)' };
    const groups = sdcQGroups(sdcTableCols);
    const listScroll = box.querySelector('.sq-scroll').scrollTop;
    const picked = new Set([sdcQ.q]);
    let mode = 'p';
    box.onchange = null;
    box.innerHTML = sdcQHead(`خطوة ٢ من ٢: ${sdcQTitle()}`, sdcQCountTitle(sdcQ.sel.size), 'back', false) + `
        <div class="sq-scroll">
            <div class="sq-devs">${[...sdcQ.sel].map(i => `<span dir="ltr">${sdcEsc(sdcQShort(sdcQInfo(sdcWorkRows[i]).devices[0]?.name || '').replace(/^galaxy\s*/i, '').replace(/\s*\(?\b20\d\d\)?$/, ''))}</span>`).join('')}</div>
            <h3>هتسجّل إيه؟</h3>
            <div class="sq-seg">${[['p', 'سعر فقط'], ['', 'سعر ووصف'], ['d', 'وصف فقط']].map(([v, l]) => `<button type="button" data-mode="${v}">${l}</button>`).join('')}</div>
            <h3>اختار الخامة (تقدر تختار أكتر من واحدة)</h3>
            <div class="sq-quals">${groups.map(([q]) => `<button type="button" data-pick="${sdcEsc(q)}">${sdcEsc(sdcQName(q))}</button>`).join('')}</div>
            ${groups.map(([q, cols]) => `<section class="sq-card" data-q="${sdcEsc(q)}"><h4 dir="auto">${sdcEsc(sdcQName(q))}</h4>
                <div class="sq-fields">${cols.map(c => `<label class="${c.kind === 'd' || c.kind === 'p' ? 'wide' : ''}" data-kind="${c.kind}"><span>${names[c.kind]}</span>
                    <input data-col="${sdcEsc(c.col)}" data-kind="${c.kind}" placeholder="بدون تغيير" ${c.kind === 'd' ? '' : 'inputmode="decimal"'} dir="auto"></label>`).join('')}</div>
            </section>`).join('')}
        </div>
        <footer class="sq-foot"><p>الخانة الفاضية مابتغيّرش القديم</p><button type="button" class="sq-main" data-a="save">حفظ الأسعار</button></footer>`;
    sdcQFit(false);

    const ready = () => { box.querySelector('[data-a="save"]').disabled = !sdcQValues().length; };
    const paint = () => {
        const mark = (el, on) => { el.classList.toggle('on', on); el.setAttribute('aria-pressed', on); };
        box.querySelectorAll('[data-mode]').forEach(b => mark(b, b.dataset.mode === mode));
        box.querySelectorAll('[data-pick]').forEach(b => mark(b, picked.has(b.dataset.pick)));
        box.querySelectorAll('.sq-card').forEach(c => {
            c.querySelectorAll('label').forEach(l => { l.hidden = mode !== '' && (l.dataset.kind === 'd') !== (mode === 'd'); });
            c.hidden = !picked.has(c.dataset.q) || [...c.querySelectorAll('label')].every(l => l.hidden);
        });
        ready();
    };
    paint();
    box.oninput = ready;
    box.onclick = e => {
        const b = e.target.closest('button');
        if (!b) return;
        if (b.dataset.mode !== undefined) { mode = b.dataset.mode; paint(); }
        else if (b.dataset.pick !== undefined) {
            picked.has(b.dataset.pick) ? picked.delete(b.dataset.pick) : picked.add(b.dataset.pick);
            paint();
        }
        else if (b.dataset.a === 'back') { box.oninput = null; sdcQList(); box.querySelector('.sq-scroll').scrollTop = listScroll; }
        else if (b.dataset.a === 'save') sdcQApply();
    };
}

// القيم المكتوبة في الخانات الظاهرة بس
function sdcQValues() {
    return [...document.querySelectorAll('#sdcQBox [data-col]')]
        .filter(i => !i.closest('label').hidden && !i.closest('.sq-card').hidden && i.value.trim())
        .map(i => [i.dataset.col, i.value.trim()]);
}

async function sdcQApply() {
    const values = sdcQValues();
    if (!values.length) return;
    sdcQ.sel.forEach(idx => values.forEach(([col, v]) => { sdcWorkRows[idx][col] = v; }));
    const save = document.querySelector('#sdcQBox [data-a="save"]');
    save.disabled = true;
    const before = sdcTableRows;
    await sdcSavePriceSheet();
    const box = document.getElementById('sdcQBox');
    if (!box) return;
    // الحفظ فشل أو مفيش تغيير: نفضل في نفس الشاشة عشان اللي اتكتب مايضيعش
    if (sdcTableRows === before) { save.disabled = false; return; }
    box.oninput = null;
    sdcQ.sel.clear();
    sdcQList();
}

document.head.insertAdjacentHTML('beforeend', `<style>
#sdcQBox{--bg:#F3F5F4;--sf:#fff;--ink:#101412;--sub:#5E6A64;--line:rgba(16,20,18,.12);--lime:#C6F832;--tint:#F4FBE0;--link:#4C6B00;
    position:fixed;top:0;left:0;right:0;max-width:520px;margin:0 auto;display:flex;flex-direction:column;background:var(--bg);color:var(--ink);direction:rtl;text-align:right}
html.dark #sdcQBox,html.dk #sdcQBox,html[data-theme="electricity-dark"] #sdcQBox{--bg:#0B0E13;--sf:#161A21;--ink:#F4F5F7;--sub:#9CA3AF;--line:#2A2F38;--tint:#141911;--link:#C6F832}
#sdcQBox,#sdcQBox button,#sdcQBox input,#sdcQBox select{font-family:'Cairo',sans-serif;font-weight:700}
#sdcQBox [hidden]{display:none!important}
:where(#sdcQBox button){background:transparent;border:0;color:inherit}
:where(#sdcQBox h2,#sdcQBox h4,#sdcQBox p){margin:0}
#sdcQBox button{cursor:pointer}
#sdcQBox button:disabled{cursor:default;opacity:.45}
#sdcQBox :focus-visible{outline:2px solid var(--link);outline-offset:2px}
html body:has(#sdcQBox [data-a="save"]) nav.bottom-nav.bottom-nav{display:none!important}
.sq-head{display:flex;align-items:center;gap:12px;padding:calc(10px + env(safe-area-inset-top,0px)) 14px 10px}
.sq-titles{flex:1;min-width:0}
.sq-titles h2{font-size:19px;line-height:1.5}
.sq-titles p{font-size:12px;color:var(--sub)}
.sq-sq{width:44px;height:44px;flex:none;display:grid;place-items:center;border:1px solid var(--line);border-radius:14px;font-size:22px}
.sq-scroll{flex:1;min-height:0;overflow-y:auto;overscroll-behavior:contain;padding:0 14px 14px}
.sq-wait{text-align:center;padding:32px 0;color:var(--sub)}
.sq-find{width:100%;height:48px;padding:0 16px;border-radius:14px;border:1px solid var(--line);background:var(--sf);color:var(--ink);font-size:16px}
.sq-chips{display:flex;gap:6px;overflow-x:auto;padding:10px 0 0;scrollbar-width:none}
.sq-chips button{flex:none;min-width:48px;height:44px;padding:0 14px;border-radius:99px;border:1px solid var(--line);font-size:13px;direction:ltr}
.sq-chips.sq-small button{height:34px;font-size:12px}
#sdcQBox .sq-chips .on,#sdcQBox .sq-quals .on,#sdcQBox .sq-seg .on{background:var(--lime);border-color:var(--lime);color:#111}
.sq-seg{display:grid;grid-template-columns:repeat(3,1fr);gap:4px;margin-top:10px;padding:4px;border-radius:14px;background:var(--sf);border:1px solid var(--line)}
.sq-seg button{height:42px;border-radius:10px;font-size:13px}
.sq-pick{display:flex;align-items:center;gap:10px;margin-top:10px;font-size:13px;color:var(--sub)}
.sq-pick select{flex:1;height:44px;padding:0 14px;border-radius:14px;border:1px solid var(--line);background:var(--sf);color:var(--ink);font-size:14px}
.sq-info{display:flex;justify-content:space-between;align-items:center;padding:12px 0 8px;font-size:12px;color:var(--sub)}
.sq-info button{color:var(--link);font-size:14px}
.sq-grid{display:grid;grid-template-columns:28px minmax(0,1fr) 56px 56px;gap:8px;align-items:center;margin:0 -14px;padding:10px 14px;border-bottom:1px solid var(--line)}
.sq-th{position:sticky;top:0;z-index:1;background:var(--sf);font-size:12px;color:var(--sub);padding-block:8px}
.sq-th span:nth-child(n+3),.sq-num{text-align:center;overflow-wrap:anywhere;font-size:13px}
.sq-row{cursor:pointer}
.sq-row:has(:checked){background:var(--tint)}
.sq-check{appearance:none;width:26px;height:26px;border:2px solid var(--line);border-radius:8px;display:grid;place-items:center}
.sq-check:checked{background:var(--lime);border-color:var(--lime)}
.sq-check:checked::after{content:"✓";color:#111;font-size:15px}
.sq-body{min-width:0}
.sq-name,.sq-sub{display:block;text-align:right;overflow-wrap:anywhere}
.sq-name{font-size:14px}
.sq-sub{font-size:11px;color:var(--sub)}
.sq-more{width:100%;height:44px;margin-top:10px;border:1px solid var(--line);border-radius:14px}
.sq-foot{padding:10px 14px calc(12px + env(safe-area-inset-bottom,0px));background:var(--sf);border-top:1px solid var(--line)}
.sq-foot p{text-align:center;font-size:12px;color:var(--sub);margin-bottom:8px}
.sq-actions{display:flex;gap:10px;padding-bottom:10px}
.sq-ghost{padding:0 22px;border:1px solid var(--line);border-radius:14px}
.sq-main{flex:1;width:100%;height:50px;border-radius:14px;background:var(--lime);color:#111;font-size:16px}
#sdcQBox .sq-main:disabled{background:var(--line);color:var(--sub);opacity:1}
.sq-devs{display:flex;gap:8px;overflow-x:auto;scrollbar-width:none}
.sq-devs span{flex:none;padding:8px 12px;border-radius:10px;background:var(--sf);font-size:12px}
#sdcQBox h3{margin:18px 0 8px;font-size:15px}
#sdcQBox h3+.sq-seg{margin-top:0}
.sq-quals{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
.sq-quals button{min-height:48px;padding:4px;border-radius:14px;border:1px solid var(--line);font-size:13px}
.sq-card{margin-top:16px;padding:14px;border-radius:18px;border:1px solid var(--line);background:var(--sf)}
.sq-card h4{font-size:16px;margin-bottom:8px}
.sq-fields{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.sq-fields label{min-width:0;font-size:12px;color:var(--sub)}
.sq-fields .wide{grid-column:1/-1}
.sq-fields input{width:100%;height:48px;margin-top:4px;padding:0 12px;text-align:center;border-radius:12px;border:1px solid var(--line);background:var(--bg);color:var(--ink);font-size:16px}
</style>`);
