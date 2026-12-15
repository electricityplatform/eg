// مركز البيانات (15) - السوق الذكي (الخطوة 7ب): فرص البيع، قمع التحويل بالدور، والطلب الضائع.
// بيعتمد على دوال السيرفر admin_market_opportunities_v2 و admin_market_people_v1 و admin_market_margin_v1 (محمية للأدمن والمدير)
// ومساعدات من 11-data-center-dashboard.js. بيتعرض جوّه تبويب "السوق الذكي" تحت زرار "الفرص والقمع" (market-signals.js هو اللي بيناديه).
(function () {
    'use strict';

    var O = { days: 30, data: null, at: 0, loading: false, error: '', open: null, people: {}, margin: {} };
    var TTL = 5 * 60 * 1000;
    var esc = function (x) { return escapeHtmlValue(String(x == null ? '' : x)); };
    var num = function (n) { return adminDashNum(n); };

    var STAGES = [
        ['entered', 'دخل التطبيق', 'entered'],
        ['searched', 'بحث', 'search'],
        ['viewed_price', 'شاف سعر', 'price'],
        ['carted', 'أضاف للسلة', 'cart'],
        ['ordered', 'أرسل طلب', 'order'],
        ['confirmed', 'اتأكد', 'confirmed'],
        ['received', 'اتسلّم', 'received']
    ];
    var BRAND = { apple: 'Apple', samsung: 'Samsung', xiaomi: 'Xiaomi', redmi: 'Redmi', infinix: 'Infinix', oppo: 'Oppo', realme: 'Realme',
        huawei: 'Huawei', vivo: 'Vivo', honor: 'Honor', htc: 'HTC', nokia: 'Nokia', techno: 'Tecno', itel: 'itel' };
    var ALL = '__all';

    function parse(d) { if (typeof d === 'string') { try { return JSON.parse(d); } catch (e) { return null; } } return d; }
    function repaint() { if (typeof window.msPaint === 'function') window.msPaint(); }
    function stamp(t) {
        try { return new Date(t).toLocaleString('en-GB', { timeZone: 'Africa/Cairo', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; }
    }
    function pct(a, b) { return b > 0 ? Math.round(a * 100 / b) : null; }
    function money(n) { return n == null ? '—' : adminDashMoney(n); }

    // ---------- قايمة الناس (بتتعرض تحت أي رقم) ----------
    function peopleHtml(d) {
        if (!d) return '<div class="text-center text-xs text-base-content/50 py-3"><span class="loading loading-spinner loading-xs align-middle ms-2"></span> جاري الجلب...</div>';
        if (d.error) return '<div class="text-center text-xs text-error py-2">' + esc(d.error) + '</div>';
        var list = d.people || [];
        var out = list.length ? list.map(function (p) {
            var phone = p.phone ? ' <a class="link link-primary" dir="ltr" href="tel:' + esc(p.phone) + '">' + esc(p.phone) + '</a>' : '';
            return '<div class="py-1.5 border-b border-base-200 last:border-0 text-xs">'
                + '<div class="flex items-center justify-between gap-2"><b class="min-w-0 truncate" dir="auto">' + esc(p.name) + '</b>'
                + '<span class="badge badge-xs badge-outline flex-shrink-0">' + esc(p.role) + '</span></div>'
                + '<div class="text-base-content/60 mt-0.5" dir="auto">' + esc(p.what) + (p.detail ? ' • ' + esc(p.detail) : '')
                + (p.actions > 1 ? ' • ' + num(p.actions) + ' مرة' : '') + ' • ' + stamp(p.last_at) + phone + '</div></div>';
        }).join('') : '<div class="text-xs text-base-content/50 py-1">مفيش أسماء مسجّلة</div>';
        if (d.guests > 0) out += '<div class="text-[11px] text-base-content/50 pt-1">+ ' + num(d.guests) + ' زائر غير مسجّل دخول (مفيش أسماء ليهم)</div>';
        return out;
    }

    function peopleBox(key, title) {
        var d = O.people[key];
        var n = d && d.people ? d.people.length : null;
        return '<div class="bg-base-200/60 rounded-xl p-2.5 mt-1.5"><div class="text-xs font-bold mb-1">' + title + (n != null ? ' (' + num(n) + ')' : '') + '</div>' + peopleHtml(d) + '</div>';
    }

    // ---------- القمع ----------
    function sumRoles(rows) {
        var t = { role: ALL };
        STAGES.concat([['orders_created']]).forEach(function (s) { t[s[0]] = 0; });
        rows.forEach(function (r) { Object.keys(t).forEach(function (k) { if (k !== 'role') t[k] += Number(r[k]) || 0; }); });
        return t;
    }

    function funnelCard(r) {
        var isAll = r.role === ALL;
        var entered = Number(r.entered) || 0;
        var prev = entered;
        var rows = STAGES.map(function (s, i) {
            var v = Number(r[s[0]]) || 0;
            var base, note = '';
            if (s[0] === 'confirmed') { base = Number(r.orders_created) || 0; note = base ? ' من ' + num(base) + ' طلب' : ''; }
            else if (s[0] === 'received') { base = Number(r.confirmed) || 0; }
            else { base = i === 0 ? 0 : prev; }
            var p = i === 0 ? null : pct(v, base);
            if (s[0] !== 'confirmed' && s[0] !== 'received') prev = v;
            var width = entered > 0 ? Math.min(100, Math.round(v * 100 / entered)) : 0;
            if (s[0] === 'confirmed' || s[0] === 'received') width = Math.min(100, Math.round(v * 100 / Math.max(Number(r.orders_created) || 0, v, 1)));
            var key = 'f|' + r.role + '|' + s[2];
            var on = O.open === key;
            var color = i < 5 ? 'var(--p, #2F80ED)' : ADMIN_DASH_GREEN;
            return '<div class="border-b border-base-200 last:border-0">'
                + '<button type="button" onclick="msOppToggle(\'' + esc(key.replace(/'/g, '')) + '\')" class="w-full text-right py-1.5">'
                + '<div class="flex items-center justify-between gap-2 text-xs"><span>' + s[1] + (i >= 5 ? ' <span class="text-[10px] text-base-content/40">(طلبات)</span>' : '') + '</span>'
                + '<span class="flex items-center gap-1.5"><b>' + num(v) + '</b>'
                + (p != null ? '<span class="text-[11px] text-base-content/50">' + p + '%' + note + '</span>' : '')
                + '<span class="text-base-content/40">' + (on ? '▲' : '▼') + '</span></span></div>'
                + '<div class="h-1.5 rounded-full bg-base-200 mt-1 overflow-hidden"><div class="h-full rounded-full" style="width:' + width + '%;background:' + color + '"></div></div></button>'
                + (on ? '<div class="pb-2">' + peopleBox(key, 'الناس اللي وقفوا عند «' + s[1] + '»') + '</div>' : '')
                + '</div>';
        }).join('');
        var title = isAll ? 'الكل' : esc(r.role);
        return adminDashCard('قمع التحويل: ' + title, rows, num(entered) + ' جلسة');
    }

    function funnelSection(d) {
        var rows = (d.funnel_by_role || []).filter(function (r) { return (Number(r.entered) || 0) + (Number(r.searched) || 0) + (Number(r.orders_created) || 0) > 0; });
        if (!rows.length) return adminDashCard('قمع التحويل', adminDashEmpty());
        var cards = (rows.length > 1 ? [funnelCard(sumRoles(rows))] : []).concat(rows.map(funnelCard)).join('');
        return cards + '<div class="text-[11px] text-base-content/50 px-1">الأرقام من «دخل» لـ«أرسل طلب» عدد جلسات (مش أشخاص فريدين). «اتأكد» و«اتسلّم» عدد طلبات اتعملت في الفترة دي حسب دور المشتري. الجلسات غير المسجّلة بتظهر تحت «غير محدد».</div>';
    }

    // ---------- الفرص ----------
    function oppTitle(p) {
        return '<b class="text-sm" dir="auto">' + esc(p.part_label || p.part) + ' ' + esc(p.model) + '</b>'
            + '<span class="text-[11px] text-base-content/50" dir="auto">' + esc(BRAND[p.brand] || p.brand) + '</span>';
    }

    function marginHtml(m, p) {
        if (!m) return '<div class="text-center text-xs text-base-content/50 py-2"><span class="loading loading-spinner loading-xs align-middle ms-2"></span> جاري حساب الهامش...</div>';
        if (m.error) return '<div class="text-center text-xs text-error py-2">' + esc(m.error) + '</div>';
        var q = m.qualities || [];
        if (!q.length) return '<div class="text-xs text-base-content/50 py-1">مفيش تاجر مسعّر ' + esc(p.part_label || p.part) + ' ' + esc(p.model) + ' — فرصة بيع مفتوحة.</div>';
        var range = function (a, b) { return a == null ? '—' : (b != null && Number(b) !== Number(a) ? money(a) + ' – ' + money(b) : money(a)); };
        return '<table class="w-full text-xs"><thead><tr class="text-base-content/50"><th class="text-right font-normal py-1">الجودة</th><th class="font-normal">تجار</th><th class="font-normal">جملة</th><th class="font-normal">قطاعي</th><th class="font-normal">الهامش</th></tr></thead><tbody>'
            + q.map(function (r) {
                var mg = r.margin_avg != null ? money(r.margin_avg) + (r.margin_pct != null ? ' (' + r.margin_pct + '%)' : '') : '—';
                return '<tr class="border-t border-base-200"><td class="py-1.5 pe-1" dir="auto">' + (r.quality ? esc(r.quality) : 'سعر واحد') + '</td>'
                    + '<td class="text-center">' + num(r.sellers) + '</td>'
                    + '<td class="text-center">' + range(r.wholesale_min, r.wholesale_max) + '</td>'
                    + '<td class="text-center">' + range(r.retail_min, r.retail_max) + '</td>'
                    + '<td class="text-center font-bold">' + mg + '</td></tr>';
            }).join('') + '</tbody></table>'
            + '<div class="text-[11px] text-base-content/50 mt-1">الهامش = متوسط (قطاعي − جملة) عند التجار اللي مسعّرين الاتنين، لكل جودة لوحدها.</div>';
    }

    function oppDetail(key, p) {
        return '<div class="pb-3 px-1"><div class="bg-base-200/60 rounded-xl p-2.5">'
            + '<div class="text-xs font-bold mb-1">الهامش حسب الجودة</div>' + marginHtml(O.margin[key], p) + '</div>'
            + peopleBox(key, 'مشترين محتملين (بحثوا أو طلبوا أو سجّلوه ناقص)') + '</div>';
    }

    function oppsCard(list) {
        if (!list.length) return adminDashCard('فرص البيع', adminDashEmpty(), 'منتجات عليها طلب وعرضها قليل');
        var rows = list.map(function (p, i) {
            var key = 'o|' + i, on = O.open === key;
            var strong = Number(p.sellers) === 0;
            var sub = num(p.orders) + ' طلب • ' + num(p.interested_users) + ' مهتم • ' + num(p.demand_events) + ' حدث • ' + num(p.sellers) + ' تاجر'
                + (p.shortage_owners ? ' • ' + num(p.shortage_owners) + ' ناقص عنده (' + num(p.shortage_qty) + ' قطعة)' : '');
            return '<div class="border-b border-base-200 last:border-0">'
                + '<button type="button" onclick="msOppToggle(\'' + key + '\')" class="w-full text-right py-2 flex items-start gap-2">'
                + '<div class="flex-1 min-w-0"><div class="flex items-center gap-1.5 flex-wrap">' + (strong ? '🔥' : '📈') + oppTitle(p) + '</div>'
                + '<div class="text-[11px] mt-0.5" style="color:' + (strong ? ADMIN_DASH_RED : '#F2994A') + '">' + esc(p.recommendation) + '</div>'
                + '<div class="text-[11px] text-base-content/60 mt-0.5">' + sub + '</div></div>'
                + '<span class="text-base-content/40 text-xs flex-shrink-0 mt-1">' + (on ? '▲' : '▼') + '</span></button>'
                + (on ? oppDetail(key, p) : '') + '</div>';
        }).join('');
        return adminDashCard('فرص البيع', rows, 'طلب عالي وعرض قليل، مرتّبة بالأقوى');
    }

    // ---------- الطلب الضائع ----------
    function lostCard(d) {
        var ls = d.lost_search || [], lp = d.lost_price || [];
        var row = function (key, head, sub) {
            var on = O.open === key;
            return '<div class="border-b border-base-200 last:border-0">'
                + '<button type="button" onclick="msOppToggle(\'' + key + '\')" class="w-full text-right py-2 flex items-start gap-2">'
                + '<div class="flex-1 min-w-0">' + head + '<div class="text-[11px] text-base-content/60 mt-0.5">' + sub + '</div></div>'
                + '<span class="text-base-content/40 text-xs flex-shrink-0 mt-1">' + (on ? '▲' : '▼') + '</span></button>'
                + (on ? '<div class="pb-3 px-1">' + peopleBox(key, 'الناس') + '</div>' : '') + '</div>';
        };
        var a = lp.map(function (p, i) {
            return row('lp|' + i, oppTitle(p), num(p.events) + ' مرة شافوا الأسعار • ' + num(p.users) + ' مستخدم • مفيش تاجر بيبيعها');
        }).join('');
        var b = ls.map(function (p, i) {
            return row('ls|' + i, '<b class="text-sm" dir="auto">«' + esc(p.label) + '»</b>', num(p.events) + ' مرة بحث • ' + num(p.users) + ' مستخدم • من غير نتيجة');
        }).join('');
        var inner = (a ? '<div class="text-xs font-bold mb-1">أسعار اتطلبت ومفيش تاجر</div>' + a : '')
            + (b ? '<div class="text-xs font-bold mt-3 mb-1">بحث من غير نتيجة</div>' + b : '');
        return adminDashCard('الطلب الضائع', inner || adminDashEmpty(), 'طلب الناس ومفيش عرض يقابله');
    }

    // ---------- الصفحة ----------
    function daysBtns() {
        return [30, 60, 90].map(function (n) {
            return '<button type="button" onclick="msOppDays(' + n + ')" class="btn btn-xs ' + (O.days === n ? 'btn-primary' : 'btn-ghost bg-base-200') + '">' + n + ' يوم</button>';
        }).join('');
    }

    function html() {
        if (O.error) return '<div class="text-center text-error text-sm py-8">' + esc(O.error)
            + '<div class="text-xs text-base-content/50 mt-2">اتأكد إن سكريبت الخطوة 7ب (step-7b-v2.sql) اتشغّل في Supabase.</div></div>';
        var d = O.data;
        if (!d) return '<div class="text-center text-base-content/50 text-sm py-10"><span class="loading loading-spinner loading-sm align-middle ms-2"></span> جاري تحليل الفرص والقمع...</div>';
        var note = d.tracking_days < 14
            ? '<div class="text-[11px] text-base-content/60">التتبع لسه من ' + num(d.tracking_days) + ' يوم، فالأرقام لسه بتتجمّع وهتبقى أدق مع الوقت.</div>' : '';
        return '<div class="flex gap-1">' + daysBtns() + '</div>' + note
            + oppsCard(d.opportunities || []) + funnelSection(d) + lostCard(d);
    }

    // ---------- الجلب ----------
    async function load() {
        if (O.loading) return;
        O.loading = true; O.error = '';
        var days = O.days;
        try {
            var r = await supabaseClient.rpc('admin_market_opportunities_v2', { p_user_id: currentUserId, p_days: days });
            var d = parse(r.data);
            if (days !== O.days) return;
            if (r.error) O.error = 'تعذر جلب البيانات: ' + r.error.message;
            else if (!d || d.success !== true) O.error = (d && d.message) || 'غير مسموح';
            else { O.data = d; O.at = Date.now(); O.people = {}; O.margin = {}; O.open = null; }
        } catch (e) { console.error('market opportunities', e); O.error = 'حدث خطأ غير متوقع'; }
        finally { O.loading = false; }
        repaint();
    }

    async function loadPeople(key, params) {
        try {
            var r = await supabaseClient.rpc('admin_market_people_v1', Object.assign({ p_user_id: currentUserId, p_days: O.days }, params));
            var d = parse(r.data);
            O.people[key] = (r.error || !d || d.success !== true) ? { error: (r.error && r.error.message) || (d && d.message) || 'تعذر جلب الناس' } : d;
        } catch (e) { O.people[key] = { error: 'حدث خطأ غير متوقع' }; }
        repaint();
    }

    async function loadMargin(key, p) {
        try {
            var r = await supabaseClient.rpc('admin_market_margin_v1', { p_user_id: currentUserId, p_brand: p.brand, p_part: p.part, p_model: p.model });
            var d = parse(r.data);
            O.margin[key] = (r.error || !d || d.success !== true) ? { error: (r.error && r.error.message) || (d && d.message) || 'تعذر حساب الهامش' } : d;
        } catch (e) { O.margin[key] = { error: 'حدث خطأ غير متوقع' }; }
        repaint();
    }

    // ---------- بيتنادى من market-signals.js ----------
    window.msOppsHtml = function () {
        if (!O.data || Date.now() - O.at > TTL) { if (!O.loading) setTimeout(load, 0); }
        return html();
    };

    window.msOppDays = function (n) {
        if (O.days === n) return;
        O.days = n; O.data = null; O.error = ''; O.open = null;
        repaint(); load();
    };

    window.msOppToggle = function (key) {
        O.open = O.open === key ? null : key;
        repaint();
        if (!O.open) return;
        var d = O.data || {}, parts = key.split('|'), i = Number(parts[1]);
        if (parts[0] === 'f') {
            if (O.people[key]) return;
            var kind = parts[2];
            loadPeople(key, { p_kind: kind, p_role: parts[1] === ALL ? null : parts[1] });
        } else if (parts[0] === 'o') {
            var p = (d.opportunities || [])[i];
            if (!p) return;
            if (!O.people[key]) loadPeople(key, { p_kind: 'opportunity', p_brand: p.brand, p_part: p.part, p_model: p.model });
            if (!O.margin[key]) loadMargin(key, p);
        } else if (parts[0] === 'lp') {
            var q = (d.lost_price || [])[i];
            if (q && !O.people[key]) loadPeople(key, { p_kind: 'lost_price', p_brand: q.brand, p_part: q.part, p_model: q.model });
        } else if (parts[0] === 'ls') {
            var s = (d.lost_search || [])[i];
            if (s && !O.people[key]) loadPeople(key, { p_kind: 'lost_search', p_query: s.label });
        }
    };
})();
