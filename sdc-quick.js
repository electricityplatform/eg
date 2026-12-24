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

// أجهزة الصف: كل جزء من الاسم ممكن يكون اسم موديل أو كود بطارية
function sdcQInfo(row) {
    const idx = sdcQIndex();
    const text = String(row[sdcSearchCol] || '');
    let devices = sdcQCache.get(text);
    if (!devices) {
        devices = text.split(/[,،\/|\n]| \+ /).map(p => p.trim()).filter(Boolean)
            .map(p => idx.names.get(sdcQKey(p)) || idx.batts.get(sdcQKey(p)) || { name: p, code: '', batt: '' });
        sdcQCache.set(text, devices);
    }
    const battery = /batter|بطاري/i.test(sdcPart + ' ' + sdcPartSuffix(sdcPart));
    return { devices, battery };
}

function sdcQLabel(row) {
    const { devices, battery } = sdcQInfo(row);
    const shown = battery ? devices.slice(0, 1) : devices;
    return shown.map(d => `<div dir="auto">${sdcEsc(d.name)}
        <div class="text-xs opacity-60" dir="ltr">${sdcEsc([d.code, battery ? d.batt : ''].filter(Boolean).join(' • '))}</div></div>`).join('')
        + (battery && devices.length > 1 ? `<div class="text-xs opacity-60">+${devices.length - 1} أجهزة بنفس البطارية</div>` : '');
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
        const r = sdcWorkRows[i], cats = sdcQInfo(r).devices.flatMap(d => sdcQCats(d.name));
        if (sdcQ.cat && !cats.some(c => c.cat === sdcQ.cat && (!sdcQ.sub || c.sub === sdcQ.sub))) return false;
        return sdcQ.view === 'all' || (sdcQ.view === 'yes') === sdcQPriced(r);
    });
}

async function sdcQOpen() {
    sdcSyncInputs();
    await sdcQLoadModels();
    sdcQ = { cat: '', sub: '', view: 'all', sel: new Set() };
    document.getElementById('sdcQDlg')?.remove();
    const d = document.createElement('dialog');
    d.id = 'sdcQDlg';
    d.className = 'modal';
    d.innerHTML = `<div class="modal-box w-full max-w-lg p-3 flex flex-col gap-2" style="height:88vh" id="sdcQBox"></div>`;
    document.body.appendChild(d);
    d.addEventListener('close', () => d.remove());
    d.showModal();
    sdcQList();
}

function sdcQChips(key, items) {
    return `<div class="flex gap-1 overflow-x-auto flex-shrink-0">${items.map(([v, l]) =>
        `<button type="button" data-k="${key}" data-v="${sdcEsc(v)}" class="btn btn-sm whitespace-nowrap ${sdcQ[key] === v ? 'btn-primary' : ''}">${sdcEsc(l)}</button>`).join('')}</div>`;
}

function sdcQList() {
    const box = document.getElementById('sdcQBox');
    const top = box.querySelector('#sdcQRows')?.scrollTop || 0;
    const all = sdcWorkRows.flatMap(r => sdcQInfo(r).devices.flatMap(d => sdcQCats(d.name)));
    const uniq = a => [...new Set(a)].filter(Boolean).sort((x, y) => x.localeCompare(y, 'en', { numeric: true }));
    const priceCols = sdcTableCols.filter(c => !sdcIsReadonlyCol(c) && !/desc|وصف/i.test(c));
    box.innerHTML = `
        <div class="flex justify-between items-center"><b>تسعير سريع</b><button type="button" class="btn btn-sm btn-ghost" data-a="close">✕</button></div>
        ${sdcQChips('cat', [['', 'الكل'], ...uniq(all.map(c => c.cat)).map(v => [v, v])])}
        ${sdcQ.cat ? sdcQChips('sub', [['', 'الكل'], ...uniq(all.filter(c => c.cat === sdcQ.cat).map(c => c.sub)).map(v => [v, v])]) : ''}
        ${sdcQChips('view', [['all', 'الكل'], ['no', 'لسه ماتسعرش'], ['yes', 'أسعاري']])}
        <div class="flex gap-2"><button type="button" class="btn btn-sm" data-a="all">تحديد كل المعروض</button><button type="button" class="btn btn-sm" data-a="clear">إلغاء التحديد</button></div>
        <div id="sdcQRows" class="flex-1 overflow-y-auto space-y-1">${sdcQShown().map(i => {
            const r = sdcWorkRows[i];
            return `<label class="flex items-center gap-2 p-2 rounded-lg border border-base-300">
                <input type="checkbox" class="checkbox" value="${i}" ${sdcQ.sel.has(i) ? 'checked' : ''}>
                <span class="flex-1">${sdcQLabel(r)}</span>
                <span class="text-xs opacity-60">${sdcEsc(priceCols.map(c => sdcNorm(r[c])).filter(Boolean).join(' | '))}</span></label>`;
        }).join('') || '<p class="text-center opacity-60 py-6">لا توجد صفوف</p>'}</div>
        <button type="button" class="btn btn-success text-white" data-a="card"></button>`;
    box.querySelector('#sdcQRows').scrollTop = top;
    sdcQCount();
    box.onclick = e => {
        const b = e.target.closest('button');
        if (!b) return;
        const { k, v, a } = b.dataset;
        if (k) { sdcQ[k] = v; if (k === 'cat') sdcQ.sub = ''; sdcQ.sel.clear(); sdcQList(); }
        else if (a === 'close') document.getElementById('sdcQDlg').close();
        else if (a === 'all') { sdcQShown().forEach(i => sdcQ.sel.add(i)); sdcQList(); }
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
            <div class="border border-base-300 rounded-xl p-2"><b class="text-sm" dir="auto">${sdcEsc(q)}</b>
            ${cols.map(c => `<input data-col="${sdcEsc(c.col)}" data-kind="${c.kind}" placeholder="${names[c.kind]}" ${c.kind === 'd' ? '' : 'inputmode="decimal"'} class="input input-bordered w-full mt-1" dir="auto">`).join('')}
            </div>`).join('')}</div>
        <p class="text-xs opacity-60">الخانة الفاضية مابتغيرش القديم.</p>
        <div class="flex gap-2"><button type="button" class="btn btn-success text-white flex-1" data-a="save">حفظ</button><button type="button" class="btn" data-a="back">رجوع</button></div>`;
    box.querySelector('#sdcQMode').onchange = e => box.querySelectorAll('[data-col]').forEach(i => {
        i.hidden = e.target.value !== '' && (i.dataset.kind === 'd') !== (e.target.value === 'd');
    });
    box.onclick = e => {
        const a = e.target.closest('button')?.dataset.a;
        if (a === 'back') sdcQList();
        if (a === 'save') sdcQApply();
    };
}

async function sdcQApply() {
    const values = [...document.querySelectorAll('#sdcQBox [data-col]')]
        .filter(i => !i.hidden && i.value.trim())
        .map(i => [i.dataset.col, i.value.trim()]);
    if (!values.length) return;
    sdcQ.sel.forEach(idx => values.forEach(([col, v]) => { sdcWorkRows[idx][col] = v; }));
    document.getElementById('sdcQDlg').close();
    // نفضي الجدول قبل إعادة الرسم عشان الخلايا القديمة ما ترجعش فوق القيم الجديدة
    document.getElementById('sdcTableBody').innerHTML = '';
    if (!sdcTableHidden) sdcApplyFilter(document.getElementById('sdcFilter')?.value || '');
    await sdcSavePriceSheet();
}
