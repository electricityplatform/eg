// مركز البيانات (12) - تفصيل المنتج (قطعة + موديل): حركته بالشهور، أكتر التجار بيعًا، المشترين، الأسعار، هامش الربح، آخر العمليات
// بتعتمد على دالة السيرفر admin_product_detail (محمية للأدمن والمدير) ومساعدات من 11-data-center-dashboard.js

const ADMIN_PROD = { key: null, data: null, loading: false };

// بيتنادى من السوق: الضغط على منتج في "أكتر المنتجات طلبًا"
function adminDashOpenProduct(i) {
    const entry = ADMIN_DASH.cache[ADMIN_DASH.month];
    const list = entry && entry.data && entry.data.market && entry.data.market.top_products;
    const p = Array.isArray(list) ? list[i] : null;
    if (!p) return;
    ADMIN_PROD.key = { part: p.part, brand: p.brand, model_key: p.model_key, name: p.name };
    ADMIN_PROD.data = null;
    ADMIN_PROD.back = null;
    renderAdminProductScreen();
}

function adminProdBack() {
    const b = ADMIN_PROD.back; // لو اتفتحت من شاشة تاجر/مشتري نرجع لها
    ADMIN_PROD.back = null;
    if (typeof b === 'function') { b(); return; }
    ADMIN_DASH.tab = 'market';
    renderAdminDashboardScreen();
}

function adminProdUnit(n) {
    return n == null ? '—' : adminDashNum(n) + ' ج';
}

function adminProdWhen(s) {
    if (!s) return '';
    try {
        return new Date(s).toLocaleString('en-GB', { timeZone: 'Africa/Cairo', day: '2-digit', month: '2-digit', hour: '2-digit', minute: '2-digit', hour12: false });
    } catch (e) { return ''; }
}

// أعمدة شهرية (آخر 12 شهر) مع تمييز الشهر المختار
function adminProdTrend(trend, selMonth) {
    const rows = Array.isArray(trend) ? trend : [];
    const vals = rows.map(r => Number(r.qty) || 0);
    const max = Math.max(...vals, 0);
    if (!rows.length || max === 0) return adminDashEmpty();
    const W = 300, H = 84, gap = 6;
    const bw = (W - gap * (rows.length - 1)) / rows.length;
    const bars = rows.map((r, i) => {
        const v = vals[i];
        const h = Math.max(v > 0 ? 2 : 0, (v / max) * (H - 4));
        const x = i * (bw + gap);
        const sel = r.m === selMonth;
        return `<rect x="${x.toFixed(2)}" y="${(H - h).toFixed(2)}" width="${bw.toFixed(2)}" height="${h.toFixed(2)}" rx="2" fill="${sel ? ADMIN_DASH_GREEN : '#8A8F98'}" opacity="${sel ? 1 : 0.5}"><title>${adminDashMonthLabel(r.m)}: ${adminDashNum(v)} قطعة</title></rect>`;
    }).join('');
    const labels = rows.map(r => `<span class="flex-1 text-center">${Number(String(r.m).split('-')[1])}</span>`).join('');
    return `
        <div dir="ltr">
            <svg viewBox="0 0 ${W} ${H}" preserveAspectRatio="none" class="w-full" style="height:84px" role="img" aria-label="حركة المنتج بالشهور">${bars}</svg>
            <div class="flex text-[10px] text-base-content/50 mt-1">${labels}</div>
        </div>
        <div class="flex justify-between text-[11px] text-base-content/60 mt-1">
            <span>أعلى شهر: <b class="text-base-content">${adminDashNum(max)} قطعة</b></span>
            <span>الأخضر = الشهر المختار</span>
        </div>`;
}

function adminProdSellers(rows) {
    const list = Array.isArray(rows) ? rows : [];
    if (!list.length) return adminDashEmpty();
    const max = Math.max(...list.map(r => Number(r.qty) || 0), 1);
    return `<div class="space-y-3">${list.map((r, i) => {
        const w = Math.max(2, (Number(r.qty) / max) * 100);
        const cheapest = Number(r.price_rank) === 1 && Number(r.sellers_total) > 1;
        return `
            <div>
                <div class="flex items-center justify-between gap-2 text-xs mb-1">
                    <span class="truncate font-semibold" dir="auto">${i + 1}. ${escapeHtmlValue(r.name)}${cheapest ? ' <span class="text-[10px] px-1.5 py-0.5 rounded-full" style="background:#1FA84F22;color:#1FA84F">الأرخص</span>' : ''}</span>
                    <span class="font-bold flex-shrink-0">${adminDashNum(r.qty)} قطعة <span class="text-base-content/50 font-normal">(${adminDashNum(r.share)}%)</span></span>
                </div>
                <div class="h-2 rounded-full bg-base-200 overflow-hidden"><div class="h-2 rounded-full" style="width:${w.toFixed(1)}%;background:${ADMIN_DASH_GREEN}"></div></div>
                <div class="text-[11px] text-base-content/50 mt-1">متوسط سعر الوحدة ${adminProdUnit(r.avg_unit)} • ${adminDashNum(r.orders)} عملية • ${adminDashNum(r.buyers)} مشتري${Number(r.sellers_total) > 1 ? ' • ترتيبه في السعر ' + adminDashNum(r.price_rank) + ' من ' + adminDashNum(r.sellers_total) : ''}</div>
            </div>`;
    }).join('')}</div>`;
}

function adminProdBuyers(rows) {
    const list = Array.isArray(rows) ? rows : [];
    if (!list.length) return adminDashEmpty();
    const max = Math.max(...list.map(r => Number(r.qty) || 0), 1);
    return `<div class="space-y-3">${list.map((r, i) => {
        const w = Math.max(2, (Number(r.qty) / max) * 100);
        return `
            <div>
                <div class="flex items-center justify-between gap-2 text-xs mb-1">
                    <span class="truncate font-semibold" dir="auto">${i + 1}. ${escapeHtmlValue(r.name)}${r.role ? ` <span class="text-base-content/50 font-normal">(${escapeHtmlValue(r.role)})</span>` : ''}</span>
                    <span class="font-bold flex-shrink-0">${adminDashNum(r.qty)} قطعة</span>
                </div>
                <div class="h-2 rounded-full bg-base-200 overflow-hidden"><div class="h-2 rounded-full" style="width:${w.toFixed(1)}%;background:#2F80ED"></div></div>
                <div class="text-[11px] text-base-content/50 mt-1">اشترى بـ ${adminDashMoney(r.amount)} • متوسط الوحدة ${adminProdUnit(r.avg_unit)} • من ${adminDashNum(r.sellers)} تاجر</div>
            </div>`;
    }).join('')}</div>`;
}

function adminProdMargins(rows, d) {
    const list = Array.isArray(rows) ? rows : [];
    if (!list.length) {
        return `<div class="text-center text-base-content/60 text-xs py-4 leading-6">التكلفة غير معروفة: مفيش تاجر باع المنتج ده لفنيين واشتراه من تاجر تاني على الموقع في الفترة دي.</div>`;
    }
    const body = list.map(r => {
        const m = Number(r.margin) || 0;
        return `
            <tr>
                <td class="py-2 pe-2" dir="auto"><div class="font-semibold">${escapeHtmlValue(r.name)}</div><div class="text-[10px] text-base-content/50">اشترى من ${escapeHtmlValue(r.supplier)}</div></td>
                <td class="py-2 px-1 text-center">${adminProdUnit(r.avg_buy)}</td>
                <td class="py-2 px-1 text-center">${adminProdUnit(r.avg_sell)}</td>
                <td class="py-2 ps-1 text-center font-bold" style="color:${m >= 0 ? ADMIN_DASH_GREEN : ADMIN_DASH_RED}">${m >= 0 ? '+' : ''}${adminDashNum(m)} ج<div class="text-[10px] font-normal">${r.margin_pct != null ? adminDashNum(r.margin_pct) + '%' : ''}</div></td>
            </tr>`;
    }).join('');
    return `
        <div class="overflow-x-auto">
            <table class="w-full text-xs">
                <thead><tr class="text-base-content/60 border-b border-base-300">
                    <th class="py-2 pe-2 text-start font-semibold">التاجر</th>
                    <th class="py-2 px-1 font-semibold">شراء</th>
                    <th class="py-2 px-1 font-semibold">بيع</th>
                    <th class="py-2 ps-1 font-semibold">الهامش/قطعة</th>
                </tr></thead>
                <tbody class="divide-y divide-base-200">${body}</tbody>
            </table>
        </div>
        <div class="text-[11px] text-base-content/50 mt-2">بيع قطاعي للفنيين − شراء من تاجر تاني على الموقع • من ${adminDashDate(d.margin_from)} لحد ${adminDashDate(d.to)}</div>`;
}

function adminProdRecent(rows) {
    const list = Array.isArray(rows) ? rows : [];
    if (!list.length) return adminDashEmpty();
    return `<div class="divide-y divide-base-200">${list.map(r => {
        const chips = [ADMIN_DASH_STATUS_LABELS[r.status] || r.status, r.stage ? (ADMIN_DASH_STAGE_LABELS[r.stage] || r.stage) : ''].filter(Boolean);
        return `
            <div class="py-2">
                <div class="flex items-start justify-between gap-2 text-xs">
                    <span class="min-w-0" dir="auto"><b>${escapeHtmlValue(r.buyer)}</b> ← ${escapeHtmlValue(r.seller)}</span>
                    <span class="font-bold flex-shrink-0">${r.amount != null ? adminDashMoney(r.amount) : '—'}</span>
                </div>
                <div class="flex items-center justify-between text-[11px] text-base-content/50 mt-0.5">
                    <span>${adminDashNum(r.qty)} قطعة${r.unit != null ? ' × ' + adminProdUnit(r.unit) : ''} • ${escapeHtmlValue(chips.join(' • '))}</span>
                    <span>${adminProdWhen(r.at)}</span>
                </div>
            </div>`;
    }).join('')}</div>`;
}

function adminProdBody(d) {
    const h = d.head || {}, p = d.prev || {};
    const requests = Number(h.requests) || 0;
    const cancelled = Number(h.cancelled) || 0;
    const range = `${adminDashRange(d.from, d.to)}${d.is_current ? ' (لحد النهارده)' : ''}`;
    return `
        <div class="text-[11px] text-base-content/50 flex-shrink-0">${escapeHtmlValue(adminDashMonthLabel(d.month))} • الفترة ${range} • الأسهم مقارنة بـ ${adminDashRange(d.prev_from, d.prev_to)} من ${escapeHtmlValue(adminDashMonthLabel(d.prev_month))}</div>
        <div class="grid grid-cols-2 gap-2">
            ${adminDashKpi('طلبات', adminDashNum(requests), `${adminDashNum(h.req_qty)} قطعة${cancelled ? ' • ملغي/مرفوض ' + adminDashNum(cancelled) : ''}`, '', adminDashDelta(requests, p.requests))}
            ${adminDashKpi('اتباع فعلًا', adminDashNum(h.sold_qty) + ' قطعة', `${adminDashNum(h.sold_orders)} عملية • ${adminDashNum(h.sellers)} تاجر`, '', adminDashDelta(h.sold_qty, p.sold_qty))}
            ${adminDashKpi('قيمة المبيعات', adminDashMoney(h.amount), `${adminDashNum(h.buyers)} مشتري`, '', adminDashDelta(h.amount, p.amount, { fmt: adminDashMoney }))}
            ${adminDashKpi('متوسط سعر الوحدة', adminProdUnit(h.avg_unit), h.min_unit != null ? `من ${adminProdUnit(h.min_unit)} إلى ${adminProdUnit(h.max_unit)}` : 'لسه مفيش بيع', '', adminDashDelta(h.avg_unit, p.avg_unit, { fmt: adminProdUnit }))}
        </div>
        ${adminDashCard('حركة المنتج آخر 12 شهر', adminProdTrend(d.trend, d.month), 'قطع اتباعت')}
        ${adminDashCard('أكتر التجار بيعًا', adminProdSellers(d.sellers), 'في الشهر المختار')}
        ${adminDashCard('أكتر المشترين', adminProdBuyers(d.buyers), 'في الشهر المختار')}
        ${adminDashCard('هامش الربح', adminProdMargins(d.margins, d), 'آخر 90 يوم')}
        ${adminDashCard('آخر العمليات', adminProdRecent(d.recent), 'آخر 15')}`;
}

async function renderAdminProductScreen() {
    closeSidebar();
    const k = ADMIN_PROD.key;
    if (!k) { renderAdminDashboardScreen(); return; }
    const container = document.getElementById('appContainer');
    container.innerHTML = `
        ${getHeaderTemplate()}
        <div class="flex items-center justify-between mb-3 flex-shrink-0 flex-wrap gap-2">
            <button type="button" onclick="adminProdBack()" class="btn btn-sm btn-ghost bg-base-200 gap-1.5">
                <svg class="w-4 h-4 transform rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
                <span>رجوع</span>
            </button>
            <h2 class="text-sm sm:text-base font-bold text-base-content flex items-center gap-2 min-w-0">
                <span class="w-3 h-3 bg-primary rounded-full animate-pulse flex-shrink-0"></span>
                <span class="truncate" dir="auto">${escapeHtmlValue(k.name)}</span>
            </h2>
        </div>
        <div id="adminProdBody" class="flex-1 overflow-y-auto space-y-3 p-1 pb-6"></div>
    `;
    loadDynamicMenuIntoSidebar();
    await adminProdLoad();
}

async function adminProdLoad() {
    const body = document.getElementById('adminProdBody');
    const k = ADMIN_PROD.key;
    if (!body || !k) return;
    body.innerHTML = `<div class="text-center text-base-content/50 text-sm py-10"><span class="loading loading-spinner loading-sm align-middle ms-2"></span> جاري جلب تفاصيل المنتج...</div>`;
    try {
        const { data, error } = await supabaseClient.rpc('admin_product_detail', {
            p_user_id: currentUserId, p_part: k.part, p_brand: k.brand, p_model_key: k.model_key, p_month: ADMIN_DASH.month
        });
        if (ADMIN_PROD.key !== k || !document.getElementById('adminProdBody')) return;
        if (error) {
            body.innerHTML = `<div class="text-center text-error text-sm py-8">تعذر جلب البيانات: ${escapeHtmlValue(error.message)}<div class="text-xs text-base-content/50 mt-2">اتأكد إن سكريبت الـ SQL اتشغّل في Supabase.</div></div>`;
            return;
        }
        if (!data || data.success !== true) {
            body.innerHTML = `<div class="text-center text-error text-sm py-8">${escapeHtmlValue((data && data.message) || 'غير مسموح')}</div>`;
            return;
        }
        ADMIN_PROD.data = data;
        body.innerHTML = adminProdBody(data);
        body.scrollTop = 0;
    } catch (err) {
        console.error('Product detail error:', err);
        body.innerHTML = `<div class="text-center text-error text-sm py-8">حدث خطأ غير متوقع</div>`;
    }
}
