// صفحة الماركة (17) - بتتحمّل بعد 16-compat-net.js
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

    async function partPage(partKey, filter) {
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
