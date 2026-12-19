// صفحة الماركة (17) - بتتحمّل بعد 16-compat-net.js
// المرحلة 1 من خطة التوافقات الموحّد: هيكل الصفحة (عرض فقط). مفيش كتابة في قاعدة البيانات خالص.
// بتظهر كزرار "صفحة الماركة (تجريبي)" فوق شاشة اختيار القطعة، والشاشات القديمة زي ما هي.
// للتراجع عن الملف كله: امسح سطر <script> بتاعه من index.html.
(function () {
    'use strict';
    if (typeof cadmPartsScreen !== 'function' || typeof cadmShell !== 'function' || typeof cadmEl !== 'function') return;

    // القطع المدعومة في الصفحة (الشاشة الأول، وبعدها البطارية)
    const PARTS = [
        { key: 'screen', name: 'الشاشة', net: true },
        { key: 'battery', name: 'البطارية', net: false }   // بحث البطارية في المرحلة 5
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
                // مؤقتًا: بنوجّه للشاشات الحالية لحد ما المراحل 2 و3 و4 تتبني جوه الصفحة
                cadm.partObj = cadm.parts.find(x => x.key === step.part) || cadm.partObj;
                if (step.kind === 'gaps' && cadm.partObj) return cadmTableScreen();
                if (typeof cadmNetScreen === 'function' || typeof window.cadmNetScreen === 'function') return window.cadmNetScreen();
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
                stats.append(cadmEl('span', { className: 'cbp-chip', textContent: 'البحث من النت للبطارية قريبًا' }));
            }
            card.append(stats);
            card.append(cadmEl('div', { className: 'cadm-row' }, [
                btn('افتح جدول ' + p.name, () => { cadm.partObj = cadm.parts.find(x => x.key === p.key) || cadm.partObj; cadmTableScreen(); })]));
            card.lastChild.style.marginTop = '10px';
            box.append(card);
        });

        box.append(cadmEl('div', { className: 'cadm-hint', textContent: 'الصفحة دي عرض فقط في المرحلة دي. الأرقام من نفس دوال التغطية والمزامنة الحالية.' }));
    }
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
