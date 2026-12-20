// صفحة الماركة (17) - بتتحمّل بعد 16-compat-net.js
// صفحة الشاشة (screenPage) جديدة: مسار واحد اختار ← راجع ← انشر. البطارية لسه على partPageClassic.
// المرحلة 1: هيكل صفحة الماركة (عرض). المرحلة 2: صفحة قطعة الشاشة (أجهزة ناقصة + بناء مجموعة بإيدك). المرحلة 3: بحث الشاشة جهاز جهاز + مراجعة الاقتراحات. المرحلة 4: النشر (نشر المعتمد ← معاينة ← تأكيد ← تراجع). المرحلة 5: البطارية (نفس الصفحة، والاقتراح باسم الكود، مع فحص تعارض الكود قبل النشر).
// بتظهر كزرار "صفحة الماركة (تجريبي)" فوق شاشة اختيار القطعة، والشاشات القديمة زي ما هي.
// الكتابة الوحيدة في الملف ده هي حفظ مجموعة بإيدك (compat_admin_save_group)، بنفس دالة الشاشة الحالية.
// للتراجع عن الملف كله: امسح سطر <script> بتاعه من index.html.
(function () {
    'use strict';
    if (typeof cadmPartsScreen !== 'function' || typeof cadmShell !== 'function' || typeof cadmEl !== 'function') return;

    // القطع المدعومة في الصفحة (الشاشة الأول، وبعدها البطارية)
    const PARTS = [
        { key: 'screen', name: 'الشاشة', net: true },
        { key: 'battery', name: 'البطارية', net: true }
    ];

    // ---------- منطق نقي (بيتجرب لوحده) ----------
    const pctOf = (total, missing) => (total ? Math.round(((total - missing) / total) * 100) : 100);
    const level = pct => (pct >= 90 ? 'ok' : pct >= 60 ? 'mid' : 'bad');

    // يجمع تغطية قطعة على ماركات الصفحة (أو ماركة واحدة لو فيه فلتر)
    function partStats(cov, brands, partKey) {
        let total = 0, covered = 0;
        (cov || []).filter(r => brands.includes(r.brand)).forEach(r => {
            total += r.total || 0;
            covered += ((r.covered || {})[partKey]) || 0;
        });
        const missing = Math.max(total - covered, 0);
        return { total, covered, missing, pct: pctOf(total, missing) };
    }
    // يعدّ اقتراحات النت بحالتها لقطعة وماركات
    function netCounts(summary, brands, partKey) {
        const out = { suggested: 0, approved: 0, published: 0, rejected: 0 };
        (summary || []).filter(r => r.part === partKey && brands.includes(r.brand))
            .forEach(r => { if (r.status in out) out[r.status] += r.n || 0; });
        return out;
    }
    // الخطوة الجاية: أول حاجة مطلوبة بالترتيب
    function nextStep(parts) {
        for (const p of parts) if (p.net && p.sug) return { text: 'راجع ' + p.sug + ' اقتراح (' + p.name + ')', part: p.key, kind: 'review' };
        for (const p of parts) if (p.net && p.appr) return { text: 'انشر ' + p.appr + ' مجموعة معتمدة (' + p.name + ')', part: p.key, kind: 'publish' };
        for (const p of parts) if (p.missing) return { text: 'ابدأ بالأجهزة الناقصة (' + p.name + ': ' + p.missing + ')', part: p.key, kind: 'gaps' };
        return null;
    }
    window.cbpLogic = { pctOf, level, partStats, netCounts, nextStep };

    // ---------- الشكل ----------
    function injectStyle() {
        if (document.getElementById('cbp-style')) return;
        const s = document.createElement('style');
        s.id = 'cbp-style';
        s.textContent =
            '.cbp-bar{height:10px;border-radius:999px;background:var(--s3-soft);overflow:hidden;margin-top:8px}' +
            '.cbp-bar>i{display:block;height:100%;border-radius:999px;transition:width .3s}' +
            '.cbp-ok>i{background:#2FB67C}.cbp-mid>i{background:#E9B949}.cbp-bad>i{background:#E2574C}' +
            '.cbp-card{border:1px solid var(--s3-line);border-radius:18px;background:var(--s3-card);padding:14px;margin-top:12px}' +
            '.cbp-top{display:flex;justify-content:space-between;align-items:center;gap:8px}' +
            '.cbp-big{font-weight:900;font-size:1.05rem;color:var(--s3-ink)}' +
            '.cbp-pct{font-weight:900;font-size:1.3rem}' +
            '.cbp-ok-t{color:#2FB67C}.cbp-mid-t{color:#E9B949}.cbp-bad-t{color:#E2574C}' +
            '.cbp-stats{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}' +
            '.cbp-chip{display:inline-block;padding:4px 10px;border-radius:999px;background:var(--s3-soft);color:var(--s3-ink);font-size:.76rem;font-weight:700}' +
            '.cbp-next{width:100%;margin-top:12px;padding:14px;font-size:1rem;font-weight:900}' +
            '.cbp-sentence{margin-top:6px;font-size:.9rem;color:var(--s3-sub)}';
        (document.head || document.documentElement).appendChild(s);
    }
    const btn = (label, onclick, cls) => cadmEl('button', { type: 'button', className: 'cadm-btn' + (cls ? ' ' + cls : ''), textContent: label, onclick });

    async function readRpc(fn) {
        const { data, error } = await supabaseClient.rpc(fn, { p_user_id: currentUserId });
        if (error) throw new Error(error.message);
        return typeof data === 'string' ? JSON.parse(data) : data;
    }

    // ---------- الصفحة ----------
    async function brandPage(filter) {
        injectStyle();
        const fam = cadm.fam;
        const box = cadmShell('cadmPartsScreen()', 'صفحة الماركة <span style="color:var(--s3-t)">(' + escapeHtmlValue(fam.name) + ')</span>');
        const brands = filter ? [filter] : fam.slugs;

        let cov, sum;
        try {
            cov = (await readRpc('compat_admin_coverage')) || [];
        } catch (e) {
            box.innerHTML = '<div class="s3-sec"><div class="s3-errt">تعذر جلب نسبة الاكتمال: ' + escapeHtmlValue(e.message) + '</div></div>';
            return;
        }
        try { sum = (await readRpc('compat_net_summary')) || []; } catch (e) { sum = []; }   // لو المرحلة 1 مش متطبقة نكمل من غيرها

        const parts = PARTS.map(p => {
            const st = partStats(cov, brands, p.key), nc = netCounts(sum, brands, p.key);
            return Object.assign({}, p, st, { sug: nc.suggested, appr: nc.approved, pub: nc.published });
        });
        box.innerHTML = '';

        // فلتر الماركة (لو العائلة فيها أكتر من ماركة)
        if (fam.brands.length > 1) {
            const chips = cadmEl('div', { className: 's3-chips' });
            chips.append(btn('الكل', () => brandPage(null), filter ? '' : 'pri'));
            fam.brands.forEach(b => chips.append(btn(b.name, () => brandPage(b.slug), filter === b.slug ? 'pri' : '')));
            box.append(chips);
        }

        // الجملة الواضحة
        const screen = parts[0];
        box.append(cadmEl('div', { className: 'cbp-sentence', textContent: screen.missing
            ? 'لسه ' + screen.missing + ' جهاز من غير مجموعة شاشة'
            : 'كل أجهزة الشاشة ليها مجموعات' }));

        // الخطوة الجاية
        const step = nextStep(parts);
        if (step) {
            const go = btn('الخطوة الجاية: ' + step.text, () => {
                cadm.partObj = cadm.parts.find(x => x.key === step.part) || cadm.partObj;
                partPage(step.part, filter);
            }, 'pri cbp-next');
            box.append(go);
        } else {
            box.append(cadmEl('div', { className: 'cadm-msg', textContent: 'مفيش حاجة مطلوبة دلوقتي.' }));
        }

        // كروت القطع
        parts.forEach(p => {
            const lv = level(p.pct);
            const card = cadmEl('div', { className: 'cbp-card' });
            card.append(cadmEl('div', { className: 'cbp-top' }, [
                cadmEl('span', { className: 'cbp-big', textContent: p.name }),
                cadmEl('span', { className: 'cbp-pct cbp-' + lv + '-t', textContent: p.pct + '%' })]));
            const bar = cadmEl('div', { className: 'cbp-bar cbp-' + lv }, [cadmEl('i')]);
            bar.firstChild.style.width = p.pct + '%';
            card.append(bar);
            const stats = cadmEl('div', { className: 'cbp-stats' });
            stats.append(cadmEl('span', { className: 'cbp-chip', textContent: 'ناقص ' + p.missing + ' من ' + p.total }));
            if (p.net) {
                stats.append(cadmEl('span', { className: 'cbp-chip', textContent: 'مقترح ' + p.sug }));
                stats.append(cadmEl('span', { className: 'cbp-chip', textContent: 'معتمد ولسه ماتنشرش ' + p.appr }));
            } else {
            }
            card.append(stats);
            const openOld = () => { cadm.partObj = cadm.parts.find(x => x.key === p.key) || cadm.partObj; cadmTableScreen(); };
            card.append(cadmEl('div', { className: 'cadm-row' }, [btn('افتح ' + p.name, () => partPage(p.key, filter), 'pri'), btn('الجدول الحالي', openOld)]));
            card.lastChild.style.marginTop = '10px';
            box.append(card);
        });

        box.append(cadmEl('div', { className: 'cadm-hint', textContent: 'الأرقام من نفس دوال التغطية والمزامنة الحالية.' }));
    }

    // ---------- المرحلة 2: صفحة قطعة الشاشة ----------
    const LIST_MAX = 100;
    const kn = s => String(s || '').toLowerCase().replace(/[\s\-_]+/g, '');
    const mkey = (b, m) => b + '|' + kn(m);

    async function partPageClassic(partKey, filter) {
        injectStyle();
        const fam = cadm.fam, partName = (PARTS.find(x => x.key === partKey) || {}).name || partKey;
        const wb = window.cwcWb;
        const brands = filter ? fam.brands.filter(b => b.slug === filter) : fam.brands;
        const multi = fam.brands.length > 1;
        const box = cadmShell('cbpOpen()', 'صفحة ' + escapeHtmlValue(partName) + ' <span style="color:var(--s3-t)">(' + escapeHtmlValue(fam.name) + ')</span>');
        if (!wb) { box.innerHTML = '<div class="s3-sec"><div class="s3-errt">ملف 15-compat-workbench.js مش متحمّل، فمفيش بناء مجموعات هنا.</div></div>'; return; }

        let gaps = [], groups = [], q = '', brandSel = '';
        const picked = new Map(), rowEls = new Map();
        const msg = cadmEl('div'); msg.style.display = 'none';
        msg.title = 'دوس عشان تخفي الرسالة'; msg.style.cursor = 'pointer'; msg.onclick = () => { msg.style.display = 'none'; };
        const show = (t, err) => { msg.textContent = t; msg.className = 'cadm-msg' + (err ? ' err' : ''); msg.style.display = t ? '' : 'none'; };
        const sec = (n, title, extra) => {
            const h = cadmEl('div', { className: 's3-sec-h' }, [cadmEl('b', { textContent: n + '. ' + title })].concat(extra ? [extra] : []));
            return cadmEl('div', { className: 's3-sec' }, [h]);
        };

        // 1) الأجهزة الناقصة
        const cnt = cadmEl('span', { className: 's3-count', textContent: '0' });
        const s1 = sec(1, 'الأجهزة الناقصة', cnt);
        const search = cadmEl('input', { className: 'cadm-in', placeholder: 'ابحث باسم الجهاز' });
        search.style.width = '100%';
        const brandBar = cadmEl('div', { className: 's3-chips' });
        const list = cadmEl('div');
        const info = cadmEl('div', { className: 'cadm-hint' });
        const selAll = btn('تحديد الظاهر', () => { shown().slice(0, LIST_MAX).forEach(r => picked.set(mkey(r.brand, r.model), r)); paint(); });
        const clr = btn('إلغاء التحديد', () => { picked.clear(); paint(); });
        const tools = cadmEl('div', { className: 'cadm-row' }, [selAll, clr]); tools.style.margin = '8px 0';
        s1.append(search, brandBar, tools, info, list);

        // 2) اقتراحات النت (المرحلة 3): بحث جهاز جهاز + مراجعة ✓ ✗
        const sugLine = cadmEl('div', { className: 'cadm-hint', textContent: 'جاري الحساب...' });
        const prog = cadmEl('div', { className: 'cadm-hint' }); prog.style.marginTop = '8px';
        const pbar = cadmEl('div', { className: 'cbp-bar cbp-ok' }, [cadmEl('i')]); pbar.style.display = 'none'; pbar.firstChild.style.width = '0%';
        const sugBox = cadmEl('div');
        let running = false, stopFlag = false;
        const followChk = document.createElement('input'); followChk.type = 'checkbox'; followChk.checked = true;
        const followLbl = document.createElement('label'); followLbl.className = 'cadm-hint'; followLbl.style.display = 'block';
        followLbl.append(followChk, ' كمّل البحث على الأجهزة اللي لقيتها (أدق وأبطأ)');
        const runSel = btn('اقترح للمحدد', () => runFind([...picked.values()]), 'pri');
        const runShown = btn('اقترح للظاهر (أول 20)', () => runFind(shown().slice(0, 20), false));
        const stopB = btn('وقّف', () => { stopFlag = true; stopB.disabled = true; }); stopB.style.display = 'none';
        const s2 = sec(2, 'اقتراحات النت');
        s2.append(sugLine, cadmEl('div', { className: 'cadm-hint', textContent: 'كل اقتراح بيكبر بالبحث أو بإيدك: شيل جهاز بـ ✕ أو ضيف من خطوة 1 (حدد وبعدين "ضيف المحدد"). اعتمد وانشر لما يكتمل.' }), cadmEl('div', { className: 'cadm-row' }, [runSel, runShown, stopB]), followLbl, pbar, prog, sugBox,
            cadmEl('div', { className: 'cadm-row' }, partKey === 'screen' ? [btn('افتح شاشة اقتراحات النت (تفاصيل أكتر)', () => { if (window.cadmNetScreen) window.cadmNetScreen(); })] : []));
        s2.lastChild.style.marginTop = '8px';

        // 3) بناء مجموعة بإيدك
        const nameIn = cadmEl('input', { className: 'cadm-in', placeholder: 'اسم المجموعة (لو فاضي بيتولّد لوحده)' });
        const newBtn = btn('مجموعة جديدة من المحدد', () => commit(wb.planNew({ selected: [...picked.values()], name: nameIn.value, groups, isBattery: partKey === 'battery' })), 'pri');
        const addSel = cadmEl('select', { className: 'cadm-in' });
        const addBtn = btn('ضيف لمجموعة', () => commit(wb.planAdd({ selected: [...picked.values()], group: groups.find(g => g.group === addSel.value) })));
        const s3 = sec(3, 'بناء مجموعة بإيدك');
        s3.append(cadmEl('div', { className: 'cadm-hint', textContent: 'علّم أجهزة من الخطوة 1، وبعدين اعمل مجموعة جديدة أو ضيفها على مجموعة موجودة.' }),
            cadmEl('div', { className: 'cadm-row' }, [nameIn, newBtn, addSel, addBtn]));
        s3.lastChild.style.marginTop = '8px';

        // 4) النشر (المرحلة 4): نشر المعتمد ← معاينة ← تأكيد ← تراجع
        const pubLine = cadmEl('div', { className: 'cadm-hint', textContent: 'جاري الحساب...' });
        const pubBox = cadmEl('div');
        const apprBtn = btn('انشر المعتمد', () => publishApproved(), 'pri');
        const s4 = sec(4, 'النشر على الموقع');
        s4.append(pubLine, cadmEl('div', { className: 'cadm-row' }, [apprBtn, btn('معاينة التغييرات', () => showPreview()), btn('تراجع عن آخر مزامنة', () => undoSync())]), pubBox);
        s4.lastChild.style.marginTop = '8px';

        box.innerHTML = '';
        box.append(msg, s1, s2, s3, s4);

        const shown = () => (wb.filterGaps(gaps, q, brandSel) || []);
        function paint() {
            rowEls.forEach((el, k) => { el.firstChild.checked = picked.has(k); });
            info.textContent = picked.size ? 'محدد: ' + picked.size : '';
            newBtn.disabled = addBtn.disabled = runSel.disabled = !picked.size;
        }
        function draw() {
            cnt.textContent = String(gaps.length);
            brandBar.innerHTML = '';
            if (multi) [['', 'الكل']].concat(brands.map(b => [b.slug, b.name])).forEach(([slug, label]) =>
                brandBar.append(btn(label, () => { brandSel = slug; draw(); }, brandSel === slug ? 'pri' : '')));
            list.innerHTML = ''; rowEls.clear();
            const vis = shown();
            vis.slice(0, LIST_MAX).forEach(r => {
                const k = mkey(r.brand, r.model);
                const cb = cadmEl('input', { type: 'checkbox' });
                cb.addEventListener('change', () => { if (cb.checked) picked.set(k, r); else picked.delete(k); paint(); });
                const find = btn('ابحث عنه', () => runFind([r]));
                const row = cadmEl('label', { className: 's3-row' }, [cb,
                    cadmEl('span', { className: 's3-rt', textContent: r.model + (multi ? ' · ' + cadmBrandName(r.brand) : ''), dir: 'auto' }), find]);
                row.style.cssText = 'display:flex;align-items:center;gap:8px;margin-top:6px';
                row.querySelector('span').style.flex = '1';
                rowEls.set(k, row);
                list.append(row);
            });
            if (!gaps.length) list.append(cadmEl('div', { className: 's3-note', textContent: 'كل الأجهزة ليها مجموعة' }));
            else if (!vis.length) list.append(cadmEl('div', { className: 's3-note', textContent: 'مفيش نتيجة للبحث' }));
            if (vis.length > LIST_MAX) list.append(cadmEl('div', { className: 'cadm-hint', textContent: '... و' + (vis.length - LIST_MAX) + ' كمان. ضيّق البحث تلاقيهم.' }));
            addSel.innerHTML = '';
            addSel.append(cadmEl('option', { value: '', textContent: 'اختار مجموعة...' }));
            groups.filter(g => g.members.some(m => fam.slugs.includes(m.brand))).forEach(g => addSel.append(cadmEl('option', { value: g.group, textContent: g.group })));
            paint();
        }
        search.addEventListener('input', () => { q = search.value; draw(); });

        // ---------- المرحلة 3 ----------
        const callRpc = async (fn, args) => {
            const { data, error } = await supabaseClient.rpc(fn, Object.assign({ p_user_id: currentUserId }, args || {}));
            if (error) throw new Error(error.message);
            return typeof data === 'string' && /^\s*[\[{]/.test(data) ? JSON.parse(data) : data;
        };
        const CONF = { high: 'ثقة عالية', medium: 'ثقة متوسطة', low: 'ثقة منخفضة' };
        async function loadSug() {
            sugBox.innerHTML = '';
            let rows = [];
            try {
                const ls = await Promise.all(brands.map(b => callRpc('compat_net_list', { p_brand: b.slug, p_part: partKey, p_status: 'suggested' })));
                rows = [].concat(...ls.map(x => x || []));
            } catch (e) { sugBox.append(cadmEl('div', { className: 'cadm-hint', textContent: 'مش قادر أجيب الاقتراحات: ' + e.message })); return; }
            if (!rows.length) { sugBox.append(cadmEl('div', { className: 'cadm-hint', textContent: 'مفيش اقتراحات مستنية مراجعة.' })); return; }
            const act = async (ids, status) => { try { await callRpc('compat_net_set_status', { p_ids: ids, p_status: status }); await loadSug(); show(status === 'approved' ? 'اتعتمد.' : 'اترفض.'); } catch (e) { show(e.message, true); } };
            const editSug = async (r, members, name) => {
                if (!members.length) { if (confirm('ده آخر جهاز في الاقتراح. أرفض الاقتراح كله؟')) await act([r.id], 'rejected'); return; }
                try {
                    await callRpc('compat_net_edit', { p_id: r.id, p_group_name: name || r.group, p_members: members.map(m => (m.new ? { brand: m.brand, model: m.model, new: true } : { brand: m.brand, model: m.model })) });
                    await loadSug(); show('اتعدّل. لو كان معتمد رجع "مقترح" عشان تعتمده تاني.');
                } catch (e) { show(e.message, true); }
            };
            const high = rows.filter(r => r.confidence === 'high');
            if (high.length) { const hb = btn('اعتمد كل العالي (' + high.length + ')', () => act(high.map(r => r.id), 'approved')); hb.style.marginTop = '8px'; sugBox.append(hb); }
            rows.slice(0, 30).forEach(r => {
                const c = cadmEl('div', { className: 'cbp-card' });
                c.append(cadmEl('div', { className: 'cbp-top' }, [cadmEl('b', { textContent: (partKey === 'battery' ? 'كود ' : '') + (r.target_group ? 'إضافة لـ ' + r.target_group : r.group), dir: 'auto' }),
                    cadmEl('span', { className: 'cbp-chip', textContent: CONF[r.confidence] || '' })]));
                const ms = r.members || [];
                c.append(cadmEl('div', { className: 'cadm-hint', textContent: ms.length + ' جهاز (دوس ✕ عشان تشيل جهاز):' }));
                const chips = cadmEl('div', { className: 'cadm-row' }); chips.style.flexWrap = 'wrap'; chips.style.gap = '6px';
                ms.forEach(m => { const b = btn(m.model + (m.new ? ' 🆕' : '') + '  ✕', () => editSug(r, ms.filter(x => x !== m))); b.style.padding = '4px 10px'; b.style.fontSize = '12px'; chips.append(b); });
                c.append(chips);
                const nn = ms.filter(m => m.new);
                if (nn.length) c.append(cadmEl('div', { className: 'cadm-hint', textContent: '🆕 مش موجود في الموقع، هيتضاف كجهاز جديد عند النشر: ' + nn.map(m => m.model + ' (' + m.brand + ')').join('، ') + '. راجع الاسم والماركة، وشيله بـ ✕ لو مش مظبوط.', dir: 'auto' }));
                if (r.note && r.note.charAt(0) === '⚠') c.append(cadmEl('div', { className: 'cadm-hint', textContent: r.note.split(' — ')[0], dir: 'auto' }));
                const src = (r.sources || []).filter(x => x && /^https?:\/\//i.test(x.url || '')).slice(0, 3);
                if (src.length) { const d = cadmEl('div', { className: 'cadm-hint' }); src.forEach(x => { let h = x.url; try { h = new URL(x.url).hostname.replace(/^www\./, ''); } catch (e) { /* خليه */ } d.append(cadmEl('a', { href: x.url, target: '_blank', rel: 'noopener noreferrer', textContent: h + '  ' })); }); c.append(d); }
                const addSel = btn('ضيف المحدد (' + picked.size + ')', () => {
                    const add = [...picked.values()].filter(x => !ms.some(m => mkey(m.brand, m.model) === mkey(x.brand, x.model)));
                    if (!add.length) return show('حدد أجهزة من خطوة 1 الأول (وماتكونش موجودة في الاقتراح).', true);
                    editSug(r, ms.concat(add.map(x => ({ brand: x.brand, model: x.model }))));
                });
                const ren = btn('غيّر الاسم', () => { const n = prompt('اسم المجموعة:', r.group); if (n && n.trim() && n.trim() !== r.group) editSug(r, ms, n.trim()); });
                const row = cadmEl('div', { className: 'cadm-row' }, [btn('✓ اعتمد', () => act([r.id], 'approved'), 'pri'), btn('✗ ارفض', () => act([r.id], 'rejected')), addSel, ren]);
                row.style.marginTop = '8px'; c.append(row); sugBox.append(c);
            });
            if (rows.length > 30) sugBox.append(cadmEl('div', { className: 'cadm-hint', textContent: '... و' + (rows.length - 30) + ' كمان. اعتمد/ارفض وهتظهر الباقي.' }));
        }
        // بحث جهاز جهاز: كل جهاز طلب لوحده، والأجهزة اللي اتحلت معاه بتتشال من الطابور
        async function runFind(items, manual = true) {
            if (running || !items.length) return;
            const autoFollow = !followChk || followChk.checked;
            running = true; stopFlag = false; show('');   // نمسح رسالة المرة اللي فاتت stopB.style.display = ''; stopB.disabled = false; pbar.style.display = '';
            const queue = items.slice(), total = items.length, doneSet = new Set(), searched = new Set(); let followLeft = 0, noGain = 0;
            let created = 0, none = 0, handled = 0, stopMsg = '', failed = false, ver = ''; const traces = [];
            const paintP = () => { pbar.firstChild.style.width = Math.round(100 * Math.min(handled, total) / total) + '%'; };
            while (queue.length && !stopFlag) {
                const it = queue.shift();
                if (!it.follow && doneSet.has(mkey(it.brand, it.model))) { handled++; paintP(); continue; }
                searched.add(mkey(it.brand, it.model));
                prog.textContent = (it.follow ? 'بكمّل المجموعة، بدوّر على: ' : 'بدوّر على: ') + it.model + ' (' + Math.min(handled + 1, total) + ' من ' + total + ') · اتقترح ' + created + ' مجموعة';
                try {
                    const { data, error } = await Promise.race([
                        supabaseClient.functions.invoke('compat-net-suggest',
                            { body: { user_id: currentUserId, brand: it.brand, brands: fam.slugs, part: partKey, model: it.model, retry: manual } }),
                        new Promise((_, rej) => setTimeout(() => rej(new Error('البحث عن ' + it.model + ' اتأخر أكتر من دقيقتين. بص على Logs في Supabase.')), 130000))]);
                    if (error) {
                        let m = error.message; try { const j = await error.context.json(); if (j && j.message) m = j.message; } catch (e) { /* خليه */ }
                        throw new Error(/not found|404/i.test(m) ? 'الدالة compat-net-suggest مش منشورة على Supabase.' : m);
                    }
                    if (!data || data.ok === false) throw new Error((data && data.message) || 'رد غير متوقع من الدالة');
                    created += data.created || 0; ver = data.v || ver; if (data.unresolved) none++;
                    if (!data.created && traces.length < 3) traces.push(it.model + ' ← ' + (data.trace ? data.trace.join(' | ') : data.message));
                    (data.resolved || []).forEach(x => doneSet.add(mkey(x.brand, x.model)));
                    if (data.rate_limited) { stopMsg = data.message; break; }
                    // تكميل المجموعة من أول مرة: نبحث كمان على الأجهزة اللي لقيناها (الشاشة بس، لحد 4 بحثات زيادة)
                    if (partKey === 'screen' && autoFollow) {
                        if (it.follow) { noGain = data.created ? 0 : noGain + 1; if (noGain >= 2) { followLeft = 0; for (let i = queue.length - 1; i >= 0; i--) if (queue[i].follow) queue.splice(i, 1); } }
                        else { followLeft = 4; noGain = 0; }
                        if (data.created && followLeft > 0) {
                            const nx = (data.resolved || []).filter(x => !searched.has(mkey(x.brand, x.model))).slice(0, followLeft);
                            followLeft -= nx.length; nx.forEach(x => searched.add(mkey(x.brand, x.model)));
                            queue.unshift(...nx.map(x => ({ brand: x.brand, model: x.model, follow: true })));
                        }
                    }
                } catch (e) { stopMsg = e.message; failed = true; break; }
                handled++; paintP();
            }
            running = false; stopB.style.display = 'none';
            prog.textContent = '';
            await reload();
            show('خلص: اتقترح ' + created + ' مجموعة، و' + none + ' جهاز من غير نتيجة واضحة.' + (stopFlag ? ' (وقفت بإيدك)' : '') + (stopMsg ? ' ' + stopMsg : '') + (traces.length ? '\nليه ماجبش نتيجة:\n' + traces.join('\n') : '') + '\n(نسخة الدالة: ' + (ver || (failed ? 'غير معروفة (حصل خطأ)' : 'قديمة، النشر ماوصلش')) + ' · نسخة الصفحة: v17)', failed);
        }

        // ---------- المرحلة 4 ----------
        const slugsNow = () => brands.map(b => b.slug);
        async function approvedCount() {
            const sum = (await callRpc('compat_net_summary')) || [];
            return netCounts(sum, slugsNow(), partKey).approved;
        }
        async function publishApproved() {
            let n; try { n = await approvedCount(); } catch (e) { return show(e.message, true); }
            if (!n) return show('مفيش مجموعات معتمدة تتنشر. اعتمد اقتراحات الأول.', true);
            let newTxt = '';
            try { const ls = await Promise.all(brands.map(b => callRpc('compat_net_list', { p_brand: b.slug, p_part: partKey, p_status: 'approved' })));
                const nm = [].concat(...ls.map(x => x || [])).reduce((a, r) => a.concat((r.members || []).filter(m => m.new).map(m => m.model + ' (' + m.brand + ')')), []);
                if (nm.length) newTxt = '\nوفيها ' + nm.length + ' جهاز جديد هيتضاف للموقع: ' + nm.join('، '); } catch (e) { /* مش مهم */ }
            if (!confirm('هتحفظ ' + n + ' مجموعة معتمدة كمجموعات حقيقية.' + newTxt + '\nمش هتظهر للزباين غير بعد خطوة المعاينة والتأكيد.\nتكمّل؟')) return;
            if (partKey === 'battery' && await checkConflicts()) return;
            const out = [];
            try { for (const b of brands) out.push(String(await callRpc('compat_net_publish', { p_brand: b.slug, p_part: partKey }))); }
            catch (e) { return show(e.message, true); }
            await reload();
            show(out.join('\n'));
            showPreview();
        }
        // تعارض كود البطارية: جهاز كوده المسجل مختلف عن كود المجموعة. لازم قرار منك قبل النشر.
        async function checkConflicts() {
            pubBox.innerHTML = '';
            let cs = [];
            try { const ls = await Promise.all(brands.map(b => callRpc('compat_net_battery_conflicts', { p_brand: b.slug }))); cs = [].concat(...ls.map(x => x || [])); }
            catch (e) { show(e.message, true); return true; }
            if (!cs.length) return false;
            const panel = cadmEl('div', { className: 'cbp-card' });
            panel.append(cadmEl('b', { textContent: 'فيه ' + cs.length + ' تعارض في كود البطارية. اختار لكل جهاز قبل النشر:' }));
            cs.forEach(c => {
                const decide = async (act) => { try { await callRpc('compat_net_battery_decide', { p_id: c.id, p_model: c.model, p_action: act }); await reload(); if (!(await checkConflicts())) show('كل التعارضات اتحسمت. دوس "انشر المعتمد" تاني.'); } catch (e) { show(e.message, true); } };
                const box2 = cadmEl('div', { className: 'cadm-msg err' });
                box2.style.marginTop = '8px';
                box2.append(cadmEl('div', { textContent: c.model + ': كوده المسجل "' + c.code + '" وكود المجموعة "' + c.group + '"', dir: 'auto' }));
                const r3 = cadmEl('div', { className: 'cadm-row' }, [btn('اعتمد الكود الجديد', () => decide('approve'), 'pri'), btn('استثناء', () => decide('exception')), btn('شيل الجهاز', () => decide('remove'))]);
                r3.style.marginTop = '6px'; box2.append(r3); panel.append(box2);
            });
            pubBox.append(panel);
            show('وقفت النشر لحد ما تحسم التعارضات.', true);
            return true;
        }
        async function showPreview() {
            pubBox.innerHTML = '';
            let rows;
            try { rows = ((await callRpc('compat_sync_preview')) || []).filter(r => slugsNow().includes(r.brand) && r.part === partKey); }
            catch (e) { return show(e.message, true); }
            const sum = f => rows.reduce((a, r) => a + (f(r) || 0), 0);
            const items = [['موديلات جديدة هتتضاف للموقع', sum(r => r.new_models)], ['مجموعات جديدة', sum(r => r.action === 'create' ? 1 : 0)],
                ['مجموعات هتتربط بأسماء قديمة (الأسعار تفضل)', sum(r => r.action === 'link' ? 1 : 0)], ['أجهزة هتاخد اسم مجموعتها', sum(r => r.to_write)],
                ['أجهزة هتتشال منها المجموعة القديمة', sum(r => r.to_clear)], ['أكواد بطارية هتتكتب في جدول الموديلات', sum(r => r.battery_writes)]];
            const changed = [...new Set(rows.filter(r => r.action !== 'ok' || r.new_models || r.to_write || r.to_clear || r.battery_writes).map(r => r.brand))];
            const panel = cadmEl('div', { className: 'cbp-card' });
            panel.append(cadmEl('b', { textContent: 'معاينة: ده اللي هيتغيّر على الموقع' }));
            items.forEach(i => { if (i[1]) panel.append(cadmEl('div', { className: 'cadm-msg', textContent: i[0] + ': ' + i[1] })); });
            if (!changed.length) panel.append(cadmEl('div', { className: 'cadm-msg', textContent: 'مفيش تغييرات معلّقة.' }));
            const go = btn('تأكيد النشر على الموقع', async () => {
                if (!confirm('هتنشر تغييرات ' + changed.map(cadmBrandName).join(' و') + ' على الموقع والزباين هيشوفوها.\nأخدت نسخة احتياطية؟ تقدر تتراجع بعدها.\nتكمّل؟')) return;
                go.disabled = true; const out = [];
                try { for (const b of changed) out.push(String(await callRpc('compat_sync_run', { p_brand: b, p_part: partKey }))); }
                catch (e) { go.disabled = false; show('فشلت المزامنة: ' + e.message + (out.length ? '\nاتنفّذ قبلها:\n' + out.join('\n') : ''), true); return; }
                pubBox.innerHTML = ''; await reload(); show(out.join('\n') + '\nلو عايز تتراجع: دوس "تراجع عن آخر مزامنة".');
            }, 'ok');
            go.disabled = !changed.length;
            const r2 = cadmEl('div', { className: 'cadm-row' }, [go, btn('لاحقًا', () => { pubBox.innerHTML = ''; })]); r2.style.marginTop = '10px';
            panel.append(r2); pubBox.append(panel);
        }
        async function undoSync() {
            if (!confirm('هتتراجع عن آخر مزامنة اتعملت (لأي ماركة أو قطعة، مش الصفحة دي بس).\nتكمّل؟')) return;
            try { const m = await callRpc('compat_sync_undo'); await reload(); show(String(m)); } catch (e) { show(e.message, true); }
        }

        async function commit(plan) {
            if (!plan.ok) return show(plan.error, true);
            const names = plan.members.length;
            if (!confirm((plan.old ? 'هتضيف على مجموعة "' + plan.name + '"' : 'هتحفظ مجموعة جديدة "' + plan.name + '"') + ' (' + names + ' جهاز).\nتكمّل؟')) return;
            try {
                const res = await cadmRpc('compat_admin_save_group', { p_part: partKey, p_group: plan.name, p_members: plan.members, p_old_group: plan.old }, 'حفظ المجموعة');
                picked.clear(); nameIn.value = '';
                await reload();
                show(String(res || 'تم الحفظ'));
            } catch (e) { /* cadmRpc بيعرض السبب */ }
        }

        async function reload() {
            try {
                const [g, ...ls] = await Promise.all([
                    cadmRpc('compat_admin_list', { p_part: partKey }, 'جلب المجموعات'),
                    ...brands.map(b => cadmRpc('compat_admin_gaps', { p_brand: b.slug, p_kind: partKey }, 'جلب الأجهزة الناقصة')
                        .then(rows => (rows || []).map(r => ({ brand: b.slug, model: r.model }))))
                ]);
                groups = g || [];
                cadm.groupsAll = groups;       // المزامنة التلقائية بتقرا منها
                gaps = [].concat(...ls);
                picked.forEach((r, k) => { if (!gaps.some(x => mkey(x.brand, x.model) === k)) picked.delete(k); });
            } catch (e) { return show(e.message || 'حدث خطأ', true); }
            draw();
            // أرقام الخطوتين 2 و4 (قراءة فقط)
            const slugs = brands.map(b => b.slug);
            loadSug();
            readRpc('compat_net_summary').then(sum => {
                const c = netCounts(sum, slugs, partKey);
                apprBtn.textContent = 'انشر المعتمد (' + c.approved + ')';
                sugLine.textContent = 'مقترح ' + c.suggested + ' · معتمد ولسه ماتنشرش ' + c.approved + ' · منشور ' + c.published;
            }).catch(() => { sugLine.textContent = 'مش قادر أجيب الأرقام'; });
            readRpc('compat_sync_preview').then(rows => {
                const n = (rows || []).filter(r => slugs.includes(r.brand) && r.part === partKey)
                    .reduce((a, r) => a + (r.action !== 'ok' ? 1 : 0) + (r.new_models || 0) + (r.to_write || 0) + (r.to_clear || 0), 0);
                pubLine.textContent = n ? 'فيه ' + n + ' تغيير معلّق لسه ما اتزامنش على الموقع.' : 'كل حاجة متزامنة مع الموقع.';
            }).catch(() => { pubLine.textContent = 'مش قادر أجيب المعاينة'; });
        }
        await reload();
    }
    // ======================= صفحة الشاشة الجديدة (مسار واحد: اختار ← راجع ← انشر) =======================
    // البطارية ما اتلمستش: لسه بتفتح الصفحة القديمة (partPageClassic).
    async function screenPage(filter) {
        injectStyle();
        if (!document.getElementById('cbp-style2')) {
            const s2 = document.createElement('style'); s2.id = 'cbp-style2';
            s2.textContent =
                '.cbp-tabs{display:flex;gap:6px;margin-top:4px}' +
                '.cbp-tab{flex:1;padding:12px 6px;border-radius:14px;border:1px solid var(--s3-line);background:var(--s3-card);color:var(--s3-ink);font-weight:800;font-size:.86rem;cursor:pointer;text-align:center;font-family:inherit}' +
                '.cbp-tab.on{background:var(--s3-g);color:#0E1317;border-color:transparent}' +
                '.cbp-tab small{display:block;font-weight:700;opacity:.8;font-size:.72rem;margin-top:2px}' +
                '.cbp-dev{display:flex;align-items:center;gap:8px;justify-content:space-between;padding:10px 12px;border:1px solid var(--s3-line);border-radius:14px;background:var(--s3-card);margin-top:8px}' +
                '.cbp-dev b{font-size:.92rem;color:var(--s3-ink);word-break:break-word}' +
                '.cbp-ms{display:flex;flex-wrap:wrap;gap:8px;margin-top:10px}' +
                '.cbp-m{display:inline-flex;align-items:center;gap:6px;padding:6px 10px;border-radius:999px;background:var(--s3-soft);color:var(--s3-ink);font-size:.82rem;font-weight:700}' +
                '.cbp-m i{font-style:normal;font-size:.7rem;font-weight:800;padding:2px 8px;border-radius:999px}' +
                '.cbp-m i.hi{background:#2FB67C;color:#0E1317}.cbp-m i.mid{background:#E9B949;color:#0E1317}.cbp-m i.base{background:transparent;color:var(--s3-sub)}' +
                '.cbp-m button{border:0;background:transparent;color:var(--s3-red);font-weight:900;cursor:pointer;font-size:1rem;padding:0 2px}' +
                '.cbp-ld{height:6px;border-radius:999px;background:var(--s3-soft);overflow:hidden;margin-top:10px}' +
                '.cbp-ld>i{display:block;height:100%;width:35%;background:var(--s3-g);border-radius:999px;animation:cbpl 1.2s ease-in-out infinite}' +
                '@keyframes cbpl{0%{margin-inline-start:-35%}100%{margin-inline-start:100%}}' +
                '.cbp-big-btn{width:100%;padding:14px;font-size:1rem;font-weight:900;margin-top:12px}';
            (document.head || document.documentElement).appendChild(s2);
        }
        const fam = cadm.fam;
        const brands = filter ? fam.brands.filter(b => b.slug === filter) : fam.brands;
        const slugs = brands.map(b => b.slug), multi = fam.brands.length > 1;
        const box = cadmShell('cbpOpen()', 'مجموعات الشاشة <span style="color:var(--s3-t)">(' + escapeHtmlValue(fam.name) + ')</span>');
        const LSK = 'cbp-srch-screen-' + fam.name;
        const lsGet = () => { try { return JSON.parse(localStorage.getItem(LSK) || '{}') || {}; } catch (e) { return {}; } };
        const S = { tab: 'pick', gaps: [], sug: [], appr: [], q: '', brandSel: '', busy: '', open: null, prev: null, pending: null, msg: '', err: false, mark: lsGet(), noRes: new Set(), sel: new Set(), batch: null };
        const MAX_BATCH = 50;
        const rpcS = async (fn, args) => {
            const { data, error } = await supabaseClient.rpc(fn, Object.assign({ p_user_id: currentUserId }, args || {}));
            if (error) throw new Error(error.message);
            return typeof data === 'string' && /^\s*[\[{]/.test(data) ? JSON.parse(data) : data;
        };
        const say = (t, err) => { S.msg = t || ''; S.err = !!err; };
        const mOut = ms => ms.map(m => Object.assign({ brand: m.brand, model: m.model }, m.n ? { n: m.n } : {}, m.new ? { new: true } : {}));
        // الأجهزة اللي دخلت مجموعة مقترحة أو معتمدة بتختفي من منطقة البحث
        const inReview = () => { const k = new Set(); [].concat(S.sug, S.appr).forEach(r => (r.members || []).forEach(m => k.add(mkey(m.brand || r.brand, m.model)))); return k; };
        const pickable = () => { const k = inReview(); return S.gaps.filter(g => !k.has(mkey(g.brand, g.model))); };
        // علامة "تم البحث": من السيرفر (بدون نتيجة) + من الجهاز ده (كل بحث اتعمل)
        const markOf = g => { const k = mkey(g.brand, g.model); return S.noRes.has(k) ? 'none' : (S.mark[k] || ''); };
        const setMark = (item, data) => {
            if (!data || data.rate_limited) return;
            const v = data.created ? 'found' : (data.stats ? 'none' : '');
            if (!v) return;
            S.mark[mkey(item.brand, item.model)] = v;
            try { localStorage.setItem(LSK, JSON.stringify(S.mark)); } catch (e) { /* مش مهم */ }
        };
        const countCls = n => (n >= 4 ? 'hi' : 'mid');

        async function loadAll() {
            try {
                const g = await Promise.all(brands.map(b => cadmRpc('compat_admin_gaps', { p_brand: b.slug, p_kind: 'screen' }, 'جلب الأجهزة الناقصة')
                    .then(rows => (rows || []).map(r => ({ brand: b.slug, model: r.model })))));
                S.gaps = [].concat(...g);
                cadm.groupsAll = (await cadmRpc('compat_admin_list', { p_part: 'screen' }, 'جلب المجموعات')) || [];   // المزامنة التلقائية بتقرا منها
            } catch (e) { say(e.message || 'حدث خطأ', true); }
            try {
                const ls = await Promise.all(['suggested', 'approved'].map(st => Promise.all(brands.map(b => rpcS('compat_net_list', { p_brand: b.slug, p_part: 'screen', p_status: st })))));
                const flat = a => [].concat(...a.map(x => x || [])).sort((x, y) => (y.id || 0) - (x.id || 0));
                S.sug = flat(ls[0]); S.appr = flat(ls[1]);
            } catch (e) { S.sug = []; S.appr = []; say('مش قادر أجيب الاقتراحات: ' + e.message, true); }
            try {
                const rj = await Promise.all(brands.map(b => rpcS('compat_net_list', { p_brand: b.slug, p_part: 'screen', p_status: 'rejected' }).catch(() => [])));
                S.noRes = new Set();
                [].concat(...rj.map(x => x || [])).forEach(r => { const m = /^\[بدون نتيجة\]\s*(.+)$/.exec(r.group || ''); if (m) S.noRes.add(mkey(r.brand, m[1].trim())); });
            } catch (e) { /* العلامة المحلية كفاية */ }
            try {
                const rows = ((await rpcS('compat_sync_preview')) || []).filter(r => slugs.includes(r.brand) && r.part === 'screen');
                S.pending = rows.reduce((a, r) => a + (r.action !== 'ok' ? 1 : 0) + (r.new_models || 0) + (r.to_write || 0) + (r.to_clear || 0), 0);
            } catch (e) { S.pending = null; }
        }

        // ---------- الإجراءات ----------
        async function setStatus(ids, status) {
            try { await rpcS('compat_net_set_status', { p_ids: ids, p_status: status }); await loadAll(); say(status === 'approved' ? 'اتعتمد. لما تخلص دوس "٣ انشر".' : status === 'rejected' ? 'اترفض.' : 'رجع للمراجعة.'); }
            catch (e) { say(e.message, true); }
            draw();
        }
        async function editSug(r, members, name) {
            if (!members.length) { if (confirm('ده آخر جهاز في المجموعة. أرفض الاقتراح كله؟')) await setStatus([r.id], 'rejected'); return; }
            try { await rpcS('compat_net_edit', { p_id: r.id, p_group_name: name || r.group, p_members: mOut(members) }); S.open = null; await loadAll(); say('اتعدّل. لو كان معتمد رجع للمراجعة.'); }
            catch (e) { say(e.message, true); }
            draw();
        }
        async function findOne(item) {
            const { data, error } = await Promise.race([
                supabaseClient.functions.invoke('compat-net-suggest', { body: { user_id: currentUserId, brand: item.brand, brands: fam.slugs, part: 'screen', model: item.model, retry: true } }),
                new Promise((_, rej) => setTimeout(() => rej(new Error('البحث عن ' + item.model + ' اتأخر أكتر من دقيقتين. بص على Logs في Supabase.')), 130000))]);
            if (error) {
                let m = error.message; try { const j = await error.context.json(); if (j && j.message) m = j.message; } catch (e) { /* خليه */ }
                throw new Error(/not found|404/i.test(m) ? 'الدالة compat-net-suggest مش منشورة على Supabase.' : m);
            }
            if (!data || data.ok === false) throw new Error((data && data.message) || 'رد غير متوقع من الدالة');
            return data;
        }
        const staleTxt = d => d.stats ? '' : '\n⚠ الدالة المنشورة نسخة قديمة (' + (d.v || '؟') + '). انشر index.ts الجديد (v18) عشان البحث الجديد يشتغل.';
        async function runFind(item) {
            if (S.busy) return;
            S.busy = item.model; say(''); draw();
            let ok = false;
            try {
                const data = await findOne(item); const st = data.stats;
                setMark(item, data);
                if (data.rate_limited) say(data.message + staleTxt(data), true);
                else if (data.created) { S.tab = 'review'; ok = true; say('اتفحص ' + (st ? st.examined : '؟') + ' إعلان من ' + (st ? st.results : '؟') + ' نتيجة. راجع المجموعة تحت.' + staleTxt(data)); }
                else say('مفيش توافقات واضحة لـ ' + item.model + ' (ممكن فعلًا ملهوش). اتعلّم "تم البحث" ونزل آخر القايمة.\n' + (data.trace || []).join('\n') + staleTxt(data), true);
            } catch (e) { say(e.message, true); }
            S.busy = ''; await loadAll(); draw();
            if (ok) { const f = box.querySelector('.cbp-card'); if (f && f.scrollIntoView) f.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
        }
        // بحث جماعي اختياري: واحد ورا التاني (عشان مفيش مجموعات متكررة ولا ضغط على حدود الذكاء الاصطناعي)
        async function runBatch() {
            if (S.busy) return;
            const items = pickable().filter(g => S.sel.has(mkey(g.brand, g.model))).slice(0, MAX_BATCH);
            if (!items.length) return;
            if (!confirm('هبحث على ' + items.length + ' جهاز واحد ورا التاني (حوالي ' + Math.ceil(items.length * 0.7) + ' دقيقة تقريبًا، وكل جهاز بيستهلك بحثين You.com).\nسيب الصفحة مفتوحة. تقدر توقف في أي وقت.\nتكمّل؟')) return;
            const B = S.batch = { total: items.length, i: 0, cur: '', stop: false, created: 0, none: 0, skip: 0, fail: 0, err: '' };
            S.busy = 'batch'; say(''); draw();
            for (const it of items) {
                if (B.stop) break;
                if (inReview().has(mkey(it.brand, it.model))) { B.skip++; B.i++; continue; }   // دخل مجموعة من بحث سابق في الدفعة
                B.cur = it.model; draw();
                try {
                    const d = await findOne(it);
                    if (d.rate_limited) { B.err = d.message; break; }
                    setMark(it, d); if (d.created) B.created++; else B.none++;
                } catch (e) { B.fail++; B.err = e.message; if (B.fail >= 3) break; }
                B.i++; await loadAll();
            }
            S.batch = null; S.busy = ''; S.sel = new Set();
            const parts = ['خلصت ' + B.i + ' من ' + B.total, B.created + ' اتقترح لهم مجموعات', B.none + ' مفيش توافقات (اتعلّموا "تم البحث")'];
            if (B.skip) parts.push(B.skip + ' اتخطوا (دخلوا مجموعات)');
            say(parts.join(' · ') + (B.stop ? '\nوقفت بناءً على طلبك.' : '') + (B.err ? '\n⚠ ' + B.err : ''), !!B.err);
            await loadAll(); if (B.created) S.tab = 'review'; draw();
        }
        async function publishApproved() {
            const n = S.appr.length; if (!n) return say('مفيش مجموعات معتمدة تتنشر.', true), draw();
            const nm = [].concat(...S.appr.map(r => (r.members || []).filter(m => m.new).map(m => m.model + ' (' + m.brand + ')')));
            const newTxt = nm.length ? '\nوفيها ' + nm.length + ' جهاز جديد هيتضاف للموقع: ' + nm.join('، ') : '';
            if (!confirm('هتحفظ ' + n + ' مجموعة معتمدة كمجموعات حقيقية.' + newTxt + '\nمش هتظهر للزباين غير بعد خطوة المعاينة والتأكيد.\nتكمّل؟')) return;
            const out = [];
            try { for (const b of brands) out.push(String(await rpcS('compat_net_publish', { p_brand: b.slug, p_part: 'screen' }))); }
            catch (e) { say(e.message, true); return draw(); }
            await loadAll(); say(out.join('\n')); await showPreview();
        }
        async function showPreview() {
            try {
                const rows = ((await rpcS('compat_sync_preview')) || []).filter(r => slugs.includes(r.brand) && r.part === 'screen');
                const sum = f => rows.reduce((a, r) => a + (f(r) || 0), 0);
                S.prev = {
                    items: [['موديلات جديدة هتتضاف للموقع', sum(r => r.new_models)], ['مجموعات جديدة', sum(r => r.action === 'create' ? 1 : 0)],
                        ['مجموعات هتتربط بأسماء قديمة (الأسعار تفضل)', sum(r => r.action === 'link' ? 1 : 0)], ['أجهزة هتاخد اسم مجموعتها', sum(r => r.to_write)],
                        ['أجهزة هتتشال منها المجموعة القديمة', sum(r => r.to_clear)]],
                    changed: [...new Set(rows.filter(r => r.action !== 'ok' || r.new_models || r.to_write || r.to_clear).map(r => r.brand))]
                };
            } catch (e) { say(e.message, true); }
            S.tab = 'publish'; draw();
        }
        async function confirmSync() {
            const ch = S.prev ? S.prev.changed : []; if (!ch.length) return;
            if (!confirm('هتنشر تغييرات ' + ch.map(cadmBrandName).join(' و') + ' على الموقع والزباين هيشوفوها.\nتقدر تتراجع بعدها.\nتكمّل؟')) return;
            const out = [];
            try { for (const b of ch) out.push(String(await rpcS('compat_sync_run', { p_brand: b, p_part: 'screen' }))); }
            catch (e) { say('فشلت المزامنة: ' + e.message + (out.length ? '\nاتنفّذ قبلها:\n' + out.join('\n') : ''), true); return draw(); }
            S.prev = null; await loadAll(); say(out.join('\n') + '\nلو عايز تتراجع: دوس "تراجع عن آخر مزامنة".'); draw();
        }
        async function undoSync() {
            if (!confirm('هتتراجع عن آخر مزامنة اتعملت (لأي ماركة أو قطعة، مش الصفحة دي بس).\nتكمّل؟')) return;
            try { const m = await rpcS('compat_sync_undo'); await loadAll(); say(String(m)); } catch (e) { say(e.message, true); }
            draw();
        }

        // ---------- الرسم ----------
        const div = (cls, kids, txt) => cadmEl('div', Object.assign({ className: cls || '' }, txt ? { textContent: txt } : {}), kids || []);
        const hint = t => div('cadm-hint', null, t);

        function tabsBar() {
            const mk = (key, label, sub) => { const b = cadmEl('button', { type: 'button', className: 'cbp-tab' + (S.tab === key ? ' on' : ''), onclick: () => { S.tab = key; draw(); } }, [document.createTextNode(label), cadmEl('small', { textContent: sub })]); return b; };
            return div('cbp-tabs', [mk('pick', '١ اختار جهاز', pickable().filter(g => !markOf(g)).length + ' لسه'), mk('review', '٢ راجع', S.sug.length + ' مقترح'), mk('publish', '٣ انشر', S.appr.length + ' معتمد')]);
        }

        function pickTab(body) {
            body.append(hint('اختار جهاز وادوس "ابحث"، أو علّم كذا جهاز وابحث فيهم مرة واحدة (اختياري). الأجهزة اللي اتبحث عنها بتنزل آخر القايمة وعليها علامة "تم البحث"، لأن فيه أجهزة فعلًا ملهاش توافقات.'));
            const search = cadmEl('input', { className: 'cadm-in', placeholder: 'ابحث باسم الجهاز', value: S.q }); search.style.cssText = 'width:100%;margin-top:10px';
            const bar = div('cadm-row'); bar.style.marginTop = '10px';
            const list = div('');
            const visible = () => { const q = kn(S.q); return pickable().filter(g => (!S.brandSel || g.brand === S.brandSel) && (!q || kn(g.model).includes(q))); };
            const row = g => {
                const k = mkey(g.brand, g.model), mk = markOf(g);
                const f = btn(mk ? 'أعد البحث' : 'ابحث', () => runFind(g), mk ? '' : 'pri'); f.disabled = !!S.busy;
                const cb = cadmEl('input', { type: 'checkbox', checked: S.sel.has(k), disabled: !!S.busy, title: 'حدّده للبحث الجماعي' });
                cb.addEventListener('change', () => { if (cb.checked) S.sel.add(k); else S.sel.delete(k); paintBar(); });
                cb.style.cssText = 'width:20px;height:20px;flex:none';
                const name = div('', [cadmEl('b', { textContent: g.model + (multi ? ' · ' + cadmBrandName(g.brand) : ''), dir: 'auto' })]);
                name.style.cssText = 'flex:1;min-width:0';
                if (mk) name.append(cadmEl('div', { className: 'cadm-hint', textContent: '✔ تم البحث · ' + (mk === 'none' ? 'مفيش توافقات' : 'اتقترح قبل كده') }));
                const r = div('cbp-dev', [cb, name, f]); if (mk) r.style.opacity = '.7';
                return r;
            };
            const paintBar = () => {
                bar.innerHTML = '';
                const fresh = visible().filter(g => !markOf(g)).slice(0, MAX_BATCH);
                const nSel = pickable().filter(g => S.sel.has(mkey(g.brand, g.model))).length;
                if (fresh.length) bar.append(btn('حدد الظاهر اللي لسه (' + fresh.length + ')', () => { fresh.forEach(g => S.sel.add(mkey(g.brand, g.model))); paintBar(); paintList(); }));
                if (nSel) { bar.append(btn('مسح التحديد', () => { S.sel = new Set(); paintBar(); paintList(); })); const go = btn('ابحث في المحدد (' + Math.min(nSel, MAX_BATCH) + ')', runBatch, 'pri'); go.disabled = !!S.busy; bar.append(go); }
            };
            const paintList = () => {
                list.innerHTML = '';
                const vis = visible(); const fresh = vis.filter(g => !markOf(g)), seen = vis.filter(g => markOf(g));
                fresh.slice(0, LIST_MAX).forEach(g => list.append(row(g)));
                if (!pickable().length) list.append(div('s3-note', null, S.gaps.length ? 'باقي الأجهزة في المراجعة (تاب ٢) أو المعتمد (تاب ٣)' : 'كل الأجهزة ليها مجموعة 🎉'));
                else if (!vis.length) list.append(div('s3-note', null, 'مفيش نتيجة للبحث'));
                else if (!fresh.length) list.append(div('s3-note', null, 'كل الأجهزة الظاهرة اتبحث عنها. مفيش جديد 👌'));
                if (fresh.length > LIST_MAX) list.append(hint('... و' + (fresh.length - LIST_MAX) + ' كمان. اكتب جزء من الاسم تلاقيهم.'));
                if (seen.length) { list.append(hint('اتبحث عنهم قبل كده (' + seen.length + '): جايز فعلًا ملهومش توافقات.')); seen.slice(0, LIST_MAX).forEach(g => list.append(row(g))); }
            };
            search.addEventListener('input', () => { S.q = search.value; paintBar(); paintList(); });
            body.append(search);
            if (multi) {
                const chips = div('s3-chips'); chips.style.marginTop = '8px';
                [['', 'الكل']].concat(brands.map(b => [b.slug, b.name])).forEach(([slug, label]) => chips.append(btn(label, () => { S.brandSel = slug; draw(); }, S.brandSel === slug ? 'pri' : '')));
                body.append(chips);
            }
            body.append(bar, list); paintBar(); paintList();
        }

        function reviewCard(r) {
            const ms = r.members || [];
            const c = div('cbp-card');
            c.append(div('cbp-top', [cadmEl('b', { textContent: r.target_group ? 'إضافة لـ ' + r.target_group : r.group, dir: 'auto' }), cadmEl('span', { className: 'cbp-chip', textContent: CONF_AR[r.confidence] || '' })]));
            const hasN = ms.some(m => m.n);
            c.append(hint(ms.length + ' جهاز' + (hasN ? ' · الرقم = عدد الإعلانات اللي ظهر فيها الجهاز مع الأساسي' : '')));
            const chips = div('cbp-ms');
            ms.forEach((m, i) => {
                const kids = [cadmEl('span', { textContent: m.model + (m.new ? ' 🆕' : ''), dir: 'auto' })];
                if (m.n) kids.push(cadmEl('i', { className: countCls(m.n), textContent: 'ظهر في ' + m.n }));
                else if (i === 0 && hasN) kids.push(cadmEl('i', { className: 'base', textContent: 'الأساسي' }));
                kids.push(cadmEl('button', { type: 'button', textContent: '✕', title: 'شيل الجهاز', onclick: () => editSug(r, ms.filter(x => x !== m)) }));
                chips.append(cadmEl('span', { className: 'cbp-m' }, kids));
            });
            c.append(chips);
            const nn = ms.filter(m => m.new);
            if (nn.length) c.append(hint('🆕 مش موجود في الموقع، هيتضاف كجهاز جديد عند النشر: ' + nn.map(m => m.model + ' (' + m.brand + ')').join('، ') + '. شيله بـ ✕ لو الاسم مش مظبوط.'));
            if (r.note && r.note.charAt(0) === '⚠') c.append(hint(r.note.split(' — ')[0]));
            const src = (r.sources || []).filter(x => x && /^https?:\/\//i.test(x.url || '')).slice(0, 6);
            if (src.length) { const d = div('cadm-hint'); d.append(document.createTextNode('المصادر: ')); src.forEach(x => { let h = x.url; try { h = new URL(x.url).hostname.replace(/^www\./, ''); } catch (e) { /* خليه */ } d.append(cadmEl('a', { href: x.url, target: '_blank', rel: 'noopener noreferrer', textContent: h + '  ' })); }); c.append(d); }
            const addBtn = btn(S.open === r.id ? 'إغلاق' : '＋ ضيف جهاز', () => { S.open = S.open === r.id ? null : r.id; draw(); });
            const acts = div('cadm-row', [btn('✓ اعتمد', () => setStatus([r.id], 'approved'), 'pri'), btn('✗ ارفض', () => setStatus([r.id], 'rejected')), addBtn]); acts.style.marginTop = '10px';
            c.append(acts);
            if (S.open === r.id) {
                const has = new Set(ms.map(m => mkey(m.brand || r.brand, m.model)));
                const inp = cadmEl('input', { className: 'cadm-in', placeholder: 'ابحث عن جهاز ناقص تضيفه' }); inp.style.cssText = 'width:100%;margin-top:10px';
                const out = div(''); out.style.marginTop = '6px';
                const paint = () => {
                    out.innerHTML = ''; const q = kn(inp.value);
                    const l = S.gaps.filter(g => !has.has(mkey(g.brand, g.model)) && (!q || kn(g.model).includes(q))).slice(0, 8);
                    l.forEach(g => { const b = btn(g.model + (multi ? ' · ' + cadmBrandName(g.brand) : ''), () => editSug(r, ms.concat([{ brand: g.brand, model: g.model }]))); b.style.cssText = 'display:block;width:100%;margin-top:6px;text-align:start'; out.append(b); });
                    if (!l.length) out.append(hint('مفيش جهاز ناقص بالاسم ده'));
                };
                inp.addEventListener('input', paint); c.append(inp, out); paint();
            }
            return c;
        }
        const CONF_AR = { high: 'ثقة عالية', medium: 'ثقة متوسطة', low: 'ثقة منخفضة' };

        function reviewTab(body) {
            if (!S.sug.length) { body.append(hint('مفيش حاجة مستنية مراجعتك. اختار جهاز من "١" وابحث عنه.')); return; }
            body.append(hint('راجع كل مجموعة: شيل الغلط بـ ✕ أو ضيف جهاز، وبعدين اعتمد.'));
            const high = S.sug.filter(r => r.confidence === 'high');
            if (high.length) { const h = btn('اعتمد كل العالي (' + high.length + ')', () => setStatus(high.map(r => r.id), 'approved')); h.style.marginTop = '8px'; body.append(h); }
            S.sug.slice(0, 30).forEach(r => body.append(reviewCard(r)));
            if (S.sug.length > 30) body.append(hint('... و' + (S.sug.length - 30) + ' كمان. اعتمد/ارفض وهتظهر الباقي.'));
        }

        function publishTab(body) {
            body.append(hint(S.pending === null ? '' : (S.pending ? 'فيه ' + S.pending + ' تغيير معلّق لسه ما اتزامنش على الموقع.' : 'كل حاجة متزامنة مع الموقع.')));
            const pub = btn('انشر المعتمد (' + S.appr.length + ')', publishApproved, 'pri cbp-big-btn'); pub.disabled = !S.appr.length;
            body.append(pub);
            S.appr.slice(0, 30).forEach(r => {
                const c = div('cbp-card', [div('cbp-top', [cadmEl('b', { textContent: r.target_group ? 'إضافة لـ ' + r.target_group : r.group, dir: 'auto' })])]);
                c.append(hint((r.members || []).map(m => m.model).join('، ')));
                const b = btn('↩ رجّعه للمراجعة', () => setStatus([r.id], 'suggested')); b.style.marginTop = '8px'; c.append(b); body.append(c);
            });
            if (!S.appr.length) body.append(hint('اعتمد مجموعات من "٢ راجع" الأول.'));
            if (S.prev) {
                const p = div('cbp-card', [cadmEl('b', { textContent: 'معاينة: ده اللي هيتغيّر على الموقع' })]);
                S.prev.items.forEach(i => { if (i[1]) p.append(div('cadm-msg', null, i[0] + ': ' + i[1])); });
                if (!S.prev.changed.length) p.append(div('cadm-msg', null, 'مفيش تغييرات معلّقة.'));
                const go = btn('تأكيد النشر على الموقع', confirmSync, 'ok'); go.disabled = !S.prev.changed.length;
                const r2 = div('cadm-row', [go, btn('لاحقًا', () => { S.prev = null; draw(); })]); r2.style.marginTop = '10px'; p.append(r2); body.append(p);
            }
            const more = div('cadm-row', [btn('معاينة التغييرات', showPreview), btn('تراجع عن آخر مزامنة', undoSync)]); more.style.marginTop = '12px'; body.append(more);
        }

        function draw() {
            box.innerHTML = '';
            box.append(tabsBar());
            const msg = div('cadm-msg' + (S.err ? ' err' : ''), null, S.msg); msg.style.cssText = 'margin-top:10px;white-space:pre-line;cursor:pointer;display:' + (S.msg ? '' : 'none');
            msg.title = 'دوس عشان تخفي الرسالة'; msg.onclick = () => { S.msg = ''; msg.style.display = 'none'; };
            box.append(msg);
            if (S.busy) {
                const B = S.batch;
                const c = div('cbp-card', [cadmEl('b', { textContent: B ? 'بحث جماعي: ' + Math.min(B.i + 1, B.total) + ' من ' + B.total + (B.cur ? ' · ' + B.cur : '') : 'بدوّر على ' + S.busy + ' وبعدّ الإعلانات...' }), hint('كل جهاز ياخد من 20 لـ 60 ثانية. سيب الصفحة مفتوحة.'), div('cbp-ld', [cadmEl('i')])]);
                if (B) { const st = btn(B.stop ? 'هيوقف بعد الجهاز الحالي...' : 'وقّف بعد الجهاز ده', () => { B.stop = true; draw(); }); st.disabled = B.stop; st.style.marginTop = '10px'; c.append(st); }
                c.style.marginTop = '10px'; box.append(c);
            }
            const body = div(''); body.style.marginTop = '10px'; box.append(body);
            if (S.tab === 'pick') pickTab(body); else if (S.tab === 'review') reviewTab(body); else publishTab(body);
            const foot = div('cadm-row', [btn('الشكل القديم للصفحة', () => partPageClassic('screen', filter))]); foot.style.marginTop = '18px'; box.append(foot);
        }

        box.innerHTML = '<div class="cadm-hint">جاري التحميل...</div>';
        await loadAll();
        if (S.sug.length && !pickable().length) S.tab = 'review';
        draw();
    }
    function partPage(partKey, filter) { return partKey === 'screen' ? screenPage(filter) : partPageClassic(partKey, filter); }
    window.cbpPartOpen = partPage;
    window.cbpOpen = () => brandPage(null);

    // ---------- نقطة الدخول: زرار فوق شاشة اختيار القطعة ----------
    const origParts = cadmPartsScreen;
    cadmPartsScreen = function () {
        const r = origParts.apply(this, arguments);
        const box = document.getElementById('cadmBox');
        if (box && !document.getElementById('cbpEntry')) {
            const b = btn('صفحة الماركة (تجريبي)', window.cbpOpen, 'pri');
            b.id = 'cbpEntry'; b.style.marginBottom = '12px';
            box.insertBefore(b, box.firstChild);
        }
        return r;
    };
})();
