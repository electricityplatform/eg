// مركز البيانات (13) - تفصيل التاجر / المشتري: مبيعاته ومشترياته، باع لمين واشترى من مين، أقوى القطع عنده،
// هامش الربح، المتأخر له وعليه، نسبة الإلغاء والرفض، وسرعة الرد
// بتعتمد على دوال السيرفر admin_party_detail و admin_party_ranking (محمية للأدمن والمدير)
// ومساعدات من 11-data-center-dashboard.js و12-data-center-product.js

const ADMIN_PARTY = { key: null, stack: [], data: null };

// ---------- الدخول للشاشة ----------
// من "أعلى التجار مبيعًا" و"أعلى المشترين" في تبويب الفلوس
function adminDashOpenSeller(i) { adminPartyOpenFromList('top_sellers', i); }
function adminDashOpenBuyer(i) { adminPartyOpenFromList('top_buyers', i); }

function adminPartyOpenFromList(listKey, i) {
    const entry = ADMIN_DASH.cache[ADMIN_DASH.month];
    const m = entry && entry.data && entry.data.money;
    const r = m && Array.isArray(m[listKey]) ? m[listKey][i] : null;
    if (!r || !r.id) return; // القايمة لسه من غير id (دالة الترتيب ما اتشغلتش)
    ADMIN_PARTY.stack = [];
    ADMIN_PARTY.key = { id: r.id, name: r.name };
    ADMIN_PARTY.data = null;
    renderAdminPartyScreen();
}

// من جوّه شاشة تانية (مشتري / تاجر / مديون ...): بنفتح طرف تاني وبنفتكر اللي كنا فيه عشان نرجع له
function adminPartyOpenIdx(group, i) {
    const d = ADMIN_PARTY.data;
    let list = null;
    if (d) {
        if (group === 'recent') list = d.money && d.money.recent;
        else list = d.money && d.money[group];
    }
    const r = Array.isArray(list) ? list[i] : null;
    const id = r && (r.id || r.other_id);
    if (!id) return;
    if (ADMIN_PARTY.key) ADMIN_PARTY.stack.push(ADMIN_PARTY.key);
    ADMIN_PARTY.key = { id: id, name: r.name || r.other || '' };
    ADMIN_PARTY.data = null;
    renderAdminPartyScreen();
}

function adminPartyBack() {
    const prev = ADMIN_PARTY.stack.pop();
    if (prev) {
        ADMIN_PARTY.key = prev;
        ADMIN_PARTY.data = null;
        renderAdminPartyScreen();
        return;
    }
    ADMIN_DASH.tab = 'money';
    renderAdminDashboardScreen();
}

// بيتنادى من اللوحة بعد ما الأرقام توصل: بيبدّل قوايم التجار والمشترين بنسخة فيها id (لو فشل بنسيب القوايم القديمة)
async function adminPartyAttach(data) {
    try {
        const { data: r, error } = await supabaseClient.rpc('admin_party_ranking', { p_user_id: currentUserId, p_month: data.month });
        if (error || !r || r.success !== true) return;
        data.money = data.money || {};
        if (Array.isArray(r.sellers) && r.sellers.length) data.money.top_sellers = r.sellers;
        if (Array.isArray(r.buyers) && r.buyers.length) data.money.top_buyers = r.buyers;
    } catch (e) { /* مش مشكلة: اللوحة بتفضل شغالة من غير الضغط */ }
}

// فتح قطعة من قايمة القطع (بنفس شاشة الخطوة 4) والرجوع لنفس الشاشة
function adminPartyOpenProduct(group, i) {
    const p = ADMIN_PARTY.data && ADMIN_PARTY.data.prod && ADMIN_PARTY.data.prod[group];
    const r = Array.isArray(p) ? p[i] : null;
    if (!r) return;
    ADMIN_PROD.key = { part: r.part, brand: r.brand, model_key: r.model_key, name: r.name };
    ADMIN_PROD.data = null;
    ADMIN_PROD.back = function () { renderAdminPartyScreen(); };
    renderAdminProductScreen();
}

// ---------- مساعدات العرض ----------
function adminPartyAgo(min) {
    if (min == null) return 'مفيش بيانات';
    const m = Number(min);
    if (m < 1) return 'دلوقتي';
    if (m < 60) return 'من ' + Math.round(m) + ' دقيقة';
    if (m < 60 * 24) return 'من ' + Math.round(m / 60) + ' ساعة';
    return 'من ' + Math.round(m / 60 / 24) + ' يوم';
}
function adminPartyDays(iso) {
    if (!iso) return null;
    const t = new Date(iso).getTime();
    return isFinite(t) ? Math.max(0, Math.floor((Date.now() - t) / 86400000)) : null;
}
function adminPartyDur(min) {
    if (min == null) return '—';
    const m = Number(min);
    if (m < 60) return adminDashNum(m) + ' دقيقة';
    if (m < 60 * 48) return adminDashNum(m / 60) + ' ساعة';
    return adminDashNum(m / 60 / 24) + ' يوم';
}
function adminPartyPct(part, total) {
    const t = Number(total) || 0;
    return t > 0 ? Math.round((Number(part) || 0) / t * 100) : 0;
}
function adminPartyChip(text, color) {
    return `<span class="text-[10px] px-1.5 py-0.5 rounded-full" style="background:${color}22;color:${color}">${escapeHtmlValue(text)}</span>`;
}
function adminPartyClickable(group, i, inner) {
    return `<div onclick="adminPartyOpenIdx('${group}',${i})" role="button" tabindex="0" style="cursor:pointer">${inner}</div>`;
}

// ---------- الأقسام ----------
function adminPartyHeader(d) {
    const p = d.party || {};
    const chips = [p.role ? adminPartyChip(p.role, '#2F80ED') : '', p.city ? adminPartyChip(p.city, '#9B51E0') : ''].filter(Boolean).join(' ');
    const seen = p.last_seen_min != null ? 'آخر ظهور ' + adminPartyAgo(p.last_seen_min) : 'لسه ما دخلش';
    const joined = p.joined ? new Date(p.joined).toLocaleDateString('en-GB', { timeZone: 'Africa/Cairo' }) : '';
    const phone = p.phone ? `<a href="tel:${escapeHtmlValue(p.phone)}" class="font-semibold" dir="ltr">${escapeHtmlValue(p.phone)}</a>` : '';
    return `
        <section class="bg-base-100 border border-base-300 rounded-2xl p-3">
            <div class="flex items-center justify-between gap-2 flex-wrap">
                <div class="font-extrabold text-base min-w-0 truncate" dir="auto">${escapeHtmlValue(p.name)}</div>
                <div class="flex gap-1 flex-wrap">${chips}</div>
            </div>
            <div class="text-[11px] text-base-content/60 mt-1 flex flex-wrap gap-x-3 gap-y-0.5">
                ${p.user_name && p.user_name !== p.name ? `<span dir="auto">${escapeHtmlValue(p.user_name)}</span>` : ''}
                ${phone}
                <span>${escapeHtmlValue(seen)}</span>
                <span>دخل ${adminDashNum(p.logins_in_period)} مرة في الشهر</span>
                ${joined ? `<span>مسجّل من ${joined}</span>` : ''}
            </div>
        </section>`;
}

function adminPartyKpis(d) {
    const m = d.money || {};
    const s = (m.sales && m.sales.cur) || {}, sp = (m.sales && m.sales.prev) || {};
    const b = (m.purchases && m.purchases.cur) || {}, bp = (m.purchases && m.purchases.prev) || {};
    const recv = Number(m.receivable) || 0, pay = Number(m.payable) || 0;
    const oldPay = adminPartyDays(m.oldest_payable), oldRecv = adminPartyDays(m.oldest_receivable);
    const cards = [];
    const hasSales = (Number(s.n) || 0) + (Number(sp.n) || 0) > 0 || recv > 0;
    const hasBuys = (Number(b.n) || 0) + (Number(bp.n) || 0) > 0 || pay > 0;
    if (hasSales || !hasBuys) cards.push(adminDashKpi('مبيعاته', adminDashMoney(s.amount), `${adminDashNum(s.n)} عملية • ${adminDashNum(s.parties)} مشتري`, '', adminDashDelta(s.amount, sp.amount, { fmt: adminDashMoney })));
    if (hasBuys || !hasSales) cards.push(adminDashKpi('مشترياته', adminDashMoney(b.amount), `${adminDashNum(b.n)} عملية • من ${adminDashNum(b.parties)} تاجر`, '', adminDashDelta(b.amount, bp.amount, { fmt: adminDashMoney })));
    if (recv > 0) cards.push(adminDashKpi('ليه عند الناس', adminDashMoney(recv), oldRecv != null ? `أقدم مبلغ من ${adminDashNum(oldRecv)} يوم` : 'لحد دلوقتي'));
    if (pay > 0) cards.push(adminDashKpi('عليه للتجار', adminDashMoney(pay), oldPay != null ? `أقدم مبلغ من ${adminDashNum(oldPay)} يوم` : 'لحد دلوقتي', 'bad'));
    return `<div class="grid grid-cols-2 gap-2">${cards.join('')}</div>`;
}

function adminPartyRequests(d) {
    const rq = d.reqs || {}, rs = d.response || {};
    const sc = (rq.as_seller && rq.as_seller.cur) || {}, sp = (rq.as_seller && rq.as_seller.prev) || {};
    const bc = (rq.as_buyer && rq.as_buyer.cur) || {}, bp = (rq.as_buyer && rq.as_buyer.prev) || {};
    const out = [];
    if ((Number(sc.requests) || 0) + (Number(sp.requests) || 0) > 0 || (Number(rs.pending_now) || 0) > 0) {
        const n = Number(sc.requests) || 0;
        const bad = (Number(sc.rejected) || 0) + (Number(sc.cancelled) || 0);
        const rate = adminPartyPct(bad, n);
        const prevN = Number(sp.requests) || 0;
        const prevRate = prevN > 0 ? adminPartyPct((Number(sp.rejected) || 0) + (Number(sp.cancelled) || 0), prevN) : null;
        const oldAge = rs.oldest_pending_at ? adminPartyDays(rs.oldest_pending_at) : null;
        out.push(adminDashCard('طلبات جاية له كتاجر', `
            <div class="grid grid-cols-2 gap-2">
                ${adminDashKpi('طلبات واردة', adminDashNum(n), `أكّد ${adminDashNum(sc.confirmed)}`, '', adminDashDelta(n, sp.requests))}
                ${adminDashKpi('رفض وإلغاء', rate + '%', `رفض ${adminDashNum(sc.rejected)} • اتلغى ${adminDashNum(sc.cancelled)}${prevRate != null ? ' • قبله ' + prevRate + '%' : ''}`, rate >= 25 ? 'bad' : '', adminDashDelta(bad, (Number(sp.rejected) || 0) + (Number(sp.cancelled) || 0), { invert: true }))}
                ${adminDashKpi('سرعة الرد', rs.median_min != null ? adminPartyDur(rs.median_min) : 'غير متاح', rs.n ? `الوسيط من ${adminDashNum(rs.n)} طلب` : 'مفيش طلبات اتردّ عليها في الشهر', rs.median_min != null && Number(rs.median_min) > 240 ? 'bad' : '')}
                ${adminDashKpi('مستني رده دلوقتي', adminDashNum(rs.pending_now), oldAge != null && Number(rs.pending_now) > 0 ? `أقدم طلب من ${adminDashNum(oldAge)} يوم` : 'مفيش طلبات متأخرة', oldAge != null && oldAge >= 1 && Number(rs.pending_now) > 0 ? 'bad' : '')}
            </div>`, 'الطلبات اللي وصلت له'));
    }
    if ((Number(bc.requests) || 0) + (Number(bp.requests) || 0) > 0 || (Number(rq.cart_items) || 0) > 0) {
        const n = Number(bc.requests) || 0;
        const bad = (Number(bc.rejected) || 0) + (Number(bc.cancelled) || 0);
        out.push(adminDashCard('طلباته كمشتري', `
            <div class="grid grid-cols-2 gap-2">
                ${adminDashKpi('طلبات طلبها', adminDashNum(n), `اتأكد ${adminDashNum(bc.confirmed)}`, '', adminDashDelta(n, bp.requests))}
                ${adminDashKpi('اتلغى أو اترفض', adminPartyPct(bad, n) + '%', `إلغاء ${adminDashNum(bc.cancelled)} • رفض ${adminDashNum(bc.rejected)}`, adminPartyPct(bad, n) >= 25 ? 'bad' : '', adminDashDelta(bad, (Number(bp.rejected) || 0) + (Number(bp.cancelled) || 0), { invert: true }))}
                ${adminDashKpi('في السلة دلوقتي', adminDashNum(rq.cart_items), 'أصناف لسه ما اتطلبتش')}
            </div>`, 'الطلبات اللي طلبها'));
    }
    return out.join('');
}

// قايمة قطع: badges توضح "الأول في السوق" و"الأرخص"
function adminPartyProductList(list, group) {
    const rows = Array.isArray(list) ? list : [];
    if (!rows.length) return adminDashEmpty();
    const max = Math.max(...rows.map(r => Number(r.qty) || 0), 1);
    return `<div class="space-y-3">${rows.map((r, i) => {
        const w = Math.max(2, (Number(r.qty) / max) * 100);
        const sellers = Number(r.sellers) || 0;
        const badges = [];
        if (Number(r.qrank) === 1 && sellers > 1) badges.push(adminPartyChip('الأول في السوق', ADMIN_DASH_GREEN));
        else if (sellers === 1) badges.push(adminPartyChip('التاجر الوحيد', '#9B51E0'));
        if (Number(r.prank) === 1 && Number(r.tsellers) > 1) badges.push(adminPartyChip('الأرخص', '#2F80ED'));
        const priceNote = Number(r.tsellers) > 1
            ? ` • سعره ${adminProdUnit(r.avg_unit)} (ترتيبه ${adminDashNum(r.prank)} من ${adminDashNum(r.tsellers)}، أقل سعر ${adminProdUnit(r.tmin)})`
            : ` • سعره ${adminProdUnit(r.avg_unit)}`;
        return `
            <div onclick="adminPartyOpenProduct('${group}',${i})" role="button" tabindex="0" style="cursor:pointer">
                <div class="flex items-center justify-between gap-2 text-xs mb-1">
                    <span class="truncate font-semibold" dir="auto">${i + 1}. ${escapeHtmlValue(r.name)} ${badges.join(' ')}<span class="text-base-content/40 ms-1">‹</span></span>
                    <span class="font-bold flex-shrink-0">${adminDashNum(r.qty)} قطعة <span class="text-base-content/50 font-normal">(${adminDashNum(r.share)}% من السوق)</span></span>
                </div>
                <div class="h-2 rounded-full bg-base-200 overflow-hidden"><div class="h-2 rounded-full" style="width:${w.toFixed(1)}%;background:${ADMIN_DASH_GREEN}"></div></div>
                <div class="text-[11px] text-base-content/50 mt-1">${adminDashNum(r.orders)} عملية • ${adminDashNum(r.buyers)} مشتري${priceNote}</div>
            </div>`;
    }).join('')}</div>`;
}

// قايمة أطراف (باع لمين / اشترى من مين) بالمبلغ والمتبقي، وكل واحد بيتفتح
function adminPartyPeople(list, group, color, owesKey, owesLabel) {
    const rows = Array.isArray(list) ? list : [];
    if (!rows.length) return adminDashEmpty();
    const max = Math.max(...rows.map(r => Number(r.amount) || 0), 1);
    return `<div class="space-y-3">${rows.map((r, i) => {
        const w = Math.max(2, (Number(r.amount) / max) * 100);
        const owes = Number(r[owesKey]) || 0;
        return adminPartyClickable(group, i, `
            <div class="flex items-center justify-between gap-2 text-xs mb-1">
                <span class="truncate font-semibold" dir="auto">${i + 1}. ${escapeHtmlValue(r.name)}${r.role ? ` <span class="text-base-content/50 font-normal">(${escapeHtmlValue(r.role)})</span>` : ''}<span class="text-base-content/40 ms-1">‹</span></span>
                <span class="font-bold flex-shrink-0">${adminDashMoney(r.amount)}</span>
            </div>
            <div class="h-2 rounded-full bg-base-200 overflow-hidden"><div class="h-2 rounded-full" style="width:${w.toFixed(1)}%;background:${color}"></div></div>
            <div class="text-[11px] text-base-content/50 mt-1">${adminDashNum(r.orders)} عملية${owes > 0 ? ` • ${owesLabel} <b style="color:${ADMIN_DASH_RED}">${adminDashMoney(owes)}</b>` : ''}</div>`);
    }).join('')}</div>`;
}

function adminPartyBalances(list, group, emptyText) {
    const rows = Array.isArray(list) ? list : [];
    if (!rows.length) return `<div class="text-center text-base-content/50 text-xs py-3">${escapeHtmlValue(emptyText)}</div>`;
    return `<div class="divide-y divide-base-200">${rows.map((r, i) => {
        const days = adminPartyDays(r.since);
        return adminPartyClickable(group, i, `
            <div class="py-2 flex items-center justify-between gap-2 text-xs">
                <span class="min-w-0 truncate font-semibold" dir="auto">${escapeHtmlValue(r.name)}<span class="text-base-content/40 ms-1">‹</span></span>
                <span class="flex-shrink-0 text-end"><b style="color:${ADMIN_DASH_RED}">${adminDashMoney(r.owed)}</b>${days != null ? `<div class="text-[10px] text-base-content/50">أقدم مبلغ من ${adminDashNum(days)} يوم</div>` : ''}</span>
            </div>`);
    }).join('')}</div>`;
}

function adminPartyMargins(prod, d) {
    const rows = Array.isArray(prod.margins) ? prod.margins : [];
    if (!rows.length) {
        return `<div class="text-center text-base-content/60 text-xs py-4 leading-6">التكلفة غير معروفة: مفيش قطعة اشتراها من تاجر تاني على الموقع وباعها لفنيين في آخر 90 يوم.</div>`;
    }
    const body = rows.map(r => {
        const m = Number(r.margin) || 0;
        return `
            <tr>
                <td class="py-2 pe-2" dir="auto"><div class="font-semibold">${escapeHtmlValue(r.name)}</div><div class="text-[10px] text-base-content/50">اشترى من ${escapeHtmlValue(r.supplier || '؟')} • باع ${adminDashNum(r.sold_qty)} واشترى ${adminDashNum(r.bought_qty)}</div></td>
                <td class="py-2 px-1 text-center">${adminProdUnit(r.avg_buy)}</td>
                <td class="py-2 px-1 text-center">${adminProdUnit(r.avg_sell)}</td>
                <td class="py-2 ps-1 text-center font-bold" style="color:${m >= 0 ? ADMIN_DASH_GREEN : ADMIN_DASH_RED}">${m >= 0 ? '+' : ''}${adminDashNum(m)} ج<div class="text-[10px] font-normal">${r.margin_pct != null ? adminDashNum(r.margin_pct) + '%' : ''}</div></td>
            </tr>`;
    }).join('');
    const total = Number(prod.margin_total) || 0;
    return `
        <div class="overflow-x-auto">
            <table class="w-full text-xs">
                <thead><tr class="text-base-content/60 border-b border-base-300">
                    <th class="py-2 pe-2 text-start font-semibold">القطعة</th>
                    <th class="py-2 px-1 font-semibold">شراء</th>
                    <th class="py-2 px-1 font-semibold">بيع</th>
                    <th class="py-2 ps-1 font-semibold">الهامش/قطعة</th>
                </tr></thead>
                <tbody class="divide-y divide-base-200">${body}</tbody>
            </table>
        </div>
        <div class="text-[11px] text-base-content/50 mt-2">ربح تقديري إجمالي <b style="color:${total >= 0 ? ADMIN_DASH_GREEN : ADMIN_DASH_RED}">${adminDashMoney(total)}</b> • بيع قطاعي للفنيين − شراء من تاجر تاني على الموقع • من ${adminDashDate(d.margin_from)} لحد ${adminDashDate(d.to)}</div>`;
}

function adminPartyBought(prod) {
    const rows = Array.isArray(prod.bought) ? prod.bought : [];
    if (!rows.length) return adminDashEmpty();
    const max = Math.max(...rows.map(r => Number(r.qty) || 0), 1);
    const list = rows.map((r, i) => {
        const w = Math.max(2, (Number(r.qty) / max) * 100);
        const over = Number(r.overpay) || 0;
        const note = r.tmin != null && Number(r.avg_unit) > Number(r.tmin)
            ? ` • أرخص سعر في السوق ${adminProdUnit(r.tmin)} (كان هيوفّر <b style="color:${ADMIN_DASH_RED}">${adminDashMoney(over)}</b>)`
            : (r.tmin != null ? ' • اشترى بأرخص سعر في السوق' : '');
        return `
            <div onclick="adminPartyOpenProduct('bought',${i})" role="button" tabindex="0" style="cursor:pointer">
                <div class="flex items-center justify-between gap-2 text-xs mb-1">
                    <span class="truncate font-semibold" dir="auto">${i + 1}. ${escapeHtmlValue(r.name)}<span class="text-base-content/40 ms-1">‹</span></span>
                    <span class="font-bold flex-shrink-0">${adminDashNum(r.qty)} قطعة</span>
                </div>
                <div class="h-2 rounded-full bg-base-200 overflow-hidden"><div class="h-2 rounded-full" style="width:${w.toFixed(1)}%;background:#2F80ED"></div></div>
                <div class="text-[11px] text-base-content/50 mt-1">متوسط ${adminProdUnit(r.avg_unit)} • من ${adminDashNum(r.sellers)} تاجر${note}</div>
            </div>`;
    }).join('');
    const total = Number(prod.overpay_total) || 0;
    return `<div class="space-y-3">${list}</div>${total > 0 ? `<div class="text-[11px] text-base-content/50 mt-2">لو اشترى كل القطع بأرخص سعر في نفس فئته كان وفّر حوالي <b style="color:${ADMIN_DASH_RED}">${adminDashMoney(total)}</b> (تقديري)</div>` : ''}`;
}

function adminPartyAdjust(m) {
    const a = m.adjust || {};
    const down = Number(a.down_n) || 0, up = Number(a.up_n) || 0;
    if (!down && !up) return '';
    return adminDashCard('تعديلات الأسعار على فواتيره', `
        <div class="grid grid-cols-2 gap-2">
            ${adminDashKpi('خصومات', adminDashMoney(a.down_sum), `${adminDashNum(down)} فاتورة اتخفّضت`, down ? 'bad' : '')}
            ${adminDashKpi('زيادات', adminDashMoney(a.up_sum), `${adminDashNum(up)} فاتورة اتزوّدت`)}
        </div>`, 'اتعدّلت في الشهر المختار');
}

function adminPartyRecent(m) {
    const rows = Array.isArray(m.recent) ? m.recent : [];
    if (!rows.length) return adminDashEmpty();
    return `<div class="divide-y divide-base-200">${rows.map((r, i) => {
        const sold = r.dir === 'sold';
        const rem = (Number(r.amount) || 0) - (Number(r.paid) || 0);
        return adminPartyClickable('recent', i, `
            <div class="py-2">
                <div class="flex items-start justify-between gap-2 text-xs">
                    <span class="min-w-0" dir="auto">${adminPartyChip(sold ? 'باع' : 'اشترى', sold ? ADMIN_DASH_GREEN : '#2F80ED')} <b>${escapeHtmlValue(r.other)}</b><span class="text-base-content/40 ms-1">‹</span></span>
                    <span class="font-bold flex-shrink-0">${adminDashMoney(r.amount)}</span>
                </div>
                <div class="flex items-center justify-between text-[11px] text-base-content/50 mt-0.5">
                    <span class="truncate" dir="auto">${escapeHtmlValue(r.title || '')}${rem > 0 ? ` • باقي ${adminDashMoney(rem)}` : ''}</span>
                    <span class="flex-shrink-0">${adminProdWhen(r.at)}</span>
                </div>
            </div>`);
    }).join('')}</div>`;
}

function adminPartyBody(d) {
    const m = d.money || {}, prod = d.prod || {};
    const range = `${adminDashRange(d.from, d.to)}${d.is_current ? ' (لحد النهارده)' : ''}`;
    const hasProducts = Array.isArray(prod.products) && prod.products.length;
    const hasBought = Array.isArray(prod.bought) && prod.bought.length;
    const hasSuppliers = Array.isArray(m.suppliers) && m.suppliers.length;
    const hasBuyers = Array.isArray(m.buyers) && m.buyers.length;
    const hasCheapest = Array.isArray(prod.cheapest) && prod.cheapest.length;
    const hasDebt = (Array.isArray(m.debtors) && m.debtors.length) || (Array.isArray(m.creditors) && m.creditors.length);
    const sections = [];
    sections.push(`<div class="text-[11px] text-base-content/50 flex-shrink-0">${escapeHtmlValue(adminDashMonthLabel(d.month))} • الفترة ${range} • الأسهم مقارنة بـ ${adminDashRange(d.prev_from, d.prev_to)} من ${escapeHtmlValue(adminDashMonthLabel(d.prev_month))}</div>`);
    sections.push(adminPartyHeader(d));
    sections.push(adminPartyKpis(d));
    sections.push(adminPartyRequests(d));
    if (hasProducts) sections.push(adminDashCard('أقوى القطع عنده', adminPartyProductList(prod.products, 'products'), 'بالكمية • دوس على القطعة لتفصيلها'));
    if (hasCheapest) sections.push(adminDashCard('قطع هو الأرخص فيها', adminPartyProductList(prod.cheapest, 'cheapest'), 'مقارنة بنفس فئة المشترين'));
    if (hasBuyers) sections.push(adminDashCard('باع لمين', adminPartyPeople(m.buyers, 'buyers', '#2F80ED', 'owes_all_time', 'عليه ليه'), 'في الشهر المختار • دوس على الاسم'));
    if (hasSuppliers) sections.push(adminDashCard('اشترى من مين', adminPartyPeople(m.suppliers, 'suppliers', '#9B51E0', 'i_owe_all_time', 'عليه ليهم'), 'في الشهر المختار • دوس على الاسم'));
    if (hasBought) sections.push(adminDashCard('بيشتري إيه وبكام', adminPartyBought(prod), 'بالكمية • مقارنة بأرخص سعر في السوق'));
    if (hasProducts || (hasBought && (d.party || {}).role !== 'فنى')) sections.push(adminDashCard('هامش الربح', adminPartyMargins(prod, d), 'آخر 90 يوم'));
    if (hasDebt) {
        if (Array.isArray(m.debtors) && m.debtors.length) sections.push(adminDashCard('الناس اللي عليها فلوس ليه', adminPartyBalances(m.debtors, 'debtors', 'مفيش'), 'لحد دلوقتي • دوس على الاسم'));
        if (Array.isArray(m.creditors) && m.creditors.length) sections.push(adminDashCard('التجار اللي عليه فلوس ليهم', adminPartyBalances(m.creditors, 'creditors', 'مفيش'), 'لحد دلوقتي • دوس على الاسم'));
    }
    sections.push(adminPartyAdjust(m));
    sections.push(adminDashCard('آخر العمليات', adminPartyRecent(m), 'آخر 15 • دوس لفتح الطرف التاني'));
    return sections.join('');
}

// ---------- الشاشة ----------
async function renderAdminPartyScreen() {
    closeSidebar();
    const k = ADMIN_PARTY.key;
    if (!k) { renderAdminDashboardScreen(); return; }
    const container = document.getElementById('appContainer');
    container.innerHTML = `
        ${getHeaderTemplate()}
        <div class="flex items-center justify-between mb-3 flex-shrink-0 flex-wrap gap-2">
            <button type="button" onclick="adminPartyBack()" class="btn btn-sm btn-ghost bg-base-200 gap-1.5">
                <svg class="w-4 h-4 transform rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
                <span>رجوع</span>
            </button>
            <h2 class="text-sm sm:text-base font-bold text-base-content flex items-center gap-2 min-w-0">
                <span class="w-3 h-3 bg-primary rounded-full animate-pulse flex-shrink-0"></span>
                <span class="truncate" dir="auto">${escapeHtmlValue(k.name)}</span>
            </h2>
        </div>
        <div id="adminPartyBody" class="flex-1 overflow-y-auto space-y-3 p-1 pb-6"></div>
    `;
    loadDynamicMenuIntoSidebar();
    await adminPartyLoad();
}

async function adminPartyLoad() {
    const body = document.getElementById('adminPartyBody');
    const k = ADMIN_PARTY.key;
    if (!body || !k) return;
    body.innerHTML = `<div class="text-center text-base-content/50 text-sm py-10"><span class="loading loading-spinner loading-sm align-middle ms-2"></span> جاري جلب التفاصيل...</div>`;
    try {
        const { data, error } = await supabaseClient.rpc('admin_party_detail', {
            p_user_id: currentUserId, p_party_id: k.id, p_month: ADMIN_DASH.month
        });
        if (ADMIN_PARTY.key !== k || !document.getElementById('adminPartyBody')) return;
        if (error) {
            body.innerHTML = `<div class="text-center text-error text-sm py-8">تعذر جلب البيانات: ${escapeHtmlValue(error.message)}<div class="text-xs text-base-content/50 mt-2">اتأكد إن سكريبت الـ SQL اتشغّل في Supabase.</div></div>`;
            return;
        }
        if (!data || data.success !== true) {
            body.innerHTML = `<div class="text-center text-error text-sm py-8">${escapeHtmlValue((data && data.message) || 'غير مسموح')}</div>`;
            return;
        }
        ADMIN_PARTY.data = data;
        body.innerHTML = adminPartyBody(data);
        body.scrollTop = 0;
    } catch (err) {
        console.error('Party detail error:', err);
        body.innerHTML = `<div class="text-center text-error text-sm py-8">حدث خطأ غير متوقع</div>`;
    }
}
