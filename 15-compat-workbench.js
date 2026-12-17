// شاشة التوافقات المبسطة (15) - بتتحمّل بعد dashboard.js
// المرحلة 1: إضافة ماركة أو قطعة من شاشة "جداول مجموعات التوافقات" بدل الدخول لمركز البيانات.
// للتراجع عن الملف كله: امسح سطر <script> بتاعه من index.html.
// مفيش تعديل في dashboard.js: بنلفّ renderCompatAdminScreen ونزوّد قسم في آخرها.
(function () {
    'use strict';
    if (typeof renderCompatAdminScreen !== 'function' || typeof cadmEl !== 'function') return;

    // ---------- منطق نقي (بيتجرب لوحده) ----------
    const norm = s => String(s || '').trim().toLowerCase().replace(/\s+/g, ' ');

    // بيرجّع { ok, slug|key, error } قبل ما نكتب أي حاجة في الداتابيز
    function cwcCheckBrand(name, existing) {
        const n = String(name || '').trim();
        if (!n) return { ok: false, error: 'اكتب اسم الماركة' };
        const slug = sdcBrandSlug(n);
        if (!slug) return { ok: false, error: 'الاسم ده مش متعرّف عليه. لازم يحتوي على اسم الماركة بالإنجليزي، مثال: شاومي - Xiaomi' };
        if (existing.some(b => b.slug === slug || norm(b.name) === norm(n))) return { ok: false, error: 'الماركة دي موجودة بالفعل' };
        return { ok: true, slug };
    }
    function cwcCheckPart(name, existing) {
        const n = String(name || '').trim();
        if (!n) return { ok: false, error: 'اكتب اسم القطعة' };
        const key = sdcPartSuffix(n);
        if (!key) return { ok: false, error: 'الاسم ده مش متعرّف عليه كقطعة. استخدم اسم شبه الموجودين (مثال: شاشة - Screen)' };
        if (existing.some(p => p.key === key || norm(p.name) === norm(n))) return { ok: false, error: 'القطعة دي موجودة بالفعل' };
        return { ok: true, key };
    }
    window.cwcCheckBrand = cwcCheckBrand;
    window.cwcCheckPart = cwcCheckPart;

    // ---------- الكتابة (نفس دوال شاشات الماركات والقطع، والصلاحية بيتأكد منها الداتابيز) ----------
    async function cwcInsert(fn, col, value) {
        const { data, error } = await supabaseClient.rpc(fn, { p_user_id: currentUserId, p_payload: [{ [col]: value }] });
        if (error) throw new Error(error.message);
        if (!data || !data.success) throw new Error((data && data.message) || 'فشلت الإضافة');
        return data.message || 'تمت الإضافة';
    }

    function cwcSection() {
        const msg = cadmEl('div', { className: 'cadm-hint' });
        const say = (t, err) => { msg.textContent = t; msg.className = err ? 'cadm-msg err' : 'cadm-msg'; };

        async function add(kind, name) {
            const brand = kind === 'brand';
            const chk = brand ? cwcCheckBrand(name, cadm.brands) : cwcCheckPart(name, cadm.parts);
            if (!chk.ok) return say(chk.error, true);
            say('جاري الإضافة...');
            try {
                const res = brand
                    ? await cwcInsert('insert_brands_for_data_center', 'brand_names', name.trim())
                    : await cwcInsert('insert_spare_parts_for_data_center', 'spare_part_items', name.trim());
                await renderCompatAdminScreen();
                const box = document.getElementById('cadmBox');
                if (box) box.prepend(cadmEl('div', { className: 's3-note', textContent: res + ': ' + name.trim() }));
            } catch (e) {
                say('ما اتضافتش: ' + (e.message || e), true);
            }
        }

        // ماركات معروفة للنظام لسه مش مضافة: زرار واحد لكل ماركة
        const missingBrands = (typeof DATA_CENTER_BRANDS !== 'undefined' ? DATA_CENTER_BRANDS : [])
            .filter(b => !cadm.brands.some(x => x.slug === b.key));
        const quick = cadmEl('div', { className: 's3-chips' });
        missingBrands.forEach(b => quick.append(cadmEl('button', {
            type: 'button', className: 'cadm-btn pri', textContent: '+ ' + b.label, onclick: () => add('brand', b.label)
        })));

        const brandIn = cadmEl('input', { className: 'cadm-in', placeholder: 'ماركة تانية: شاومي - Xiaomi' });
        const partIn = cadmEl('input', { className: 'cadm-in', placeholder: 'قطعة جديدة: شاشة - Screen' });
        const row = (inp, label, kind) => cadmEl('div', { className: 'cadm-row' }, [inp,
            cadmEl('button', { type: 'button', className: 'cadm-btn', textContent: label, onclick: () => add(kind, inp.value) })]);

        const kids = [cadmEl('div', { className: 's3-sec-h' }, [cadmEl('b', { textContent: 'إضافة ماركة أو قطعة' })])];
        if (missingBrands.length) {
            kids.push(cadmEl('div', { className: 'cadm-hint', textContent: 'ماركات النظام يعرفها بس لسه مش مضافة (اضغط تضيفها):' }), quick);
        } else {
            kids.push(cadmEl('div', { className: 'cadm-hint', textContent: 'كل ماركات النظام المعروفة مضافة.' }));
        }
        kids.push(row(brandIn, 'ضيف ماركة', 'brand'), row(partIn, 'ضيف قطعة', 'part'), msg,
            cadmEl('div', { className: 'cadm-hint', textContent: 'الصلاحية بيتأكد منها الداتابيز. لو حسابك مش مسموحله هتظهر رسالة. ماركة أو قطعة جديدة بالكامل ممكن تحتاج جداول في الداتابيز (كلّمني قبلها).' }));
        const sec = cadmEl('div', { className: 's3-sec' }, kids);
        sec.style.marginTop = '12px';
        return sec;
    }

    const original = renderCompatAdminScreen;
    renderCompatAdminScreen = async function () {
        await original.apply(this, arguments);
        const extra = document.getElementById('cadmExtra');
        if (!extra || document.getElementById('cwcAdd')) return;
        const s = cwcSection();
        s.id = 'cwcAdd';
        extra.append(s);
    };
})();

// =====================================================================
// المرحلة 2: مزامنة تلقائية بعد الحفظ والاستيراد
// =====================================================================
// الفكرة: نقطة واحدة. بنلفّ cadmRpc، ولما يحصل حفظ مجموعة أو استيراد ناجح بنجمّع
// (ماركة × قطعة) المتأثرة وننتظر لحظة (عشان الحفظ المتكرر يتزامن مرة واحدة)، وبعدين:
//   1) نفحص جاهزية الماركة.
//   2) نعمل معاينة (قراءة بس). لو فيه تغييرات معلّقة على مجموعات *تانية* (غير اللي لسه محفوظها)
//      مش بنزامن لوحدنا، لأن المزامنة بتطبّق كل المعلّق على الماركة والقطعة. بنقولك وانت تقرر.
//   3) نشغّل compat_sync_run. فشلها ما بيلغيش الحفظ، وبيظهر السبب مع زرار "حاول تاني".
// إيقاف طارئ من الكونسول: localStorage.setItem('cwc_auto_sync','off')
(function () {
    'use strict';
    if (typeof cadmRpc !== 'function' || typeof supabaseClient === 'undefined') return;

    const SYNC_PARTS = ['screen', 'battery', 'internal_speaker', 'external_speaker', 'socket'];
    const PART_AR = { screen: 'شاشة', battery: 'بطارية', internal_speaker: 'سماعة داخلية', external_speaker: 'سماعة خارجية', socket: 'سوكت' };
    const api = { debounceMs: 700, ui: null };

    const enabled = () => { try { return localStorage.getItem('cwc_auto_sync') !== 'off'; } catch (e) { return true; } };
    const brandName = b => (typeof cadmBrandName === 'function' ? cadmBrandName(b) : b);
    const normModel = (m, b) => (typeof cadmNorm === 'function' ? cadmNorm(m, b) : String(m || '').toLowerCase().replace(/[\s\-_]+/g, ''));

    // نفس حساب شاشة المزامنة: كام تغيير معلّق في الصف ده
    const pendingCount = r => (r.action !== 'ok' ? 1 : 0) + (r.new_models || 0) + (r.to_write || 0) + (r.battery_writes || 0) + (r.to_clear || 0);

    // ---------- 1) تجميع (ماركة × قطعة) المتأثرة + أسماء المجموعات اللي لمسناها ----------
    function collect(fn, args, groupsAll, currentPart) {
        const out = new Map();
        const add = (brand, part, group) => {
            brand = String(brand || '').trim().toLowerCase();
            part = String(part || '').trim();
            if (!brand || !SYNC_PARTS.includes(part)) return;
            const k = brand + '|' + part;
            if (!out.has(k)) out.set(k, { brand, part, groups: new Set() });
            if (group) out.get(k).groups.add(group);
        };
        // مجموعات اتسحبت منها أجهزة بالنقل: بتبقى معلّقة مؤقتًا وده طبيعي مش "تغيير قديم"
        const moveSources = (brand, model, target) => {
            (groupsAll || []).forEach(g => {
                if (g.group === target) return;
                if ((g.members || []).some(m => m.brand === brand && normModel(m.model, brand) === normModel(model, brand))) add(brand, currentPart, g.group);
            });
        };

        if (fn === 'compat_admin_save_group') {
            const part = args.p_part;
            (args.p_members || []).forEach(m => {
                add(m.brand, part, args.p_group);
                if (args.p_old_group) add(m.brand, part, args.p_old_group);
                if (m.move && part === currentPart) moveSources(String(m.brand).toLowerCase(), m.model, args.p_group);
            });
            // ماركات الأعضاء القدام (ممكن اتشالوا من المجموعة)
            const old = args.p_old_group && (groupsAll || []).find(g => g.group === args.p_old_group);
            if (old) (old.members || []).forEach(m => { add(m.brand, part, args.p_old_group); add(m.brand, part, args.p_group); });
        } else if (fn === 'compat_admin_import') {
            (args.p_rows || []).forEach(r => {
                add(r.brand, r.part, r.group);
                if (r.move && r.part === currentPart) moveSources(String(r.brand).toLowerCase(), r.model, r.group);
            });
        }
        return out;
    }

    // ---------- 2) القرار لكل زوج (نقي، بيتجرب لوحده) ----------
    function decide(pair, previewRows, ready) {
        const rd = ready && ready[pair.brand];
        if (rd && !rd.ready) return { kind: 'notready', missing: rd.missing || [] };
        const others = (previewRows || []).filter(r => r.brand === pair.brand && r.part === pair.part
            && !pair.groups.has(r.group) && pendingCount(r) > 0);
        if (others.length) return { kind: 'backlog', others: others.length };
        return { kind: 'run' };
    }

    // ---------- الاتصال بالداتابيز (من غير نوافذ تنبيه، الرسائل بتتعرض في الشريط) ----------
    async function rpc(fn, args) {
        const { data, error } = await supabaseClient.rpc(fn, Object.assign({ p_user_id: currentUserId }, args || {}));
        if (error) throw new Error(error.message);
        if (typeof data === 'string' && /^\s*[\[{]/.test(data)) { try { return JSON.parse(data); } catch (e) {} }
        return data;
    }

    // ---------- الشريط ----------
    const status = new Map(); // key -> { key, label, state: wait|ok|err|hold, text, action }
    function renderBar() {
        const items = [...status.values()];
        let el = document.getElementById('cwcSyncBar');
        if (!items.length) { if (el) el.remove(); return; }
        if (!el) {
            el = document.createElement('div');
            el.id = 'cwcSyncBar';
            el.setAttribute('dir', 'rtl');
            el.style.cssText = 'position:fixed;left:12px;right:12px;bottom:12px;z-index:9999;max-width:520px;margin:0 auto;background:#111827;color:#fff;border-radius:14px;padding:10px 12px;font-size:13px;line-height:1.7;box-shadow:0 8px 24px rgba(0,0,0,.3)';
            document.body.appendChild(el);
        }
        el.textContent = '';
        const close = document.createElement('button');
        close.textContent = '×';
        close.style.cssText = 'float:left;background:none;border:0;color:#9ca3af;font-size:18px;cursor:pointer;line-height:1';
        close.onclick = () => { status.clear(); renderBar(); };
        el.appendChild(close);
        const color = { wait: '#9ca3af', ok: '#86efac', err: '#fca5a5', hold: '#fde68a' };
        const icon = { wait: '⏳', ok: '✔', err: '✖', hold: '⚠' };
        items.forEach(it => {
            const row = document.createElement('div');
            row.style.cssText = 'margin:4px 0;color:' + color[it.state];
            row.textContent = icon[it.state] + ' ' + it.label + ': ' + it.text;
            if (it.action) {
                const b = document.createElement('button');
                b.textContent = it.action.label;
                b.style.cssText = 'margin-inline-start:8px;background:#374151;color:#fff;border:0;border-radius:8px;padding:2px 10px;cursor:pointer;font-size:12px';
                b.onclick = it.action.run;
                row.appendChild(b);
            }
            el.appendChild(row);
        });
        clearTimeout(renderBar._t);
        if (items.every(i => i.state === 'ok')) renderBar._t = setTimeout(() => { status.clear(); renderBar(); }, 5000);
    }
    api.ui = { show: renderBar };
    const setItem = (job, state, text, action) => {
        status.set(job.key, { key: job.key, label: brandName(job.brand) + ' — ' + (PART_AR[job.part] || job.part), state, text, action });
        api.ui.show();
    };

    // ---------- 3) الطابور والتنفيذ ----------
    const queue = new Map();
    let timer = null, chain = Promise.resolve();

    function schedule(pairs) {
        pairs.forEach((p, k) => {
            const cur = queue.get(k) || { key: k, brand: p.brand, part: p.part, groups: new Set() };
            p.groups.forEach(g => cur.groups.add(g));
            queue.set(k, cur);
        });
        clearTimeout(timer);
        timer = setTimeout(() => { chain = chain.then(flush).catch(e => console.error('cwc flush', e)); }, api.debounceMs);
    }

    async function runSync(job) {
        setItem(job, 'wait', 'جاري المزامنة على الموقع...');
        try {
            await rpc('compat_sync_run', { p_brand: job.brand, p_part: job.part });
            setItem(job, 'ok', 'اتحفظت واتزامنت وظهرت على الموقع');
        } catch (e) {
            const benign = /مفيش مجموعات للماركة/.test(e.message);
            setItem(job, benign ? 'ok' : 'err',
                benign ? 'مفيش مجموعات للماركة دي في القطعة دي، مفيش حاجة تتزامن'
                       : 'المجموعة اتحفظت لكن المزامنة فشلت: ' + e.message,
                benign ? null : { label: 'حاول تاني', run: () => runSync(job) });
        }
    }

    async function flush() {
        const jobs = [...queue.values()];
        queue.clear();
        if (!jobs.length) return;
        jobs.forEach(j => setItem(j, 'wait', 'بنفحص قبل المزامنة...'));

        let rows = null, previewErr = null, ready = null;
        try { rows = (await rpc('compat_sync_preview')) || []; } catch (e) { previewErr = e.message; }
        try { ready = {}; ((await rpc('compat_brand_readiness')) || []).forEach(x => { ready[x.brand] = x; }); } catch (e) { ready = null; }

        for (const job of jobs) {
            if (previewErr) {
                setItem(job, 'hold', 'المجموعة اتحفظت. المزامنة اتأجلت لأن المعاينة فشلت (' + previewErr + ').',
                    { label: 'زامن من غير فحص', run: () => { if (confirm('هيزامن كل التغييرات المعلّقة لـ ' + brandName(job.brand) + ' — ' + (PART_AR[job.part] || job.part) + ' من غير معاينة. تكمّل؟')) runSync(job); } });
                continue;
            }
            const d = decide(job, rows, ready);
            if (d.kind === 'notready') {
                setItem(job, 'hold', 'المجموعة اتحفظت. الماركة مش جاهزة للمزامنة، ناقص: ' + (d.missing.join('، ') || 'غير محدد'));
            } else if (d.kind === 'backlog') {
                setItem(job, 'hold', 'المجموعة اتحفظت. فيه ' + d.others + ' مجموعة تانية عليها تغييرات قديمة لسه ما اتزامنتش، فمش هزامن لوحدي.',
                    { label: 'زامن الكل', run: () => { if (confirm('هيتطبّق كل التغييرات المعلّقة (' + d.others + ' مجموعة تانية + اللي لسه محفوظها) على ' + brandName(job.brand) + ' — ' + (PART_AR[job.part] || job.part) + '. تكمّل؟')) runSync(job); } });
            } else {
                await runSync(job);
            }
        }
    }

    // ---------- اللفّة حوالين cadmRpc (نقطة الاعتراض الوحيدة) ----------
    const originalRpc = cadmRpc;
    cadmRpc = async function (fn, args, where) {
        let pairs = null;
        if (enabled() && (fn === 'compat_admin_save_group' || fn === 'compat_admin_import')) {
            // نحسب قبل الاستدعاء لأن الشاشة بتعيد تحميل القايمة بعد الحفظ
            try {
                pairs = collect(fn, args || {}, (typeof cadm !== 'undefined' && cadm.groupsAll) || [],
                    (typeof cadm !== 'undefined' && cadm.partObj && cadm.partObj.key) || null);
            } catch (e) { console.error('cwc collect', e); }
        }
        const res = await originalRpc.apply(this, arguments);   // لو فشل الحفظ بيرمي، ومفيش مزامنة
        if (pairs && pairs.size) schedule(pairs);
        return res;
    };

    window.cwcSync = Object.assign(api, { collect, decide, pendingCount, flush, queue, status });
})();

// =====================================================================
// المرحلة 3: الشاشة الواحدة (أجهزة من غير مجموعة فوق، والمجموعات تحتها)
// =====================================================================
// بتستبدل شاشة جدول المجموعات للقطع الخمسة اللي ليها مجموعات. الشاشة القديمة (لصق Excel / المسودة)
// فضلت موجودة تحت "أدوات متقدمة". رجوع كامل للقديم: localStorage.setItem('cwc_old_table','1')
// كل الكتابة بتعدّي على cadmRpc، فالمزامنة التلقائية (المرحلة 2) بتشتغل لوحدها.
(function () {
    'use strict';
    if (typeof cadmTableScreen !== 'function' || typeof cadmShell !== 'function' || typeof cadmEl !== 'function') return;

    const GROUPABLE = ['screen', 'battery', 'internal_speaker', 'external_speaker', 'socket'];
    const MAX_CHIPS = 150;
    const kn = s => String(s || '').toLowerCase().replace(/[\s\-_]+/g, '');
    const mkey = (b, m) => b + '|' + kn(m);

    // ---------- منطق نقي (بيتجرب لوحده) ----------
    function filterGaps(rows, q, brand) {
        const n = kn(q);
        return (rows || []).filter(r => (!brand || r.brand === brand) && (!n || kn(r.model).includes(n)));
    }
    function filterGroups(groups, q) {
        const n = kn(q);
        if (!n) return groups || [];
        return (groups || []).filter(g => kn(g.group).includes(n) || (g.members || []).some(m => kn(m.model).includes(n)));
    }
    function autoName(first, count, taken) {
        const base = first + (count > 1 ? ' +' + (count - 1) : '');
        let name = base, i = 2;
        while (taken.has(name)) name = base + ' #' + (i++);
        return name;
    }
    // مجموعة جديدة من أجهزة معلّمة
    function planNew(o) {
        const sel = o.selected || [];
        if (!sel.length) return { ok: false, error: 'علّم أجهزة الأول' };
        const taken = new Set((o.groups || []).map(g => g.group));
        let name = String(o.name || '').trim();
        if (o.isBattery) {
            const codes = [...new Set(sel.map(r => kn(r.battery_code)).filter(Boolean))];
            if (codes.length > 1) return { ok: false, error: 'الأجهزة المحددة أكوادها مختلفة. علّم أجهزة بنفس الكود.' };
            if (!name) name = (sel.find(r => r.battery_code) || {}).battery_code || '';
            if (!name) return { ok: false, error: 'اكتب كود البطارية في خانة الاسم' };
        } else if (!name) {
            name = autoName(sel[0].model, sel.length, taken);
        }
        if (taken.has(name)) return { ok: false, error: 'فيه مجموعة بنفس الاسم "' + name + '". استخدم "ضيف لمجموعة" لو عايز تضيف عليها.' };
        return { ok: true, name, old: null, members: sel.map(r => ({ brand: r.brand, model: r.model })) };
    }
    // إضافة أجهزة معلّمة لمجموعة موجودة
    function planAdd(o) {
        const sel = o.selected || [];
        if (!sel.length) return { ok: false, error: 'علّم أجهزة الأول' };
        if (!o.group) return { ok: false, error: 'اختار المجموعة الأول' };
        const seen = new Set(), members = [];
        (o.group.members || []).concat(sel).forEach(m => {
            const k = mkey(m.brand, m.model);
            if (seen.has(k)) return;
            seen.add(k);
            members.push({ brand: m.brand, model: m.model });
        });
        return { ok: true, name: o.group.group, old: o.group.group, members };
    }
    // تعديل مجموعة: شيل أجهزة و/أو غيّر الاسم
    function planEdit(o) {
        const g = o.group, removed = o.removed || new Set();
        const keep = (g.members || []).filter(m => !removed.has(mkey(m.brand, m.model)));
        const name = String(o.newName == null ? g.group : o.newName).trim();
        if (!keep.length) return { ok: false, error: 'المجموعة لازم يفضل فيها جهاز واحد. لو مش عايزها استخدم "مسح".' };
        if (!name) return { ok: false, error: 'اسم المجموعة فاضي' };
        if (name !== g.group && (o.groups || []).some(x => x.group === name)) return { ok: false, error: 'فيه مجموعة بنفس الاسم "' + name + '"' };
        const changed = keep.length !== (g.members || []).length || name !== g.group;
        return { ok: true, changed, name, old: g.group, members: keep.map(m => ({ brand: m.brand, model: m.model })) };
    }
    window.cwcWb = { filterGaps, filterGroups, planNew, planAdd, planEdit, autoName };

    // ---------- الشاشة ----------
    async function workbench() {
        const fam = cadm.fam, part = cadm.partObj;
        const isBattery = part.key === 'battery';
        const multi = fam.brands.length > 1;
        const box = cadmShell('cadmPartsScreen()', escapeHtmlValue(fam.name) + ' <span style="color:var(--s3-t)">(' + escapeHtmlValue(part.name) + ')</span>');

        let gaps = [], famGroups = [], allGroups = [];
        const picked = new Map();          // mkey -> صف الجهاز
        const chipEls = new Map();         // mkey -> عنصر الجهاز الظاهر حاليًا
        let gapQ = '', gapBrand = '', grpQ = '', editing = null, removed = new Set(), bdec = {}, pendingPlan = null;

        const msg = cadmEl('div'); msg.style.display = 'none';
        const show = (t, err) => { msg.textContent = t; msg.className = 'cadm-msg' + (err ? ' err' : ''); msg.style.display = t ? '' : 'none'; };
        const conflictHost = cadmEl('div');

        // ----- أدوات متقدمة -----
        const adv = cadmEl('div', { className: 'cadm-row' });
        adv.style.display = 'none';
        const advBtn = (label, fn) => cadmEl('button', { type: 'button', className: 'cadm-btn', textContent: label, onclick: fn });
        adv.append(
            advBtn('لصق Excel / مسودة (الشاشة القديمة)', () => cadmTableScreenOriginal()),
            advBtn('مزامنة ومعاينة وتراجع', () => cadmSyncScreen()),
            advBtn('مراجعة المجموعات', () => cadmReviewScreen()),
            advBtn('تغطية البيانات', () => cadmCoverageScreen()),
            advBtn('موديلات ناقصة من الموقع', () => cadmMissingScreen())
        );
        const advToggle = cadmEl('button', { type: 'button', className: 'cadm-btn', textContent: 'أدوات متقدمة',
            onclick: () => { adv.style.display = adv.style.display === 'none' ? '' : 'none'; } });

        // ----- القسم العلوي: أجهزة من غير مجموعة -----
        const gapTitle = cadmEl('b', { textContent: 'أجهزة من غير مجموعة' });
        const gapCount = cadmEl('span', { className: 's3-count', textContent: '0' });
        const gapSearch = cadmEl('input', { className: 'cadm-in', placeholder: 'ابحث باسم الجهاز' });
        gapSearch.style.width = '100%';
        const brandBar = cadmEl('div', { className: 's3-chips' });
        const chipsHost = cadmEl('div', { className: 's3-chips' });
        const pickInfo = cadmEl('div', { className: 'cadm-hint' });

        const nameIn = cadmEl('input', { className: 'cadm-in', placeholder: isBattery ? 'كود البطارية' : 'اسم المجموعة (لو فاضي بيتولّد لوحده)' });
        const newBtn = cadmEl('button', { type: 'button', className: 'cadm-btn pri', textContent: 'مجموعة جديدة من المحدد' });
        const addSel = cadmEl('select', { className: 'cadm-in' });
        const addBtn = cadmEl('button', { type: 'button', className: 'cadm-btn', textContent: 'ضيف لمجموعة' });
        const selAllBtn = cadmEl('button', { type: 'button', className: 'cadm-btn', textContent: 'تحديد الظاهر' });
        const clrBtn = cadmEl('button', { type: 'button', className: 'cadm-btn', textContent: 'إلغاء التحديد' });
        const actions = cadmEl('div', { className: 'cadm-row' }, [selAllBtn, clrBtn, nameIn, newBtn, addSel, addBtn]);
        actions.style.margin = '10px 0';

        const gapSec = cadmEl('div', { className: 's3-sec' }, [
            cadmEl('div', { className: 's3-sec-h' }, [gapTitle, gapCount]),
            gapSearch, brandBar, chipsHost, pickInfo, actions, conflictHost
        ]);

        // ----- القسم السفلي: المجموعات الموجودة -----
        const grpCount = cadmEl('span', { className: 's3-count', textContent: '0' });
        const grpSearch = cadmEl('input', { className: 'cadm-in', placeholder: 'ابحث باسم المجموعة أو الموديل' });
        grpSearch.style.width = '100%';
        const grpHost = cadmEl('div', { className: 'cadm-tbl' });
        const grpSec = cadmEl('div', { className: 's3-sec' }, [
            cadmEl('div', { className: 's3-sec-h' }, [cadmEl('b', { textContent: 'المجموعات الموجودة' }), grpCount]),
            grpSearch, grpHost
        ]);

        box.innerHTML = '';
        box.append(cadmEl('div', { className: 'cadm-row' }, [advToggle]), adv, msg, gapSec, grpSec);

        // ----- رسم -----
        function drawGaps() {
            const visible = filterGaps(gaps, gapQ, gapBrand);
            gapCount.textContent = String(gaps.length);

            brandBar.innerHTML = '';
            if (multi) {
                [['', 'الكل']].concat(fam.brands.map(b => [b.slug, b.name])).forEach(([slug, label]) => {
                    brandBar.append(cadmEl('button', { type: 'button', className: 'cadm-btn' + (gapBrand === slug ? ' pri' : ''),
                        textContent: label, onclick: () => { gapBrand = slug; drawGaps(); } }));
                });
            }
            chipsHost.innerHTML = '';
            chipEls.clear();
            visible.slice(0, MAX_CHIPS).forEach(r => {
                const k = mkey(r.brand, r.model);
                const chip = cadmEl('span', { className: 's3-chip', textContent: r.model
                    + (multi ? ' · ' + (typeof cadmBrandName === 'function' ? cadmBrandName(r.brand) : r.brand) : '')
                    + (isBattery && r.battery_code ? ' · ' + r.battery_code : '') });
                chip.style.cursor = 'pointer';
                // التعليم بيغيّر الجهاز ده بس من غير ما القايمة تتعاد (عشان ما تومضش ولا السكرول يتحرك)
                chip.addEventListener('click', () => { if (picked.has(k)) picked.delete(k); else picked.set(k, r); paintPick(); });
                chipEls.set(k, chip);
                chipsHost.append(chip);
            });
            if (!gaps.length) chipsHost.append(cadmEl('div', { className: 's3-note', textContent: 'كل الأجهزة ليها مجموعة' }));
            else if (!visible.length) chipsHost.append(cadmEl('div', { className: 's3-note', textContent: 'مفيش نتيجة للبحث' }));
            if (visible.length > MAX_CHIPS) chipsHost.append(cadmEl('span', { className: 'cadm-hint', textContent: '... و' + (visible.length - MAX_CHIPS) + ' كمان. ضيّق البحث تلاقيهم.' }));
            paintPick();
        }
        // تحديث التعليم والعداد والأزرار في مكانهم من غير إعادة رسم
        function paintPick() {
            chipEls.forEach((chip, k) => { chip.style.outline = picked.has(k) ? '2px solid #84cc16' : ''; });
            pickInfo.textContent = picked.size ? 'محدد: ' + picked.size : '';
            newBtn.disabled = addBtn.disabled = !picked.size;
        }
        function drawAddSelect() {
            addSel.innerHTML = '';
            addSel.append(cadmEl('option', { value: '', textContent: 'اختار مجموعة...' }));
            famGroups.forEach(g => addSel.append(cadmEl('option', { value: g.group, textContent: g.group })));
        }
        function drawGroups() {
            const list = filterGroups(famGroups, grpQ);
            grpCount.textContent = String(famGroups.length);
            grpHost.innerHTML = '';
            if (!list.length) grpHost.append(cadmEl('div', { className: 's3-note', textContent: famGroups.length ? 'مفيش نتيجة للبحث' : 'مفيش مجموعات للقطعة دي لسه' }));
            list.forEach(g => grpHost.append(editing === g.group ? editRow(g) : viewRow(g)));
        }
        function viewRow(g) {
            const names = g.members.map(m => m.model);
            const txt = names.slice(0, 8).join(' / ') + (names.length > 8 ? ' ... (+' + (names.length - 8) + ')' : '');
            const del = cadmEl('button', { type: 'button', className: 'cadm-btn del', textContent: 'مسح' });
            del.addEventListener('click', async () => {
                if (!confirm('مسح مجموعة "' + g.group + '" (' + names.length + ' جهاز)؟\nالأجهزة هترجع في قايمة "من غير مجموعة".')) return;
                try {
                    await cadmRpc('compat_admin_delete_group', { p_part: part.key, p_group: g.group }, 'مسح المجموعة');
                    show('تم مسح: ' + g.group);
                    await reload();
                } catch (e) {}
            });
            return cadmEl('div', { className: 'cadm-tr' }, [
                cadmEl('div', { className: 'cadm-models', textContent: txt }),
                cadmEl('div', { className: 'cadm-name', textContent: g.group + ' (' + names.length + ')' }),
                cadmEl('div', { className: 'acts' }, [cadmEl('button', { type: 'button', className: 'cadm-btn', textContent: 'تعديل',
                    onclick: () => { editing = g.group; removed = new Set(); drawGroups(); } }), del])
            ]);
        }
        function editRow(g) {
            const nm = cadmEl('input', { className: 'cadm-in', value: g.group });
            const chips = cadmEl('div', { className: 's3-chips' });
            const paint = () => {
                chips.innerHTML = '';
                g.members.forEach(m => {
                    const gone = removed.has(mkey(m.brand, m.model));
                    const c = cadmEl('span', { className: 's3-chip', textContent: (gone ? '✖ ' : '') + m.model });
                    c.style.cursor = 'pointer';
                    if (gone) { c.style.textDecoration = 'line-through'; c.style.opacity = '.5'; }
                    c.title = gone ? 'اضغط ترجّعه' : 'اضغط تشيله من المجموعة';
                    c.addEventListener('click', () => { const k = mkey(m.brand, m.model); if (removed.has(k)) removed.delete(k); else removed.add(k); paint(); });
                    chips.append(c);
                });
            };
            paint();
            const save = cadmEl('button', { type: 'button', className: 'cadm-btn pri', textContent: 'حفظ' });
            save.addEventListener('click', () => {
                const p = planEdit({ group: g, removed, newName: nm.value, groups: famGroups });
                if (!p.ok) return show(p.error, true);
                if (!p.changed) { editing = null; return drawGroups(); }
                commit(p);
            });
            const cancel = cadmEl('button', { type: 'button', className: 'cadm-btn', textContent: 'إلغاء', onclick: () => { editing = null; drawGroups(); } });
            return cadmEl('div', { className: 'cadm-tr' }, [
                cadmEl('div', {}, [chips, cadmEl('div', { className: 'cadm-hint', textContent: 'اضغط على جهاز يتشال من المجموعة. لإضافة أجهزة جديدة علّمها من فوق واختار "ضيف لمجموعة".' })]),
                nm, cadmEl('div', { className: 'acts' }, [save, cancel])
            ]);
        }

        // ----- التنفيذ: فحص تعارض كود البطارية، وبعدين حفظ -----
        async function commit(plan) {
            show(''); conflictHost.innerHTML = '';
            let members = plan.members.map(m => Object.assign({}, m));
            if (isBattery) {
                let cf = [];
                try { cf = await cadmBatteryCheck(members.map(m => ({ group: plan.name, brand: m.brand, model: m.model }))); } catch (e) { return; }
                if (cf.length) {
                    if (!cf.every(c => bdec[cadmCfKey(c.brand, c.model, c.group)])) {
                        pendingPlan = plan;
                        show('فيه تعارض في كود البطارية. اختار لكل جهاز وبعدها اضغط "تأكيد وحفظ":', true);
                        conflictHost.append(cadmBatteryPanel(cf, bdec, () => {}, () => commit(pendingPlan)));
                        return;
                    }
                    members = members.filter(m => bdec[cadmCfKey(m.brand, m.model, plan.name)] !== 'delete');
                    members.forEach(m => { const d = bdec[cadmCfKey(m.brand, m.model, plan.name)]; if (d === 'approve' || d === 'exception') m.code = d; });
                    if (!members.length) return show('كل الأجهزة اتشالت من المجموعة. امسح المجموعة لو مش عايزها.', true);
                }
            }
            try {
                const res = await cadmRpc('compat_admin_save_group', { p_part: part.key, p_group: plan.name, p_members: members, p_old_group: plan.old }, 'حفظ المجموعة');
                picked.clear(); nameIn.value = ''; bdec = {}; pendingPlan = null; editing = null;
                await reload();
                show(String(res || 'تم الحفظ'));
            } catch (e) { /* cadmRpc بيعرض السبب */ }
        }

        newBtn.addEventListener('click', () => {
            const p = planNew({ selected: [...picked.values()], name: nameIn.value, groups: allGroups, isBattery });
            if (!p.ok) return show(p.error, true);
            commit(p);
        });
        addBtn.addEventListener('click', () => {
            const g = famGroups.find(x => x.group === addSel.value);
            const p = planAdd({ selected: [...picked.values()], group: g });
            if (!p.ok) return show(p.error, true);
            commit(p);
        });
        selAllBtn.addEventListener('click', () => { filterGaps(gaps, gapQ, gapBrand).slice(0, MAX_CHIPS).forEach(r => picked.set(mkey(r.brand, r.model), r)); paintPick(); });
        clrBtn.addEventListener('click', () => { picked.clear(); paintPick(); });
        gapSearch.addEventListener('input', () => { gapQ = gapSearch.value; drawGaps(); });
        grpSearch.addEventListener('input', () => { grpQ = grpSearch.value; drawGroups(); });

        async function reload() {
            try {
                const [groups, ...lists] = await Promise.all([
                    cadmRpc('compat_admin_list', { p_part: part.key }, 'جلب المجموعات'),
                    ...fam.brands.map(b => cadmRpc('compat_admin_gaps', { p_brand: b.slug, p_kind: part.key }, 'جلب الأجهزة الناقصة')
                        .then(rows => (rows || []).map(r => ({ brand: b.slug, model: r.model, battery_code: r.battery_code || '' }))))
                ]);
                allGroups = groups || [];
                cadm.groupsAll = allGroups;      // المزامنة التلقائية بتقرا منها
                famGroups = allGroups.filter(g => g.members.some(m => fam.slugs.includes(m.brand)));
                gaps = [].concat(...lists);
                picked.forEach((r, k) => { if (!gaps.some(x => mkey(x.brand, x.model) === k)) picked.delete(k); });
            } catch (e) { return show(e.message || 'حدث خطأ', true); }
            drawAddSelect(); drawGaps(); drawGroups();
        }
        await reload();
    }

    const cadmTableScreenOriginal = cadmTableScreen;
    cadmTableScreen = function () {
        let old = false;
        try { old = localStorage.getItem('cwc_old_table') === '1'; } catch (e) {}
        const part = typeof cadm !== 'undefined' && cadm.partObj;
        if (old || !part || !GROUPABLE.includes(part.key) || !cadm.fam) return cadmTableScreenOriginal.apply(this, arguments);
        return workbench();
    };
})();

// =====================================================================
// المرحلة 4: ترتيب الأزرار
// =====================================================================
// 1) الشيتين القدام (التوافقات / مجموعات التوافقات) بيختفوا من مركز البيانات (إخفاء من الواجهة بس، مفيش مسح).
//    بيفضلوا ظاهرين تحت "أدوات متقدمة" مع تحذير. لإظهارهم تاني في مركز البيانات:
//    localStorage.setItem('cwc_show_old_sheets','1')
// 2) شاشة "جداول مجموعات التوافقات": العائلات فوق، وكل الباقي (مزامنة، مراجعة، تغطية، مفاتيح، إضافة ماركة)
//    متلمّ تحت زرار "أدوات متقدمة" مقفول.
// 3) زرار التراجع في شاشة المزامنة بيتوضّح إنه لآخر ماركة وقطعة بس.
(function () {
    'use strict';
    const lsOn = k => { try { return localStorage.getItem(k) === '1'; } catch (e) { return false; } };

    // ---------- 1) إخفاء الشيتين من مركز البيانات ----------
    const OLD_SHEETS = ['التوافقات', 'مجموعات التوافقات'];
    function hideOldSheets() {
        if (lsOn('cwc_show_old_sheets')) return;
        const c = document.getElementById('dataCenterContainer');
        if (!c) return;
        Array.from(c.children).forEach(el => {
            const s = el.querySelector && el.querySelector('span.font-bold');
            if (s && OLD_SHEETS.includes(s.textContent.trim())) el.remove();
        });
    }
    window.cwcHideOldSheets = hideOldSheets;
    if (typeof fetchAndDisplayDataCenterMenu === 'function') {
        const origMenu = fetchAndDisplayDataCenterMenu;
        fetchAndDisplayDataCenterMenu = async function () {
            const r = await origMenu.apply(this, arguments);
            hideOldSheets();
            return r;
        };
    }

    // ---------- 2) "أدوات متقدمة" في شاشة جداول مجموعات التوافقات ----------
    if (typeof renderCompatAdminScreen === 'function' && typeof cadmEl === 'function') {
        const origScreen = renderCompatAdminScreen;
        renderCompatAdminScreen = async function () {
            await origScreen.apply(this, arguments);
            const extra = document.getElementById('cadmExtra');
            if (!extra || document.getElementById('cwcAdv')) return;

            const wrap = cadmEl('div');
            wrap.id = 'cwcAdv';
            wrap.style.display = 'none';
            Array.from(extra.children).forEach(k => wrap.appendChild(k));

            // الشيتين القدام: متاحين بس لازم تدوس وانت عارف إنهم خطر
            if (typeof renderCompatBrandsScreen === 'function' && typeof renderCompatGroupsBrandsScreen === 'function') {
                const warn = cadmEl('div', { className: 'cadm-msg err', textContent: 'الشيتين دول بيعدّلوا الجداول القديمة مباشرة، وغلطة فيهم ممكن تمسح أسعار تجار. استخدمهم للضرورة بس.' });
                warn.style.marginTop = '12px';
                const go = (label, fn) => cadmEl('button', { type: 'button', className: 'cadm-btn del', textContent: label,
                    onclick: () => { if (confirm('ده الشيت القديم المباشر على الجداول. متأكد إنك عايز تفتحه؟')) fn(); } });
                wrap.append(warn, cadmEl('div', { className: 'cadm-row' }, [
                    go('شيت التوافقات (قديم)', () => renderCompatBrandsScreen()),
                    go('شيت مجموعات التوافقات (قديم)', () => renderCompatGroupsBrandsScreen())
                ]));
            }

            const toggle = cadmEl('button', { type: 'button', className: 'cadm-btn', textContent: 'أدوات متقدمة ▾' });
            toggle.style.cssText = 'width:100%;margin-top:14px';
            toggle.addEventListener('click', () => {
                const open = wrap.style.display === 'none';
                wrap.style.display = open ? '' : 'none';
                toggle.textContent = open ? 'أدوات متقدمة ▴' : 'أدوات متقدمة ▾';
            });
            extra.append(toggle, wrap);
        };
    }

    // ---------- 3) توضيح زرار التراجع ----------
    if (typeof cadmSyncScreen === 'function') {
        const origSync = cadmSyncScreen;
        cadmSyncScreen = async function () {
            const r = await origSync.apply(this, arguments);
            const box = document.getElementById('cadmBox');
            if (box && typeof MutationObserver === 'function') {
                const relabel = () => box.querySelectorAll('button').forEach(b => {
                    if (b.textContent === 'تراجع عن آخر مزامنة') {
                        b.textContent = 'تراجع عن آخر مزامنة (ماركة وقطعة واحدة بس)';
                        b.title = 'لو حفظت مجموعة فيها أكتر من ماركة، كل ماركة بتتزامن لوحدها، فالتراجع الواحد بيرجّع ماركة واحدة. اضغطه أكتر من مرة لو محتاج.';
                    }
                });
                relabel();
                const mo = new MutationObserver(() => { if (!document.body.contains(box)) mo.disconnect(); else relabel(); });
                mo.observe(box, { childList: true, subtree: true });
            }
            return r;
        };
    }
})();
