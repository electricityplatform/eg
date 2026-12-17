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
