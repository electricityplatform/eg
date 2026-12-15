// مركز البيانات (15) - السوق الذكي (الخطوة 7أ): شحيح/هيغلى، الأكتر طلبًا، الراكد، وتفصيل كل منتج.
// بيعتمد على دالتي السيرفر admin_market_signals و admin_market_signal_detail (محمية للأدمن والمدير)
// ومساعدات من 11-data-center-dashboard.js. بيتعرض في تبويب "السوق الذكي" في لوحة التحكم.
// فوقه زرارين: "إشارات السوق" (الخطوة 7أ) و"الفرص والقمع" (الخطوة 7ب، من market-opportunities.js).
(function () {
    'use strict';

    var MS = { days: 30, data: null, at: 0, loading: false, error: '', open: null, detail: {}, view: 'signals' };
    var TTL = 5 * 60 * 1000;
    var esc = function (x) { return escapeHtmlValue(String(x == null ? '' : x)); };
    var num = function (n) { return adminDashNum(n); };
    var LEVEL = {
        high: ['🔴', 'احتمال غلا عالي', '#E5484D'],
        medium: ['🟠', 'احتمال غلا متوسط', '#F2994A'],
        watch: ['🟡', 'تحت المراقبة', '#E0A800']
    };

    function bodyEl() {
        var b = document.getElementById('adminDashBody');
        return (b && typeof ADMIN_DASH !== 'undefined' && ADMIN_DASH.tab === 'signals') ? b : null;
    }
    function parse(d) { if (typeof d === 'string') { try { return JSON.parse(d); } catch (e) { return null; } } return d; }
    function title(p) {
        return '<b class="text-sm" dir="auto">' + esc(p.part_label) + ' ' + esc(p.model) + '</b>';
    }
    function when(d) { return d == null ? '' : (d === 0 ? 'النهارده' : d + ' يوم'); }

    // ---------- الصفوف والتفصيل ----------
    function rowWrap(kind, i, head, sub) {
        var key = kind + ':' + i, on = MS.open === key;
        return '<div class="border-b border-base-200 last:border-0">'
            + '<button type="button" onclick="msToggle(\'' + kind + '\',' + i + ')" class="w-full text-right py-2 flex items-start gap-2">'
            + '<div class="flex-1 min-w-0">' + head + (sub ? '<div class="text-[11px] text-base-content/60 mt-0.5">' + sub + '</div>' : '') + '</div>'
            + '<span class="text-base-content/40 text-xs flex-shrink-0 mt-1">' + (on ? '▲' : '▼') + '</span></button>'
            + (on ? '<div class="pb-3 px-1">' + detailHtml(key) + '</div>' : '') + '</div>';
    }

    function detailHtml(key) {
        var d = MS.detail[key];
        if (!d) return '<div class="text-center text-xs text-base-content/50 py-3"><span class="loading loading-spinner loading-xs align-middle ms-2"></span> جاري الجلب...</div>';
        if (d.error) return '<div class="text-center text-xs text-error py-3">' + esc(d.error) + '</div>';
        var out = '';
        var sh = d.shortage || [];
        out += '<div class="text-xs font-bold mb-1">مسجّلينه ناقص (' + sh.length + ') <span class="font-normal text-base-content/50">— دول مشترين محتملين</span></div>';
        out += sh.length ? sh.map(function (r) {
            return '<div class="flex items-center justify-between gap-2 text-xs py-1 border-b border-base-200 last:border-0">'
                + '<span class="min-w-0 truncate" dir="auto">' + esc(r.name) + (r.quality ? ' • ' + esc(r.quality) : '') + '</span>'
                + '<span class="flex-shrink-0 text-base-content/60">' + num(r.qty) + ' قطعة • ' + when(r.age_days)
                + (r.ordered ? ' • <span style="color:' + ADMIN_DASH_GREEN + '">اتطلب</span>' : '') + '</span></div>';
        }).join('') : '<div class="text-xs text-base-content/50 py-1">مفيش</div>';

        var se = d.sellers || [];
        out += '<div class="text-xs font-bold mt-3 mb-1">التجار اللي مسعّرينه (' + se.length + ')</div>';
        out += se.length ? '<table class="w-full text-xs"><thead><tr class="text-base-content/50"><th class="text-right font-normal py-1">التاجر</th><th class="font-normal">أقل جملة</th><th class="font-normal">أقل قطاعي</th></tr></thead><tbody>'
            + se.map(function (r) {
                return '<tr class="border-t border-base-200"><td class="py-1.5 pe-1" dir="auto">' + esc(r.name)
                    + (r.short ? ' <span class="badge badge-xs badge-warning">ناقص عنده</span>' : '') + '</td>'
                    + '<td class="text-center">' + (r.wholesale != null ? adminDashMoney(r.wholesale) : '—') + '</td>'
                    + '<td class="text-center">' + (r.retail != null ? adminDashMoney(r.retail) : '—') + '</td></tr>';
            }).join('') + '</tbody></table>'
            + '<div class="text-[11px] text-base-content/50 mt-1">الأسعار دي أقل سعر في كل الجودات. الهامش حسب الجودة في زرار «الفرص والقمع».</div>'
            : '<div class="text-xs text-base-content/50 py-1">مفيش تاجر مسعّره</div>';

        var c = d.counts || {}, od = d.orders || [];
        out += '<div class="text-xs font-bold mt-3 mb-1">الطلب: ' + num(c.orders_30) + ' طلب آخر 30 يوم • ' + num(c.orders_all) + ' من الأول • ' + num(c.views_30) + ' مشاهدة أسعار</div>';
        out += od.length ? od.map(function (r) {
            var dt = '';
            try { dt = new Date(r.created_at).toLocaleDateString('en-GB', { timeZone: 'Africa/Cairo', day: '2-digit', month: '2-digit' }); } catch (e) {}
            return '<div class="flex items-center justify-between gap-2 text-xs py-1 border-b border-base-200 last:border-0">'
                + '<span class="min-w-0 truncate" dir="auto">' + esc(r.buyer_name || '؟') + ' ← ' + esc(r.seller_name || '؟') + '</span>'
                + '<span class="flex-shrink-0 text-base-content/60">' + (r.qty ? '×' + num(r.qty) + ' • ' : '') + dt + '</span></div>';
        }).join('') : '';
        return '<div class="bg-base-200/60 rounded-xl p-2.5">' + out + '</div>';
    }

    // ---------- الأقسام ----------
    function hotCard(list) {
        if (!list.length) return adminDashCard('شحيح / هيغلى', adminDashEmpty());
        var rows = list.map(function (p, i) {
            var L = LEVEL[p.level] || LEVEL.watch;
            var head = '<div class="flex items-center gap-1.5 flex-wrap"><span>' + L[0] + '</span>' + title(p)
                + '<span class="text-[11px] font-bold" style="color:' + L[2] + '">' + L[1] + '</span></div>';
            var sub = (p.reasons || []).map(esc).join(' • ');
            return rowWrap('hot', i, head, sub);
        }).join('');
        return adminDashCard('شحيح / هيغلى', rows, 'مؤشر مش ضمان، والأسباب جنب كل منتج');
    }
    function topCard(list) {
        if (!list.length) return adminDashCard('الأكتر طلبًا', adminDashEmpty());
        var rows = list.map(function (p, i) {
            var head = '<div class="flex items-center justify-between gap-2">' + title(p)
                + adminDashDelta(p.orders, p.orders_prev) + '</div>';
            var sub = num(p.orders) + ' طلب • ' + num(p.carts) + ' سلة • ' + num(p.views) + ' مشاهدة • '
                + num(p.carriers) + ' تاجر' + (p.owners ? ' • ' + num(p.owners) + ' ناقص عنده' : '');
            return rowWrap('top', i, head, sub);
        }).join('');
        return adminDashCard('الأكتر طلبًا', rows, 'الطلب = طلبات 3 + سلة 2 + مشاهدة 1');
    }
    function deadCard(list, slow, total, basisNote) {
        var rows = list.map(function (p, i) {
            return rowWrap('dead', i, '<div class="flex items-center gap-1.5">⚫ ' + title(p) + '</div>', num(p.carriers) + ' تاجر مسعّره ومفيش أي طلب 60 يوم');
        }).join('');
        var rows2 = slow.map(function (p, i) {
            return rowWrap('slow', i, '<div class="flex items-center gap-1.5">🟡 ' + title(p) + '</div>',
                num(p.orders) + ' طلب • ' + num(p.carts) + ' سلة • ' + num(p.views) + ' مشاهدة (60 يوم) • ' + num(p.carriers) + ' تاجر');
        }).join('');
        var inner = (basisNote ? '<div class="text-[11px] mb-2" style="color:' + ADMIN_DASH_RED + '">' + basisNote + '</div>' : '')
            + (rows || adminDashEmpty())
            + (rows2 ? '<div class="text-xs font-bold mt-3 mb-1">بطيء جدًا</div>' + rows2 : '');
        return adminDashCard('الراكد', inner, num(total) + ' منتج راكد');
    }

    function daysBtns() {
        return [30, 60].map(function (n) {
            return '<button type="button" onclick="msDays(' + n + ')" class="btn btn-xs ' + (MS.days === n ? 'btn-primary' : 'btn-ghost bg-base-200') + '">' + n + ' يوم</button>';
        }).join('');
    }

    function signalsHtml() {
        var d = MS.data;
        if (MS.error) return '<div class="text-center text-error text-sm py-8">' + esc(MS.error)
            + '<div class="text-xs text-base-content/50 mt-2">اتأكد إن سكريبت الخطوة 7أ اتشغّل في Supabase.</div></div>';
        if (!d) return '<div class="text-center text-base-content/50 text-sm py-10"><span class="loading loading-spinner loading-sm align-middle ms-2"></span> جاري تحليل السوق...</div>';
        var s = d.summary || {}, b = d.basis || {};
        var note = b.tracking_days < 14
            ? 'التتبع لسه من ' + num(b.tracking_days) + ' يوم، فالمشاهدات والسلة ناقصة والحكم معتمد على الطلبات (من ' + num(b.orders_days) + ' يوم).'
            : '';
        var kpis = '<div class="grid grid-cols-2 gap-2">'
            + adminDashKpi('شحيح / هيغلى', num(s.hot), 'من ' + num(s.short_products) + ' منتج ناقص', s.hot > 0 ? 'bad' : '')
            + adminDashKpi('ناقص من +15 يوم', num(s.stuck), 'مش لاقيينه', s.stuck > 0 ? 'bad' : '')
            + adminDashKpi('عليه طلب', num(s.demand_products), 'آخر ' + d.days + ' يوم')
            + adminDashKpi('راكد', num(s.dead), 'من ' + num(s.priced_products) + ' منتج مسعّر') + '</div>';
        return '<div class="flex items-center justify-between gap-2"><div class="flex gap-1">' + daysBtns() + '</div>'
            + '<span class="text-[11px] text-base-content/50">الشهر فوق مش بيأثر هنا</span></div>'
            + (note ? '<div class="text-[11px] text-base-content/60">' + esc(note) + '</div>' : '')
            + kpis
            + hotCard(d.hot || []) + topCard(d.top || [])
            + deadCard(d.dead || [], d.slow || [], s.dead, b.tracking_days < 14 ? 'الحكم على الراكد حاليًا على الطلبات الفعلية بس لأن البحث والمشاهدة لسه بيتجمعوا.' : '');
    }

    function viewSwitch() {
        return '<div class="flex gap-1">' + [['signals', 'إشارات السوق'], ['opps', 'الفرص والقمع']].map(function (v) {
            return '<button type="button" onclick="msView(\'' + v[0] + '\')" class="btn btn-sm flex-1 ' + (MS.view === v[0] ? 'btn-primary' : 'btn-ghost bg-base-200') + '">' + v[1] + '</button>';
        }).join('') + '</div>';
    }
    function html() {
        var body = (MS.view === 'opps' && typeof window.msOppsHtml === 'function') ? window.msOppsHtml() : signalsHtml();
        return viewSwitch() + body;
    }

    function paint() {
        var b = bodyEl();
        if (b) { var st = b.scrollTop; b.innerHTML = '<div class="space-y-3">' + html() + '</div>'; b.scrollTop = st; }
    }

    async function load() {
        if (MS.loading) return;
        MS.loading = true; MS.error = '';
        var days = MS.days;
        try {
            var r = await supabaseClient.rpc('admin_market_signals', { p_user_id: currentUserId, p_days: days });
            var d = parse(r.data);
            if (days !== MS.days) return;
            if (r.error) MS.error = 'تعذر جلب البيانات: ' + r.error.message;
            else if (!d || d.success !== true) MS.error = (d && d.message) || 'غير مسموح';
            else { MS.data = d; MS.at = Date.now(); MS.detail = {}; MS.open = null; }
        } catch (e) { console.error('market signals', e); MS.error = 'حدث خطأ غير متوقع'; }
        finally { MS.loading = false; }
        paint();
    }

    // ---------- بيتنادى من 11-data-center-dashboard.js ----------
    window.adminDashSignalsTab = function () {
        if (MS.view === 'signals' && (!MS.data || Date.now() - MS.at > TTL)) { if (!MS.loading) setTimeout(load, 0); }
        return '<div class="space-y-3">' + html() + '</div>';
    };

    window.msPaint = paint;
    window.msView = function (v) {
        if (MS.view === v) return;
        MS.view = v;
        paint();
        if (v === 'signals' && (!MS.data || Date.now() - MS.at > TTL) && !MS.loading) load();
    };

    window.msDays = function (n) {
        if (MS.days === n) return;
        MS.days = n; MS.data = null; MS.error = '';
        paint(); load();
    };

    window.msToggle = async function (kind, i) {
        var key = kind + ':' + i;
        MS.open = MS.open === key ? null : key;
        paint();
        if (!MS.open || MS.detail[key]) return;
        var list = MS.data && MS.data[kind];
        var p = Array.isArray(list) ? list[i] : null;
        if (!p) return;
        try {
            var r = await supabaseClient.rpc('admin_market_signal_detail', { p_user_id: currentUserId, p_brand: p.brand, p_part: p.part, p_model: p.model });
            var d = parse(r.data);
            MS.detail[key] = (r.error || !d || d.success !== true) ? { error: (r.error && r.error.message) || (d && d.message) || 'تعذر جلب التفاصيل' } : d;
        } catch (e) { MS.detail[key] = { error: 'حدث خطأ غير متوقع' }; }
        paint();
    };
})();
