// مجموعات الإنترنت (16) - بتتحمّل بعد 15-compat-workbench.js
// شاشة مراجعة اقتراحات التوافق اللي بتيجي من النت: ماركة ← سلسلة ← اقتراح.
// الاقتراحات مسودات في جدول compat_net_suggestions، ومفيش حاجة بتظهر للزبائن غير بعد "نشر" + تأكيد المعاينة.
// للتراجع عن الملف كله: امسح سطر <script> بتاعه من index.html.
(function () {
    'use strict';
    if (typeof renderCompatAdminScreen !== 'function' || typeof cadmEl !== 'function' || typeof cadmShell !== 'function') return;

    const PART = 'screen';   // الشاشة بس في النسخة دي
    const NET_BRANDS = ['apple', 'samsung', 'xiaomi', 'redmi', 'infinix', 'oppo', 'realme', 'huawei', 'vivo', 'honor', 'htc', 'nokia', 'techno', 'itel'];
    const CONF = { high: ['ثقة عالية', 'cv-hi'], medium: ['ثقة متوسطة', 'cv-mid'], low: ['ثقة منخفضة', 'cv-lo'] };
    const STAT = { suggested: 'مقترح', approved: 'معتمد', rejected: 'مرفوض', published: 'منشور' };
    const NOSERIES = 'بدون سلسلة';
    const PAGE_MAX = 100;

    const st = { brand: null, series: null, status: 'suggested', summary: [], rows: [], msg: '', err: false, sync: null, editId: null };
    let box = null, msgEl = null, progEl = null, running = false, stopFlag = false;

    function injectStyle() {
        if (document.getElementById('net-style')) return;
        const s = document.createElement('style');
        s.id = 'net-style';
        s.textContent =
            '.net-card{border:1px solid var(--s3-line);border-radius:18px;background:var(--s3-card);padding:12px;margin-top:10px}' +
            '.net-top{display:flex;gap:8px;flex-wrap:wrap;align-items:center;justify-content:space-between}' +
            '.net-name{font-weight:800;font-size:.9rem;color:var(--s3-ink);word-break:break-word}' +
            '.net-tag{display:inline-block;padding:3px 10px;border-radius:999px;font-size:.72rem;font-weight:800}' +
            '.net-tgt{background:var(--s3-soft);color:var(--s3-ink)}' +
            '.net-chip{display:inline-flex;align-items:center;gap:6px;padding:4px 10px;border-radius:999px;background:var(--s3-soft);color:var(--s3-ink);font-size:.76rem;font-weight:700}' +
            '.net-chip button{border:0;background:transparent;cursor:pointer;color:var(--s3-red);font-weight:900;padding:0 2px;font-size:.9rem}' +
            '.net-src a{font-size:.74rem;color:var(--s3-sub);text-decoration:underline;margin-inline-end:10px}' +
            '.net-gap{margin-top:8px}' +
            '.cadm-btn.ok{background:var(--s3-g);color:#0E1317;border-color:transparent}' +
            '.cadm-btn[disabled]{opacity:.5;cursor:not-allowed}';
        (document.head || document.documentElement).appendChild(s);
    }

    const bname = slug => (typeof cadmBrandName === 'function' ? cadmBrandName(slug) : slug);

    async function rpc(fn, args) {
        const { data, error } = await supabaseClient.rpc(fn, Object.assign({ p_user_id: currentUserId }, args || {}));
        if (error) throw new Error(error.message);
        if (typeof data === 'string' && /^\s*[\[{]/.test(data)) { try { return JSON.parse(data); } catch (e) { /* نص عادي */ } }
        return data;
    }
    const friendly = e => /Could not find the function|does not exist|schema cache/i.test(e.message)
        ? 'المرحلة 1 (ملف phase1-staging.sql) لسه متطبقتش على قاعدة البيانات.' : e.message;

    async function reload() {
        st.summary = (await rpc('compat_net_summary')) || [];
        st.rows = st.brand ? ((await rpc('compat_net_list', { p_brand: st.brand, p_part: PART })) || []) : [];
    }
    const sumRows = brand => st.summary.filter(r => r.part === PART && (!brand || r.brand === brand));
    const count = (rows, status, conf) => rows.filter(r => r.status === status && (!conf || r.confidence === conf)).reduce((n, r) => n + r.n, 0);
    const seriesName = r => r.series || NOSERIES;

    function say(text, isErr) {
        st.msg = text || ''; st.err = !!isErr;
        if (msgEl) { msgEl.textContent = st.msg; msgEl.className = 'cadm-msg' + (st.err ? ' err' : ''); msgEl.style.display = st.msg ? '' : 'none'; }
    }
    const btn = (label, onclick, cls) => cadmEl('button', { type: 'button', className: 'cadm-btn' + (cls ? ' ' + cls : ''), textContent: label, onclick });
    const row = (title, sub, onclick) => {
        const r = cadmEl('div', { className: 's3-row', role: 'button', tabIndex: 0 }, [
            cadmEl('div', { className: 's3-rt' }, [cadmEl('b', { textContent: title }), cadmEl('small', { textContent: sub })])]);
        r.style.marginTop = '8px';
        r.addEventListener('click', onclick);
        return r;
    };

    // ---------- تنقّل ----------
    async function go(brand, series, status) {
        st.brand = brand; st.series = series; st.status = status || 'suggested'; st.editId = null;
        try { await reload(); } catch (e) { say(friendly(e), true); }
        draw();
    }
    function crumbs() {
        const c = cadmEl('div', { className: 's3-chips' });
        c.append(btn('الماركات', () => go(null, null), st.brand ? '' : 'pri'));
        if (st.brand) c.append(btn(bname(st.brand), () => go(st.brand, null), st.series ? '' : 'pri'));
        if (st.series) c.append(btn(st.series, () => {}, 'pri'));
        return c;
    }
    function draw() {
        if (!box) return;
        box.innerHTML = '';
        box.append(crumbs());
        msgEl = cadmEl('div'); msgEl.style.marginTop = '10px';
        box.append(msgEl); say(st.msg, st.err);
        if (!st.brand) drawBrands(); else if (!st.series) drawBrand(); else drawSeries();
    }

    // ---------- المستوى 1: الماركات ----------
    function drawBrands() {
        const hint = cadmEl('div', { className: 'cadm-hint', textContent: 'الاقتراحات دي مسودات بس. مفيش حاجة بتظهر للزبائن إلا بعد ما تدوس "نشر" وتأكد المعاينة.' });
        hint.style.margin = '10px 0 4px';
        box.append(hint);
        const known = (typeof cadm !== 'undefined' && cadm.brands && cadm.brands.length) ? new Set(cadm.brands.map(b => b.slug)) : null;
        NET_BRANDS.filter(b => !known || known.has(b)).forEach(b => {
            const rs = sumRows(b), parts = [];
            [['suggested', 'مقترح'], ['approved', 'معتمد'], ['published', 'منشور']].forEach(p => { const n = count(rs, p[0]); if (n) parts.push(p[1] + ' ' + n); });
            box.append(row(bname(b), parts.length ? parts.join(' · ') : 'لسه مفيش اقتراحات', () => go(b, null)));
        });
    }

    // ---------- المستوى 2: الماركة ----------
    function drawBrand() {
        const rs = sumRows(st.brand);
        const nSug = count(rs, 'suggested'), nHigh = count(rs, 'suggested', 'high'), nAppr = count(rs, 'approved');

        const sugBtn = btn('اقترح من النت', runSuggest, 'pri');
        const stopBtn = btn('وقّف', () => { stopFlag = true; stopBtn.disabled = true; });
        stopBtn.style.display = running ? '' : 'none';
        sugBtn.disabled = running;
        const hiBtn = btn('اعتمد كل العالي (' + nHigh + ')', () => approveHigh(null));
        hiBtn.disabled = !nHigh || running;
        const pubBtn = btn('نشر المعتمد (' + nAppr + ')', publish, 'ok');
        pubBtn.disabled = !nAppr || running;
        const bar = cadmEl('div', { className: 'cadm-row' }, [sugBtn, stopBtn, hiBtn, pubBtn]);
        bar.style.marginTop = '12px';
        box.append(bar);

        progEl = cadmEl('div', { className: 'cadm-hint' }); progEl.style.marginTop = '8px';
        box.append(progEl);

        if (st.sync) box.append(syncPanel());

        const hd = cadmEl('div', { className: 's3-hd' }, [cadmEl('h3', { textContent: 'السلاسل (' + nSug + ' اقتراح مفتوح)' })]);
        box.append(hd);
        const bySeries = new Map();
        rs.forEach(r => { const k = seriesName(r); (bySeries.get(k) || bySeries.set(k, []).get(k)).push(r); });
        if (!bySeries.size) {
            box.append(cadmEl('div', { className: 'cadm-hint', textContent: 'لسه مفيش اقتراحات للماركة دي. دوس "اقترح من النت" عشان نبدأ.' }));
        }
        [...bySeries.entries()].sort((a, b) => a[0].localeCompare(b[0], 'en', { numeric: true })).forEach(e => {
            const parts = [];
            [['suggested', 'مقترح'], ['approved', 'معتمد'], ['rejected', 'مرفوض'], ['published', 'منشور']].forEach(p => { const n = count(e[1], p[0]); if (n) parts.push(p[1] + ' ' + n); });
            box.append(row(e[0], parts.join(' · '), () => go(st.brand, e[0], count(e[1], 'suggested') ? 'suggested' : (count(e[1], 'approved') ? 'approved' : 'suggested'))));
        });
    }

    // ---------- المستوى 3: السلسلة ----------
    function drawSeries() {
        const inSeries = st.rows.filter(r => seriesName(r) === st.series);
        const tabs = cadmEl('div', { className: 's3-chips' }); tabs.style.marginTop = '10px';
        Object.keys(STAT).forEach(k => {
            const n = inSeries.filter(r => r.status === k).length;
            tabs.append(btn(STAT[k] + ' (' + n + ')', () => { st.status = k; st.editId = null; draw(); }, st.status === k ? 'pri' : ''));
        });
        box.append(tabs);

        if (st.status === 'suggested') {
            const nHigh = inSeries.filter(r => r.status === 'suggested' && r.confidence === 'high').length;
            const hi = btn('اعتمد كل العالي في السلسلة (' + nHigh + ')', () => approveHigh(st.series));
            hi.disabled = !nHigh; hi.style.marginTop = '10px';
            box.append(hi);
        }
        const list = inSeries.filter(r => r.status === st.status);
        if (!list.length) box.append(cadmEl('div', { className: 'cadm-hint', textContent: 'مفيش حاجة هنا.' }));
        list.slice(0, PAGE_MAX).forEach(r => box.append(card(r)));
        if (list.length > PAGE_MAX) box.append(cadmEl('div', { className: 'cadm-hint', textContent: 'ظاهر أول ' + PAGE_MAX + ' من ' + list.length + '. اعتمد/ارفض وهتظهر الباقي.' }));
    }

    function card(r) {
        const c = cadmEl('div', { className: 'net-card' });
        const cf = CONF[r.confidence] || CONF.low;
        const top = cadmEl('div', { className: 'net-top' }, [
            cadmEl('span', { className: 'net-name', textContent: r.group, dir: 'auto' }),
            cadmEl('span', { className: 'net-tag ' + cf[1], textContent: cf[0] })]);
        c.append(top);
        if (r.target_group) c.append(cadmEl('span', { className: 'net-tag net-tgt net-gap', textContent: 'إضافة لمجموعة موجودة: ' + r.target_group, dir: 'auto' }));

        if (st.editId === r.id) { c.append(editor(r)); return c; }

        const chips = cadmEl('div', { className: 's3-chips net-gap' });
        (r.members || []).forEach(m => chips.append(cadmEl('span', { className: 'net-chip', textContent: m.model, dir: 'auto' })));
        c.append(chips);

        const srcs = (r.sources || []).filter(s => s && /^https?:\/\//i.test(s.url || '')).slice(0, 4);
        if (srcs.length) {
            const box2 = cadmEl('div', { className: 'net-src net-gap' });
            srcs.forEach(s => {
                let host = s.url; try { host = new URL(s.url).hostname.replace(/^www\./, ''); } catch (e) { /* خليه كما هو */ }
                box2.append(cadmEl('a', { href: s.url, target: '_blank', rel: 'noopener noreferrer', textContent: host }));
            });
            c.append(box2);
        }
        if (r.note) c.append(cadmEl('div', { className: 'cadm-hint net-gap', textContent: r.note }));
        if (r.error) { const e = cadmEl('div', { className: 'cadm-msg err net-gap', textContent: 'فشل النشر: ' + r.error }); c.append(e); }

        const acts = cadmEl('div', { className: 'cadm-row net-gap' });
        if (r.status === 'suggested') acts.append(btn('✓ اعتمد', () => setStatus([r.id], 'approved'), 'ok'), btn('✗ ارفض', () => setStatus([r.id], 'rejected')));
        if (r.status === 'approved') acts.append(btn('↩ رجّعه مقترح', () => setStatus([r.id], 'suggested')), btn('✗ ارفض', () => setStatus([r.id], 'rejected')));
        if (r.status === 'rejected') acts.append(btn('↩ رجّعه مقترح', () => setStatus([r.id], 'suggested')));
        if (r.status !== 'published') acts.append(btn('تعديل', () => { st.editId = r.id; draw(); }));
        c.append(acts);
        return c;
    }

    function editor(r) {
        const wrap = cadmEl('div', { className: 'net-gap' });
        let members = (r.members || []).map(m => ({ brand: m.brand || r.brand, model: m.model }));
        const nameIn = cadmEl('input', { className: 'cadm-in', value: r.group, dir: 'auto' });
        if (!r.target_group) wrap.append(nameIn);
        const chips = cadmEl('div', { className: 's3-chips net-gap' });
        const paint = () => {
            chips.innerHTML = '';
            members.forEach((m, i) => {
                const x = cadmEl('button', { type: 'button', textContent: '✕', title: 'شيل الجهاز', onclick: () => { members.splice(i, 1); paint(); } });
                chips.append(cadmEl('span', { className: 'net-chip' }, [cadmEl('span', { textContent: m.model, dir: 'auto' }), x]));
            });
        };
        paint();
        wrap.append(chips);
        const save = btn('حفظ التعديل', async () => {
            if (!members.length) return say('لازم جهاز واحد على الأقل.', true);
            try {
                const m = await rpc('compat_net_edit', { p_id: r.id, p_group_name: r.target_group ? r.group : nameIn.value, p_members: members });
                st.editId = null; await reload(); draw(); say(m);
            } catch (e) { say(friendly(e), true); }
        }, 'ok');
        wrap.append(cadmEl('div', { className: 'cadm-row net-gap' }, [save, btn('إلغاء', () => { st.editId = null; draw(); })]));
        return wrap;
    }

    // ---------- إجراءات ----------
    async function setStatus(ids, status) {
        try { await rpc('compat_net_set_status', { p_ids: ids, p_status: status }); await reload(); draw(); say(status === 'approved' ? 'اتعتمد.' : (status === 'rejected' ? 'اترفض.' : 'رجع مقترح.')); }
        catch (e) { say(friendly(e), true); }
    }
    async function approveHigh(series) {
        try {
            const n = await rpc('compat_net_approve_high', { p_brand: st.brand, p_part: PART, p_series: series });
            await reload(); draw(); say('اتعتمد ' + n + ' مجموعة (الثقة العالية بس).');
        } catch (e) { say(friendly(e), true); }
    }

    async function runSuggest() {
        if (running) return;
        running = true; stopFlag = false;
        const brand = st.brand;
        let total = 0, created = 0, unres = 0, remaining = null, stopMsg = '', failed = false;
        draw();   // يبان زرار "وقّف" ويقفل الباقي
        try {
            for (let i = 0; i < 300 && !stopFlag; i++) {
                if (progEl) progEl.textContent = 'جاري البحث والقراءة... اتعالج ' + total + ' جهاز لحد دلوقتي، اتقترح ' + created + ' مجموعة.';
                const { data, error } = await supabaseClient.functions.invoke('compat-net-suggest', { body: { user_id: currentUserId, brand: brand, part: PART, limit: 10 } });
                if (error) {
                    let m = error.message;
                    try { const j = await error.context.json(); if (j && j.message) m = j.message; } catch (e) { /* خليه */ }
                    throw new Error(/not found|404/i.test(m) ? 'الدالة compat-net-suggest مش منشورة على Supabase.' : m);
                }
                if (!data || data.ok === false) throw new Error((data && data.message) || 'رد غير متوقع من الدالة');
                total += data.processed || 0; created += data.created || 0; unres += data.unresolved || 0;
                remaining = data.remaining;
                if (data.rate_limited) { stopMsg = data.message; break; }
                if (!data.processed || !data.remaining) break;
            }
        } catch (e) { stopMsg = e.message; failed = true; }
        running = false;
        const tail = (remaining ? ' فاضل ' + remaining + ' جهاز.' : '') + (stopFlag ? ' (وقفت بإيدك)' : '') + (stopMsg ? ' ' + stopMsg : '');
        try { await reload(); } catch (e) { /* هنعرض اللي معانا */ }
        if (document.body.contains(box) && st.brand === brand) draw();
        say('خلص: اتعالج ' + total + ' جهاز، اتقترح ' + created + ' مجموعة، و' + unres + ' جهاز ملقيناش ليه مصدر واضح (في "مرفوض").' + tail, failed);
    }

    async function publish() {
        const rs = sumRows(st.brand), n = count(rs, 'approved');
        if (!n) return;
        if (!confirm('هتحفظ ' + n + ' مجموعة معتمدة في ' + bname(st.brand) + '.\nمش هتظهر على الموقع غير بعد خطوة المعاينة والتأكيد.\nتكمل؟')) return;
        try {
            const m = await rpc('compat_net_publish', { p_brand: st.brand, p_part: PART });
            await reload();
            const prev = ((await rpc('compat_sync_preview')) || []).filter(r => r.brand === st.brand && r.part === PART);
            st.sync = { rows: prev };
            draw(); say(m);
        } catch (e) { say(friendly(e), true); }
    }

    function syncPanel() {
        const rows = st.sync.rows, sum = f => rows.reduce((n, r) => n + (f(r) || 0), 0);
        const items = [
            ['موديلات جديدة هتتضاف للموقع', sum(r => r.new_models)],
            ['مجموعات جديدة', sum(r => r.action === 'create' ? 1 : 0)],
            ['مجموعات هتتربط بأسماء قديمة (الأسعار تفضل)', sum(r => r.action === 'link' ? 1 : 0)],
            ['أجهزة هتاخد اسم مجموعتها', sum(r => r.to_write)],
            ['أجهزة هتتشال منها المجموعة القديمة', sum(r => r.to_clear)]
        ];
        const nothing = !items.some(i => i[1]);
        const sec = cadmEl('div', { className: 's3-sec' });
        sec.style.marginTop = '12px';
        sec.append(cadmEl('div', { className: 's3-sec-h' }, [cadmEl('b', { textContent: 'معاينة النشر على الموقع: ' + bname(st.brand) })]));
        sec.append(cadmEl('div', { className: 'cadm-hint', textContent: 'دي كل التغييرات المعلّقة للماركة دي في الشاشات، مش اقتراحات الإنترنت بس.' }));
        items.forEach(i => { if (i[1]) sec.append(cadmEl('div', { className: 'cadm-msg', textContent: i[0] + ': ' + i[1] })); });
        if (nothing) sec.append(cadmEl('div', { className: 'cadm-msg', textContent: 'مفيش تغييرات معلّقة.' }));
        const go2 = btn('تأكيد النشر على الموقع', async () => {
            go2.disabled = true;
            try {
                const m = await rpc('compat_sync_run', { p_brand: st.brand, p_part: PART });
                st.sync = null; draw(); say(m + '\nلو عايز تتراجع: افتح "مزامنة على الموقع" وادوس تراجع.');
            } catch (e) { go2.disabled = false; say('فشلت المزامنة: ' + friendly(e), true); }
        }, 'ok');
        go2.disabled = nothing;
        const row2 = cadmEl('div', { className: 'cadm-row' }, [go2, btn('لاحقًا', () => { st.sync = null; draw(); })]);
        row2.style.marginTop = '10px';
        sec.append(row2);
        return sec;
    }

    // ---------- نقطة الدخول ----------
    window.cadmNetScreen = async function () {
        injectStyle();
        box = cadmShell('renderCompatAdminScreen()', 'مجموعات الإنترنت');
        st.brand = null; st.series = null; st.status = 'suggested'; st.sync = null; st.editId = null; st.msg = ''; st.err = false;
        try { await reload(); } catch (e) { st.msg = friendly(e); st.err = true; }
        draw();
    };

    // زرار الدخول في أول شاشة التوافقات (فوق، ظاهر مش تحت "أدوات متقدمة")
    const origScreen = renderCompatAdminScreen;
    renderCompatAdminScreen = async function () {
        await origScreen.apply(this, arguments);
        const extra = document.getElementById('cadmExtra');
        if (!extra || document.getElementById('netEntryRow')) return;
        const r = cadmEl('div', { className: 's3-row', role: 'button', tabIndex: 0, id: 'netEntryRow' });
        r.style.marginTop = '12px';
        const ico = typeof uiIcon === 'function' ? uiIcon('link', 'w-5 h-5') : '';
        r.innerHTML = '<div class="s3-ri">' + ico + '</div><div class="s3-rt"><b>مجموعات الإنترنت</b><small id="netBadge">اقتراحات توافق من النت للأجهزة اللي من غير مجموعة</small></div>' + (typeof S3_CHEV_SVG !== 'undefined' ? S3_CHEV_SVG : '');
        r.addEventListener('click', window.cadmNetScreen);
        extra.insertBefore(r, extra.firstChild);
        rpc('compat_net_summary').then(rows => {
            const b = document.getElementById('netBadge'), n = (rows || []).filter(x => x.status === 'suggested').reduce((a, x) => a + x.n, 0);
            if (b && n) b.textContent = 'فيه ' + n + ' اقتراح مستني مراجعتك';
        }).catch(() => { /* لو المرحلة 1 مش متطبقة، يفضل النص العادي */ });
    };
})();
