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

function sdcQLabel(row) {
    const { devices, battery } = sdcQInfo(row);
    const shown = battery ? devices.slice(0, 1) : devices;
    return shown.map(d => `<div class="sdcq-dev"><span dir="ltr">${sdcEsc(sdcQShort(d.name))}</span>
        <span dir="ltr" class="sdcq-code">${sdcEsc([d.code, battery ? d.batt : ''].filter(Boolean).join(' • ') || '—')}</span></div>`).join('')
        + (battery && devices.length > 1 ? `<div class="sdcq-code">+${devices.length - 1} أجهزة بنفس البطارية</div>` : '');
}

// الأعمدة متجمعة حسب الجودة: جملة / وصف / قطاعي
function sdcQGroups(cols) {
    const g = new Map();
    cols.filter(c => !sdcIsReadonlyCol(c)).forEach(c => {
        const s = String(c).toLowerCase();
        const kind = /desc|وصف/.test(s) ? 'd' : /wholesale|جمل/.test(s) ? 'w' : /retail|قطاع/.test(s) ? 'r' : 'p';
        const key = s.replace(/(wholesale|retail|description|descr|desc|price|سعر|الوصف|وصف|جملة|جمله|قطاعى|قطاعي)/g, ' ').replace(/[_\-\s]+/g, ' ').trim();
        if (!g.has(key)) g.set(key, []);
        g.get(key).push({ col: c, kind });
    });
    return [...g];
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
    sdcQ = { cat: null, sub: '', view: 'all', find: '', sel: new Set() };
    document.getElementById('sdcQBox')?.remove();
    [...body.children].forEach(el => { el.style.display = 'none'; });
    const box = document.createElement('div');
    box.id = 'sdcQBox';
    box.className = 'flex-1 min-h-0 flex flex-col gap-2';
    box.innerHTML = '<p class="text-center py-8"><span class="loading loading-spinner"></span></p>';
    body.appendChild(box);
    await sdcQLoadModels();
    if (box.isConnected) sdcQList();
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
    return `<label class="sdcq-row">
        <input type="checkbox" class="checkbox checkbox-sm" value="${i}" ${sdcQ.sel.has(i) ? 'checked' : ''}>
        <div class="sdcq-body">${sdcQLabel(r)}${desc ? `<div class="sdcq-code" dir="auto">${sdcEsc(desc)}</div>` : ''}</div>
        <span class="sdcq-num">${val(single ? 'p' : 'w')}</span><span class="sdcq-num">${single ? '' : val('r')}</span></label>`;
}

function sdcQMore() {
    const list = document.getElementById('sdcQRows');
    list.querySelector('[data-a="more"]')?.remove();
    list.insertAdjacentHTML('beforeend', sdcQVisible.slice(sdcQDrawn, sdcQDrawn + 60).map(sdcQRow).join(''));
    sdcQDrawn += 60;
    const left = sdcQVisible.length - sdcQDrawn;
    if (left > 0) list.insertAdjacentHTML('beforeend', `<button type="button" class="btn btn-outline btn-primary w-full" data-a="more">عرض المزيد (باقي ${left})</button>`);
}

function sdcQRows() {
    const list = document.getElementById('sdcQRows');
    sdcQVisible = sdcQSorted();
    sdcQDrawn = 0;
    list.scrollTop = 0;
    list.innerHTML = `<div class="sdcq-code">${sdcQVisible.length} صف</div>`;
    sdcQMore();
}

function sdcQChips(key, items) {
    return `<div class="flex gap-1 overflow-x-auto flex-shrink-0">${items.map(([v, l]) =>
        `<button type="button" data-k="${key}" data-v="${sdcEsc(v)}" class="btn btn-sm whitespace-nowrap ${sdcQ[key] === v ? 'btn-primary' : ''}">${sdcEsc(l)}</button>`).join('')}</div>`;
}

function sdcQList() {
    const box = document.getElementById('sdcQBox');
    const all = sdcWorkRows.flatMap(sdcQCatsOf);
    const counts = {};
    sdcWorkRows.forEach(r => new Set(sdcQCatsOf(r).map(c => c.cat)).forEach(c => { counts[c] = (counts[c] || 0) + 1; }));
    const uniq = a => [...new Set(a)].filter(Boolean).sort((x, y) => x.localeCompare(y, 'en', { numeric: true }));
    if (sdcQ.cat === null) sdcQ.cat = uniq(all.map(c => c.cat))[0] || '';
    sdcQ.q = sdcQCurrent()[0];
    box.innerHTML = `
        <div class="flex gap-2"><input id="sdcQFind" type="search" value="${sdcEsc(sdcQ.find).replace(/"/g, '&quot;')}" placeholder="ابحث باسم الجهاز أو رقم الطراز" class="input input-bordered input-sm flex-1" dir="auto">
        <button type="button" class="btn btn-sm btn-ghost" data-a="table">عرض الجدول</button></div>
        ${sdcQChips('cat', [['', 'الكل'], ...uniq(all.map(c => c.cat)).map(v => [v, `${v} (${counts[v]})`])])}
        ${sdcQ.cat ? sdcQChips('sub', [['', 'الكل'], ...uniq(all.filter(c => c.cat === sdcQ.cat).map(c => c.sub)).map(v => [v, v])]) : ''}
        ${sdcQChips('view', [['all', 'الكل'], ['no', 'لسه ماتسعرش'], ['yes', 'أسعاري']])}
        ${sdcQChips('q', sdcQGroups(sdcTableCols).map(([q]) => [q, q || 'السعر']))}
        <div class="flex gap-2"><button type="button" class="btn btn-sm" data-a="all">تحديد كل المعروض</button><button type="button" class="btn btn-sm" data-a="clear">إلغاء التحديد</button></div>
        <div class="sdcq-headrow"><span></span><span>الجهاز</span><span>جملة</span><span>قطاعي</span></div>
        <div id="sdcQRows" class="flex-1 min-h-0 overflow-y-auto space-y-1"></div>
        <button type="button" class="btn btn-success text-white" data-a="card"></button>`;
    const list = box.querySelector('#sdcQRows');
    let timer = 0;
    box.querySelector('#sdcQFind').oninput = e => {
        sdcQ.find = e.target.value;
        clearTimeout(timer);
        timer = setTimeout(() => { if (list.isConnected) sdcQRows(); }, 200);
    };
    sdcQRows();
    sdcQCount();
    box.onclick = e => {
        const b = e.target.closest('button');
        if (!b) return;
        const { k, v, a } = b.dataset;
        if (k) { sdcQ[k] = v; if (k === 'cat') sdcQ.sub = ''; sdcQList(); }
        else if (a === 'table') sdcQShowTable();
        else if (a === 'more') sdcQMore();
        else if (a === 'all') { sdcQSorted().forEach(i => sdcQ.sel.add(i)); sdcQList(); }
        else if (a === 'clear') { sdcQ.sel.clear(); sdcQList(); }
        else if (a === 'card') sdcQCard();
    };
    box.onchange = e => {
        if (e.target.type !== 'checkbox') return;
        e.target.checked ? sdcQ.sel.add(Number(e.target.value)) : sdcQ.sel.delete(Number(e.target.value));
        sdcQCount();
    };
}

function sdcQCount() {
    const b = document.querySelector('#sdcQBox [data-a="card"]');
    b.textContent = sdcQ.sel.size ? `سعّر المحدد (${sdcQ.sel.size})` : 'حدد موديلات الأول';
    b.disabled = !sdcQ.sel.size;
}

function sdcQCard() {
    const box = document.getElementById('sdcQBox');
    const names = { d: 'الوصف', w: 'جملة', r: 'قطاعي', p: 'القيمة' };
    box.onchange = null;
    box.innerHTML = `
        <b>تسعير ${sdcQ.sel.size} موديل</b>
        <p class="text-xs opacity-60 max-h-16 overflow-y-auto flex-shrink-0" dir="auto">${sdcEsc([...sdcQ.sel].map(i => sdcQInfo(sdcWorkRows[i]).devices[0]?.name || '').join(' ، '))}</p>
        <select id="sdcQMode" class="select select-bordered w-full flex-shrink-0"><option value="">السعر والوصف</option><option value="p">السعر بس</option><option value="d">الوصف بس</option></select>
        <div class="flex-1 overflow-y-auto space-y-2">${sdcQGroups(sdcTableCols).map(([q, cols]) => `
            <div class="border border-base-300 rounded-xl p-2" data-q="${sdcEsc(q)}" ${q === sdcQ.q ? '' : 'hidden'}><b class="text-sm" dir="auto">${sdcEsc(q)}</b>
            ${cols.map(c => `<input data-col="${sdcEsc(c.col)}" data-kind="${c.kind}" placeholder="${names[c.kind]}" ${c.kind === 'd' ? '' : 'inputmode="decimal"'} class="input input-bordered w-full mt-1" dir="auto">`).join('')}
            </div>`).join('')}</div>
        <div class="flex gap-1 flex-wrap">${sdcQGroups(sdcTableCols).filter(([q]) => q !== sdcQ.q).map(([q]) =>
            `<button type="button" class="btn btn-xs btn-outline" data-add="${sdcEsc(q)}">+ ${sdcEsc(q || 'السعر')}</button>`).join('')}</div>
        <p class="text-xs opacity-60">الخانة الفاضية مابتغيرش القديم.</p>
        <div class="flex gap-2"><button type="button" class="btn btn-success text-white flex-1" data-a="save">حفظ</button><button type="button" class="btn" data-a="back">رجوع</button></div>`;
    box.querySelector('#sdcQMode').onchange = e => box.querySelectorAll('[data-col]').forEach(i => {
        i.hidden = e.target.value !== '' && (i.dataset.kind === 'd') !== (e.target.value === 'd');
    });
    box.onclick = e => {
        const add = e.target.closest('[data-add]');
        if (add) {
            [...box.querySelectorAll('[data-q]')].find(el => el.dataset.q === add.dataset.add).hidden = false;
            add.remove();
            return;
        }
        const a = e.target.closest('button')?.dataset.a;
        if (a === 'back') sdcQList();
        if (a === 'save') sdcQApply();
    };
}

async function sdcQApply() {
    const values = [...document.querySelectorAll('#sdcQBox [data-col]')]
        .filter(i => !i.hidden && !i.closest('[data-q]').hidden && i.value.trim())
        .map(i => [i.dataset.col, i.value.trim()]);
    if (!values.length) return;
    sdcQ.sel.forEach(idx => values.forEach(([col, v]) => { sdcWorkRows[idx][col] = v; }));
    const save = document.querySelector('#sdcQBox [data-a="save"]');
    save.disabled = true;
    await sdcSavePriceSheet();
    sdcQ.sel.clear();
    if (document.getElementById('sdcQBox')) sdcQList();
}

document.head.insertAdjacentHTML('beforeend', `<style>
#sdcQRows .sdcq-row,.sdcq-headrow{display:grid;grid-template-columns:22px minmax(0,1fr) 58px 58px;gap:8px;align-items:center;padding:6px 8px;border-bottom:1px solid rgba(128,128,128,.25)}
.sdcq-headrow{font-size:12px;opacity:.65}
.sdcq-headrow span:nth-child(n+3),.sdcq-num{text-align:center;font-size:13px;overflow-wrap:anywhere}
.sdcq-body{min-width:0;font-size:13px}
.sdcq-dev span{display:block;text-align:right;overflow-wrap:anywhere}
.sdcq-code{font-size:11px;opacity:.65;font-weight:400}
</style>`);
