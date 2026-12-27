// ================= إحصائياتي (تاجر / فني / مندوب) =================
// كل واحد بيشوف حسابه هو بس. البيانات من دالة my_stats في Supabase (ملف my-stats.sql).
(function () {
    'use strict';
    const ROLES = ['تاجر', 'فنى', 'فني', 'مندوب'];
    let month = null;

    const esc = x => escapeHtmlValue(x);
    const num = x => adminDashNum(x);
    const cash = x => adminDashMoney(x);
    const arr = x => Array.isArray(x) ? x : [];
    const kpi = (t, v, s, tone) => adminDashKpi(t, v, s || '', tone || '');
    const grid = cards => cards.length ? `<div class="grid grid-cols-2 gap-2">${cards.join('')}</div>` : '';

    function thisMonth() {
        return new Intl.DateTimeFormat('en-CA', { timeZone: 'Africa/Cairo', year: 'numeric', month: '2-digit' }).format(new Date()).slice(0, 7);
    }
    function shift(ym, step) {
        const [y, m] = ym.split('-').map(Number);
        return new Date(Date.UTC(y, m - 1 + step, 1)).toISOString().slice(0, 7);
    }
    function list(title, rows, left, right) {
        if (!arr(rows).length) return '';
        return adminDashCard(title, `<div class="divide-y divide-base-200">${rows.map(r => `
            <div class="py-2 flex items-center justify-between gap-2 text-xs">
                <span class="min-w-0" dir="auto">${left(r)}</span>
                <span class="font-bold flex-shrink-0">${right(r)}</span>
            </div>`).join('')}</div>`, '');
    }
    const sub = t => `<div class="text-[11px] text-base-content/50">${t}</div>`;

    // ---------- تاجر وفني ----------
    function partyBody(d) {
        const m = d.money || {}, p = d.prod || {}, rq = d.reqs || {};
        const s = (m.sales && m.sales.cur) || {}, b = (m.purchases && m.purchases.cur) || {};
        const sq = (rq.as_seller && rq.as_seller.cur) || {}, bq = (rq.as_buyer && rq.as_buyer.cur) || {};
        const money = [
            kpi('مبيعاتك', cash(s.amount), `${num(s.n)} عملية • ${num(s.parties)} مشتري`),
            kpi('مشترياتك', cash(b.amount), `${num(b.n)} عملية • من ${num(b.parties)} تاجر`),
            kpi('ليك عند الناس', cash(m.receivable), 'لحد دلوقتي'),
            kpi('عليك للتجار', cash(m.payable), 'لحد دلوقتي', Number(m.payable) > 0 ? 'bad' : '')
        ];
        const orders = [];
        if (Number(sq.requests) > 0) orders.push(kpi('طلبات جاتلك', num(sq.requests), `أكدت ${num(sq.confirmed)} • رفضت ${num(sq.rejected)} • اتلغى ${num(sq.cancelled)}`));
        if (Number(bq.requests) > 0) orders.push(kpi('طلبات طلبتها', num(bq.requests), `اتأكد ${num(bq.confirmed)} • اترفض ${num(bq.rejected)} • اتلغى ${num(bq.cancelled)}`));
        const name = r => `<b>${esc(r.name)}</b>`;
        const qty = r => `${num(r.qty)} قطعة`;
        const owed = r => cash(r.owed);
        return grid(money) + grid(orders)
            + list('أكتر قطع بعتها', p.products, name, qty)
            + list('أكتر قطع اشتريتها', p.bought, name, qty)
            + list('بعت لمين', m.buyers, name, r => cash(r.amount))
            + list('اشتريت من مين', m.suppliers, name, r => cash(r.amount))
            + list('ليك فلوس عند', m.debtors, name, owed)
            + list('عليك فلوس لـ', m.creditors, name, owed)
            + list('آخر العمليات', m.recent,
                r => `<b>${r.dir === 'sold' ? 'بعت لـ' : 'اشتريت من'} ${esc(r.other)}</b>${sub(esc(r.title || '') + ' • ' + adminProdWhen(r.at))}`,
                r => cash(r.amount));
    }

    // ---------- مندوب ----------
    function repBody(d) {
        const m = d.money || {}, w = d.work || {};
        const remaining = Math.max(0, (Number(m.due) || 0) - (Number(m.confirmed) || 0));
        const cards = [
            kpi('الباقي عليك', cash(remaining), `حصّلت ${cash(m.due)} • سلّمت ${cash(m.confirmed)}`, remaining > 0 ? 'bad' : ''),
            kpi('حصّلت في الشهر', cash(m.collected_in_period), Number(m.pending) > 0 ? `بانتظار تأكيد ${cash(m.pending)}` : ''),
            kpi('وصّلت في الشهر', num(w.delivered), `استلمت ${num(w.picked)}`),
            kpi('شغل مفتوح', num(w.open_now), 'طلبات لسه ما خلصتش')
        ];
        return grid(cards)
            + list('حسابك مع التجار', m.sellers,
                r => `<b>${esc(r.name)}</b>${sub('حصّلت ' + cash(r.due) + ' • سلّمت ' + cash(r.handed))}`,
                r => Number(r.remaining) > 0 ? 'باقي ' + cash(r.remaining) : 'متصفّي')
            + list('آخر التسليمات', m.recent_settlements,
                r => `<b>${esc(r.seller)}</b>${sub((r.status === 'confirmed' ? 'اتأكد' : 'لسه ما اتأكدش') + ' • ' + adminProdWhen(r.created_at))}`,
                r => cash(r.amount))
            + list('آخر شغل', d.recent,
                r => `<b>${esc(r.seller || '؟')} ← ${esc(r.buyer_name || '؟')}</b>${sub(adminProdWhen(r.at))}`,
                r => r.amount != null ? cash(r.amount) : '—');
    }

    async function load() {
        const body = document.getElementById('myStatsBody');
        if (!body) return;
        const asked = month;
        body.innerHTML = '<div class="text-center py-10"><span class="loading loading-spinner loading-sm"></span></div>';
        try {
            const { data, error } = await supabaseClient.rpc('my_stats', { p_user_id: currentUserId, p_month: asked });
            if (asked !== month || !document.body.contains(body)) return;
            if (error || !data || data.success !== true) {
                body.innerHTML = `<div class="text-center text-error text-sm py-8">${esc((data && data.message) || (error && error.message) || 'تعذر جلب البيانات')}</div>`;
                return;
            }
            body.innerHTML = data.kind === 'rep' ? repBody(data) : partyBody(data);
        } catch (e) {
            console.error('My stats error:', e);
            body.innerHTML = '<div class="text-center text-error text-sm py-8">تعذر جلب البيانات</div>';
        }
    }

    function render() {
        const isNow = month >= thisMonth();
        document.getElementById('appContainer').innerHTML = `
            ${getHeaderTemplate()}
            ${s3BarHtml('renderAccountScreen()', 'إحصائياتي وحسابي')}
            <div class="flex items-center justify-between gap-2 mb-2 flex-shrink-0">
                <button type="button" class="btn btn-sm" onclick="myStatsMonth(-1)">الشهر اللي قبله</button>
                <b class="text-sm">${esc(adminDashMonthLabel(month))}</b>
                <button type="button" class="btn btn-sm" onclick="myStatsMonth(1)" ${isNow ? 'disabled' : ''}>الشهر اللي بعده</button>
            </div>
            <div id="myStatsBody" class="flex-1 overflow-y-auto space-y-3 p-1 pb-6"></div>`;
        load();
    }

    window.openMyStats = function () { month = thisMonth(); render(); };
    window.myStatsMonth = function (step) { month = shift(month, step); render(); };

    // الزرار في صفحة حسابي (موظف التاجر ما يشوفش فلوس صاحب المتجر)
    window.myStatsButtonHtml = function () {
        if (!currentUserId || window.currentStaff) return '';
        if (ROLES.indexOf(String(currentUserRole || '').trim()) === -1) return '';
        return `<div class="w-full">${menuListCardHtml('إحصائياتي وحسابي', 'openMyStats()')}</div>`;
    };
})();
