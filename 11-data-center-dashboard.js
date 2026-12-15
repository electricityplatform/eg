// مركز البيانات (11) - لوحة التحكم: أرقام مجمّعة عن المستخدمين والطلبات والفلوس وحركة السوق
// بتعتمد على دالة السيرفر admin_dashboard_summary_v2 (محمية للأدمن والمدير): شهر كامل مع مقارنة بنفس الفترة من الشهر اللي قبله

const ADMIN_DASH = { month: null, tab: 'users', cache: {}, loading: false };
const ADMIN_DASH_MONTHS_AR = ['يناير', 'فبراير', 'مارس', 'أبريل', 'مايو', 'يونيو', 'يوليو', 'أغسطس', 'سبتمبر', 'أكتوبر', 'نوفمبر', 'ديسمبر'];

const ADMIN_DASH_COLORS = ['#1FA84F', '#2F80ED', '#F2994A', '#9B51E0', '#E0A800', '#8A8F98'];
const ADMIN_DASH_GREEN = '#1FA84F';
const ADMIN_DASH_RED = '#E5484D';

const ADMIN_DASH_STAGE_LABELS = {
    awaiting_rep: 'بانتظار مندوب',
    rep_accepted: 'المندوب قبل الطلب',
    picked_up: 'في الطريق',
    delivered: 'اتوصّل',
    received: 'المشتري استلم',
    shipped_by_seller: 'التاجر شحنه',
    cancelled: 'ملغي'
};
const ADMIN_DASH_STATUS_LABELS = {
    pending: 'بانتظار رد التاجر',
    confirmed: 'مؤكد',
    rejected: 'مرفوض',
    cancelled: 'ملغي'
};
const ADMIN_DASH_SHIP_LABELS = { app: 'مندوب التطبيق', seller: 'التاجر بنفسه' };
const ADMIN_DASH_COLLECT_LABELS = { rep: 'المندوب يحصّل', deferred: 'آجل' };
const ADMIN_DASH_SOURCE_LABELS = { purchase: 'شراء', shortage: 'نواقص' };

// ---------- مساعدات ----------
function adminDashNum(n) {
    const v = Number(n);
    return (isFinite(v) ? v : 0).toLocaleString('en-US', { maximumFractionDigits: 1 });
}
function adminDashMoney(n) {
    return adminDashNum(Math.round(Number(n) || 0)) + ' ج';
}
function adminDashDate(s) {
    const p = String(s || '').split('-');
    return p.length === 3 ? `${Number(p[2])}/${Number(p[1])}` : '';
}

// 'YYYY-MM' -> 'ديسمبر 2026'
function adminDashMonthLabel(ym) {
    const p = String(ym || '').split('-');
    const m = Number(p[1]);
    return m >= 1 && m <= 12 ? `${ADMIN_DASH_MONTHS_AR[m - 1]} ${p[0]}` : '';
}

// سهم التغيير مقابل الفترة المقابلة (opts.invert: الزيادة وحشة زي الإلغاء، opts.fmt: تنسيق الرقم القديم)
function adminDashDelta(cur, prev, opts) {
    opts = opts || {};
    cur = Number(cur) || 0;
    prev = Number(prev) || 0;
    if (!cur && !prev) return '';
    const fmt = opts.fmt || adminDashNum;
    const base = 'text-[11px] font-bold flex-shrink-0 whitespace-nowrap';
    if (!prev) {
        return `<span class="${base}" style="color:${opts.invert ? ADMIN_DASH_RED : ADMIN_DASH_GREEN}" title="الفترة المقابلة: صفر">جديد</span>`;
    }
    const pct = Math.round((cur - prev) / prev * 100);
    if (pct === 0) return `<span class="${base} text-base-content/50" title="الفترة المقابلة: ${escapeHtmlValue(fmt(prev))}">ثابت</span>`;
    const up = pct > 0;
    const good = opts.invert ? !up : up;
    return `<span class="${base}" style="color:${good ? ADMIN_DASH_GREEN : ADMIN_DASH_RED}" title="الفترة المقابلة: ${escapeHtmlValue(fmt(prev))}">${up ? '↑' : '↓'} ${Math.abs(pct)}%</span>`;
}

function adminDashKpi(label, value, sub, tone, delta) {
    const color = tone === 'bad' ? `color:${ADMIN_DASH_RED}` : '';
    return `
        <div class="bg-base-100 border border-base-300 rounded-2xl p-3 min-w-0">
            <div class="text-[11px] text-base-content/60 font-semibold mb-1">${escapeHtmlValue(label)}</div>
            <div class="flex items-baseline gap-1.5 min-w-0">
                <span class="text-xl font-extrabold leading-tight truncate" style="${color}">${value}</span>
                ${delta || ''}
            </div>
            ${sub ? `<div class="text-[11px] text-base-content/50 mt-0.5 truncate">${sub}</div>` : ''}
        </div>`;
}

function adminDashCard(title, inner, note) {
    return `
        <section class="bg-base-100 border border-base-300 rounded-2xl p-3">
            <div class="flex items-baseline justify-between gap-2 mb-2">
                <h3 class="text-sm font-bold">${escapeHtmlValue(title)}</h3>
                ${note ? `<span class="text-[11px] text-base-content/50">${note}</span>` : ''}
            </div>
            ${inner}
        </section>`;
}

function adminDashEmpty() {
    return `<div class="text-center text-base-content/50 text-xs py-4">مفيش بيانات في الفترة دي</div>`;
}

// أعمدة يومية (SVG بسيط)
function adminDashDailyChart(series, opts) {
    opts = opts || {};
    const rows = Array.isArray(series) ? series : [];
    if (!rows.length) return adminDashEmpty();
    const vals = rows.map(r => Number(r.n) || 0);
    const max = Math.max(...vals, 0);
    const total = vals.reduce((a, b) => a + b, 0);
    if (total === 0) return adminDashEmpty();
    const W = 300, H = 84, gap = rows.length > 45 ? 0.6 : 1.5;
    const bw = (W - gap * (rows.length - 1)) / rows.length;
    const color = opts.color || ADMIN_DASH_GREEN;
    const fmt = opts.money ? adminDashMoney : adminDashNum;
    const bars = rows.map((r, i) => {
        const v = vals[i];
        const h = max > 0 ? Math.max(v > 0 ? 2 : 0, (v / max) * (H - 4)) : 0;
        const x = i * (bw + gap);
        return `<rect x="${x.toFixed(2)}" y="${(H - h).toFixed(2)}" width="${bw.toFixed(2)}" height="${h.toFixed(2)}" rx="1.5" fill="${color}" opacity="${v === max ? 1 : 0.55}"><title>${adminDashDate(r.d)}: ${fmt(v)}</title></rect>`;
    }).join('');
    return `
        <div dir="ltr">
            <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" class="w-full" style="height:84px" role="img" aria-label="${escapeHtmlValue(opts.label || 'رسم يومي')}">${bars}</svg>
            <div class="flex justify-between text-[10px] text-base-content/50 mt-1">
                <span>${adminDashDate(rows[0].d)}</span>
                <span>${adminDashDate(rows[rows.length - 1].d)}</span>
            </div>
        </div>
        <div class="flex justify-between text-[11px] text-base-content/60 mt-1">
            <span>الإجمالي: <b class="text-base-content">${fmt(total)}</b></span>
            <span>أعلى يوم: <b class="text-base-content">${fmt(max)}</b></span>
        </div>`;
}

// قائمة أشرطة أفقية
function adminDashBarList(rows, valueKey, opts) {
    opts = opts || {};
    const list = (Array.isArray(rows) ? rows : []).filter(r => (Number(r[valueKey]) || 0) > 0 || opts.keepZero);
    if (!list.length) return adminDashEmpty();
    const max = Math.max(...list.map(r => Number(r[valueKey]) || 0), 1);
    const fmt = opts.fmt || adminDashNum;
    const color = opts.color || ADMIN_DASH_GREEN;
    return `<div class="space-y-2.5">${list.map((r, idx) => {
        const v = Number(r[valueKey]) || 0;
        const w = Math.max(2, (v / max) * 100);
        const sub = opts.subKey && r[opts.subKey] != null ? `<span class="text-base-content/50 font-normal"> • ${escapeHtmlValue(opts.subLabel || '')}${adminDashNum(r[opts.subKey])}</span>` : '';
        const click = opts.onClick ? ` onclick="${opts.onClick}(${idx})" role="button" tabindex="0" style="cursor:pointer"` : '';
        const more = opts.onClick ? '<span class="text-base-content/40 ms-1">‹</span>' : '';
        return `
            <div${click}>
                <div class="flex items-center justify-between gap-2 text-xs mb-1">
                    <span class="truncate" dir="auto">${escapeHtmlValue(r.name)}${sub}${more}</span>
                    <span class="font-bold flex-shrink-0 flex items-baseline gap-1.5">${fmt(v)}${opts.prevKey ? adminDashDelta(v, r[opts.prevKey], { fmt: fmt }) : ''}</span>
                </div>
                <div class="h-2 rounded-full bg-base-200 overflow-hidden"><div class="h-2 rounded-full" style="width:${w.toFixed(1)}%;background:${color}"></div></div>
            </div>`;
    }).join('')}</div>`;
}

// شريط توزيع بأجزاء ملوّنة + مفتاح الألوان
function adminDashSegments(obj, labels, colorOverrides) {
    const entries = Object.entries(obj || {}).map(([k, v]) => [k, Number(v) || 0]).filter(e => e[1] > 0).sort((a, b) => b[1] - a[1]);
    const total = entries.reduce((a, e) => a + e[1], 0);
    if (!total) return adminDashEmpty();
    const colorOf = (k, i) => (colorOverrides && colorOverrides[k]) || ADMIN_DASH_COLORS[i % ADMIN_DASH_COLORS.length];
    const bar = entries.map((e, i) =>
        `<div style="width:${(e[1] / total * 100).toFixed(2)}%;background:${colorOf(e[0], i)}" title="${escapeHtmlValue((labels && labels[e[0]]) || e[0])}: ${e[1]}"></div>`
    ).join('');
    const legend = entries.map((e, i) => `
        <div class="flex items-center justify-between gap-2 text-xs">
            <span class="flex items-center gap-1.5 min-w-0">
                <span class="w-2.5 h-2.5 rounded-sm flex-shrink-0" style="background:${colorOf(e[0], i)}"></span>
                <span class="truncate">${escapeHtmlValue((labels && labels[e[0]]) || e[0])}</span>
            </span>
            <span class="flex-shrink-0"><b>${adminDashNum(e[1])}</b> <span class="text-base-content/50">(${Math.round(e[1] / total * 100)}%)</span></span>
        </div>`).join('');
    return `
        <div class="flex h-3 rounded-full overflow-hidden bg-base-200 mb-3" dir="ltr">${bar}</div>
        <div class="space-y-1.5">${legend}</div>`;
}

// ---------- التبويبات ----------
function adminDashUsersTab(d) {
    const u = d.users || {};
    const pu = (d.prev && d.prev.users) || {};
    return `
        <div class="grid grid-cols-2 gap-2">
            ${adminDashKpi('إجمالي المستخدمين', adminDashNum(u.total), `نشط الآن: ${adminDashNum(u.active_now)}`)}
            ${adminDashKpi('مستخدمين جدد', adminDashNum(u.new_in_period), `آخر 24 ساعة: ${adminDashNum(u.new_24h)}`, '', adminDashDelta(u.new_in_period, pu.new_in_period))}
            ${adminDashKpi('دخلوا التطبيق', adminDashNum(u.active_in_period), `مستخدم مختلف في الشهر`, '', adminDashDelta(u.active_in_period, pu.active_in_period))}
            ${adminDashKpi('مرات الدخول', adminDashNum(u.logins_in_period), `نشطون النهاردة: ${adminDashNum(u.active_today)}`, '', adminDashDelta(u.logins_in_period, pu.logins_in_period))}
        </div>
        ${adminDashCard('تسجيلات جديدة كل يوم', adminDashDailyChart(u.signups_daily, { label: 'تسجيلات جديدة' }))}
        ${adminDashCard('مرات الدخول كل يوم', adminDashDailyChart(u.logins_daily, { color: '#2F80ED', label: 'مرات الدخول' }))}
        ${adminDashCard('المستخدمون حسب الرتبة', adminDashSegments(u.by_role), 'الإجمالي لحد دلوقتي')}
        ${adminDashCard('الأجهزة', adminDashBarList(u.devices, 'n', { color: '#2F80ED' }), 'حسب سجل الدخول')}
        ${adminDashCard('أكتر المحافظات', adminDashBarList(u.by_city, 'n', { color: '#9B51E0' }), 'من غير الأدمن والمدير')}`;
}

function adminDashOrdersTab(d) {
    const o = d.orders || {};
    const po = (d.prev && d.prev.orders) || {};
    const inP = Number(o.in_period) || 0;
    const canc = Number(o.cancelled_in_period) || 0;
    const rate = inP > 0 ? Math.round(canc / inP * 100) : 0;
    const prevIn = Number(po.in_period) || 0;
    const prevRate = prevIn > 0 ? Math.round((Number(po.cancelled_in_period) || 0) / prevIn * 100) : null;
    const rateNote = prevRate != null ? `نسبة الإلغاء ${rate}% (الشهر اللي قبله ${prevRate}%)` : `نسبة الإلغاء ${rate}%`;
    const avgH = o.avg_delivery_hours;
    return `
        <div class="grid grid-cols-2 gap-2">
            ${adminDashKpi('طلبات الفترة', adminDashNum(inP), `شراء ${adminDashNum(o.purchase_in_period)} • نواقص ${adminDashNum(o.shortage_in_period)}`, '', adminDashDelta(inP, po.in_period))}
            ${adminDashKpi('مفتوحة دلوقتي', adminDashNum(o.open_now), 'بانتظار رد أو شحن')}
            ${adminDashKpi('اتوصّلت', adminDashNum(o.delivered_in_period), avgH != null ? `متوسط ${adminDashNum(avgH)} ساعة للتوصيل` : 'لسه مفيش توصيل مكتمل', '', adminDashDelta(o.delivered_in_period, po.delivered_in_period))}
            ${adminDashKpi('ملغية', adminDashNum(canc), rateNote, rate >= 25 ? 'bad' : '', adminDashDelta(canc, po.cancelled_in_period, { invert: true }))}
        </div>
        ${adminDashCard('طلبات كل يوم', adminDashDailyChart(o.daily, { label: 'طلبات كل يوم' }))}
        ${adminDashCard('حالة الطلبات', adminDashSegments(o.by_status, ADMIN_DASH_STATUS_LABELS, { cancelled: ADMIN_DASH_RED, rejected: '#8A8F98', confirmed: ADMIN_DASH_GREEN, pending: '#F2994A' }))}
        ${adminDashCard('مراحل الشحن', adminDashSegments(o.by_stage, ADMIN_DASH_STAGE_LABELS, { cancelled: ADMIN_DASH_RED }), 'الطلبات المؤكدة')}
        ${adminDashCard('طريقة الشحن', adminDashSegments(o.ship_mode, ADMIN_DASH_SHIP_LABELS))}
        ${adminDashCard('طريقة التحصيل', adminDashSegments(o.collect_mode, ADMIN_DASH_COLLECT_LABELS))}`;
}

function adminDashMoneyTab(d) {
    const m = d.money || {};
    const pm = (d.prev && d.prev.money) || {};
    const repRemaining = Math.max(0, (Number(m.reps_due) || 0) - (Number(m.reps_confirmed) || 0));
    const reps = Array.isArray(m.reps) ? m.reps : [];
    const repsRows = reps.length ? reps.map(r => `
        <tr>
            <td class="py-2 pe-2" dir="auto">${escapeHtmlValue(r.name)}</td>
            <td class="py-2 px-1 text-center">${adminDashMoney(r.due)}</td>
            <td class="py-2 px-1 text-center">${adminDashMoney(r.confirmed)}</td>
            <td class="py-2 ps-1 text-center font-bold" style="${Number(r.remaining) > 0 ? 'color:' + ADMIN_DASH_RED : ''}">${adminDashMoney(r.remaining)}</td>
        </tr>`).join('') : '';
    const repsTable = reps.length ? `
        <div class="overflow-x-auto">
            <table class="w-full text-xs">
                <thead><tr class="text-base-content/60 border-b border-base-300">
                    <th class="py-2 pe-2 text-start font-semibold">المندوب</th>
                    <th class="py-2 px-1 font-semibold">حصّل</th>
                    <th class="py-2 px-1 font-semibold">سلّم</th>
                    <th class="py-2 ps-1 font-semibold">الباقي</th>
                </tr></thead>
                <tbody class="divide-y divide-base-200">${repsRows}</tbody>
            </table>
        </div>` : adminDashEmpty();
    return `
        <div class="grid grid-cols-2 gap-2">
            ${adminDashKpi('مبيعات الفترة', adminDashMoney(m.sales_in_period), `${adminDashNum(m.entries_in_period)} عملية`, '', adminDashDelta(m.sales_in_period, pm.sales_in_period, { fmt: adminDashMoney }))}
            ${adminDashKpi('المدفوع فيها', adminDashMoney(m.paid_in_period), 'اللي اتسدد من المبيعات دي', '', adminDashDelta(m.paid_in_period, pm.paid_in_period, { fmt: adminDashMoney }))}
            ${adminDashKpi('مستحق بين التجار', adminDashMoney(m.receivables_now), 'إجمالي الباقي لحد دلوقتي')}
            ${adminDashKpi('على المناديب', adminDashMoney(repRemaining), `سلّموا ${adminDashMoney(m.reps_confirmed)} من ${adminDashMoney(m.reps_due)}`, repRemaining > 0 ? 'bad' : '')}
        </div>
        ${adminDashCard('المبيعات كل يوم', adminDashDailyChart(m.daily, { money: true, label: 'المبيعات كل يوم' }))}
        ${adminDashCard('المبيعات حسب النوع', adminDashSegments(
            Object.fromEntries((m.by_source || []).map(s => [s.source, Number(s.total) || 0])), ADMIN_DASH_SOURCE_LABELS))}
        ${adminDashCard('أعلى التجار مبيعًا', adminDashBarList(m.top_sellers, 'total', { fmt: adminDashMoney, subKey: 'orders', subLabel: 'عمليات ', onClick: 'adminDashOpenSeller' }), 'دوس على التاجر لتفصيله')}
        ${adminDashCard('أعلى المشترين', adminDashBarList(m.top_buyers, 'total', { fmt: adminDashMoney, color: '#2F80ED', subKey: 'orders', subLabel: 'عمليات ', onClick: 'adminDashOpenBuyer' }), 'دوس على المشتري لتفصيله')}
        ${adminDashCard('حسابات المناديب', repsTable, m.reps_pending > 0 ? `بانتظار تأكيد: ${adminDashMoney(m.reps_pending)}` : 'لحد دلوقتي')}`;
}

function adminDashMarketTab(d) {
    const k = d.market || {};
    const ads = k.ads_by_status || {};
    const adLabels = { approved: 'معروض', pending: 'بانتظار المراجعة', rejected: 'مرفوض' };
    return `
        ${adminDashCard('أكتر المنتجات طلبًا', adminDashBarList(k.top_products, 'qty', { subKey: 'orders', subLabel: 'طلبات ', prevKey: 'prev_qty', onClick: 'adminDashOpenProduct' }), 'قطعة + موديل • دوس على المنتج لتفصيله')}
        ${adminDashCard('أكتر الماركات طلبًا', adminDashBarList(k.top_brands, 'qty', { color: '#9B51E0', subKey: 'orders', subLabel: 'طلبات ' }), 'بالكمية')}
        <div class="grid grid-cols-2 gap-2">
            ${adminDashKpi('أصناف ناقصة', adminDashNum(k.shortage_items), `${adminDashNum(k.shortage_owners)} تاجر • ${adminDashNum(k.shortage_qty)} قطعة`)}
            ${adminDashKpi('في السلات دلوقتي', adminDashNum(k.carts_items), `${adminDashNum(k.carts_buyers)} مشتري • ${adminDashNum(k.carts_qty)} قطعة`)}
        </div>
        ${adminDashCard('أكتر المنتجات نقصًا', adminDashBarList(k.shortage_top_products, 'qty', { color: '#F2994A', subKey: 'owners', subLabel: 'تجار ' }), 'قطعة + موديل • من سلات النواقص (لحد دلوقتي)')}
        ${adminDashCard('الإعلانات', `
            <div class="mb-3 text-xs text-base-content/70">معروض فعليًا دلوقتي: <b class="text-base-content">${adminDashNum(k.ads_live)}</b></div>
            ${adminDashSegments(ads, adLabels, { approved: ADMIN_DASH_GREEN, rejected: ADMIN_DASH_RED, pending: '#F2994A' })}`)}`;
}

// ---------- الشاشة ----------
function adminDashRange(from, to) {
    return from === to ? adminDashDate(from) : `${adminDashDate(from)} – ${adminDashDate(to)}`;
}

function adminDashControlsHtml(d) {
    const tabs = [['users', 'المستخدمون'], ['orders', 'الطلبات'], ['money', 'الفلوس'], ['market', 'السوق'], ['signals', 'السوق الذكي']];
    const months = (d && Array.isArray(d.months)) ? d.months : [];
    const cur = ADMIN_DASH.month;
    const idx = months.indexOf(cur);
    const older = idx >= 0 && idx < months.length - 1 ? months[idx + 1] : null;
    const newer = idx > 0 ? months[idx - 1] : null;
    const navBtn = (ym, label) => ym
        ? `<button type="button" onclick="adminDashSetMonth('${ym}')" class="btn btn-xs btn-ghost bg-base-200">${label}</button>`
        : `<button type="button" disabled class="btn btn-xs btn-ghost bg-base-200 opacity-40">${label}</button>`;
    const select = months.length
        ? `<select onchange="adminDashSetMonth(this.value)" class="select select-bordered select-xs bg-base-200 font-bold min-w-0" aria-label="اختيار الشهر">
              ${months.map(m => `<option value="${m}" ${m === cur ? 'selected' : ''}>${escapeHtmlValue(adminDashMonthLabel(m))}${m === months[0] ? ' (الحالي)' : ''}</option>`).join('')}
           </select>`
        : `<span class="text-xs font-bold">الشهر الحالي</span>`;
    const note = d && d.from
        ? `الفترة ${adminDashRange(d.from, d.to)}${d.is_current ? ' (لحد النهارده)' : ''} • الأسهم مقارنة بـ ${adminDashRange(d.prev_from, d.prev_to)} من ${escapeHtmlValue(adminDashMonthLabel(d.prev_month))}`
        : '';
    return `
        <div class="flex items-center justify-between gap-2 mb-1 flex-shrink-0">
            <div class="flex items-center gap-1.5 min-w-0">${navBtn(older, 'الأقدم')}${select}${navBtn(newer, 'الأحدث')}</div>
            <span id="adminDashStamp" class="text-[11px] text-base-content/50 flex-shrink-0"></span>
        </div>
        <div class="text-[11px] text-base-content/50 mb-2 flex-shrink-0">${note}</div>
        <div role="tablist" class="tabs tabs-boxed bg-base-200 mb-3 flex-shrink-0">
            ${tabs.map(t => `<button type="button" role="tab" onclick="adminDashSetTab('${t[0]}')" class="tab flex-1 text-xs sm:text-sm ${ADMIN_DASH.tab === t[0] ? 'tab-active font-bold' : ''}">${t[1]}</button>`).join('')}
        </div>`;
}

async function renderAdminDashboardScreen() {
    closeSidebar();
    const container = document.getElementById('appContainer');
    container.innerHTML = `
        ${getHeaderTemplate()}
        <div class="flex items-center justify-between mb-3 flex-shrink-0 flex-wrap gap-2">
            <div class="flex items-center gap-2">
                <button type="button" onclick="renderDataCenterScreen()" class="btn btn-sm btn-ghost bg-base-200 gap-1.5">
                    <svg class="w-4 h-4 transform rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
                    <span>رجوع</span>
                </button>
                <button type="button" onclick="adminDashLoad(true)" class="btn btn-sm btn-outline btn-primary gap-1.5" title="تحديث البيانات">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                    <span>تحديث</span>
                </button>
            </div>
            <h2 class="text-sm sm:text-base font-bold text-base-content flex items-center gap-2">
                <span class="w-3 h-3 bg-primary rounded-full animate-pulse"></span>
                لوحة التحكم
            </h2>
        </div>
        <div id="adminDashControls" class="flex-shrink-0"></div>
        <div id="adminDashBody" class="flex-1 overflow-y-auto space-y-3 p-1 pb-6"></div>
    `;
    loadDynamicMenuIntoSidebar();
    await adminDashLoad(false);
}

function adminDashPaint() {
    const controls = document.getElementById('adminDashControls');
    const body = document.getElementById('adminDashBody');
    if (!controls || !body) return;
    const entry = ADMIN_DASH.cache[ADMIN_DASH.month];
    controls.innerHTML = adminDashControlsHtml(entry ? entry.data : (ADMIN_DASH.lastData || null));
    if (!entry) return;
    const d = entry.data;
    const stamp = document.getElementById('adminDashStamp');
    if (stamp) stamp.textContent = 'اتحدّثت ' + new Date(entry.at).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' });
    const renderers = { users: adminDashUsersTab, orders: adminDashOrdersTab, money: adminDashMoneyTab, market: adminDashMarketTab,
        signals: (dd) => (typeof adminDashSignalsTab === 'function' ? adminDashSignalsTab(dd) : '') };
    body.innerHTML = (renderers[ADMIN_DASH.tab] || adminDashUsersTab)(d);
    body.scrollTop = 0;
}

async function adminDashLoad(force) {
    const body = document.getElementById('adminDashBody');
    if (!body) return;
    const req = ADMIN_DASH.month; // null = الشهر الحالي (أول مرة)
    if (!force && req && ADMIN_DASH.cache[req]) { adminDashPaint(); return; }

    document.getElementById('adminDashControls').innerHTML = adminDashControlsHtml(ADMIN_DASH.lastData ? { months: ADMIN_DASH.lastData.months } : null);
    body.innerHTML = `<div class="text-center text-base-content/50 text-sm py-10"><span class="loading loading-spinner loading-sm align-middle ms-2"></span> جاري حساب الأرقام...</div>`;
    try {
        const { data, error } = await supabaseClient.rpc('admin_dashboard_summary_v2', { p_user_id: currentUserId, p_month: req });
        if (req !== ADMIN_DASH.month || !document.getElementById('adminDashBody')) return;
        if (error) {
            body.innerHTML = `<div class="text-center text-error text-sm py-8">تعذر جلب البيانات: ${escapeHtmlValue(error.message)}<div class="text-xs text-base-content/50 mt-2">اتأكد إن سكريبت الـ SQL اتشغّل في Supabase.</div></div>`;
            return;
        }
        if (!data || data.success !== true) {
            body.innerHTML = `<div class="text-center text-error text-sm py-8">${escapeHtmlValue((data && data.message) || 'غير مسموح')}</div>`;
            return;
        }
        ADMIN_DASH.month = data.month;
        ADMIN_DASH.lastData = data;
        if (typeof adminPartyAttach === 'function') await adminPartyAttach(data); // قوايم التجار والمشترين بالـ id (الخطوة 5)
        ADMIN_DASH.cache[data.month] = { data: data, at: Date.now() };
        adminDashPaint();
    } catch (err) {
        console.error('Admin dashboard error:', err);
        body.innerHTML = `<div class="text-center text-error text-sm py-8">حدث خطأ غير متوقع</div>`;
    }
}

function adminDashSetMonth(ym) {
    if (!ym || ADMIN_DASH.month === ym) return;
    ADMIN_DASH.month = ym;
    adminDashLoad(false);
}

function adminDashSetTab(t) {
    ADMIN_DASH.tab = t;
    adminDashPaint();
}


// =====================================================================
// سجل المبيعات (مركز البيانات): قيود الحسابات مع المشتري والبائع والمندوب وحالة الشحن
// بتعتمد على دالة السيرفر admin_sales_log (محمية للأدمن والمدير)
// =====================================================================
const ADMIN_SALES = { days: 30, rows: [], totals: null, q: '', loading: false };

function adminSalesWhen(s) {
    if (!s) return '';
    try {
        return new Date(s).toLocaleString('en-GB', { timeZone: 'Africa/Cairo', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false });
    } catch (e) { return ''; }
}

function adminSalesRowHtml(r) {
    const remaining = Number(r.remaining) || 0;
    const chips = [];
    if (r.source) chips.push(ADMIN_DASH_SOURCE_LABELS[r.source] || r.source);
    if (r.stage) chips.push(ADMIN_DASH_STAGE_LABELS[r.stage] || r.stage);
    if (r.collect_mode) chips.push(ADMIN_DASH_COLLECT_LABELS[r.collect_mode] || r.collect_mode);
    if (r.pay_method) chips.push(r.pay_method);
    return `
        <div class="bg-base-100 border border-base-300 rounded-2xl p-3">
            <div class="flex items-start justify-between gap-2">
                <div class="font-bold text-sm min-w-0" dir="auto">${escapeHtmlValue(r.title || ('قيد #' + r.id))}</div>
                <div class="font-extrabold text-sm flex-shrink-0">${adminDashMoney(r.amount)}</div>
            </div>
            <div class="text-xs text-base-content/70 mt-1" dir="auto">${escapeHtmlValue(r.buyer_name)} ← ${escapeHtmlValue(r.seller_name)}</div>
            ${r.courier_name ? `<div class="text-xs text-base-content/50 mt-0.5" dir="auto">المندوب: ${escapeHtmlValue(r.courier_name)}</div>` : ''}
            <div class="flex flex-wrap gap-1 mt-2">${chips.map(c => `<span class="text-[11px] px-2 py-0.5 rounded-full bg-base-200 text-base-content/70">${escapeHtmlValue(c)}</span>`).join('')}</div>
            <div class="flex items-center justify-between text-[11px] mt-2 text-base-content/60">
                <span>${adminSalesWhen(r.created_at)}</span>
                <span>مدفوع ${adminDashMoney(r.paid_amount)}${remaining > 0 ? ` • <b style="color:${ADMIN_DASH_RED}">باقي ${adminDashMoney(remaining)}</b>` : ''}</span>
            </div>
        </div>`;
}

function adminSalesPaintList() {
    const box = document.getElementById('adminSalesList');
    if (!box) return;
    const q = String(ADMIN_SALES.q || '').trim().toLowerCase();
    const rows = !q ? ADMIN_SALES.rows : ADMIN_SALES.rows.filter(r =>
        [r.title, r.buyer_name, r.seller_name, r.courier_name].some(v => String(v || '').toLowerCase().includes(q)));
    if (!rows.length) {
        box.innerHTML = `<div class="text-center text-base-content/50 text-sm py-10">${ADMIN_SALES.rows.length ? 'مفيش نتايج للبحث ده' : 'مفيش مبيعات في الفترة دي'}</div>`;
        return;
    }
    const t = ADMIN_SALES.totals || {};
    const more = Number(t.count) > ADMIN_SALES.rows.length
        ? `<div class="text-center text-[11px] text-base-content/50 py-2">معروض آخر ${adminDashNum(ADMIN_SALES.rows.length)} عملية من ${adminDashNum(t.count)}</div>` : '';
    box.innerHTML = `<div class="space-y-2">${rows.map(adminSalesRowHtml).join('')}</div>${more}`;
}

function adminSalesPaintTop() {
    const top = document.getElementById('adminSalesTop');
    if (!top) return;
    const t = ADMIN_SALES.totals || {};
    const dayBtn = (n, label) => `<button type="button" onclick="adminSalesSetDays(${n})" class="btn btn-xs ${ADMIN_SALES.days === n ? 'btn-neutral' : 'btn-ghost bg-base-200'}">${label}</button>`;
    top.innerHTML = `
        <div class="flex items-center gap-1.5 mb-2">${dayBtn(7, '7 يوم')}${dayBtn(30, '30 يوم')}${dayBtn(90, '90 يوم')}${dayBtn(0, 'الكل')}</div>
        <div class="grid grid-cols-2 gap-2 mb-2">
            ${adminDashKpi('إجمالي المبيعات', adminDashMoney(t.amount), `${adminDashNum(t.count)} عملية`)}
            ${adminDashKpi('الباقي لسه', adminDashMoney(t.remaining), `مدفوع ${adminDashMoney(t.paid)}`, Number(t.remaining) > 0 ? 'bad' : '')}
        </div>
        <input type="search" id="adminSalesSearch" value="${escapeHtmlValue(ADMIN_SALES.q)}" oninput="adminSalesSearch(this.value)" placeholder="ابحث بالاسم أو الصنف أو المندوب" class="input input-bordered input-sm bg-base-200 w-full mb-2" dir="auto">`;
}

async function renderSalesLogScreen() {
    closeSidebar();
    const container = document.getElementById('appContainer');
    container.innerHTML = `
        ${getHeaderTemplate()}
        <div class="flex items-center justify-between mb-3 flex-shrink-0 flex-wrap gap-2">
            <div class="flex items-center gap-2">
                <button type="button" onclick="renderDataCenterScreen()" class="btn btn-sm btn-ghost bg-base-200 gap-1.5">
                    <svg class="w-4 h-4 transform rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
                    <span>رجوع</span>
                </button>
                <button type="button" onclick="adminSalesLoad()" class="btn btn-sm btn-outline btn-primary gap-1.5" title="تحديث البيانات">
                    <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15"></path></svg>
                    <span>تحديث</span>
                </button>
            </div>
            <h2 class="text-sm sm:text-base font-bold text-base-content flex items-center gap-2">
                <span class="w-3 h-3 bg-primary rounded-full animate-pulse"></span>
                سجل المبيعات
            </h2>
        </div>
        <div id="adminSalesTop" class="flex-shrink-0"></div>
        <div id="adminSalesList" class="flex-1 overflow-y-auto p-1 pb-6"></div>
    `;
    loadDynamicMenuIntoSidebar();
    ADMIN_SALES.q = '';
    adminSalesPaintTop();
    await adminSalesLoad();
}

async function adminSalesLoad() {
    const list = document.getElementById('adminSalesList');
    if (!list) return;
    const days = ADMIN_SALES.days;
    list.innerHTML = `<div class="text-center text-base-content/50 text-sm py-10"><span class="loading loading-spinner loading-sm align-middle ms-2"></span> جاري جلب سجل المبيعات...</div>`;
    try {
        const { data, error } = await supabaseClient.rpc('admin_sales_log', { p_user_id: currentUserId, p_days: days, p_limit: 300 });
        if (days !== ADMIN_SALES.days || !document.getElementById('adminSalesList')) return;
        if (error) {
            list.innerHTML = `<div class="text-center text-error text-sm py-8">تعذر جلب البيانات: ${escapeHtmlValue(error.message)}<div class="text-xs text-base-content/50 mt-2">اتأكد إن سكريبت الـ SQL اتشغّل في Supabase.</div></div>`;
            return;
        }
        if (!data || data.success !== true) {
            list.innerHTML = `<div class="text-center text-error text-sm py-8">${escapeHtmlValue((data && data.message) || 'غير مسموح')}</div>`;
            return;
        }
        ADMIN_SALES.rows = Array.isArray(data.rows) ? data.rows : [];
        ADMIN_SALES.totals = data.totals || null;
        adminSalesPaintTop();
        adminSalesPaintList();
    } catch (err) {
        console.error('Sales log error:', err);
        list.innerHTML = `<div class="text-center text-error text-sm py-8">حدث خطأ غير متوقع</div>`;
    }
}

function adminSalesSetDays(n) {
    if (ADMIN_SALES.days === n) return;
    ADMIN_SALES.days = n;
    adminSalesPaintTop();
    adminSalesLoad();
}

function adminSalesSearch(v) {
    ADMIN_SALES.q = v;
    adminSalesPaintList();
}
