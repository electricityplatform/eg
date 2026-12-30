// إدارة التوافقات (18): ملف التوافقات الوحيد (اتدمج فيه اللي كان محتاجينه من 15 و16 و17)
// الشاشات: ماركة ← قطعة ← لوحة القطعة ← (بحث | معاينة | منشورة | لم نجد | توحيد البطاريات) + مجموعة يدوية.
// الأساس (cadm*) لسه في dashboard.js.
(function () {
    'use strict';
    if (typeof renderCompatAdminScreen !== 'function' || typeof cadmEl !== 'function' || typeof cadmShell !== 'function'
        || typeof cadmRpc !== 'function' || typeof cadm === 'undefined') return;

    const GROUPABLE = ['screen', 'battery', 'internal_speaker', 'external_speaker', 'socket'];
    const NET_PARTS = ['screen', 'battery'];          // البحث عبر الإنترنت متاح للشاشة والبطارية بس. الباقي يدوي.
    const LBL = { screen: 'الشاشة', battery: 'البطارية', internal_speaker: 'سماعة داخلية', external_speaker: 'سماعة خارجية', socket: 'سوكت' };
    const ORDER = ['apple', 'samsung', 'xiaomi', 'redmi', 'oppo', 'realme', 'huawei', 'honor', 'infinix', 'techno', 'tecno', 'itel', 'vivo', 'nokia'];
    const LIST_MAX = 100, MAX_BATCH = 50, CARD_MAX = 40;
    const CONF_AR = { high: 'ثقة عالية', medium: 'ثقة متوسطة', low: 'ثقة منخفضة' };
    const NOSRC = /^\[بدون نتيجة\]\s*(.+)$/;           // نفس علامة "بدون نتيجة" اللي بتكتبها دالة البحث

    // ---------- منطق نقي ----------
    const kn = s => String(s || '').toLowerCase().replace(/[\s\-_]+/g, '');
    const mkey = (b, m) => b + '|' + kn(m);
    // أرقام الطراز: من موديلات الموقع (عمود model_code). بحث بالاسم أو بالرقم، مع "SM-" أو من غيرها
    async function codeBook(slugs) {
        try { await Promise.all(slugs.map(b => cadmModels(b))); } catch (e) { /* من غير أرقام، البحث بالاسم شغال */ }
        const m = new Map();
        slugs.forEach(b => ((cadm.rowsCache || {})[b] || []).forEach(r => { if (r.model_code) m.set(mkey(b, r.model_name), String(r.model_code)); }));
        const of = (b, mo) => m.get(mkey(b, mo)) || '';
        return {
            of,
            text: (b, mo) => (of(b, mo) ? mo + ' · ' + of(b, mo) : mo),
            hit: (b, mo, q) => { const c = kn(of(b, mo)); const p = kn(s3Plus(q)); return kn(s3Plus(mo)).includes(p) || c.includes(q) || c.includes(q.replace(/^sm(?=[a-z]\d)/, '')); }
        };
    }
    function arName(name) {
        const parts = String(name == null ? '' : name).split(/\s+[-–—]\s+/);
        if (parts.length < 2) return String(name == null ? '' : name);
        const ar = parts.filter(p => /[\u0600-\u06FF]/.test(p));
        return (ar.length ? ar : parts).join(' - ');
    }
    const pctOf = (total, missing) => (total ? Math.round(((total - missing) / total) * 100) : 100);
    const level = p => (p >= 90 ? 'ok' : p >= 60 ? 'mid' : 'bad');
    function partStats(cov, slugs, key) {
        let total = 0, covered = 0;
        (cov || []).filter(r => slugs.includes(r.brand)).forEach(r => { total += r.total || 0; covered += ((r.covered || {})[key]) || 0; });
        const missing = Math.max(total - covered, 0);
        return { total, covered, missing, pct: pctOf(total, missing) };
    }
    const pendingCount = r => (r.action !== 'ok' ? 1 : 0) + (r.new_models || 0) + (r.to_write || 0) + (r.battery_writes || 0) + (r.to_clear || 0);
    function cnt(n, one, two, few, many) { if (n === 1) return one; if (n === 2) return two; return n + ' ' + (n >= 3 && n <= 10 ? few : many); }
    // "ما الذي سيتغير على الموقع؟" من المجموعات المعتمدة
    function summarize(appr) {
        const g = appr.length;
        const ms = [].concat(...appr.map(r => r.members || []));
        const newN = ms.filter(m => m.new).length, oldN = ms.length - newN;
        const out = [];
        if (g) out.push(cnt(g, 'مجموعة جديدة', 'مجموعتان جديدتان', 'مجموعات جديدة', 'مجموعة جديدة'));
        if (oldN) out.push(cnt(oldN, 'جهاز واحد سيأخذ اسم مجموعته', 'جهازان سيأخذان اسم مجموعتهما', 'أجهزة ستأخذ اسم مجموعتها', 'جهازًا سيأخذ اسم مجموعته'));
        if (newN) out.push(cnt(newN, 'جهاز جديد واحد سيضاف للموقع', 'جهازان جديدان سيضافان للموقع', 'أجهزة جديدة ستضاف للموقع', 'جهازًا جديدًا سيضاف للموقع'));
        return out.join(' · ');
    }
    const famAr = F => F.brands.map(b => arName(b.name)).join(' + ');

    // ---------- أدوات واجهة ----------
    const el = (tag, cls, text, props) => { const e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; if (props) Object.assign(e, props); return e; };
    const add = (p, ...c) => { c.forEach(x => { if (x) p.append(x); }); return p; };
    const btn = (label, fn, cls) => el('button', 'hub-btn' + (cls ? ' ' + cls : ''), label, { type: 'button', onclick: fn });
    const ltr = (t, cls) => el('span', cls || '', t, { dir: 'ltr' });
    const chip = (t, cls) => { const c = el('span', 'hub-chip' + (cls ? ' ' + cls : ''), t, { dir: 'ltr' }); return c; };
    const msgBox = () => { const m = el('div', 'hub-msg'); m.style.display = 'none'; m.say = (t, err) => { m.textContent = t || ''; m.className = 'hub-msg' + (err ? ' err' : ''); m.style.display = t ? '' : 'none'; }; return m; };
    async function rpcS(fn, args) {
        const { data, error } = await supabaseClient.rpc(fn, Object.assign({ p_user_id: currentUserId }, args || {}));
        if (error) throw new Error(error.message);
        if (typeof data === 'string' && /^\s*[\[{]/.test(data)) { try { return JSON.parse(data); } catch (e) { /* نص عادي */ } }
        return data;
    }
    function injectStyle() {
        if (document.getElementById('hub-style')) return;
        const s = document.createElement('style');
        s.id = 'hub-style';
        s.textContent = [
            '.hub-sub{display:block;font-size:.74rem;font-weight:600;color:var(--s3-sub);margin-top:2px}',
            '.hub-q{width:100%;padding:12px 14px;border-radius:16px;border:1px solid var(--s3-line);background:var(--s3-card);color:var(--s3-ink);font:inherit;font-size:.86rem;margin-bottom:10px}',
            '.hub-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}',
            '.hub-fam{min-height:64px;padding:10px 6px;border-radius:18px;border:1px solid var(--s3-line);background:var(--s3-card);color:var(--s3-ink);font:inherit;font-weight:800;font-size:.84rem;line-height:1.5;cursor:pointer}',
            '.hub-fam.on{border-color:var(--s3-g);box-shadow:0 0 0 1px var(--s3-g) inset}',
            '.hub-h{font-weight:800;font-size:.92rem;color:var(--s3-ink);margin:16px 2px 8px}',
            '.hub-prow{display:flex;align-items:center;justify-content:space-between;gap:10px;width:100%;padding:14px;margin-top:8px;border-radius:18px;border:1px solid var(--s3-line);background:var(--s3-card);color:var(--s3-ink);font:inherit;font-weight:800;font-size:.88rem;cursor:pointer}',
            '.hub-prow small{font-size:.74rem;font-weight:700;color:var(--s3-sub)}',
            '.hub-adv{width:100%;margin-top:14px;padding:12px;border-radius:16px;border:1px solid var(--s3-line);background:var(--s3-card);color:var(--s3-ink);font:inherit;font-weight:700;font-size:.82rem;line-height:1.7;cursor:pointer}',
            '.hub-card{border:1px solid var(--s3-line);border-radius:20px;background:var(--s3-card);padding:14px;margin-top:10px}',
            '.hub-pct{font-size:2rem;font-weight:900}',
            '.hub-pct.ok{color:#4ADE80}.hub-pct.mid{color:#EAB308}.hub-pct.bad{color:#F87171}',
            '.hub-bar{height:10px;border-radius:99px;background:var(--s3-soft);overflow:hidden;margin:8px 0 12px}',
            '.hub-bar i{display:block;height:100%;background:var(--s3-g);border-radius:99px}',
            '.hub-pills{display:flex;gap:8px;flex-wrap:wrap}',
            '.hub-pill{padding:7px 12px;border-radius:99px;font-size:.76rem;font-weight:800}',
            '.hub-pill.g{background:rgba(74,222,128,.14);color:#4ADE80}.hub-pill.r{background:rgba(248,113,113,.14);color:#F87171}.hub-pill.y{background:rgba(234,179,8,.16);color:#EAB308}',
            '.hub-step{display:flex;align-items:center;gap:12px;padding:14px;margin-top:10px;border-radius:20px;border:1px solid var(--s3-line);background:var(--s3-card);color:var(--s3-ink);cursor:pointer}',
            '.hub-step.off{opacity:.55;cursor:default}',
            '.hub-num{flex:none;width:34px;height:34px;border-radius:12px;background:var(--s3-soft);color:var(--s3-t);font-weight:900;display:flex;align-items:center;justify-content:center}',
            '.hub-step b{display:block;font-size:.9rem}.hub-step small{display:block;color:var(--s3-sub);font-size:.76rem;margin-top:2px}',
            '.hub-btn{padding:10px 14px;border-radius:14px;border:1px solid var(--s3-line);background:transparent;color:var(--s3-ink);font:inherit;font-weight:800;font-size:.82rem;cursor:pointer}',
            '.hub-btn.pri{background:var(--s3-g);color:#0E1317;border-color:transparent}',
            '.hub-btn.big{width:100%;padding:14px;font-size:.9rem;border-radius:18px}',
            '.hub-btn[disabled]{opacity:.5;cursor:not-allowed}',
            '.hub-row{display:flex;gap:8px;flex-wrap:wrap;margin-top:10px}',
            '.hub-note{font-size:.76rem;color:var(--s3-sub);line-height:1.8;margin-top:12px}',
            '.hub-msg{margin-top:10px;padding:10px 12px;border-radius:14px;background:var(--s3-soft);color:var(--s3-ink);font-size:.8rem;line-height:1.8;white-space:pre-line}',
            '.hub-msg.err{background:rgba(248,113,113,.14);color:#F87171}',
            '.hub-tabs{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:6px}',
            '.hub-tab{padding:10px 14px;border-radius:16px;border:1px solid var(--s3-line);background:var(--s3-card);color:var(--s3-ink);font:inherit;font-weight:800;font-size:.82rem;cursor:pointer}',
            '.hub-tab.on{background:var(--s3-g);color:#0E1317;border-color:transparent}',
            '.hub-top{display:flex;align-items:center;justify-content:space-between;gap:8px}',
            '.hub-name{font-weight:800;font-size:.92rem;color:var(--s3-ink);unicode-bidi:isolate}',
            '.hub-tag{padding:5px 12px;border-radius:99px;font-size:.72rem;font-weight:800;white-space:nowrap}',
            '.hub-tag.y{background:rgba(234,179,8,.16);color:#EAB308}.hub-tag.b{background:rgba(96,165,250,.16);color:#60A5FA}.hub-tag.g{background:rgba(74,222,128,.14);color:#4ADE80}.hub-tag.r{background:rgba(248,113,113,.14);color:#F87171}.hub-tag.n{background:var(--s3-soft);color:var(--s3-sub)}',
            '.hub-chips{display:flex;gap:6px;flex-wrap:wrap;margin-top:10px}',
            '.hub-chip{display:inline-flex;align-items:center;gap:6px;padding:5px 11px;border-radius:99px;background:var(--s3-soft);color:var(--s3-ink);font-size:.76rem;font-weight:700;unicode-bidi:isolate}',
            '.hub-chip.more{background:transparent;color:var(--s3-sub)}',
            '.hub-chip button{border:0;background:transparent;color:#F87171;font-weight:900;cursor:pointer;padding:0 2px}',
            '.hub-meta{font-size:.76rem;color:var(--s3-sub);margin-top:10px}',
            '.hub-dev{display:flex;align-items:center;gap:10px;padding:10px 12px;margin-top:8px;border-radius:16px;border:1px solid var(--s3-line);background:var(--s3-card)}',
            '.hub-dev .hub-name{flex:1;min-width:0}',
            '.hub-dev input[type=checkbox]{width:18px;height:18px;accent-color:var(--s3-g)}',
            '.hub-list{padding-bottom:84px}',
            '.hub-sticky{position:sticky;bottom:6px;margin-top:14px;z-index:4;background:var(--s3-card);border:1px solid var(--s3-line);border-radius:18px;padding:8px;box-shadow:0 -6px 18px -10px rgba(0,0,0,.45)}',
            '.hub-panel{border:1px solid var(--s3-g);border-radius:20px;background:var(--s3-card);padding:14px;margin-top:14px}',
            '.hub-panel h4{font-weight:800;font-size:.95rem;margin-bottom:6px}',
            '.hub-in{width:100%;padding:10px 12px;border-radius:14px;border:1px solid var(--s3-line);background:var(--s3-soft);color:var(--s3-ink);font:inherit;font-size:.84rem;margin-top:8px}',
            '.hub-pick{display:flex;gap:8px;margin-top:8px}.hub-pick select{flex:none;max-width:40%}.hub-pick input{flex:1;min-width:0}',
            '.hub-link{display:block;font-size:.76rem;color:#60A5FA;margin-top:6px;overflow-wrap:anywhere}',
            '.hub-imgs{display:flex;gap:8px;overflow-x:auto;margin-top:8px}',
            '.hub-img{flex:none;width:110px;height:110px;object-fit:contain;border-radius:12px;background:#fff;margin-top:6px;cursor:pointer}',
            '.hub-chip.off{opacity:.5;text-decoration:line-through}.hub-chip.solo{box-shadow:0 0 0 1px #EAB308 inset}',
            'button.hub-chip{border:0;font-family:inherit;cursor:pointer}',
            '.hub-ask{display:inline-flex;flex:none;align-items:center;justify-content:center;gap:6px;margin-top:8px;padding:8px 10px;border-radius:99px;border:1px solid var(--s3-line);color:var(--s3-ink);font-size:.74rem;font-weight:800;text-decoration:none;white-space:nowrap}',
            '.hub-dev.proof{gap:8px;padding:12px 10px}.hub-dev.proof .hub-ask{margin-top:0}',
            '.hub-info{flex:1;min-width:0;text-align:left;color:var(--s3-ink)}.hub-info b{display:block;font-size:.9rem;line-height:1.35;overflow-wrap:anywhere}',
            '.hub-codes{display:flex;flex-wrap:wrap;gap:5px;margin-top:6px}.hub-codes .hub-chip{background:transparent;border:1px solid var(--s3-line);padding:3px 9px;font-size:.72rem}',
            '.hub-btn.hub-src{flex:none;width:58px;padding:10px 4px;white-space:pre-line;line-height:1.5}'
        ].join('\n');
        (document.head || document.documentElement).appendChild(s);
    }
    function shell(back, title, sub) {
        injectStyle();
        const box = cadmShell(back, title);
        const t = document.querySelector('#appContainer .s3-title');
        if (t) { t.textContent = title; if (sub) t.append(el('small', 'hub-sub', sub)); }
        return box;
    }

    // ---------- الحالة ----------
    const H = { fi: null, key: null };
    const fam = () => cadm.fams[H.fi];
    const lsKey = () => 'hub-mk-' + fam().slugs.join('+') + '-' + H.key;
    const lsGet = () => { try { return JSON.parse(localStorage.getItem(lsKey()) || '{}') || {}; } catch (e) { return {}; } };
    const lsSet = m => { try { localStorage.setItem(lsKey(), JSON.stringify(m)); } catch (e) { /* مش مهم */ } };

    // تحميل كل بيانات القطعة مرة واحدة (كل جزء لو فشل بيتسجل ومبيوقفش الباقي)
    async function loadData(key) {
        const F = fam(), slugs = F.slugs, net = NET_PARTS.includes(key);
        const D = { key, slugs, net, cov: [], groups: [], gaps: [], sug: [], appr: [], rej: [], noRes: new Set(), mark: lsGet(), pending: 0, errs: [] };
        const safe = async (p, d) => { try { return await p; } catch (e) { D.errs.push(e.message); return d; } };
        const [cov, groups, gaps, nets, prev] = await Promise.all([
            safe(rpcS('compat_admin_coverage'), []),
            safe(rpcS('compat_admin_list', { p_part: key }), []),
            Promise.all(slugs.map(b => safe(rpcS('compat_admin_gaps', { p_brand: b, p_kind: key }), []).then(rows => (rows || []).map(r => ({ brand: b, model: r.model }))))),
            net ? Promise.all(slugs.map(b => safe(rpcS('compat_net_list', { p_brand: b, p_part: key }), []))) : Promise.resolve([]),
            // للعدّاد بس: لو اتأخرت مانوقفش الشاشة عليها
            Promise.race([rpcS('compat_sync_preview').catch(() => []), new Promise(r => setTimeout(() => r([]), 2500))])
        ]);
        D.cov = cov || [];
        D.groups = (groups || []).filter(g => (g.members || []).some(m => slugs.includes(m.brand)));
        cadm.groupsAll = groups || [];        // المزامنة التلقائية في الشاشات القديمة بتقرا منها
        D.gaps = [].concat(...gaps);
        const all = [].concat(...nets.map(x => x || [])).sort((a, b) => (b.id || 0) - (a.id || 0));
        D.sug = all.filter(r => r.status === 'suggested');
        D.appr = all.filter(r => r.status === 'approved');
        all.filter(r => r.status === 'rejected').forEach(r => {
            const m = NOSRC.exec(r.group || '');
            if (m) D.noRes.add(mkey(r.brand, m[1].trim())); else D.rej.push(r);
        });
        D.pending = (prev || []).filter(r => slugs.includes(r.brand) && r.part === key).reduce((n, r) => n + pendingCount(r), 0);
        D.inReview = new Set();
        [].concat(D.sug, D.appr).forEach(r => (r.members || []).forEach(m => D.inReview.add(mkey(m.brand || r.brand, m.model))));
        D.pickable = D.gaps.filter(g => !D.inReview.has(mkey(g.brand, g.model)));
        D.markOf = g => { const k = mkey(g.brand, g.model); return D.noRes.has(k) ? 'none' : (D.mark[k] || ''); };
        D.none = D.pickable.filter(g => D.markOf(g) === 'none');
        return D;
    }
    async function load(box, key) {
        box.innerHTML = '<div class="s3-empty">جاري التحميل...</div>';
        try {
            const D = await loadData(key);
            if (!document.body.contains(box)) return null;
            box.innerHTML = '';
            return D;
        } catch (e) { box.innerHTML = ''; box.append(el('div', 'hub-msg err', e.message || 'حدث خطأ')); return null; }
    }
    function warnErrs(box, D) { if (D.errs.length) box.prepend(el('div', 'hub-msg err', 'تعذر تحميل جزء من البيانات: ' + D.errs[0])); }

    // دالة البحث نفسها اللي بتستخدمها صفحة الماركة (compat-net-suggest)
    async function findOne(item, key) {
        const { data, error } = await Promise.race([
            supabaseClient.functions.invoke('compat-net-suggest', { body: { user_id: currentUserId, brand: item.brand, brands: fam().slugs, part: key, model: item.model, retry: true } }),
            new Promise((_, rej) => setTimeout(() => rej(new Error('البحث عن ' + item.model + ' اتأخر أكتر من دقيقتين. بص على Logs في Supabase.')), 130000))]);
        if (error) {
            let m = error.message; try { const j = await error.context.json(); if (j && j.message) m = j.message; } catch (e) { /* خليه */ }
            throw new Error(/not found|404/i.test(m) ? 'الدالة compat-net-suggest مش منشورة على Supabase.' : m);
        }
        if (!data || data.ok === false) throw new Error((data && data.message) || 'رد غير متوقع من الدالة');
        return data;
    }
    function setMark(D, item, data) {
        if (!data || data.rate_limited) return;
        const v = data.created ? 'found' : (data.stats ? 'none' : '');
        if (!v) return;
        D.mark[mkey(item.brand, item.model)] = v; lsSet(D.mark);
    }
    function openLegacy() {
        cadm.fam = fam(); cadm.partObj = cadm.parts.find(p => p.key === H.key) || { name: LBL[H.key], key: H.key };
        cadmTableScreen();
    }

    // معاينة المزامنة بتاخد timeout من قاعدة البيانات: من غير رسالة منبثقة، والشاشة نفسها بتتصرف مع الخطأ
    if (typeof cadmSyncRows === 'function') cadmSyncRows = async () => (await rpcS('compat_sync_preview')) || [];

    // ================= استثناءات البطارية + أسماء المجموعات المشكوك فيها =================
    // اسم شكله مش كود بطارية (معالج، أو اسم جهاز)
    const oddName = n => /^(GE\d{4}|MT\d{4}.*)$|mali|adreno|powervr|helio|snapdragon|exynos|unisoc|galaxy|redmi|iphone|poco|منفرد/i.test(String(n || '').trim());
    const loadExceptions = async () => (await rpcS('compat_exceptions')) || [];

    async function exceptionsScreen() {
        const box = shell('renderCompatAdminScreen()', 'استثناءات البطارية', 'أجهزة في مجموعة كودها مختلف');
        const msg = msgBox(), list = el('div'); add(box, msg, list);
        async function act(x, action) {
            const q = action === 'remove'
                ? 'هيتشال ' + x.model + ' من المجموعة "' + x.group + '" ومن الموقع على طول. تكمّل؟'
                : 'إلغاء الاستثناء معناه إن المزامنة الجاية هتكتب "' + (x.group || x.group_code) + '" كود لـ ' + x.model + (x.code ? ' بدل "' + x.code + '"' : '') + '. تكمّل؟';
            if (!confirm(q)) return;
            try { const t = await rpcS('compat_exception_action', { p_id: x.id, p_action: action }); await load(); msg.say(String(t)); }
            catch (e) { msg.say(e.message, true); }
        }
        async function load() {
            msg.say('جاري التحميل...'); list.innerHTML = '';
            let rows, groups, odd = [];
            try {
                rows = await loadExceptions();
                groups = (await rpcS('compat_admin_list', { p_part: 'battery' })) || [];
                odd = groups.filter(g => oddName(g.group));
            } catch (e) { return msg.say(e.message + '\nلو الدالة مش موجودة: شغّل ملف compat_exceptions.sql الأول.', true); }
            list.innerHTML = '';
            if (odd.length) add(list, add(el('div', 'hub-card'), el('b', '', 'أسماء مجموعات شكلها مش كود بطارية'),
                ...odd.map(g => el('div', 'hub-meta', g.group + ': ' + g.members.map(m => m.model).join('، '), { dir: 'auto' }))));
            rows.sort((a, b) => !!a.code - !!b.code).forEach(x => {
                const c = el('div', 'hub-card');
                add(c, add(el('div', 'hub-top'), ltr(x.model, 'hub-name'), el('span', 'hub-tag ' + (x.code ? 'n' : 'r'), x.code ? 'له كود' : 'من غير كود')),
                    el('div', 'hub-meta', 'المجموعة: ' + (x.group || 'مش في مجموعة')),
                    el('div', 'hub-meta', 'كوده دلوقتي: ' + (x.code || 'فاضي') + ' · كوده القديم: ' + (x.old_code || 'مفيش')),
                    add(el('div', 'hub-row'), x.group ? btn('شيله من المجموعة', () => act(x, 'remove')) : null, btn('إلغاء الاستثناء', () => act(x, 'cancel'))));
                list.append(c);
            });
            if (!rows.length) list.append(el('div', 'hub-note', 'مفيش استثناءات.'));
            msg.say('');
        }
        await load();
    }

    // ================= حالة المزامنة (أحمر = محتاج مزامنة، أخضر = تمام، رمادي = مقدرناش نتأكد) =================
    let noStatusFn = false;
    async function syncRows(brand, part) {
        if (!noStatusFn) {
            try { return (await rpcS('compat_sync_status', { p_brand: brand, p_part: part })) || []; }
            catch (e) { if (!/Could not find the function|schema cache/i.test(e.message)) throw e; noStatusFn = true; }
        }
        return ((await rpcS('compat_sync_preview')) || []).filter(r => r.brand === brand && r.part === part);
    }
    async function syncCheck(pairs, onStep) {
        const out = []; let i = 0;
        const one = async () => {
            while (i < pairs.length) {
                const x = Object.assign({}, pairs[i++]);
                try { x.rows = (await syncRows(x.brand, x.part)).filter(r => pendingCount(r) > 0); x.state = x.rows.length ? 'red' : 'green'; }
                catch (e) { x.state = 'unknown'; x.err = e.message; x.rows = []; }
                out.push(x); if (onStep) onStep(out.length, pairs.length);
            }
        };
        await Promise.all([one(), one(), one()]);
        if (out.some(x => x.part === 'battery')) {
            let ex = null; try { ex = await loadExceptions(); } catch (e) { /* مش هنقول أخضر */ }
            out.filter(x => x.part === 'battery').forEach(x => {
                x.review = (ex || []).filter(r => r.brand === x.brand && !r.code).length;
                if (x.state !== 'green') return;
                if (!ex) { x.state = 'unknown'; x.err = 'مقدرناش نفحص الاستثناءات (شغّل compat_exceptions.sql)'; }
                else if (x.review) x.state = 'review';
            });
        }
        return out.sort((a, b) => a.brand.localeCompare(b.brand) || GROUPABLE.indexOf(a.part) - GROUPABLE.indexOf(b.part));
    }
    // كل (ماركة × قطعة) ليها مجموعات
    async function syncAllPairs() {
        const out = [];
        for (const part of GROUPABLE) {
            const groups = (await rpcS('compat_admin_list', { p_part: part })) || [];
            new Set([].concat(...groups.map(g => (g.members || []).map(m => m.brand)))).forEach(brand => out.push({ brand, part }));
        }
        return out;
    }
    function syncDetails(x) {
        const sum = k => x.rows.reduce((n, r) => n + (r[k] || 0), 0);
        const lines = [['أجهزة هتاخد اسم مجموعتها', sum('to_write')], ['أكواد بطارية هتتكتب', sum('battery_writes')],
            ['موديلات جديدة هتتضاف', sum('new_models')], ['أجهزة هيتشال منها الاسم القديم', sum('to_clear')],
            ['مجموعات لسه ما اتنشرتش', x.rows.filter(r => r.action !== 'ok').length]];
        return lines.filter(l => l[1]).map(l => l[0] + ': ' + l[1]).join(' · ');
    }
    async function syncRun(list, say) {
        const red = list.filter(x => x.state === 'red'); if (!red.length) return;
        const codes = [].concat(...red.map(x => x.rows.filter(r => r.battery_writes).map(r => r.group)));
        if (!confirm('هتنشر على الموقع:\n' + red.map(x => cadmBrandName(x.brand) + ' · ' + LBL[x.part]).join('\n')
            + (codes.length ? '\n\nالأسماء دي هتتكتب كأكواد بطارية، راجعها:\n' + codes.slice(0, 30).join('، ') + (codes.length > 30 ? ' ...' : '') : '')
            + (codes.some(oddName) ? '\n\n⚠ أسماء شكلها مش كود بطارية: ' + codes.filter(oddName).join('، ') : '') + '\nتكمّل؟')) return;
        const out = [];
        for (const x of red) {
            try { out.push(String(await rpcS('compat_sync_run', { p_brand: x.brand, p_part: x.part }))); }
            catch (e) { out.push('✖ ' + cadmBrandName(x.brand) + ' · ' + LBL[x.part] + ': ' + e.message); }
        }
        say(out.join('\n'), out.some(t => t.startsWith('✖')));
    }
    const SYNC_TAG = { red: ['محتاج مزامنة', 'r'], green: ['متزامن', 'g'], unknown: ['مقدرناش نتأكد', 'n'], review: ['محتاج مراجعة', 'y'] };
    const worst = list => ['red', 'review', 'unknown'].find(st => list.some(x => x.state === st)) || 'green';
    const reviewText = x => x.review ? 'أجهزة مستثناة من غير كود: ' + x.review : '';
    // كارت الحالة لقطعة في عيلة ماركات
    function syncCard(slugs, part) {
        const card = el('div', 'hub-card'), head = el('div', 'hub-top'), body = el('div', 'hub-meta'), act = el('div', 'hub-row'), msg = msgBox();
        add(card, head, body, act, msg);
        card.refresh = async () => {
            head.innerHTML = ''; act.innerHTML = ''; body.textContent = 'جاري فحص المزامنة...';
            const list = await syncCheck(slugs.map(brand => ({ brand, part })));
            const state = worst(list);
            head.innerHTML = ''; add(head, el('b', '', 'المزامنة: ' + LBL[part]), el('span', 'hub-tag ' + SYNC_TAG[state][1], SYNC_TAG[state][0]));
            body.textContent = list.filter(x => x.state !== 'green').map(x => cadmBrandName(x.brand) + ': ' + (x.err || [syncDetails(x), reviewText(x)].filter(Boolean).join(' · '))).join('\n');
            body.style.whiteSpace = 'pre-line';
            act.innerHTML = '';
            if (state === 'red') act.append(btn('زامن دلوقتي', async () => { await syncRun(list, msg.say); await card.refresh(); }, 'pri big'));
            if (list.some(x => x.review)) act.append(btn('راجع الاستثناءات', exceptionsScreen, 'big'));
            if (state === 'unknown') act.append(btn('افحص تاني', () => card.refresh(), 'big'));
        };
        card.refresh();
        return card;
    }
    async function syncScreen() {
        const box = shell('renderCompatAdminScreen()', 'المزامنة', 'كل الموجود على الموقع');
        const msg = msgBox(), prog = el('div', 'hub-note'), list = el('div'), foot = el('div', 'hub-row');
        add(box, msg, prog, list, foot);
        async function load() {
            list.innerHTML = ''; foot.innerHTML = ''; prog.textContent = 'جاري الفحص...';
            let res;
            try { res = await syncCheck(await syncAllPairs(), (n, t) => { prog.textContent = 'بنفحص ' + n + ' من ' + t; }); }
            catch (e) { prog.textContent = ''; return msg.say(e.message, true); }
            const open = res.filter(x => x.state !== 'green');
            prog.textContent = open.length ? '' : 'كل حاجة متزامنة ✔';
            list.innerHTML = '';
            open.forEach(x => {
                const c = el('div', 'hub-card');
                add(c, add(el('div', 'hub-top'), el('b', '', cadmBrandName(x.brand) + ' · ' + LBL[x.part]), el('span', 'hub-tag ' + SYNC_TAG[x.state][1], SYNC_TAG[x.state][0])),
                    el('div', 'hub-meta', x.err || [syncDetails(x), reviewText(x)].filter(Boolean).join(' · ')));
                if (x.rows.length) c.append(el('div', 'hub-meta', 'المجموعات: ' + x.rows.slice(0, 15).map(r => r.group).join('، ') + (x.rows.length > 15 ? ' ...' : ''), { dir: 'auto' }));
                if (x.state === 'red') c.append(add(el('div', 'hub-row'), btn('زامن', async () => { await syncRun([x], msg.say); await load(); }, 'pri')));
                list.append(c);
            });
            foot.innerHTML = '';
            foot.append(btn('استثناءات البطارية', exceptionsScreen, 'big'));
            if (open.some(x => x.state === 'red')) foot.append(btn('زامن الكل', async () => { await syncRun(open, msg.say); await load(); }, 'pri big'));
            foot.append(btn('افحص تاني', load, 'big'));
        }
        await load();
    }

    // ================= 1+2) الماركة ← القطعة =================
    function decorate(box) {
        injectStyle();
        const legacy = Array.from(box.children);
        const adv = el('div'); adv.id = 'hubAdv'; adv.style.display = 'none';
        legacy.forEach(n => adv.append(n));
        if (window.cwcSection) adv.append(window.cwcSection());
        if (typeof renderCompatBrandsScreen === 'function' && typeof renderCompatGroupsBrandsScreen === 'function') {
            const old = (label, fn) => btn(label, () => { if (confirm('ده الشيت القديم المباشر على الجداول، وغلطة فيه ممكن تمسح أسعار تجار. متأكد؟')) fn(); });
            add(adv, add(el('div', 'hub-row'), old('شيت التوافقات (قديم)', () => renderCompatBrandsScreen()), old('شيت مجموعات التوافقات (قديم)', () => renderCompatGroupsBrandsScreen())));
        }
        const t = document.querySelector('#appContainer .s3-title');
        if (t) { t.textContent = 'إدارة التوافقات'; t.append(el('small', 'hub-sub', 'اختر الماركة ثم القطعة')); }
        const root = el('div'); root.id = 'hubRoot';
        const q = el('input', 'hub-q', null, { type: 'search', placeholder: 'ابحث عن ماركة' });
        const grid = el('div', 'hub-grid');
        const partsHost = el('div');
        const order = cadm.fams.map((f, i) => ({ f, i, r: (() => { const x = ORDER.indexOf(f.slugs[0]); return x < 0 ? 99 : x; })() }))
            .sort((a, b) => a.r - b.r || a.i - b.i);
        const paintGrid = () => {
            grid.innerHTML = '';
            const s = q.value.trim().toLowerCase();
            order.forEach(({ f, i }) => {
                if (s && !(famAr(f) + ' ' + f.name).toLowerCase().includes(s)) return;
                const b = el('button', 'hub-fam' + (H.fi === i ? ' on' : ''), famAr(f), { type: 'button' });
                b.onclick = () => { H.fi = i; paintGrid(); paintParts(); };
                grid.append(b);
            });
        };
        async function paintParts() {
            partsHost.innerHTML = '';
            if (H.fi == null) return;
            const F = fam();
            add(partsHost, el('div', 'hub-h', famAr(F) + ': اختر القطعة'));
            const rows = {};
            GROUPABLE.forEach(k => {
                const b = el('button', 'hub-prow', null, { type: 'button' });
                const sm = el('small', '', '...');
                add(b, el('span', '', LBL[k]), sm);
                b.onclick = () => { H.key = k; partScreen(); };
                rows[k] = sm; partsHost.append(b);
            });
            try {
                const cov = (await rpcS('compat_admin_coverage')) || [];
                if (!document.body.contains(partsHost) || fam() !== F) return;
                GROUPABLE.forEach(k => { rows[k].textContent = partStats(cov, F.slugs, k).pct + '% مكتمل'; });
                syncCheck([].concat(...GROUPABLE.map(part => F.slugs.map(brand => ({ brand, part }))))).then(res => {
                    if (fam() !== F) return;
                    GROUPABLE.forEach(k => {
                        const mine = res.filter(x => x.part === k);
                        const st = worst(mine);
                        rows[k].append(' ', el('span', 'hub-tag ' + SYNC_TAG[st][1], SYNC_TAG[st][0]));
                    });
                });
            } catch (e) { GROUPABLE.forEach(k => { rows[k].textContent = ''; }); }
        }
        q.oninput = paintGrid;
        const advBtn = el('button', 'hub-adv', 'أدوات متقدمة (مفاتيح التشغيل، إضافة ماركة أو قطعة، المزامنة، التغطية)', { type: 'button' });
        advBtn.onclick = () => { adv.style.display = adv.style.display === 'none' ? '' : 'none'; };
        const syncBtn = el('button', 'hub-prow', null, { type: 'button', onclick: syncScreen });
        const syncTag = el('span', 'hub-tag n', 'جاري الفحص...');
        add(syncBtn, el('span', '', 'المزامنة (كل الموقع)'), syncTag);
        syncAllPairs().then(p => syncCheck(p)).then(res => {
            const red = res.filter(x => x.state === 'red').length, unk = res.filter(x => x.state === 'unknown').length, rev = res.filter(x => x.review).length;
            syncTag.className = 'hub-tag ' + (red ? 'r' : rev ? 'y' : unk ? 'n' : 'g');
            syncTag.textContent = red ? 'محتاج مزامنة: ' + red : rev ? 'محتاج مراجعة' : unk ? 'مقدرناش نتأكد' : 'كله متزامن';
        }).catch(() => { syncTag.textContent = 'مقدرناش نتأكد'; });
        add(root, syncBtn, q, grid, partsHost, advBtn, adv);
        box.append(root);
        paintGrid(); paintParts();
    }
    const origScreen = renderCompatAdminScreen;
    renderCompatAdminScreen = async function () {
        await origScreen.apply(this, arguments);
        const box = document.getElementById('cadmBox');
        if (!box || document.getElementById('hubRoot') || !cadm.fams.length) return;
        try { decorate(box); } catch (e) { console.error('compat hub', e); }
    };

    // ================= 3) لوحة القطعة =================
    async function partScreen() {
        const key = H.key, F = fam();
        const box = shell('renderCompatAdminScreen()', famAr(F) + ': ' + LBL[key], 'لوحة إدارة توافقات القطعة');
        const D = await load(box, key); if (!D) return;
        warnErrs(box, D);
        const S = partStats(D.cov, F.slugs, key), lv = level(S.pct);
        const top = el('div', 'hub-card');
        add(top, el('div', '', 'اكتمال التوافقات'), el('div', 'hub-pct ' + lv, S.pct + '%'));
        const bar = el('div', 'hub-bar'); const fill = el('i'); fill.style.width = S.pct + '%'; bar.append(fill);
        add(top, bar, add(el('div', 'hub-pills'),
            el('span', 'hub-pill g', 'لها مجموعات ' + S.covered),
            el('span', 'hub-pill r', 'بدون مجموعة ' + S.missing),
            D.net ? el('span', 'hub-pill y', 'مقترحة ' + D.sug.length) : null));
        box.append(top, syncCard(F.slugs, key));
        const step = (n, title, sub, fn) => {
            const s = el('div', 'hub-step' + (fn ? '' : ' off'), null, { role: 'button', tabIndex: 0 });
            add(s, el('div', 'hub-num', String(n)), add(el('div'), el('b', '', title), el('small', '', sub)));
            if (fn) s.onclick = () => fn();
            box.append(s);
        };
        if (key === 'screen') step('★', 'بحث بالمصادر ومراجعتها', 'اجمع المصادر واعتمدها أو ارفضها', sourcesScreen);
        if (D.net) {
            step(1, 'البحث عن توافقات عبر الإنترنت', 'اختر أجهزة وابدأ البحث', searchScreen);
            step(2, 'معاينة المجموعات قبل النشر', D.sug.length + ' مقترحة · ' + D.appr.length + ' معتمدة', previewScreen);
        }
        step(D.net ? 3 : 1, 'المجموعات المنشورة', D.groups.length + ' مجموعة', publishedScreen);
        if (D.net) step(4, 'بحثنا عنها ولم نجد توافقًا', D.none.length + ' جهازًا', noneScreen);
        if (key === 'battery') { box.append(btn('توحيد المجموعات حسب كود البطارية', batteryScreen, 'pri big')); box.lastChild.style.marginTop = '14px'; }
        box.append(btn('الأجهزة حسب الفئة + الإحصائية', categoriesScreen, 'big'));
        box.lastChild.style.marginTop = '14px';
        box.append(btn('+ مجموعة يدوية', () => manualScreen(null), 'pri big'));
        box.lastChild.style.marginTop = '14px';
        box.append(el('div', 'hub-note', 'لكل قطعة أزرارها حسب ما تدعمه فعلًا: السماعات والسوكت يدوية فقط حاليًا.'));
    }
    window.cch = { part: () => partScreen(), home: () => renderCompatAdminScreen() };

    // ================= 4) البحث عن توافقات =================
    async function searchScreen() {
        const key = H.key, F = fam();
        const box = shell('cch.part()', 'البحث عن توافقات', famAr(F) + ' · ' + LBL[key]);
        let D = await load(box, key); if (!D) return;
        const C = await codeBook(F.slugs);
        const sel = new Set(); let busy = '', B = null;
        const q = el('input', 'hub-q', null, { type: 'search', placeholder: 'ابحث باسم الجهاز أو رقم الطراز' });
        const msg = msgBox(), prog = el('div'), list = el('div', 'hub-list'), sticky = el('div', 'hub-sticky');
        let cat = '';   // '' = كل الفئات
        const tabs = el('div', 'hub-chips'), stats = el('div', 'hub-card');
        add(box, tabs, stats, q, msg, prog, list, sticky);
        warnErrs(box, D);
        // أزرار الفئات (بعدد الأجهزة الناقصة) + إحصائية الفئة المختارة
        function paintCats() {
            const done = new Set();
            D.groups.forEach(g => (g.members || []).forEach(m => done.add(mkey(m.brand, m.model))));
            const all = [].concat(...F.slugs.map(b => (cadm.modelsCache[b] || []).map(model => ({ cat: catOf(b, model), k: mkey(b, model) }))));
            const left = {};
            D.pickable.forEach(g => { const c = catOf(g.brand, g.model); left[c] = (left[c] || 0) + 1; });
            const names = [...new Set(all.map(x => x.cat))].sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
            tabs.innerHTML = '';
            [''].concat(names).forEach(c => tabs.append(el('button', 'hub-tab' + (c === cat ? ' on' : ''), c ? c + ' (' + (left[c] || 0) + ')' : 'كل الفئات (' + D.pickable.length + ')', { type: 'button', onclick: () => { cat = c; paint(); } })));
            const mine = all.filter(x => !cat || x.cat === cat);
            const has = mine.filter(x => done.has(x.k)).length, rev = mine.filter(x => !done.has(x.k) && D.inReview.has(x.k)).length;
            stats.innerHTML = '';
            add(stats, el('b', '', (cat || 'كل الفئات') + ' · اكتمل ' + pctOf(mine.length, mine.length - has) + '%'),
                el('div', 'hub-meta', 'الإجمالي ' + mine.length + ' · له توافق ' + has + ' · قيد المراجعة ' + rev + ' · لم يُضف بعد ' + (mine.length - has - rev)));
        }
        const statusOf = g => busy === g.model || (B && B.cur === g.model) ? ['جاري البحث', 'b'] : D.markOf(g) === 'found' ? ['تم البحث: اقترحنا مجموعة', 'y'] : D.markOf(g) === 'none' ? ['تم البحث: لا توافقات', 'r'] : ['لم يُبحث بعد', 'n'];
        function paint() {
            const s = kn(q.value);
            const items = D.pickable.filter(g => (!cat || catOf(g.brand, g.model) === cat) && (!s || C.hit(g.brand, g.model, s)))
                .sort((a, b) => (D.markOf(a) ? 1 : 0) - (D.markOf(b) ? 1 : 0));
            list.innerHTML = '';
            items.slice(0, LIST_MAX).forEach(g => {
                const k = mkey(g.brand, g.model), st = statusOf(g), row = el('div', 'hub-dev');
                const cb = el('input', '', null, { type: 'checkbox', checked: sel.has(k), disabled: !!busy });
                cb.onchange = () => { cb.checked ? sel.add(k) : sel.delete(k); paintBar(); };
                const go = btn(D.markOf(g) ? 'أعد البحث' : 'ابحث', () => runOne(g), D.markOf(g) ? '' : 'pri');
                go.disabled = !!busy;
                add(row, cb, add(ltr(g.model, 'hub-name'), el('small', 'hub-sub', C.of(g.brand, g.model))), el('span', 'hub-tag ' + st[1], st[0]), go);
                list.append(row);
            });
            if (!items.length) list.append(el('div', 'hub-note', D.pickable.length ? 'مفيش جهاز بالاسم ده.' : 'مفيش أجهزة من غير مجموعة للقطعة دي.'));
            if (items.length > LIST_MAX) list.append(el('div', 'hub-note', 'ظاهر أول ' + LIST_MAX + ' من ' + items.length + '. استخدم البحث للباقي.'));
            paintCats(); paintProg(); paintBar();
        }
        function paintProg() {
            prog.innerHTML = '';
            if (!B) return;
            const c = el('div', 'hub-card');
            add(c, el('b', '', 'جاري البحث: ' + Math.min(B.i + 1, B.total) + ' من ' + B.total),
                el('div', 'hub-meta', B.cur + ' · اقترحنا ' + B.created + ' مجموعة'));
            const bar = el('div', 'hub-bar'); const f = el('i'); f.style.width = Math.round(B.i / B.total * 100) + '%'; bar.append(f);
            const stop = btn(B.stop ? 'هيوقف بعد الجهاز الحالي...' : 'أوقف بعد الجهاز الحالي', () => { B.stop = true; stop.disabled = true; }, 'big');
            stop.disabled = B.stop;
            add(c, bar, stop); prog.append(c);
        }
        function paintBar() {
            sticky.innerHTML = '';
            const n = D.pickable.filter(g => sel.has(mkey(g.brand, g.model))).length;
            const b = btn('ابحث في المحدد (' + n + ')', runBatch, 'pri big');
            b.disabled = !n || !!busy;
            sticky.append(b);
        }
        async function refresh() { D = await loadData(key); }
        async function runOne(item) {
            if (busy) return;
            busy = item.model; msg.say(''); paint();
            try {
                const d = await findOne(item, key); setMark(D, item, d);
                if (d.rate_limited) msg.say(d.message, true);
                else if (d.created) msg.say('اقترحنا مجموعة لـ ' + item.model + '. راجعها من "معاينة المجموعات".');
                else msg.say('مفيش توافقات واضحة لـ ' + item.model + ' (ممكن فعلًا ملهوش).', true);
            } catch (e) { msg.say(e.message, true); }
            busy = ''; await refresh(); paint();
        }
        async function runBatch() {
            if (busy) return;
            const items = D.pickable.filter(g => sel.has(mkey(g.brand, g.model))).slice(0, MAX_BATCH);
            if (!items.length) return;
            if (!confirm('هبحث على ' + items.length + ' جهاز واحد ورا التاني (حوالي ' + Math.ceil(items.length * 0.7) + ' دقيقة تقريبًا).\nسيب الصفحة مفتوحة. تقدر توقف في أي وقت.\nتكمّل؟')) return;
            B = { total: items.length, i: 0, cur: '', stop: false, created: 0, none: 0, skip: 0, fail: 0, err: '' };
            busy = 'batch'; msg.say(''); box.scrollTop = 0; paint();
            for (const it of items) {
                if (B.stop) break;
                if (D.inReview.has(mkey(it.brand, it.model))) { B.skip++; B.i++; continue; }
                B.cur = it.model; paint();
                try {
                    const d = await findOne(it, key);
                    if (d.rate_limited) { B.err = d.message; break; }
                    setMark(D, it, d); if (d.created) B.created++; else B.none++;
                } catch (e) { B.fail++; B.err = e.message; if (B.fail >= 3) break; }
                B.i++; await refresh();
            }
            const r = B; B = null; busy = ''; sel.clear(); await refresh();
            const parts = ['خلصت ' + r.i + ' من ' + r.total, r.created + ' اتقترح لهم مجموعات', r.none + ' مفيش توافقات'];
            if (r.skip) parts.push(r.skip + ' اتخطوا');
            msg.say(parts.join(' · ') + (r.stop ? '\nوقفت بناءً على طلبك.' : '') + (r.err ? '\n⚠ ' + r.err : ''), !!r.err);
            paint();
        }
        q.oninput = paint; paint();
    }

    // ================= الأجهزة حسب الفئة (لكل القطع) =================
    const BRAND_EN = { samsung: 'Samsung', xiaomi: 'Xiaomi', redmi: 'Redmi', oppo: 'Oppo', realme: 'Realme', huawei: 'Huawei', honor: 'Honor', infinix: 'Infinix', techno: 'Tecno', tecno: 'Tecno', itel: 'Itel' };
    const CATS = {
        samsung: [['Note', /^note/], ['Z', /^z/], ['A', /^a\d/], ['M', /^m\d/], ['F', /^f\d/], ['J', /^j\d/], ['S', /^s\d/]],
        xiaomi: [['Redmi Note', /^(redmi )?note/], ['Poco', /^poco/], ['Redmi', /^redmi/], ['Mi', /^(mi\b|\d)/]],
        redmi: [['Note', /^(redmi )?note/], ['Redmi', /./]],
        oppo: [['Reno', /^reno/], ['A', /^a\d/], ['F', /^f\d/]],
        realme: [['C', /^c\d/], ['Narzo', /^narzo/], ['الأرقام', /^\d/]],
        techno: [['Spark', /^spark/], ['Camon', /^camon/], ['Pop', /^pop/], ['Pova', /^pova/]],
        infinix: [['Hot', /^hot/], ['Smart', /^smart/], ['Note', /^note/], ['Zero', /^zero/]],
        itel: [['A', /^a\d/], ['P', /^p\d/], ['S', /^s\d/]],
        huawei: [['Y', /^y\d/], ['Nova', /^nova/], ['P', /^p\d/], ['Mate', /^mate/]],
        honor: [['X', /^x\d/]]
    };
    CATS.tecno = CATS.techno;
    function catOf(brand, model) {
        const m = String(model || '').toLowerCase().replace(/^\s*(samsung|oppo|realme|xiaomi|tecno|techno|infinix|itel|huawei|honor)\s+/, '').replace(/^\s*galaxy\s+/, '').trim();
        const hit = (CATS[brand] || []).find(c => c[1].test(m));
        return (BRAND_EN[brand] || brand) + ' · ' + (hit ? hit[0] : 'أخرى');
    }
    async function categoriesScreen() {
        const key = H.key, F = fam();
        const box = shell('cch.part()', 'الأجهزة حسب الفئة', famAr(F) + ' · ' + LBL[key]);
        let D = await load(box, key); if (!D) return;
        const C = await codeBook(F.slugs);
        let cat = '', only = '', busy = '';
        const tabs = el('div', 'hub-chips'), stats = el('div', 'hub-card'), msg = msgBox(), list = el('div', 'hub-list');
        const q = el('input', 'hub-q', null, { type: 'search', placeholder: 'ابحث باسم الجهاز أو رقم الطراز' });
        const ST_AR = { done: ['له توافق', 'g'], review: ['قيد المراجعة', 'y'], none: ['لا توافقات', 'r'], left: ['لم يُضف بعد', 'n'] };
        add(box, tabs, stats, q, msg, list);
        warnErrs(box, D);
        function devices() {
            const done = new Set();
            D.groups.forEach(g => (g.members || []).forEach(m => done.add(mkey(m.brand, m.model))));
            const out = [];
            F.slugs.forEach(b => (cadm.modelsCache[b] || []).forEach(model => {
                const g = { brand: b, model }, k = mkey(b, model);
                out.push({ g, cat: catOf(b, model), st: done.has(k) ? 'done' : D.inReview.has(k) ? 'review' : D.markOf(g) === 'none' ? 'none' : 'left' });
            }));
            return out;
        }
        async function run(g) {
            if (busy) return; busy = g.model; msg.say(''); paint();
            try {
                const d = await findOne(g, key); setMark(D, g, d);
                msg.say(d.rate_limited ? d.message : d.created ? 'اقترحنا مجموعة لـ ' + g.model + '. راجعها من "معاينة المجموعات".' : 'مفيش توافقات واضحة لـ ' + g.model + '.', !!d.rate_limited);
            } catch (e) { msg.say(e.message, true); }
            busy = ''; D = await loadData(key); paint();
        }
        function paint() {
            const all = devices();
            const cats = [...new Set(all.map(x => x.cat))].sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
            if (!cats.includes(cat)) cat = cats[0] || '';
            tabs.innerHTML = '';
            cats.forEach(c => tabs.append(el('button', 'hub-tab' + (c === cat ? ' on' : ''), c + ' (' + all.filter(x => x.cat === c && x.st === 'left').length + ')', { type: 'button', onclick: () => { cat = c; only = ''; paint(); } })));
            const mine = all.filter(x => x.cat === cat), n = st => mine.filter(x => x.st === st).length;
            stats.innerHTML = '';
            add(stats, el('b', '', cat), el('div', 'hub-meta', 'الإجمالي ' + mine.length + ' · اكتمل ' + pctOf(mine.length, mine.length - n('done')) + '%'));
            const filters = el('div', 'hub-chips');
            [['', 'الكل ' + mine.length]].concat(Object.keys(ST_AR).map(k => [k, ST_AR[k][0] + ' ' + n(k)])).forEach(f =>
                filters.append(el('button', 'hub-tab' + (only === f[0] ? ' on' : ''), f[1], { type: 'button', onclick: () => { only = f[0]; paint(); } })));
            stats.append(filters);
            const s = kn(q.value);
            const rows = mine.filter(x => (!only || x.st === only) && (!s || C.hit(x.g.brand, x.g.model, s)))
                .sort((a, b) => a.g.model.localeCompare(b.g.model, 'en', { numeric: true }));
            list.innerHTML = '';
            rows.slice(0, LIST_MAX).forEach(x => {
                const g = x.g, row = el('div', 'hub-dev');
                add(row, add(ltr(g.model, 'hub-name'), el('small', 'hub-sub', C.of(g.brand, g.model))), el('span', 'hub-tag ' + ST_AR[x.st][1], busy === g.model ? 'جاري البحث' : ST_AR[x.st][0]));
                if (x.st === 'left' || x.st === 'none') {
                    const b = D.net ? btn('ابحث', () => run(g), 'pri') : btn('أضف توافق', () => manualScreen([g]), 'pri');
                    b.disabled = !!busy; row.append(b);
                }
                list.append(row);
            });
            if (!rows.length) list.append(el('div', 'hub-note', 'مفيش أجهزة هنا.'));
            if (rows.length > LIST_MAX) list.append(el('div', 'hub-note', 'ظاهر أول ' + LIST_MAX + ' من ' + rows.length + '. استخدم البحث للباقي.'));
        }
        q.oninput = paint; paint();
    }

    // ================= 5) معاينة المجموعات =================
    async function previewScreen(tab0) {
        const key = H.key, F = fam();
        const box = shell('cch.part()', 'معاينة المجموعات', 'قبل أي نشر على الموقع');
        let D = await load(box, key); if (!D) return;
        const C = await codeBook(F.slugs);
        let tab = tab0 || 'suggested', editId = null, busy = false;
        const host = el('div'), msg = msgBox();
        add(box, host);
        const listOf = t => t === 'suggested' ? D.sug : t === 'approved' ? D.appr : D.rej;
        // تعارض كود البطارية: جهاز في مجموعة معتمدة كوده المسجل مختلف. لازم قرار قبل النشر.
        let cfs = [], cfErr = '';
        async function loadConflicts() {
            cfs = []; cfErr = '';
            if (key !== 'battery' || !D.appr.length) return;
            try { cfs = [].concat(...(await Promise.all(F.slugs.map(b => rpcS('compat_net_battery_conflicts', { p_brand: b })))).map(x => x || [])); }
            catch (e) { if (!/Could not find the function|schema cache/i.test(e.message)) cfErr = e.message; }
        }
        async function reload() { D = await loadData(key); await loadConflicts(); }
        async function decide(c, action) {
            if (busy) return;
            if (action === 'remove' && !confirm('هتشيل ' + c.model + ' من المجموعة "' + c.group + '".\nتكمّل؟')) return;
            busy = true; paint();
            try {
                await rpcS('compat_net_battery_decide', { p_id: c.id, p_model: c.model, p_action: action });
                delete picks[c.id];
                await reload();
                msg.say(cfs.length ? 'اتسجل. فاضل ' + cfs.length + ' تعارض.' : 'كل التعارضات اتحسمت. تقدر تنشر.');
            } catch (e) { msg.say(e.message, true); }
            busy = false; paint();
        }
        function conflictCard() {
            const c = el('div', 'hub-card');
            add(c, el('b', '', 'فيه ' + cfs.length + ' تعارض في كود البطارية. اختار لكل جهاز قبل النشر:'),
                el('div', 'hub-meta', 'استثناء: الجهاز يفضل في المجموعة بكوده الحالي من غير ما يتغير.'));
            cfs.forEach(x => {
                const acts = add(el('div', 'hub-row'), btn('استثناء (سيبه بكوده)', () => decide(x, 'exception'), 'pri'),
                    btn('اعتمد الاسم الجديد', () => decide(x, 'approve')), btn('شيله من المجموعة', () => decide(x, 'remove')));
                acts.querySelectorAll('button').forEach(b => { b.disabled = busy; });
                add(c, el('div', 'hub-meta', 'الجهاز ' + x.model + ': كوده المسجل "' + x.code + '" وكود المجموعة "' + x.group + '"'), acts);
            });
            return c;
        }
        async function setStatus(ids, status) {
            try {
                await rpcS('compat_net_set_status', { p_ids: ids, p_status: status }); await reload();
                msg.say(status === 'approved' ? (cfs.length ? 'اتعتمد. فيه تعارض في كود البطارية، احسمه من تاب «معتمدة» قبل النشر.' : 'اتعتمد.') : status === 'rejected' ? 'اترفض.' : 'رجع مقترح.');
            }
            catch (e) { msg.say(e.message, true); }
            paint();
        }
        function editor(r) {
            const wrap = el('div');
            const members = (r.members || []).map(m => Object.assign({ brand: m.brand || r.brand, model: m.model }, m.new ? { new: true } : {}));
            const nameIn = el('input', 'hub-in', null, { value: r.group, dir: 'auto' });
            if (!r.target_group) wrap.append(nameIn);
            const devHost = el('div'); wrap.append(devHost); memberEditor(devHost, members);
            const save = btn('حفظ', async () => {
                if (!members.length) return msg.say('لازم جهاز واحد على الأقل.', true);
                try { await rpcS('compat_net_edit', { p_id: r.id, p_group_name: r.target_group ? r.group : nameIn.value, p_members: members }); editId = null; await reload(); msg.say('اتعدّل.'); }
                catch (e) { msg.say(e.message, true); }
                paint();
            }, 'pri');
            add(wrap, add(el('div', 'hub-row'), save, btn('إلغاء', () => { editId = null; paint(); })));
            return wrap;
        }
        // الدليل لكل جهاز: السطر اللي اتاخد منه + رابط المصدر، وعلامة ✓ للي هيتعتمد
        const picks = {}, shown = new Set();
        const siteOf = u => { try { return new URL(u).hostname.replace(/^(www|m|ar)\./, ''); } catch (e) { return ''; } };
        function devsOf(r) {
            const map = new Map();
            const at = (brand, model) => { const k = mkey(brand, model); if (!map.has(k)) map.set(k, { k, brand, model, member: false, isNew: false, proofs: [] }); return map.get(k); };
            (r.members || []).forEach(m => { const d = at(m.brand || r.brand, m.model); d.member = true; d.isNew = !!m.new; });
            (r.sources || []).forEach(s => { if (/^https?:\/\//i.test(s.url || '')) (s.hits || []).forEach(h => { const d = at(h.brand, h.model); if (h.new) d.isNew = true; d.proofs.push({ url: s.url, line: h.line || s.title || '' }); }); });
            const list = [...map.values()];
            list.forEach(d => { d.sites = new Set(d.proofs.map(p => siteOf(p.url))).size; });
            return list;
        }
        function marked(line, model) {
            const out = el('div', 'hub-meta', null, { dir: 'auto' });
            const t = model.split(/\s+/).pop().replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
            line.split(new RegExp('(' + t + ')', 'i')).forEach((part, i) => out.append(i % 2 ? el('mark', '', part) : document.createTextNode(part)));
            return out;
        }
        function proofList(r, devs) {
            const sel = picks[r.id] || (picks[r.id] = new Set(devs.filter(d => d.member).map(d => d.k)));
            const wrap = el('div');
            devs.forEach((d, i) => {
                const cb = el('input', '', null, { type: 'checkbox', checked: sel.has(d.k), disabled: r.status !== 'suggested' });
                cb.onchange = () => { cb.checked ? sel.add(d.k) : sel.delete(d.k); };
                const id = r.id + '|' + d.k;
                const ask = askButton(F.slugs, key, () => d, null, { main: i ? devs[0] : null });
                const words = String(d.model).trim().split(/\s+/), head = words.length > 1 && kn(words[0]) === kn(askName(d.brand)) ? words.shift() : askName(d.brand);
                const info = add(el('div', 'hub-info', null, { dir: 'ltr' }), el('b', '', head), el('b', '', words.join(' ')));
                const codes = el('div', 'hub-codes');
                String(C.of(d.brand, d.model) || '').split(/[\/,،|]/).map(x => x.trim()).filter(Boolean).forEach(x => codes.append(chip(x)));
                info.append(codes);
                const row = add(el('div', 'hub-dev proof'), cb, ask, info);
                if (d.proofs.length) row.append(btn((d.sites > 1 ? d.sites + '\nمصادر' : '1\nمصدر ⚠') + '\n' + (shown.has(id) ? '▴' : '▾'), () => { shown.has(id) ? shown.delete(id) : shown.add(id); paint(); }, 'hub-src'));
                wrap.append(row);
                if (!shown.has(id)) return;
                d.proofs.forEach(p => add(wrap, el('div', 'hub-meta', siteOf(p.url)), marked(p.line, d.model),
                    el('a', 'hub-adv', 'افتح المصدر', { href: p.url, target: '_blank', rel: 'noopener' })));
            });
            return wrap;
        }
        async function approve(r, devs) {
            if (!devs) return setStatus([r.id], 'approved');
            const sel = picks[r.id], chosen = devs.filter(d => sel.has(d.k));
            const min = key === 'battery' || r.target_group ? 1 : 2;   // البطارية: جهاز واحد مع كوده كفاية
            if (chosen.length < min) return msg.say(min === 1 ? 'علّم على جهاز واحد على الأقل.' : 'علّم على جهازين على الأقل.', true);
            const changed = chosen.length !== (r.members || []).length || chosen.some(d => !d.member);
            try {
                if (changed) await rpcS('compat_net_edit', { p_id: r.id, p_group_name: r.target_group || key === 'battery' ? r.group : chosen.map(d => d.model).join(' / ').slice(0, 150),
                    p_members: chosen.map(d => Object.assign({ brand: d.brand, model: d.model }, d.isNew ? { new: true } : {})) });
                delete picks[r.id];
            } catch (e) { return msg.say(e.message, true); }
            await setStatus([r.id], 'approved');
        }
        function card(r) {
            const c = el('div', 'hub-card');
            const tagCls = r.status === 'approved' ? 'b' : r.status === 'rejected' ? 'r' : 'y';
            add(c, add(el('div', 'hub-top'), ltr(r.group, 'hub-name'), el('span', 'hub-tag ' + tagCls, r.status === 'approved' ? 'معتمدة' : r.status === 'rejected' ? 'مرفوضة' : 'مقترحة')));
            if (r.target_group) c.append(el('div', 'hub-meta', 'إضافة لمجموعة موجودة: ' + r.target_group));
            if (editId === r.id) { c.append(editor(r)); return c; }
            const devs = devsOf(r);
            if (devs) c.append(proofList(r, devs));
            else { const chips = el('div', 'hub-chips'); (r.members || []).forEach(m => chips.append(chip(C.text(m.brand || r.brand, m.model)))); c.append(chips); }
            const srcs = (r.sources || []).filter(s => s && /^https?:\/\//i.test(s.url || ''));
            const hosts = [...new Set(srcs.map(s => { try { return new URL(s.url).hostname.replace(/^www\./, ''); } catch (e) { return ''; } }).filter(Boolean))];
            const conf = CONF_AR[r.confidence] || '';
            const meta = [];
            if (hosts.length) meta.push('المصدر: ' + hosts[0] + (srcs.length > 1 ? ' · ' + srcs.length + ' إعلانات' : ''));
            if (r.status === 'approved') meta.push('جاهزة للنشر');
            if (conf) meta.push(conf);
            if (meta.length) c.append(el('div', 'hub-meta', meta.join(' · '), { dir: 'auto' }));
            if (r.note) c.append(el('div', 'hub-meta', r.note));
            if (r.error) c.append(el('div', 'hub-msg err', 'فشل النشر: ' + r.error));
            const acts = el('div', 'hub-row');
            if (r.status === 'suggested') add(acts, btn(devs ? 'اعتمد المحدد' : 'اعتمد', () => approve(r, devs), 'pri'), btn('ارفض', () => setStatus([r.id], 'rejected')));
            if (r.status === 'approved') add(acts, btn('رجّعه مقترح', () => setStatus([r.id], 'suggested')), btn('ارفض', () => setStatus([r.id], 'rejected')));
            if (r.status === 'rejected') acts.append(btn('رجّعه مقترح', () => setStatus([r.id], 'suggested')));
            acts.append(btn('تعديل الأجهزة', () => { editId = r.id; paint(); }));
            c.append(acts);
            return c;
        }
        async function publish() {
            if (busy || (!D.appr.length && !D.pending)) return;
            await loadConflicts();
            if (cfErr || cfs.length) {
                tab = 'approved'; editId = null;
                msg.say(cfErr ? 'مقدرناش نفحص تعارض كود البطارية: ' + cfErr : 'وقفت النشر لحد ما تحسم التعارضات.', true);
                return paint();
            }
            const txt = summarize(D.appr);
            if (!confirm('هتنشر على الموقع والزباين هيشوفوه.\n' + txt + '\nتقدر تتراجع بعدها.\nتكمّل؟')) return;
            busy = true; paint(); const out = [];
            try {
                for (const b of F.slugs) out.push(String(await rpcS('compat_net_publish', { p_brand: b, p_part: key })));
                const rows = ((await rpcS('compat_sync_preview')) || []).filter(r => F.slugs.includes(r.brand) && r.part === key);
                const changed = [...new Set(rows.filter(r => pendingCount(r) > 0).map(r => r.brand))];
                for (const b of changed) out.push(String(await rpcS('compat_sync_run', { p_brand: b, p_part: key })));
                msg.say(out.join('\n') + '\nلو عايز تتراجع: دوس "تراجع عن آخر مزامنة".');
            } catch (e) { msg.say('فشل النشر: ' + e.message + (out.length ? '\nاتنفّذ قبلها:\n' + out.join('\n') : ''), true); }
            busy = false; await reload(); paint();
        }
        async function undo() {
            if (!confirm('هتتراجع عن آخر مزامنة اتعملت (لأي ماركة أو قطعة، مش الصفحة دي بس).\nتكمّل؟')) return;
            try { msg.say(String(await rpcS('compat_sync_undo'))); await reload(); } catch (e) { msg.say(e.message, true); }
            paint();
        }
        function paint() {
            host.innerHTML = '';
            const tabs = el('div', 'hub-tabs');
            [['suggested', 'مقترحة', D.sug.length], ['approved', 'معتمدة', D.appr.length], ['rejected', 'مرفوضة', D.rej.length]].forEach(t =>
                tabs.append(el('button', 'hub-tab' + (tab === t[0] ? ' on' : ''), t[1] + ' ' + t[2], { type: 'button', onclick: () => { tab = t[0]; editId = null; paint(); } })));
            host.append(tabs);
            const high = D.sug.filter(r => r.confidence === 'high');
            if (tab === 'suggested' && high.length) host.append(btn('اعتمد كل العالي (' + high.length + ')', () => { if (confirm('هتعتمد ' + high.length + ' مجموعة ثقتها عالية.\nتكمّل؟')) setStatus(high.map(r => r.id), 'approved'); }, 'big'));
            if (tab === 'approved' && cfErr) host.append(el('div', 'hub-msg err', 'مقدرناش نفحص تعارض كود البطارية: ' + cfErr));
            if (tab === 'approved' && cfs.length) host.append(conflictCard());
            const rows = listOf(tab);
            if (!rows.length) host.append(el('div', 'hub-note', 'مفيش حاجة هنا.'));
            rows.slice(0, CARD_MAX).forEach(r => host.append(card(r)));
            if (rows.length > CARD_MAX) host.append(el('div', 'hub-note', 'ظاهر أول ' + CARD_MAX + ' من ' + rows.length + '. اعتمد أو ارفض وهيظهر الباقي.'));
            host.append(msg);
            const panel = el('div', 'hub-panel');
            panel.append(el('h4', '', 'ما الذي سيتغير على الموقع؟'));
            const txt = summarize(D.appr);
            panel.append(el('div', 'hub-meta', txt || (D.pending ? 'فيه ' + D.pending + ' تغيير معلّق لسه ما اتزامنش.' : 'اعتمد مجموعات الأول عشان تتنشر.')));
            const go = btn('أكّد النشر على الموقع', publish, 'pri big'); go.disabled = busy || (!D.appr.length && !D.pending);   // تغيير معلّق = ينفع تكمّل النشر go.style.marginTop = '10px';
            const un = btn('تراجع عن آخر مزامنة', undo, 'big'); un.style.marginTop = '8px';
            add(panel, go, un); host.append(panel);
        }
        await loadConflicts();
        paint();
    }

    // ================= 6) محرر الأجهزة (مشترك بين التعديل واليدوي) =================
    async function memberEditor(host, members, onChange, opt) {
        const F = fam();
        let lists;
        try { lists = await Promise.all(F.slugs.map(b => cadmModels(b))); } catch (e) { lists = F.slugs.map(() => []); }
        const C = await codeBook(F.slugs);
        const chipsHost = el('div'), msg = msgBox();
        const multi = F.slugs.length > 1;
        const sel = el('select', 'hub-in'); sel.style.marginTop = '0';
        F.brands.forEach(b => sel.append(el('option', '', arName(b.name), { value: b.slug })));
        const dl = el('datalist'); dl.id = 'hubDl' + Math.random().toString(36).slice(2, 7);
        const inp = el('input', 'hub-in', null, { type: 'text', placeholder: 'اسم الجهاز أو رقم الطراز', dir: 'ltr' }); inp.style.marginTop = '0'; inp.setAttribute('list', dl.id);
        let dlSig = null;
        const fillDl = () => {
            const names = (lists[F.slugs.indexOf(sel.value)] || []).filter(m => !(opt && opt.hide && opt.hide({ brand: sel.value, model: m }))).slice(0, 400);
            const sig = sel.value + '\n' + names.join('\n');
            if (sig === dlSig) return;
            dlSig = sig; dl.innerHTML = '';
            names.forEach(m => dl.append(el('option', '', C.of(sel.value, m), { value: m })));
        };
        sel.onchange = () => { fillDl(); inp.value = ''; };
        const repaint = () => {
            fillDl(); chipsHost.innerHTML = '';
            const main = opt && opt.main ? opt.main() : '';
            const chipOf = m => {
                const found = main && kn(m.model) === kn(main);
                const note = opt && opt.note ? opt.note(m) : '';
                return add(chip(C.text(m.brand, m.model) + (found ? ' ★ المبحوث' : '') + (note ? ' · في ' + note : '')), el('button', '', '✕', { type: 'button', onclick: () => { members.splice(members.indexOf(m), 1); repaint(); onChange && onChange(); } }));
            };
            (opt && opt.grouped ? F.brands : [null]).forEach(b => {
                const list = members.filter(m => !b || m.brand === b.slug);
                if (b && !list.length) return;
                if (b) chipsHost.append(el('div', 'hub-h', arName(b.name) + ' (' + list.length + ')'));
                const c = el('div', 'hub-chips'); list.forEach(m => c.append(chipOf(m))); chipsHost.append(c);
            });
        };
        const addBtn = btn('إضافة', () => {
            const slug = sel.value, v = inp.value.trim(); if (!v) return;
            const all = lists[F.slugs.indexOf(slug)] || [];
            let real = all.find(m => kn(m) === kn(v));
            if (!real) {   // يمكن المكتوب رقم طراز
                const found = all.filter(m => C.of(slug, m) && C.hit(slug, m, kn(v)));
                if (found.length > 1) return msg.say('الرقم ده على أكتر من جهاز: ' + found.slice(0, 6).join('، ') + '. اكتب الاسم.', true);
                real = found[0];
            }
            if (!real) return msg.say('"' + v + '" مش موجود في موديلات الموقع للماركة دي.', true);
            if (members.some(m => mkey(m.brand, m.model) === mkey(slug, real))) return msg.say('الجهاز ده مضاف بالفعل.', true);
            members.push({ brand: slug, model: real }); inp.value = ''; msg.say(''); repaint(); onChange && onChange();
        });
        const pick = el('div', 'hub-pick'); if (multi) pick.append(sel);
        add(pick, inp, addBtn);
        add(host, chipsHost, pick, dl, msg);
        fillDl(); repaint();
        return { repaint };
    }
    // لصق رد جوجل: يطابق الأسماء بأجهزة الموقع، والباقي يتعرض
    async function matchPasted(slugs, text) {
        const lists = await Promise.all(slugs.map(b => cadmModels(b)));
        const brandRe = /^\s*(infinix|tecno|techno|itel|xiaomi|redmi|oppo|realme|huawei|honor|samsung)\b\s*/i;
        const slugOf = w => w.toLowerCase() === 'tecno' && slugs.includes('techno') ? 'techno' : w.toLowerCase();
        const found = [], missing = [];
        String(text).replace(/`+/g, '').split(/[\/\\,،;؛|\r\n]+/).forEach(raw => {
            const t = raw.replace(/^[^:：]*[:：]/, '').replace(/^[\s*•\-]+|[\s.*]+$/g, '');
            if (!t) return;
            const br = t.match(brandRe), bare = kn(t.replace(brandRe, ''));
            if (!bare) return;
            let hit = null;
            slugs.forEach((b, i) => {
                if (hit || (br && slugOf(br[1]) !== b)) return;
                const m = lists[i].find(n => kn(n) === kn(t)) || lists[i].find(n => kn(n.replace(brandRe, '')) === bare);
                if (m) hit = { brand: b, model: m };
            });
            if (hit) found.push(hit); else missing.push(t);
        });
        return { found, missing };
    }

    // ---------- زرار «اسأل جوجل» المشترك (مستخدم هنا وفي dashboard.js) ----------
    const PART_AR = { screen: 'شاشة', battery: 'بطارية', internal_speaker: 'السماعة الداخلية', external_speaker: 'السماعة الخارجية', socket: 'سوكت' };
    const G_ICON = '<svg width="16" height="16" viewBox="0 0 48 48" aria-hidden="true"><path fill="#4285F4" d="M45 24.5c0-1.6-.1-2.700-.4-4H24v7.500h12c-.5 3-2 5.200-4.500 6.800l7 5.400C42.600 36.400 45 31 45 24.500z"/><path fill="#34A853" d="M24 46c6 0 11-2 14.500-5.800l-7-5.400c-2 1.300-4.400 2.100-7.500 2.100-5.700 0-10.600-3.800-12.300-9.100l-7.300 5.600C8 40.700 15.400 46 24 46z"/><path fill="#FBBC05" d="M11.700 27.800a13 13 0 010-7.600l-7.300-5.600a22 22 0 000 18.8z"/><path fill="#EA4335" d="M24 11.100c3.300 0 5.500 1.400 6.800 2.600l6.100-6C33 4.200 29 2 24 2 15.400 2 8 7.300 4.400 14.600l7.300 5.600c1.700-5.300 6.6-9.100 12.300-9.100z"/></svg>';
    const askName = s => BRAND_EN[s] || s;
    // السؤال الأصلي (كل الأماكن ما عدا المجموعة اليدوية)
    function gQuestion(C, d, main, partKey) {
        const part = PART_AR[partKey] || LBL[partKey] || partKey;
        const fams = [['infinix', 'techno', 'itel'], ['xiaomi', 'redmi'], ['oppo', 'realme'], ['huawei', 'honor']];
        const codeOf = x => C ? String(C.of(x.brand, x.model) || '').split(/[\/,،|]/)[0].trim() : '';
        const fam = fams.find(x => x.includes(d.brand === 'tecno' ? 'techno' : d.brand));
        const name = x => x.model + (codeOf(x) ? ' ' + codeOf(x) : '');
        if (main) return 'هل ' + (partKey === 'socket' ? 'يتوافق ' : 'تتوافق ') + part + ' ' + name(main) + ' مع ' + name(d);
        return 'مع ماذا ' + (partKey === 'socket' ? 'يتوافق ' : 'تتوافق ') + part + ' ' + name(d) + (fam ? ' من ماركات ' + fam.map(askName).join(' و ') : '');
    }
    async function siteDevice(slugs, text) {
        const v = kn(String(text || '').trim()); if (!v) return null;
        for (const b of slugs) { const m = (await cadmModels(b)).find(n => kn(n) === v); if (m) return { brand: b, model: m }; }
        return null;
    }
    function askButton(slugs, partKey, getDevice, onFail, opt) {
        injectStyle();
        let C = null; codeBook(slugs).then(x => { C = x; }).catch(() => {});
        const a = el('a', 'hub-ask', null, { target: '_blank', rel: 'noopener', href: '#' });
        a.innerHTML = G_ICON + '<span>اسأل جوجل</span>';
        a.onclick = e => {
            const d = getDevice();
            if (!d) { e.preventDefault(); if (onFail) onFail('اختار اسم جهاز من الموقع الأول.'); return; }
            if (!opt || !opt.manual) { a.href = 'https://www.google.com/search?q=' + encodeURIComponent(gQuestion(C, d, opt && opt.main, partKey)) + '&hl=ar&gl=eg'; return; }
            const code = C ? String(C.of(d.brand, d.model) || '').trim() : '';
            const en = askName(d.brand), full = kn(d.model).startsWith(kn(en)) ? d.model : en + ' ' + d.model;
            const fam = slugs.map(askName).join(' و ');
            const q = 'مع ماذا تتوافق ' + (PART_AR[partKey] || LBL[partKey] || partKey) + ' ' + full + (code ? ' (رقم الطراز ' + code + ')' : '') +
                '؟ ابحث فقط داخل عائلة ' + fam + '. رد بدون أي كلام أو شرح: مربع واحد فقط قابل للنسخ، وجواه سطر منفصل لكل ماركة بالشكل ده: ' +
                slugs.map(s => askName(s) + ': جهاز / جهاز').join(' ثم سطر ') + '. أسماء الأجهزة بالإنجليزي مفصولة بـ " / "، ولو ماركة مفيهاش توافق سيب سطرها فاضي. ' +
                'واكتب كل جهاز بطريقة تسجيله في مكتبة أجهزة جوجل (Google Play supported devices): الماركة ثم الاسم التجاري بالإنجليزي، ' +
                'بنفس طريقة كتابة "' + full + '"، من غير رقم طراز ومن غير أقواس أو ترقيم.';
            a.href = 'https://www.google.com/search?q=' + encodeURIComponent(q) + '&hl=ar&gl=eg&udm=50';
        };
        return a;
    }
    // اسم المجموعة: اقتراحات من أجهزة الموقع
    function siteNames(input, slugs) {
        const dl = el('datalist'); dl.id = 'hubNm' + Math.random().toString(36).slice(2, 7);
        input.setAttribute('list', dl.id);
        Promise.all(slugs.map(b => cadmModels(b))).then(l => [].concat(...l).forEach(n => dl.append(el('option', '', null, { value: n })))).catch(() => {});
        return dl;
    }
    // اسم المجموعة + زرار جوجل؛ السؤال باسم المجموعة المختار
    function nameTools(input, slugs, partKey, say, manual) {
        let dev = null;
        const find = () => siteDevice(slugs, input.value).then(d => { dev = d; }).catch(() => {});
        input.addEventListener('input', find); input.addEventListener('change', find); find();
        const box = el('div');
        add(box, siteNames(input, slugs), askButton(slugs, partKey, () => dev, say, { manual }));
        return box;
    }
    window.compatHubAsk = { nameTools, siteDevice };

    // ================= 7) المجموعات المنشورة =================
    async function publishedScreen() {
        const key = H.key, F = fam();
        const box = shell('cch.part()', 'المجموعات المنشورة', famAr(F) + ' · ...');
        const tabs = el('div', 'hub-tabs'), q = el('input', 'hub-q', null, { type: 'search', placeholder: 'ابحث باسم المجموعة أو الجهاز أو رقم الطراز' });
        const msg = msgBox(), list = el('div');
        let groups = [], open = new Set(), editing = null, C;
        const sub = () => { const s = document.querySelector('#appContainer .hub-sub'); if (s) s.textContent = famAr(F) + ' · ' + groups.length + ' مجموعة'; };
        async function reload() {
            try { const g = (await rpcS('compat_admin_list', { p_part: H.key })) || []; cadm.groupsAll = g; groups = g.filter(x => (x.members || []).some(m => F.slugs.includes(m.brand))); }
            catch (e) { msg.say(e.message, true); }
            C = C || await codeBook(F.slugs);
            syncHost.innerHTML = ''; syncHost.append(syncCard(F.slugs, H.key));
            sub(); paint();
        }
        const taken = excl => { const t = {}; (cadm.groupsAll || []).forEach(g => { if (g.group !== excl) (g.members || []).forEach(m => { t[mkey(m.brand, m.model)] = g.group; }); }); return t; };
        function editor(g) {
            const wrap = el('div'), members = (g.members || []).map(m => ({ brand: m.brand, model: m.model }));
            const nameIn = el('input', 'hub-in', null, { value: g.group, dir: 'auto' });
            wrap.append(nameIn, nameTools(nameIn, F.slugs, key, msg.say)); memberEditor(wrap, members);
            const cfHost = el('div'); let bdec = {}; wrap.append(cfHost);
            const save = btn('حفظ', async () => {
                const name = nameIn.value.trim();
                if (!name || !members.length) return msg.say('لازم اسم وجهاز واحد على الأقل.', true);
                if (H.key !== 'battery' && name !== g.group && !(await siteDevice(F.slugs, name))) return msg.say('اسم المجموعة لازم يكون جهاز من الموقع. اختاره من الاقتراحات.', true);
                if (name !== g.group && (cadm.groupsAll || []).some(x => x.group !== g.group && kn(x.group) === kn(name))) return msg.say('فيه مجموعة تانية بنفس الاسم "' + name + '".', true);
                if (H.key === 'battery' && (oddName(name) || !members.some(m => ((cadm.rowsCache || {})[m.brand] || []).some(r => r.model_name === m.model && kn(r.battery_code) === kn(name))))
                    && !confirm('⚠ "' + name + '" مش متسجل كود لأي جهاز في المجموعة، أو شكله مش كود بطارية.\nهيتكتب ككود وقت المزامنة. تكمّل؟')) return;
                const tk = taken(g.group), dup = members.find(m => tk[mkey(m.brand, m.model)]);
                if (dup) return msg.say(dup.model + ' موجود في مجموعة "' + tk[mkey(dup.brand, dup.model)] + '". شيله منها الأول.', true);
                let send = members;
                if (H.key === 'battery') {
                    let cf = [];
                    try { cf = await cadmBatteryCheck(members.map(m => ({ group: name, brand: m.brand, model: m.model }))); }
                    catch (e) { return msg.say(e.message, true); }
                    if (cf.length) {
                        // التعارض بيتحسم هنا في نفس الشاشة
                        if (!cf.every(c => bdec[cadmCfKey(c.brand, c.model, c.group)])) {
                            cfHost.innerHTML = '';
                            cfHost.append(el('div', 'hub-msg err', 'فيه تعارض في كود البطارية. اختار لكل جهاز وبعدين دوس "تأكيد وحفظ".'), cadmBatteryPanel(cf, bdec, () => {}, () => save.click()));
                            cfHost.scrollIntoView({ block: 'center' });
                            return;
                        }
                        const dec = m => bdec[cadmCfKey(m.brand, m.model, name)];
                        send = members.filter(m => dec(m) !== 'delete').map(m => (dec(m) === 'approve' || dec(m) === 'exception') ? Object.assign({}, m, { code: dec(m) }) : m);
                        if (!send.length) return msg.say('كل الأجهزة اتشالت. امسح المجموعة لو مش عايزها.', true);
                    }
                }
                try { msg.say(String(await rpcS('compat_admin_save_group', { p_part: H.key, p_group: name, p_members: send, p_old_group: g.group }) || 'تم الحفظ')); editing = null; await reload(); }
                catch (e) { msg.say(e.message, true); }
            }, 'pri');
            const del = btn('مسح المجموعة', async () => {
                if (!confirm('هتمسح مجموعة "' + g.group + '".\nتكمّل؟')) return;
                try { await rpcS('compat_admin_delete_group', { p_part: H.key, p_group: g.group }); msg.say('تم مسح: ' + g.group); editing = null; await reload(); }
                catch (e) { msg.say(e.message, true); }
            });
            add(wrap, add(el('div', 'hub-row'), save, btn('إلغاء', () => { editing = null; paint(); }), del));
            return wrap;
        }
        function paint() {
            const s = kn(q.value);
            list.innerHTML = '';
            const rows = groups.filter(g => !s || kn(s3Plus(g.group)).includes(kn(s3Plus(s))) || (g.members || []).some(m => C.hit(m.brand, m.model, s)));
            rows.slice(0, CARD_MAX).forEach(g => {
                const c = el('div', 'hub-card'), ms = g.members || [], isOpen = open.has(g.group);
                add(c, add(el('div', 'hub-top'), ltr(g.group, 'hub-name'), el('span', 'hub-tag g', 'منشورة')));
                if (editing === g.group) { c.append(editor(g)); list.append(c); return; }
                const chips = el('div', 'hub-chips');
                // وقت البحث: الجهاز المطابق بيظهر الأول حتى لو المجموعة مقفولة
                const shown = s ? [...ms].sort((a, b) => C.hit(b.brand, b.model, s) - C.hit(a.brand, a.model, s)) : ms;
                (isOpen ? shown : shown.slice(0, 3)).forEach(m => chips.append(chip(C.text(m.brand, m.model))));
                if (!isOpen && ms.length > 3) chips.append(chip('+' + (ms.length - 3), 'more'));
                c.append(chips);
                add(c, add(el('div', 'hub-row'), btn(isOpen ? 'اقفل' : 'افتح', () => { isOpen ? open.delete(g.group) : open.add(g.group); paint(); }), btn('تعديل', () => { editing = g.group; paint(); })));
                // اسأل جوجل عن صحة المجموعة: متوافقة؟ وناقصة؟ (udm=50 = وضع الذكاء الاصطناعي، بيقبل السؤال الطويل)
                const partAr = { screen: 'الشاشة', battery: 'البطارية', internal_speaker: 'السماعة الداخلية', external_speaker: 'السماعة الخارجية', socket: 'السوكت' }[key] || LBL[key];
                const names = ms.map(m => { const code = C.of(m.brand, m.model).split(/[\/,،|]/)[0].trim(); return m.model + (code ? ' (' + code + ')' : ''); }).join('، ');
                c.append(el('a', 'hub-adv', 'اسأل جوجل عن صحة المجموعة', { target: '_blank', rel: 'noopener',
                    href: 'https://www.google.com/search?q=' + encodeURIComponent('هل هذه الأجهزة متوافقة في ' + partAr + ': ' + names + '؟ وهل المجموعة ناقصة أجهزة أخرى؟') + '&hl=ar&gl=eg&udm=50' }));
                list.append(c);
            });
            if (!rows.length) list.append(el('div', 'hub-note', 'مفيش مجموعات.'));
            if (rows.length > CARD_MAX) list.append(el('div', 'hub-note', 'ظاهر أول ' + CARD_MAX + ' من ' + rows.length + '. استخدم البحث للباقي.'));
        }
        function paintTabs() {
            tabs.innerHTML = '';
            GROUPABLE.forEach(k => tabs.append(el('button', 'hub-tab' + (k === H.key ? ' on' : ''), LBL[k], { type: 'button', onclick: () => { H.key = k; editing = null; open.clear(); paintTabs(); reload(); } })));
        }
        q.oninput = () => { if (C) paint(); };
        const syncHost = el('div');
        add(box, q, tabs, syncHost, msg, list, btn('+ مجموعة يدوية', () => manualScreen(null, 'published'), 'pri big'));
        box.lastChild.style.marginTop = '14px';
        paintTabs(); await reload();
    }

    // ================= 8) بحثنا ولم نجد توافقًا =================
    async function noneScreen() {
        const key = H.key, F = fam();
        const box = shell('cch.part()', 'بحثنا ولم نجد توافقًا', famAr(F) + ' · ' + LBL[key] + ' · ...');
        let D = await load(box, key); if (!D) return;
        const C = await codeBook(F.slugs);
        const q = el('input', 'hub-q', null, { type: 'search', placeholder: 'ابحث باسم الجهاز أو رقم الطراز' }), msg = msgBox(), list = el('div');
        let busy = '';
        const sub = () => { const s = document.querySelector('#appContainer .hub-sub'); if (s) s.textContent = famAr(F) + ' · ' + LBL[key] + ' · ' + D.none.length + ' جهازًا'; };
        add(box, el('div', 'hub-note', 'قد يكون الجهاز فعلًا بلا توافقات، فلا نعيد البحث دون داعٍ.'), q, msg, list);
        warnErrs(box, D);
        async function again(g) {
            if (busy) return; busy = g.model; msg.say(''); paint();
            try {
                const d = await findOne(g, key); setMark(D, g, d);
                msg.say(d.rate_limited ? d.message : d.created ? 'اقترحنا مجموعة لـ ' + g.model + '. راجعها من "معاينة المجموعات".' : 'لسه مفيش توافقات واضحة لـ ' + g.model + '.', !!d.rate_limited);
            } catch (e) { msg.say(e.message, true); }
            busy = ''; D = await loadData(key); paint();
        }
        function paint() {
            const s = kn(q.value); list.innerHTML = ''; sub();
            const rows = D.none.filter(g => !s || C.hit(g.brand, g.model, s));
            rows.slice(0, LIST_MAX).forEach(g => {
                const c = el('div', 'hub-card');
                add(c, add(el('div', 'hub-top'), add(ltr(g.model, 'hub-name'), el('small', 'hub-sub', C.of(g.brand, g.model))), el('span', 'hub-tag r', busy === g.model ? 'جاري البحث' : 'لا توافقات واضحة')));
                const a = btn('أعد البحث', () => again(g)); a.disabled = !!busy;
                add(c, add(el('div', 'hub-row'), btn('أنشئ مجموعة يدويًا', () => manualScreen([{ brand: g.brand, model: g.model }], 'none'), 'pri'), a));
                list.append(c);
            });
            if (!rows.length) list.append(el('div', 'hub-note', 'مفيش أجهزة هنا.'));
        }
        q.oninput = paint; paint();
    }

    // ================= 9) مجموعة يدوية =================
    async function manualScreen(preset, from) {
        const key = H.key, F = fam();
        if (key === 'battery') {     // البطارية ليها كود لازم يتفحص، فبنستخدم الجدول القديم بتاعها
            if (confirm('مجموعات البطارية بتتحفظ من الجدول المتقدم عشان فحص كود البطارية.\nنفتحه؟')) openLegacy();
            return;
        }
        const back = from === 'none' ? 'cch.part()' : 'cch.part()';
        const box = shell(back, 'مجموعة يدوية', famAr(F) + ' · ' + LBL[key]);
        const members = (preset || []).map(m => ({ brand: m.brand, model: m.model }));
        const nameIn = el('input', 'hub-in', null, { placeholder: 'اسم المجموعة (اختياري)', dir: 'auto' }), msg = msgBox();
        const sync = syncCard(F.slugs, key);
        add(box, sync, el('div', 'hub-note', 'اختار الأجهزة اللي بتتوافق مع بعض. لو سبت الاسم فاضي هيتسمّى تلقائيًا.'), nameIn);
        box.querySelector('.s3-empty') && box.querySelector('.s3-empty').remove();
        const sug = el('div', 'hub-chips');
        add(box, sug, nameTools(nameIn, F.slugs, key, msg.say, true));
        const picker = el('div', 'hub-card');
        box.insertBefore(picker, nameIn);
        nameIn.removeAttribute('list'); nameIn.placeholder = 'اسم المجموعة أو رقم الطراز (اختياري)';
        const C = await codeBook(F.slugs);
        let lists = [], groups = [], loaded = false;
        try { lists = await Promise.all(F.slugs.map(b => cadmModels(b))); } catch (e) { msg.say(e.message, true); }
        const loadGroups = async () => {
            try { groups = (await rpcS('compat_admin_list', { p_part: key })) || []; loaded = true; }
            catch (e) { loaded = false; msg.say(e.message, true); }
        };
        await loadGroups();
        let gIdx = new Map(), gSrc = null;
        const groupOf = m => {
            if (gSrc !== groups) {
                gSrc = groups; gIdx = new Map();
                groups.forEach(g => (g.members || []).forEach(x => { const k = mkey(x.brand, x.model); if (!gIdx.has(k)) gIdx.set(k, g); }));
            }
            return gIdx.get(mkey(m.brand, m.model));
        };
        const paste = el('textarea', 'hub-in', null, { rows: 5, placeholder: 'الصق رد جوجل هنا', dir: 'ltr' });
        const report = msgBox();
        let editorApi = null, target = null, fresh = [], busy = false;
        const mainDev = () => { const v = kn(nameIn.value.trim()); let d = null; F.slugs.forEach((b, i) => { const m = !d && v && (lists[i] || []).find(n => kn(n) === v); if (m) d = { brand: b, model: m }; }); return d; };
        const addTo = btn('', async () => {
            const g = target, list = fresh.slice();
            if (busy || !g || !list.length) return;
            if (!confirm('هتضيف على مجموعة "' + g.group + '":\n' + list.map(m => m.model).join('\n') + '\nتأكيد؟')) return;
            busy = true; addTo.disabled = true;
            try {
                await loadGroups();   // نقرا أحدث نسخة قبل الحفظ عشان مانمسحش إضافة اتعملت من مكان تاني
                const now = groups.find(x => x.group === g.group);
                if (!loaded || !now) throw new Error('المجموعة اتغيرت. جرّب تاني.');
                const extra = list.filter(m => !groupOf(m));
                await rpcS('compat_admin_save_group', { p_part: key, p_group: now.group, p_members: (now.members || []).map(m => ({ brand: m.brand, model: m.model })).concat(extra), p_old_group: now.group });
                await done('اتضاف ' + extra.length + ' جهاز على مجموعة: ' + now.group);
            } catch (e) { msg.say(e.message, true); }
            busy = false; addTo.disabled = false;
        }, 'pri big');
        const save = btn('حفظ المجموعة', async () => {
            if (busy) return;
            if (!members.length) return msg.say('ضيف جهاز واحد على الأقل.', true);
            if (nameIn.value.trim() && !mainDev()) return msg.say('اسم المجموعة لازم يكون جهاز من الموقع. اختاره من الاقتراحات.', true);
            busy = true; save.disabled = true;
            try {
                await loadGroups();
                if (!loaded) throw new Error('مقدرناش نراجع المجموعات الموجودة. جرّب تاني.');
                refresh();
                if (target) throw new Error('فيه جهاز موجود بالفعل في مجموعة "' + target.group + '". استخدم زرار الإضافة.');
                const names = new Set(groups.map(g => g.group));
                const name = nameIn.value.trim() || cadmAutoName(members, names);
                if (names.has(name)) throw new Error('اسم المجموعة "' + name + '" مستخدم. غيّره.');
                const r = await rpcS('compat_admin_save_group', { p_part: key, p_group: name, p_members: members, p_old_group: null });
                await done(String(r || 'اتحفظت مجموعة: ' + name));
            } catch (e) { msg.say(e.message, true); }
            busy = false; save.disabled = false;
        }, 'pri big');
        // الجهاز اللي في مجموعة: مفيش مجموعة جديدة، بس إضافة على الموجودة
        function refresh() {
            const d = mainDev(), taken = members.find(groupOf), typed = nameIn.value.trim();
            target = (d && groupOf(d)) || groups.find(g => typed && kn(g.group) === kn(typed)) || (taken && groupOf(taken)) || null;
            fresh = members.filter(m => !groupOf(m));
            save.style.display = target ? 'none' : '';
            addTo.style.display = target ? '' : 'none';
            if (target) {
                addTo.textContent = fresh.length ? 'أضف ' + fresh.length + ' جهاز إلى مجموعة ' + target.group : 'مفيش جديد يتضاف على مجموعة ' + target.group;
                addTo.disabled = !fresh.length;
                note.say('موجود بالفعل في مجموعة "' + target.group + '"، فمش هتتعمل مجموعة جديدة.');
            } else note.say('');
            if (editorApi) editorApi.repaint();
            paintPicker();
        }
        // أول جهاز تختاره اسمه يبقى اسم المجموعة
        let cat = '', autoName = '';
        const has = d => members.some(m => mkey(m.brand, m.model) === mkey(d.brand, d.model));
        function setName(model) {
            autoName = model; nameIn.value = model; picked = kn(model);
            nameIn.dispatchEvent(new Event('input'));     // بيعمل refresh
        }
        // لو الجهاز صاحب الاسم اتشال، الاسم ينتقل لأول جهاز باقي
        function syncName() {
            if (autoName && nameIn.value === autoName && !members.some(m => m.model === autoName)) setName(members.length ? members[0].model : '');
        }
        function toggle(d) {
            const i = members.findIndex(m => mkey(m.brand, m.model) === mkey(d.brand, d.model));
            if (i >= 0) members.splice(i, 1); else members.push({ brand: d.brand, model: d.model });
            msg.say('');
            const before = nameIn.value;
            syncName();
            if (i < 0 && !nameIn.value.trim()) setName(members[0].model);
            if (nameIn.value === before) refresh();
        }
        let drawn = null, devBtns = [];
        function markPicked() {
            const on = new Set(members.map(m => mkey(m.brand, m.model)));
            devBtns.forEach(x => {
                const sel = on.has(x.k);
                if (x.sel === sel) return;
                x.sel = sel; x.b.classList.toggle('on', sel); x.label.textContent = (sel ? '✓ ' : '') + x.model;
            });
        }
        function paintPicker() {
            if (drawn && drawn.g === groups && drawn.cat === cat && drawn.loaded === loaded) return markPicked();
            drawn = null; devBtns = [];
            const old = picker.querySelector('.hub-picklist'), top = old ? old.scrollTop : 0;
            picker.innerHTML = '';
            picker.append(el('b', '', 'أجهزة من غير مجموعة'));
            if (!loaded) return picker.append(el('div', 'hub-meta', 'مقدرناش نجيب المجموعات الحالية.'));
            const free = [];
            F.slugs.forEach((b, i) => (lists[i] || []).forEach(model => { const d = { brand: b, model }; if (!groupOf(d)) free.push({ brand: b, model, cat: catOf(b, model) }); }));
            const cats = [...new Set(free.map(d => d.cat))].sort((a, b) => a.localeCompare(b, 'en', { numeric: true }));
            if (!cats.length) return picker.append(el('div', 'hub-meta', 'كل الأجهزة ليها مجموعة.'));
            if (!cats.includes(cat)) cat = cats[0];
            const tabs = el('div', 'hub-chips');
            cats.forEach(c => tabs.append(el('button', 'hub-tab' + (c === cat ? ' on' : ''), c + ' (' + free.filter(d => d.cat === c).length + ')', { type: 'button', onclick: () => { cat = c; paintPicker(); picker.querySelector('.hub-picklist').scrollTop = 0; } })));
            const devs = el('div', 'hub-chips hub-picklist'); devs.style.cssText = 'max-height:300px;overflow-y:auto';
            free.filter(d => d.cat === cat).sort((a, b) => a.model.localeCompare(b.model, 'en', { numeric: true })).forEach(d => {
                const b = el('button', 'hub-tab' + (has(d) ? ' on' : ''), null, { type: 'button', dir: 'ltr', onclick: () => toggle(d) });
                const code = el('small', '', C.of(d.brand, d.model) || 'بدون رقم طراز', { dir: 'auto' });
                code.style.cssText = 'display:block;font-weight:700;opacity:.75;font-size:.72rem;margin-top:2px';
                const label = el('span', '', (has(d) ? '✓ ' : '') + d.model);
                add(b, label, code);
                devBtns.push({ k: mkey(d.brand, d.model), model: d.model, b, label, sel: has(d) });
                devs.append(b);
            });
            add(picker, el('div', 'hub-meta', 'دوس على الجهاز عشان تضيفه، ودوس تاني عشان تشيله. أول جهاز هيبقى اسم المجموعة.'), tabs, devs);
            devs.scrollTop = top;
            drawn = { g: groups, cat, loaded };
        }
        async function done(text) {
            members.length = 0; autoName = ''; nameIn.value = ''; paste.value = ''; report.say(''); sug.innerHTML = '';
            nameIn.dispatchEvent(new Event('input'));
            await loadGroups(); refresh(); msg.say(text); sync.refresh();
        }
        // بحث في خانة الاسم بالاسم أو برقم الطراز
        let picked = '';
        function suggest() {
            sug.innerHTML = '';
            const v = kn(nameIn.value.trim()); if (v.length < 2 || v === picked) return;
            picked = '';
            const found = [];
            F.slugs.forEach((b, i) => (lists[i] || []).forEach(m => { if (kn(m).includes(v) || C.hit(b, m, v)) found.push({ brand: b, model: m }); }));
            // المطابق بالظبط الأول، وبعده اللي بيبدأ بالمكتوب (في كل الماركات)
            const rank = d => (kn(d.model) === v ? 0 : kn(d.model).startsWith(v) ? 1 : 2);
            found.sort((a, b) => rank(a) - rank(b));
            const free = found.filter(d => !groupOf(d));
            if (found.length && !free.length && !mainDev()) sug.append(el('div', 'hub-note', 'كل الأجهزة المطابقة ليها مجموعة. علشان تضيف عليها اكتب اسم الجهاز كامل.'));
            free.slice(0, 12).forEach(d => {
                sug.append(el('button', 'hub-chip', (rank(d) === 0 ? '★ ' : '') + C.text(d.brand, d.model), { type: 'button', dir: 'ltr', onclick: () => {
                    nameIn.value = d.model; picked = kn(d.model);
                    nameIn.dispatchEvent(new Event('input')); refresh();
                } }));
            });
        }
        nameIn.addEventListener('input', () => { suggest(); refresh(); });
        const pasteBtn = btn('أضف الأجهزة الملصوقة', async () => {
            if (!paste.value.trim()) return report.say('الصق رد جوجل الأول.', true);
            try {
                const r = await matchPasted(F.slugs, paste.value), main = mainDev();
                let n = 0;
                (main ? [main] : []).concat(r.found).forEach(m => { if (!members.some(x => mkey(x.brand, x.model) === mkey(m.brand, m.model))) { members.push(m); n++; } });
                refresh();
                report.say('اتضاف للقايمة ' + n + ' جهاز.' + (r.missing.length ? '\nمش موجود في الموقع (' + r.missing.length + '): ' + r.missing.join('، ') : ''), !!r.missing.length);
            } catch (e) { report.say(e.message, true); }
        });
        pasteBtn.style.marginTop = '8px';
        const note = msgBox();
        add(box, note, paste, pasteBtn, report);
        editorApi = await memberEditor(box, members, () => { syncName(); refresh(); }, { grouped: true, main: () => nameIn.value, hide: m => !!groupOf(m), note: m => { const g = groupOf(m); return g ? g.group : ''; } });
        save.style.marginTop = addTo.style.marginTop = '14px';
        add(box, addTo, save, msg);
        refresh();
    }
    // ================= 10) بحث الشاشة بالمصادر ومراجعتها =================
    const ST = { pending: ['لم تتم مراجعته', 'y'], approved: ['معتمد', 'g'], rejected: ['مرفوض', 'r'] };
    const siteKey = u => { try { const p = new URL(u).hostname.replace(/^www\./, '').split('.'); return (p.length >= 3 && ['co', 'com', 'org', 'net'].includes(p[p.length - 2]) ? p[p.length - 3] : p[p.length - 2]) || p.join('.'); } catch (e) { return u; } };
    // منطق نقي: الموديلات من غير تكرار + المصادر المستقلة (نفس الموقع أو قايمة شبه متطابقة = مصدر واحد)
    function analyzeSources(sources) {
        const rows = sources.map(s => ({ s, links: (s.screen_source_models || []).filter(l => l.screen_models) }));
        const parent = new Map(rows.map(r => [r.s.id, r.s.id]));
        const root = i => (parent.get(i) === i ? i : root(parent.get(i)));
        const copies = new Map();
        rows.forEach((a, i) => rows.slice(i + 1).forEach(b => {
            const x = new Set(a.links.map(l => l.screen_models.id)), y = b.links.map(l => l.screen_models.id);
            const both = y.filter(id => x.has(id)).length;
            const same = x.size >= 4 && both / (x.size + y.length - both) >= 0.9;
            if (same) [[a, b], [b, a]].forEach(([p, q]) => copies.set(p.s.id, (copies.get(p.s.id) || new Set()).add(q.s.site_name)));
            if (same || siteKey(a.s.url) === siteKey(b.s.url)) parent.set(root(b.s.id), root(a.s.id));
        }));
        const models = new Map();
        rows.forEach(({ s, links }) => links.forEach(l => {
            const d = l.screen_models;
            let m = models.get(d.id);
            if (!m) { m = { id: d.id, brand: d.brand, model: d.model, refs: [], groups: new Set(), approved: false, fresh: false }; models.set(d.id, m); }
            const isNew = !!s.reviewed_at && Date.parse(l.added_at) > Date.parse(s.reviewed_at);
            m.refs.push({ s, excluded: l.excluded, isNew });
            if (l.excluded || s.status === 'rejected') return;
            m.groups.add(root(s.id));
            if (isNew) m.fresh = true; else if (s.status === 'approved') m.approved = true;
        }));
        return { models: [...models.values()].sort((a, b) => b.groups.size - a.groups.size || a.model.localeCompare(b.model)), copies };
    }
    // المصادر اللي قوايمها متشابهة (أو جزء من قايمة أكبر) بتتضم في قايمة واحدة. المرفوض برّه.
    function mergeLists(sources) {
        const rows = sources.filter(s => s.status !== 'rejected').map(s => ({ s, ids: new Set((s.screen_source_models || []).filter(l => !l.excluded && l.screen_models).map(l => l.screen_models.id)) }))
            .filter(r => r.ids.size).sort((a, b) => b.ids.size - a.ids.size);
        const lists = [];
        rows.forEach(r => {
            const hit = lists.find(L => { const both = [...r.ids].filter(id => L.seed.has(id)).length; return both === r.ids.size || both / (r.ids.size + L.seed.size - both) >= 0.5; });
            if (hit) hit.sources.push(r.s); else lists.push({ seed: r.ids, sources: [r.s] });
        });
        lists.forEach(L => {
            const m = new Map();
            L.sources.forEach(s => s.screen_source_models.forEach(l => {
                if (l.excluded || !l.screen_models) return;
                const x = m.get(l.screen_models.id) || { id: l.screen_models.id, name: l.screen_models.model, sites: new Set(), ids: [] };
                x.sites.add(siteKey(s.url)); x.ids.push(s.id); m.set(x.id, x);
            }));
            L.sites = new Set(L.sources.map(s => siteKey(s.url))).size;
            L.models = [...m.values()].sort((a, b) => b.sites.size - a.sites.size);
        });
        return lists.sort((a, b) => b.models.length - a.models.length || b.sites - a.sites);
    }
    // رقم الطراز ← اسم الجهاز من موديلات الموقع (سامسونج: SM-M127F و SM-M127G = M127)
    const codeKey = c => { const k = String(c).toUpperCase().trim().replace(/\/.*$/, '').replace(/^SM[-\s]?/, '').replace(/\s+/g, ''); const s = /^([A-Z]\d{3})[A-Z]{0,2}\d?$/.exec(k); return s ? s[1] : k; };
    async function codeIndex() {
        const map = new Map();
        for (const b of fam().slugs) {
            await cadmModels(b);
            ((cadm.rowsCache || {})[b] || []).forEach(r => String(r.model_code || '').split(/[\/\\,،;|()\[\]+&\s]+/).forEach(c => {
                const k = codeKey(c);
                if (k.length < 3 || !/\d/.test(k) || !r.model_name) return;
                const list = map.get(k) || [];
                if (!list.some(x => x.model === r.model_name)) list.push({ brand: b, model: r.model_name });
                map.set(k, list);
            }));
        }
        return map;
    }
    // نشر المعتمد كمجموعة جديدة. مبيعدلش أي مجموعة موجودة ولا بينقل جهاز منها.
    async function publishApproved(brand, model, approved, say) {
        const codes = await codeIndex();
        const F = fam(), norm = (b, n) => b + '|' + kn(b === 'samsung' ? n.replace(/^galaxy\s+/i, '') : n).replace(/[^a-z0-9]/g, '');
        const site = new Map();
        for (const b of F.slugs) (await cadmModels(b)).forEach(n => site.set(norm(b, n.replace(new RegExp('^' + b + '\\s+', 'i'), '')), { brand: b, model: n }));
        const groups = (await rpcS('compat_admin_list', { p_part: 'screen' })) || [];
        const taken = new Map(), names = new Set();
        groups.forEach(g => { names.add(g.group); (g.members || []).forEach(m => taken.set(mkey(m.brand, m.model), g.group)); });
        const own = taken.get(mkey(brand, model));
        if (own) return say(model + ' موجود بالفعل في مجموعة "' + own + '". ضيف الأجهزة ليها من "المجموعات المنشورة".', true);
        const members = [{ brand, model }], missing = [], grouped = [];
        approved.forEach(a => {
            const byName = site.get(norm(a.brand, a.model)), hits = byName ? [byName] : (codes.get(codeKey(a.model)) || []);
            if (!hits.length) return missing.push(a.model);
            hits.forEach(hit => {
            const g = taken.get(mkey(hit.brand, hit.model));
            if (g) return grouped.push(hit.model + ' (' + g + ')');
            if (!members.some(m => mkey(m.brand, m.model) === mkey(hit.brand, hit.model))) members.push(hit);
            });
        });
        const skipped = (missing.length ? '\nمش موجودين في موديلات الموقع: ' + missing.join('، ') : '') + (grouped.length ? '\nفي مجموعات تانية: ' + grouped.join('، ') : '');
        if (members.length < 2) return say('مفيش أجهزة تتنشر مع ' + model + '.' + skipped, true);
        if (!confirm('هتنشر مجموعة شاشة جديدة فيها:\n' + members.map(m => m.model).join('، ') + skipped + '\nوهتتعمل مزامنة للماركة على الموقع.\nتكمّل؟')) return;
        const name = cadmAutoName(members, names);
        await rpcS('compat_admin_save_group', { p_part: 'screen', p_group: name, p_members: members, p_old_group: null });
        try {
            for (const b of [...new Set(members.map(m => m.brand))]) await rpcS('compat_sync_run', { p_brand: b, p_part: 'screen' });
        } catch (e) { return say('المجموعة "' + name + '" اتحفظت، لكن المزامنة فشلت: ' + e.message + skipped, true); }
        say('اتنشرت مجموعة "' + name + '".' + skipped);
    }
    async function srcCall(body) {
        const { data, error } = await supabaseClient.functions.invoke('compat-net-suggest', { body: Object.assign({ user_id: currentUserId }, body) });
        if (error) { let m = error.message; try { m = (await error.context.json()).message || m; } catch (e) { /* خليه */ } throw new Error(m); }
        if (!data || data.ok === false) throw new Error((data && data.message) || 'رد غير متوقع');
        if (!String(data.v).startsWith('v3')) throw new Error('انشر النسخة الجديدة من دالة compat-net-suggest الأول.');
        return data;
    }
    const link = (url, text) => el('a', 'hub-link', text, { href: /^https?:\/\//i.test(url) ? url : '#', target: '_blank', rel: 'noopener noreferrer' });
    const pic = url => { const i = el('img', 'hub-img', null, { src: url, loading: 'lazy', referrerPolicy: 'no-referrer', alt: '' }); i.onclick = () => window.open(url, '_blank', 'noopener'); return i; };

    async function sourcesScreen() {
        const F = fam(), box = shell('cch.part()', 'بحث الشاشة بالمصادر', famAr(F));
        const brand = el('select', 'hub-in'); F.brands.forEach(b => brand.append(el('option', '', arName(b.name), { value: b.slug })));
        const inp = el('input', 'hub-in', null, { placeholder: 'اسم الجهاز أو رقم الطراز', dir: 'ltr' }); const dl = el('datalist', '', null, { id: 'hubSrcDl' }); inp.setAttribute('list', dl.id);
        const msg = msgBox(), recent = el('div'); let names = [];
        const fill = async () => { try { names = await cadmModels(brand.value); } catch (e) { names = []; } dl.innerHTML = '';
            const code = new Map(((cadm.rowsCache || {})[brand.value] || []).map(r => [r.model_name, r.model_code || '']));
            names.forEach(n => dl.append(el('option', '', null, { value: n, label: code.get(n) || '' }))); hint();
        };
        const found = el('div', 'hub-meta'); found.dir = 'ltr';
        // الاسم أو رقم الطراز
        const match = () => {
            const byName = names.find(n => kn(n) === kn(inp.value)); if (byName) return [byName];
            const k = codeKey(inp.value);
            return k.length < 3 ? [] : ((cadm.rowsCache || {})[brand.value] || []).filter(r => String(r.model_code || '').split(/[\/\\,،;|()\[\]+&\s]+/).some(c => codeKey(c) === k)).map(r => r.model_name);
        };
        const hint = () => {
            const rows = (cadm.rowsCache || {})[brand.value] || [];
            found.textContent = match().map(n => n + ' — ' + ((rows.find(r => r.model_name === n) || {}).model_code || 'بدون رقم طراز')).join(' | ');
        };
        inp.oninput = hint;
        brand.onchange = () => { inp.value = ''; fill(); };
        const go = btn('اعرض المحفوظ أو ابحث', () => {
            const hits = match(), real = hits[0];
            if (hits.length > 1) return msg.say('الكود ده لأكتر من جهاز، اكتب اسم الجهاز: ' + hits.join('، '), true);
            if (!real) return msg.say('اختار جهاز من قايمة موديلات الموقع.', true);
            resultScreen(brand.value, real);
        }, 'pri big');
        go.style.marginTop = '10px';
        add(box, brand, inp, dl, found, go, msg, el('div', 'hub-h', 'اتبحث قبل كده'), recent);
        fill();
        try {
            (await srcCall({ action: 'recent' })).searches.filter(r => F.slugs.includes(r.brand)).forEach(r =>
                recent.append(add(el('button', 'hub-prow', null, { type: 'button', onclick: () => resultScreen(r.brand, r.model) }),
                    add(el('span'), ltr(r.model), el('small', 'hub-sub', r.model_codes || '', { dir: 'ltr' })), el('small', '', r.searched_at ? new Date(r.searched_at).toLocaleDateString('ar-EG') : ''))));
        } catch (e) { msg.say(e.message, true); }
    }

    async function resultScreen(brand, model) {
        const box = shell('cch.sources()', model, 'توافقات الشاشة حسب المصادر');
        const msg = msgBox(), host = el('div'); add(box, msg, host);
        let D = null, tab = 'sum', filter = 'all', busy = false, only = null, site = [], sumDone = false, codes = new Map();
        const label = n => { const h = codes.get(codeKey(n)); return h ? n + ' = ' + h.map(x => x.model).join(' / ') : n; };
        const alive = () => document.body.contains(host);
        try { site = [].concat(...await Promise.all(fam().slugs.map(async b => (await cadmModels(b)).map(n => mkey(b, n.replace(/^galaxy\s+/i, '')))))); } catch (e) { /* مش مهم */ }
        try { codes = await codeIndex(); } catch (e) { /* من غير أكواد */ }
        const act = async body => { try { D = await srcCall(body); msg.say(''); } catch (e) { msg.say(e.message, true); } paint(); };
        async function run(refresh) {
            if (busy) return;
            busy = true; msg.say('جاري البحث...'); paint();
            try {
                if (refresh !== null) D = await srcCall({ action: 'search', brand, model, refresh });
                let stuck = 0, last = Infinity;
                while (alive() && D.remaining && !D.rate_limited && stuck < 3) {
                    msg.say('بيقرا ويحلل المصادر... فاضل ' + D.remaining + ' من ' + D.sources.length); paint();
                    D = await srcCall({ action: 'extract', search_id: D.search.id });
                    stuck = D.remaining < last ? 0 : stuck + 1; last = D.remaining;
                }
                msg.say(D.rate_limited ? D.message : '', D.rate_limited);
            } catch (e) { msg.say(e.message, true); }
            busy = false; paint();
        }
        function sourceCard(s, A) {
            const c = el('div', 'hub-card'), links = (s.screen_source_models || []).filter(l => l.screen_models);
            add(c, add(el('div', 'hub-top'), ltr(s.site_name, 'hub-name'), el('span', 'hub-tag ' + ST[s.status][1], ST[s.status][0])), link(s.url, s.title || s.url));
            const notes = ['تاريخ البحث ' + new Date(s.searched_at).toLocaleDateString('ar-EG')];
            if (A.copies.has(s.id)) notes.push('⚠ قايمة شبه متطابقة مع: ' + [...A.copies.get(s.id)].join('، ') + ' (غالبًا نقل)');
            if (s.read_mode === 'snippet') notes.push('الصفحة ما اتقرتش، التحليل من المقتطف');
            if (s.truncated) notes.push('الصفحة طويلة وجزء منها ما اتحللش');
            if ((s.part_numbers || []).length) notes.push('أرقام قطع: ' + s.part_numbers.join(' '));
            if (s.error) notes.push(s.error);
            notes.forEach(n => c.append(el('div', 'hub-meta', n, { dir: 'auto' })));
            if (s.evidence) c.append(el('div', 'hub-meta', s.evidence, { dir: 'auto' }));
            const imgs = el('div', 'hub-imgs'); (s.images || []).forEach(u => imgs.append(pic(u))); c.append(imgs);
            const chips = el('div', 'hub-chips');
            links.forEach(l => {
                const m = A.models.find(x => x.id === l.screen_models.id), ref = m.refs.find(r => r.s.id === s.id);
                const ch = chip((ref.isNew ? '🆕 ' : '') + label(m.model), l.excluded ? 'off' : m.groups.size === 1 ? 'solo' : '');
                ch.append(el('button', '', l.excluded ? '↩' : '✕', { type: 'button', title: l.excluded ? 'رجّع' : 'استبعد من المصدر ده', onclick: () => act({ action: 'exclude', source_id: s.id, model_id: m.id, excluded: !l.excluded }) }));
                chips.append(ch);
            });
            if (!links.length) chips.append(el('span', 'hub-meta', s.extracted_at ? 'مفيش موديلات متوافقة مذكورة.' : 'لسه ما اتحللش.'));
            c.append(chips);
            const acts = el('div', 'hub-row'), set = status => () => act({ action: 'review', source_id: s.id, status });
            const hasNew = links.some(l => s.reviewed_at && Date.parse(l.added_at) > Date.parse(s.reviewed_at));
            if (s.status !== 'approved' || hasNew) acts.append(btn(hasNew && s.status === 'approved' ? 'اعتمد الجديد' : 'اعتمد', set('approved'), 'pri'));
            if (s.status !== 'rejected') acts.append(btn('ارفض', set('rejected')));
            if (s.status !== 'pending') acts.append(btn('رجّعه للمراجعة', set('pending')));
            c.append(acts);
            return c;
        }
        function paint() {
            if (!alive()) return;
            host.innerHTML = '';
            if (!D || !D.search) return;
            const A = analyzeSources(D.sources);
            const orig = el('div', 'hub-card');
            add(orig, el('b', '', 'الشاشة الأصلية'), el('div', 'hub-meta', D.search.model + (D.search.model_codes ? ' — ' + D.search.model_codes : ''), { dir: 'ltr' }), D.search.ref_image ? pic(D.search.ref_image) : el('div', 'hub-meta', 'اختارها من تبويب الصور، أو الصق رابط صورتها.'));
            const u = el('input', 'hub-in', null, { placeholder: 'رابط صورة الشاشة الأصلية', dir: 'ltr' });
            u.onchange = () => act({ action: 'set_image', search_id: D.search.id, url: u.value });
            const again = btn('تحديث البحث', () => { if (confirm('هنبحث ونحلل من جديد (بيستهلك من رصيد الخدمات). تكمّل؟')) run(true); }, 'big');
            const cont = D.remaining ? btn('كمّل التحليل (' + D.remaining + ')', () => { D.rate_limited = false; run(null); }, 'pri big') : null;
            again.disabled = busy; if (cont) cont.disabled = busy;
            add(orig, u, add(el('div', 'hub-row'), cont, again)); host.append(orig);
            const approved = A.models.filter(m => m.approved);
            if (approved.length) {
                const pub = btn('انشر المعتمد على الموقع (' + approved.length + ' جهاز)', async () => {
                    pub.disabled = true;
                    try { await publishApproved(brand, model, approved, msg.say); } catch (e) { msg.say(e.message, true); }
                    pub.disabled = false; msg.scrollIntoView({ block: 'nearest' });
                }, 'pri big');
                pub.style.marginTop = '10px'; pub.disabled = busy; host.append(pub);
            }
            const tabs = el('div', 'hub-tabs'); tabs.style.marginTop = '10px';
            const withModels = D.sources.filter(s => (s.screen_source_models || []).length);
            [['sum', 'الملخص'], ['models', 'التوافقات ' + A.models.length], ['sources', 'المصادر ' + withModels.length], ['images', 'الصور']].forEach(t =>
                tabs.append(el('button', 'hub-tab' + (tab === t[0] ? ' on' : ''), t[1], { type: 'button', onclick: () => { tab = t[0]; only = null; paint(); } })));
            host.append(tabs);
            if (tab === 'sum') {
                const all = mergeLists(D.sources), isDone = L => L.sources.every(s => s.status === 'approved');
                const sw = el('div', 'hub-tabs');
                [[false, 'محتاجة مراجعة'], [true, 'المعتمدة']].forEach(([v, t]) => sw.append(el('button', 'hub-tab' + (sumDone === v ? ' on' : ''), t + ' ' + all.filter(L => isDone(L) === v).length, { type: 'button', onclick: () => { sumDone = v; paint(); } })));
                host.append(sw);
                const lists = all.filter(L => isDone(L) === sumDone);
                host.append(el('div', 'hub-note', sumDone ? 'المعتمد متحفوظ هنا. للنشر دوس «انشر المعتمد على الموقع».' : lists.length ? 'اعتمد القايمة أو ارفضها، وهتخرج من هنا.' : 'مفيش حاجة مستنية مراجعة.'));
                lists.forEach(L => {
                    const c = el('div', 'hub-card'), ids = L.sources.map(s => s.id), done = L.sources.every(s => s.status === 'approved');
                    add(c, add(el('div', 'hub-top'), el('b', '', cnt(L.sites, 'موقع واحد', 'موقعين', 'مواقع', 'موقع')), el('span', 'hub-tag ' + (done ? 'g' : 'y'), done ? 'معتمدة' : 'محتاجة مراجعة')));
                    const chips = el('div', 'hub-chips');
                    L.models.forEach(m => {
                        const ch = chip(label(m.name) + ' (' + m.sites.size + ')', m.sites.size === 1 ? 'solo' : '');
                        ch.append(el('button', '', '✕', { type: 'button', title: 'استبعد من القايمة دي', onclick: () => act({ action: 'exclude', source_ids: m.ids, model_id: m.id, excluded: true }) }));
                        chips.append(ch);
                    });
                    const set = status => () => act({ action: 'review', source_ids: ids, status });
                    add(c, chips, add(el('div', 'hub-row'), sumDone ? btn('رجّعها للمراجعة', set('pending')) : btn('اعتمد القايمة', set('approved'), 'pri'), sumDone ? null : btn('ارفضها', set('rejected')),
                        btn('شوف المصادر (' + ids.length + ')', () => { tab = 'sources'; only = ids; paint(); })));
                    host.append(c);
                });
            } else if (tab === 'models') {
                const F = { all: ['الكل', () => true], fresh: ['جديد بعد الاعتماد', m => m.fresh], solo: ['مصدر واحد', m => m.groups.size === 1], multi: ['أكتر من مصدر', m => m.groups.size > 1], ok: ['المعتمد', m => m.approved], none: ['مستبعد/مرفوض', m => !m.groups.size] };
                const fr = el('div', 'hub-tabs');
                Object.keys(F).forEach(k => fr.append(el('button', 'hub-tab' + (filter === k ? ' on' : ''), F[k][0] + ' ' + A.models.filter(F[k][1]).length, { type: 'button', onclick: () => { filter = k; paint(); } })));
                host.append(fr, el('div', 'hub-note', 'تكرار الموديل مش دليل قاطع: المواقع ممكن تنقل من بعض.'));
                A.models.filter(F[filter][1]).forEach(m => {
                    const c = el('div', 'hub-card');
                    add(c, add(el('div', 'hub-top'), ltr(m.brand + ' ' + label(m.model), 'hub-name'), el('span', 'hub-tag ' + (m.approved ? 'g' : m.groups.size ? 'y' : 'r'), m.approved ? 'معتمد' : m.groups.size ? 'غير معتمد' : 'ملغي')),
                        el('div', 'hub-meta', 'مصادر مستقلة: ' + m.groups.size + (site.includes(mkey(m.brand, m.model)) ? '' : ' · مش موجود بالاسم ده في موديلات الموقع') + (m.fresh ? ' · 🆕 محتاج مراجعة' : '')));
                    const chips = el('div', 'hub-chips');
                    m.refs.forEach(r => chips.append(el('button', 'hub-chip' + (r.excluded || r.s.status === 'rejected' ? ' off' : ''), r.s.site_name + (r.s.status === 'approved' && !r.excluded && !r.isNew ? ' ✓' : ''), { type: 'button', onclick: () => { tab = 'sources'; only = m.refs.map(x => x.s.id); paint(); } })));
                    c.append(chips); host.append(c);
                });
            } else if (tab === 'sources') {
                const count = s => (s.screen_source_models || []).filter(l => !l.excluded).length;
                D.sources.filter(s => only ? only.includes(s.id) : (s.screen_source_models || []).length || !s.extracted_at)
                    .sort((a, b) => count(b) - count(a))
                    .forEach(s => host.append(sourceCard(s, A)));
                host.append(el('div', 'hub-note', 'الإطار الأصفر = موديل ظهر في مصدر مستقل واحد. المشطوب = مستبعد.'));
            } else {
                D.sources.filter(s => s.status !== 'rejected').forEach(s => (s.images || []).forEach(u => {
                    const c = el('div', 'hub-card');
                    const names = (s.screen_source_models || []).filter(l => !l.excluded && l.screen_models).map(l => l.screen_models.model);
                    add(c, pic(u), link(s.url, s.site_name), el('div', 'hub-meta', names.join(' · ') || 'مفيش موديلات', { dir: 'ltr' }),
                        btn('دي الشاشة الأصلية', () => act({ action: 'set_image', search_id: D.search.id, url: u })));
                    host.append(c);
                }));
            }
        }
        try { D = await srcCall({ action: 'get', brand, model }); } catch (e) { return msg.say(e.message, true); }
        if (!D.search || !D.search.searched_at) run(false); else paint();
    }
    // ================= 11) توحيد مجموعات البطارية بالكود (على مستوى العيلة كلها) =================
    // منطق نقي: كل كود بطارية = مجموعة واحدة تجمع أجهزته من كل ماركات العيلة
    function batteryPlan(devices, groups, slugs) {
        const byCode = new Map(), codeOf = new Map(), skipped = [];
        devices.forEach(d => {
            const raw = String(d.code || '').trim(); if (!raw) return;
            if (/[\/\\,،;+|&]/.test(raw)) return skipped.push(d);      // أكتر من كود في الخانة: محتاج مراجعة بإيدك
            const c = kn(raw);
            codeOf.set(mkey(d.brand, d.model), c);
            if (!byCode.has(c)) byCode.set(c, { code: raw.toUpperCase(), devs: new Map() });
            byCode.get(c).devs.set(mkey(d.brand, d.model), d);
        });
        const owner = new Map();
        groups.forEach(g => (g.members || []).forEach(m => owner.set(mkey(m.brand, m.model), g.group)));
        const plans = [];
        byCode.forEach((x, c) => {
            const devs = [...x.devs.values()];
            const named = groups.filter(g => kn(g.group) === c);
            const held = groups.filter(g => kn(g.group) === c || (g.members || []).some(m => x.devs.has(mkey(m.brand, m.model))));
            const mine = held.filter(g => (g.members || []).some(m => slugs.includes(m.brand)));
            if (devs.length < 2 && mine.length < 2) return;
            const best = mine.slice().sort((a, b) => (kn(b.group) === c) - (kn(a.group) === c) || b.members.length - a.members.length)[0] || null;
            const name = best ? best.group : x.code;
            if (mine.length === 1 && devs.every(d => owner.get(mkey(d.brand, d.model)) === name)) return;   // مظبوطة
            const members = new Map(), warn = [];
            ((best && best.members) || []).forEach(m => {
                const k = mkey(m.brand, m.model), other = codeOf.get(k);
                if (other && other !== c) warn.push(m.model + ' جوه المجموعة وكوده المسجل مختلف');
                members.set(k, { brand: m.brand, model: m.model });
            });
            devs.forEach(d => {
                const k = mkey(d.brand, d.model), now = owner.get(k);
                if (!members.has(k)) members.set(k, Object.assign({ brand: d.brand, model: d.model }, now && now !== name ? { move: true } : {}));
            });
            if (!best && named.length) warn.push('فيه مجموعة بنفس الاسم في عيلة ماركات تانية');
            const others = mine.filter(g => g !== best).map(g => g.group);
            plans.push({ key: c, name, old: best ? best.group : null, members: [...members.values()], devs: devs.map(d => Object.assign({ now: owner.get(mkey(d.brand, d.model)) || '' }, d)), others, warn });
        });
        return { plans: plans.sort((a, b) => a.name.localeCompare(b.name, 'en', { numeric: true })), skipped };
    }
    window.cchBatteryPlan = batteryPlan;

    async function batteryScreen() {
        const F = fam(), box = shell('cch.part()', 'توحيد البطاريات بالكود', famAr(F));
        const q = el('input', 'hub-q', null, { type: 'search', placeholder: 'ابحث بالكود أو اسم الجهاز' });
        const msg = msgBox(), list = el('div'), sticky = el('div', 'hub-sticky');
        let res = { plans: [], skipped: [] }, sel = new Set(), busy = false;
        add(box, q, msg, list, sticky);
        const read = async () => {
            const devices = [];
            for (const b of F.slugs) {
                delete cadm.modelsCache[b];                 // أحدث أكواد
                await cadmModels(b);
                ((cadm.rowsCache || {})[b] || []).forEach(r => { if (r.model_name) devices.push({ brand: b, model: r.model_name, code: r.battery_code }); });
            }
            const groups = (await rpcS('compat_admin_list', { p_part: 'battery' })) || [];
            cadm.groupsAll = groups;
            return batteryPlan(devices, groups, F.slugs);
        };
        function paint() {
            const s = kn(q.value);
            list.innerHTML = ''; sticky.innerHTML = '';
            const rows = res.plans.filter(p => !s || p.key.includes(s) || p.devs.some(d => kn(s3Plus(d.model)).includes(kn(s3Plus(s)))));
            rows.slice(0, CARD_MAX).forEach(p => {
                const c = el('div', 'hub-card');
                const cb = el('input', '', null, { type: 'checkbox', checked: sel.has(p.key), disabled: busy });
                cb.onchange = () => { cb.checked ? sel.add(p.key) : sel.delete(p.key); paint(); };
                add(c, add(el('div', 'hub-top'), add(el('label'), cb, ltr(' ' + p.name, 'hub-name')), el('span', 'hub-tag y', p.old ? 'إضافة على الموجودة' : 'مجموعة جديدة')));
                p.devs.forEach(d => c.append(el('div', 'hub-meta', d.model + ' (' + d.brand + ') ← ' + (d.now || 'من غير مجموعة'), { dir: 'auto' })));
                if (p.others.length) c.append(el('div', 'hub-meta', 'مجموعات تانية هيتنقل منها: ' + p.others.join('، '), { dir: 'auto' }));
                if (p.warn.length) c.append(el('div', 'hub-msg err', p.warn.join('\n')));
                list.append(c);
            });
            if (!rows.length) list.append(el('div', 'hub-note', 'مفيش أكواد محتاجة توحيد.'));
            if (rows.length > CARD_MAX) list.append(el('div', 'hub-note', 'ظاهر أول ' + CARD_MAX + ' من ' + rows.length + '. استخدم البحث للباقي.'));
            if (res.skipped.length) list.append(el('div', 'hub-note', 'خانة الكود فيها أكتر من كود (مش داخلين): ' + res.skipped.map(d => d.model).join('، ')));
            const go = btn('وحّد المحدد (' + sel.size + ')', apply, 'pri big'); go.disabled = busy || !sel.size;
            sticky.append(go);
        }
        async function apply() {
            const keys = [...sel];
            const odd = res.plans.filter(p => sel.has(p.key) && oddName(p.name)).map(p => p.name);
            if (busy || !keys.length || !confirm('هيتحفظ ' + keys.length + ' مجموعة بطارية، والأجهزة اللي في مجموعات تانية هتتنقل.' + (odd.length ? '\n⚠ أسماء شكلها مش كود: ' + odd.join('، ') : '') + '\nتكمّل؟')) return;
            busy = true; paint();
            let done = 0; const fail = [];
            for (const k of keys) {
                msg.say('جاري الحفظ: ' + (done + fail.length + 1) + ' من ' + keys.length);
                try {
                    const p = (await read()).plans.find(x => x.key === k);   // أحدث نسخة قبل كل حفظ
                    if (!p) continue;
                    const cf = await rpcS('compat_admin_check_battery', { p_rows: p.members.map(m => ({ group: p.name, brand: m.brand, model: m.model })) });
                    if (cf && cf.length) { fail.push(p.name + ' (تعارض كود: ' + cf.map(x => x.model).join('، ') + ')'); continue; }
                    await rpcS('compat_admin_save_group', { p_part: 'battery', p_group: p.name, p_members: p.members, p_old_group: p.old });
                    done++;
                } catch (e) { fail.push(k + ' (' + e.message + ')'); }
            }
            let text = 'اتحفظ ' + done + ' مجموعة.' + (fail.length ? '\nما اتحفظش: ' + fail.join(' | ') : '');
            if (done && confirm('تنشر على الموقع دلوقتي؟\nالمزامنة هتطبّق كل التغييرات المعلّقة للبطارية في ' + famAr(F) + '.')) {
                try { for (const b of F.slugs) await rpcS('compat_sync_run', { p_brand: b, p_part: 'battery' }); text += '\nواتنشرت على الموقع.'; }
                catch (e) { text += '\nالمزامنة فشلت: ' + e.message; }
            } else if (done) text += '\nلسه ما اتنشرتش على الموقع.';
            sel = new Set(); busy = false;
            try { res = await read(); } catch (e) { text += '\n' + e.message; }
            msg.say(text, !!fail.length); paint();
        }
        q.oninput = paint;
        msg.say('جاري فحص الأكواد...');
        try { res = await read(); msg.say(res.plans.length + ' كود محتاج توحيد. راجع وعلّم اللي تعتمده.'); }
        catch (e) { return msg.say(e.message, true); }
        paint();
    }

    window.cch.sources = sourcesScreen;

})();

// ================= إضافة ماركة أو قطعة (منقولة من 15) =================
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

    window.cwcSection = cwcSection;
})();

// ================= إخفاء الشيتين القدام + توضيح التراجع (منقول من 15) =================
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
