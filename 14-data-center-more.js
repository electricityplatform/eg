// مركز البيانات (14) - تفصيل باقي اللوحة: المستخدمين والمحافظات والأجهزة والطلبات والمناديب والإعلانات
// كل رقم أو قايمة فيها علامة ‹ بتتفتح على شاشة تفصيل (الخطوة 6).
// مبيعدّلش في أي ملف تاني: بيلفّ adminDashPaint ويضيف الضغط على العناصر بعد ما اللوحة تترسم،
// وبيعتمد على دوال السيرفر admin_more_list و admin_rep_detail (محمية للأدمن والمدير)
// ومساعدات من 11 و12 و13. لو حصل أي خطأ جواه اللوحة بتفضل شغالة زي ما هي.

const ADMIN_MORE = { view: null, stack: [], data: null, partyBack: null };

const ADMIN_MORE_ROLE_COLORS = { 'تاجر': '#1FA84F', 'فنى': '#2F80ED', 'مندوب': '#F2994A', 'مدير': '#9B51E0', 'أدمن': '#9B51E0' };
const ADMIN_MORE_AD_STATUS = { approved: 'معروض', pending: 'بانتظار المراجعة', rejected: 'مرفوض' };

// ---------- العناوين ----------
function adminMoreTitle(kind, filter) {
    const i = String(filter || 'all').indexOf(':');
    const f = i > 0 ? filter.slice(0, i) : (filter || 'all');
    const v = i > 0 ? filter.slice(i + 1) : '';
    if (kind === 'users') {
        const t = { all: 'كل المستخدمين', 'new': 'المستخدمون الجدد', active: 'دخلوا التطبيق', now: 'نشطون الآن', today: 'نشطون النهارده' };
        if (t[f]) return t[f];
        if (f === 'role') return 'المستخدمون: ' + v;
        if (f === 'city') return 'محافظة ' + v;
        if (f === 'device') return 'جهاز ' + v;
    }
    if (kind === 'orders') {
        const t = { all: 'طلبات الفترة', open: 'الطلبات المفتوحة', delivered: 'الطلبات اللي اتوصّلت', cancelled: 'الطلبات الملغية' };
        if (t[f]) return t[f];
        if (f === 'status') return 'طلبات: ' + (ADMIN_DASH_STATUS_LABELS[v] || v);
        if (f === 'stage') return 'مرحلة: ' + (ADMIN_DASH_STAGE_LABELS[v] || (v === '؟' ? 'غير محدد' : v));
        if (f === 'ship') return 'شحن: ' + (ADMIN_DASH_SHIP_LABELS[v] || (v === '؟' ? 'غير محدد' : v));
        if (f === 'collect') return 'تحصيل: ' + (ADMIN_DASH_COLLECT_LABELS[v] || (v === '؟' ? 'غير محدد' : v));
        if (f === 'type') return 'طلبات ' + (ADMIN_DASH_SOURCE_LABELS[v] || v);
    }
    if (kind === 'ads') {
        const t = { all: 'كل الإعلانات', live: 'الإعلانات المعروضة', expiring: 'إعلانات بتنتهي قريب' };
        if (t[f]) return t[f];
        if (f === 'status') return 'إعلانات: ' + (ADMIN_MORE_AD_STATUS[v] || v);
    }
    if (kind === 'reps') return 'المناديب';
    return 'تفصيل';
}

// ---------- التنقل ----------
function adminMoreOpen(kind, filter, title) {
    ADMIN_MORE.stack = [];
    ADMIN_MORE.partyBack = null;
    ADMIN_MORE.view = { kind: kind, filter: filter || 'all', title: title || adminMoreTitle(kind, filter) };
    renderAdminMoreScreen();
}

function adminMorePush(view) {
    if (ADMIN_MORE.view) ADMIN_MORE.stack.push(ADMIN_MORE.view);
    ADMIN_MORE.view = view;
    renderAdminMoreScreen();
}

function adminMoreBack() {
    const prev = ADMIN_MORE.stack.pop();
    if (prev) { ADMIN_MORE.view = prev; renderAdminMoreScreen(); return; }
    ADMIN_MORE.view = null;
    renderAdminDashboardScreen();
}

function adminMoreOpenRep(id, name) {
    adminMorePush({ kind: 'rep', id: id || null, name: name || '', title: name || 'مندوب' });
}

// فتح تاجر / مشتري بشاشة الخطوة 5 والرجوع لنفس الشاشة
function adminMoreOpenParty(id, name) {
    if (!id) return;
    ADMIN_MORE.partyBack = function () { renderAdminMoreScreen(); };
    ADMIN_PARTY.stack = [];
    ADMIN_PARTY.key = { id: id, name: name || '' };
    ADMIN_PARTY.data = null;
    renderAdminPartyScreen();
}

function adminMoreUserTap(i) {
    const r = ADMIN_MORE.data && Array.isArray(ADMIN_MORE.data.rows) ? ADMIN_MORE.data.rows[i] : null;
    if (!r) return;
    if (r.role === 'مندوب') adminMoreOpenRep(r.id, r.name);
    else adminMoreOpenParty(r.id, r.name);
}
function adminMoreRepTap(i) {
    const r = ADMIN_MORE.data && Array.isArray(ADMIN_MORE.data.rows) ? ADMIN_MORE.data.rows[i] : null;
    if (r) adminMoreOpenRep(r.id, r.name);
}
function adminMoreSellerTap(i) {
    const r = ADMIN_MORE.data && ADMIN_MORE.data.money && Array.isArray(ADMIN_MORE.data.money.sellers) ? ADMIN_MORE.data.money.sellers[i] : null;
    if (r) adminMoreOpenParty(r.id, r.name);
}

// ---------- مساعدات العرض ----------
function adminMoreNote(d) {
    const range = `${adminDashRange(d.from, d.to)}${d.is_current ? ' (لحد النهارده)' : ''}`;
    return `<div class="text-[11px] text-base-content/50 flex-shrink-0">${escapeHtmlValue(adminDashMonthLabel(d.month))} • الفترة ${range} • الأسهم مقارنة بـ ${adminDashRange(d.prev_from, d.prev_to)} من ${escapeHtmlValue(adminDashMonthLabel(d.prev_month))}</div>`;
}
function adminMoreRoleChip(role) {
    return role ? adminPartyChip(role, ADMIN_MORE_ROLE_COLORS[role] || '#8A8F98') : '';
}
function adminMoreClick(fn, i, inner) {
    return `<div onclick="${fn}(${i})" role="button" tabindex="0" style="cursor:pointer">${inner}</div>`;
}
function adminMoreChev() {
    return '<span class="text-base-content/40 ms-1">‹</span>';
}
function adminMoreMore(total, shown) {
    return Number(total) > Number(shown)
        ? `<div class="text-center text-[11px] text-base-content/50 pt-2">معروض أول ${adminDashNum(shown)} من ${adminDashNum(total)}</div>` : '';
}
function adminMoreDaysAgo(iso) {
    if (!iso) return null;
    const t = new Date(iso).getTime();
    return isFinite(t) ? Math.max(0, Math.floor((Date.now() - t) / 86400000)) : null;
}

// ---------- مستخدمين ----------
function adminMoreUsersBody(d) {
    const f = String(d.filter || 'all');
    const x = d.extra || {};
    const showMoney = (f.indexOf('role:') === 0 || f.indexOf('city:') === 0) && ((Number(x.bought_n) || 0) + (Number(x.sold_n) || 0) > 0);
    const kpis = [adminDashKpi('العدد', adminDashNum(d.total), `نشطون في الشهر: ${adminDashNum(d.active_n)}`, '', d.prev_total != null ? adminDashDelta(d.total, d.prev_total) : '')];
    if (showMoney) {
        kpis.push(adminDashKpi('مشترياتهم', adminDashMoney(x.bought), `${adminDashNum(x.bought_n)} عملية في الشهر`));
        kpis.push(adminDashKpi('مبيعاتهم', adminDashMoney(x.sold), `${adminDashNum(x.sold_n)} عملية في الشهر`));
    }
    const rows = Array.isArray(d.rows) ? d.rows : [];
    const list = rows.length ? `<div class="divide-y divide-base-200">${rows.map((r, i) => {
        const seen = r.last_seen_min != null ? 'آخر ظهور ' + adminPartyAgo(r.last_seen_min) : 'لسه ما دخلش';
        const money = [];
        if (Number(r.buy_n) > 0) money.push(`اشترى ${adminDashMoney(r.buy_amt)}`);
        if (Number(r.sell_n) > 0) money.push(`باع ${adminDashMoney(r.sell_amt)}`);
        return adminMoreClick('adminMoreUserTap', i, `
            <div class="py-2">
                <div class="flex items-center justify-between gap-2 text-xs">
                    <span class="min-w-0 truncate font-semibold" dir="auto">${escapeHtmlValue(r.name)}${adminMoreChev()}</span>
                    <span class="flex-shrink-0">${adminMoreRoleChip(r.role)}</span>
                </div>
                <div class="text-[11px] text-base-content/50 mt-0.5 flex flex-wrap gap-x-3">
                    <span>${escapeHtmlValue(r.city || '')}</span>
                    ${r.phone ? `<span dir="ltr">${escapeHtmlValue(r.phone)}</span>` : ''}
                    <span>${escapeHtmlValue(seen)}</span>
                    <span>دخل ${adminDashNum(r.logins)} مرة</span>
                </div>
                ${money.length ? `<div class="text-[11px] text-base-content/60 mt-0.5">${escapeHtmlValue(money.join(' • '))}</div>` : ''}
            </div>`);
    }).join('')}</div>${adminMoreMore(d.total, rows.length)}` : adminDashEmpty();
    const roles = f.indexOf('role:') === 0 ? '' : adminDashCard('حسب الرتبة', adminDashSegments(d.by_role));
    return `
        ${adminMoreNote(d)}
        <div class="grid grid-cols-2 gap-2">${kpis.join('')}</div>
        ${roles}
        ${adminDashCard('المستخدمون', list, 'دوس على المستخدم لتفصيله')}`;
}

// ---------- طلبات ----------
function adminMoreOrdersBody(d) {
    const total = Number(d.total) || 0;
    const bad = Number(d.bad) || 0;
    const badRate = total > 0 ? Math.round(bad / total * 100) : 0;
    const rows = Array.isArray(d.rows) ? d.rows : [];
    const byStatus = d.by_status || {};
    const multi = Object.keys(byStatus).length > 1;
    const list = rows.length ? `<div class="divide-y divide-base-200">${rows.map(r => {
        const chips = [ADMIN_DASH_STATUS_LABELS[r.status] || r.status, r.location || (r.stage ? (ADMIN_DASH_STAGE_LABELS[r.stage] || r.stage) : ''), r.rep_name ? 'المندوب: ' + r.rep_name : ''].filter(Boolean);
        return `
            <div class="py-2">
                <div class="flex items-start justify-between gap-2 text-xs">
                    <span class="min-w-0 font-semibold" dir="auto">${escapeHtmlValue(r.summary || ('طلب #' + r.id))}${Number(r.qty) > 1 ? ' × ' + adminDashNum(r.qty) : ''}</span>
                    <span class="font-bold flex-shrink-0">${r.amount != null ? adminDashMoney(r.amount) : '—'}</span>
                </div>
                <div class="text-[11px] text-base-content/60 mt-0.5" dir="auto"><b>${escapeHtmlValue(r.buyer_name || '؟')}</b> ← ${escapeHtmlValue(r.seller_name || '؟')}</div>
                <div class="flex items-center justify-between gap-2 text-[11px] text-base-content/50 mt-0.5">
                    <span class="truncate" dir="auto">${escapeHtmlValue(chips.join(' • '))}</span>
                    <span class="flex-shrink-0">${adminProdWhen(r.created_at)}</span>
                </div>
            </div>`;
    }).join('')}</div>${adminMoreMore(total, rows.length)}` : adminDashEmpty();
    return `
        ${adminMoreNote(d)}
        <div class="grid grid-cols-2 gap-2">
            ${adminDashKpi('عدد الطلبات', adminDashNum(total), `${adminDashNum(d.buyers)} مشتري • ${adminDashNum(d.sellers)} تاجر`, '', d.prev_total != null ? adminDashDelta(total, d.prev_total) : '')}
            ${adminDashKpi('قيمة الطلبات', adminDashMoney(d.amount), 'اللي ليها مبلغ متسجّل')}
            ${adminDashKpi('ملغي أو مرفوض', adminDashNum(bad), `${badRate}% من الطلبات دي`, badRate >= 25 ? 'bad' : '')}
            ${adminDashKpi('اتوصّل', adminDashNum(d.done), 'وصل للمشتري')}
        </div>
        ${multi ? adminDashCard('حسب الحالة', adminDashSegments(byStatus, ADMIN_DASH_STATUS_LABELS, { cancelled: ADMIN_DASH_RED, rejected: '#8A8F98', confirmed: ADMIN_DASH_GREEN, pending: '#F2994A' })) : ''}
        ${adminDashCard('الطلبات', list, d.filter === 'open' ? 'الأقدم الأول' : 'الأحدث الأول')}`;
}

// ---------- إعلانات ----------
function adminMoreAdsBody(d) {
    const rows = Array.isArray(d.rows) ? d.rows : [];
    const list = rows.length ? `<div class="divide-y divide-base-200">${rows.map(r => {
        const left = r.days_left;
        let exp = 'من غير تاريخ انتهاء';
        let expColor = '';
        if (left != null) {
            if (Number(left) <= 0) { exp = 'انتهى'; expColor = ADMIN_DASH_RED; }
            else { exp = 'بينتهي بعد ' + adminDashNum(left) + ' يوم'; if (Number(left) <= 3 && r.is_live) expColor = ADMIN_DASH_RED; }
        }
        const chips = [ADMIN_MORE_AD_STATUS[r.status] || r.status, r.category, r.placement].filter(Boolean);
        return `
            <div class="py-2">
                <div class="flex items-start justify-between gap-2 text-xs">
                    <span class="min-w-0 font-semibold" dir="auto">${escapeHtmlValue(r.headline || '—')}</span>
                    <span class="flex-shrink-0 text-[11px]" style="${expColor ? 'color:' + expColor + ';font-weight:700' : ''}">${escapeHtmlValue(exp)}</span>
                </div>
                <div class="text-[11px] text-base-content/60 mt-0.5" dir="auto">${escapeHtmlValue(r.store_name || '؟')}</div>
                <div class="flex items-center justify-between gap-2 text-[11px] text-base-content/50 mt-0.5">
                    <span class="truncate" dir="auto">${escapeHtmlValue(chips.join(' • '))}</span>
                    <span class="flex-shrink-0">${adminProdWhen(r.created_at)}</span>
                </div>
            </div>`;
    }).join('')}</div>${adminMoreMore(d.total, rows.length)}` : adminDashEmpty();
    return `
        <div class="grid grid-cols-2 gap-2">
            ${adminDashKpi('معروض دلوقتي', adminDashNum(d.live), 'موافق عليه ولسه شغال')}
            ${adminDashKpi('بينتهي خلال 3 أيام', adminDashNum(d.expiring), Number(d.expiring) > 0 ? 'محتاج تجديد' : 'مفيش', Number(d.expiring) > 0 ? 'bad' : '')}
            ${adminDashKpi('انتهت مدته', adminDashNum(d.expired), 'كان موافق عليه')}
            ${adminDashKpi('في القايمة دي', adminDashNum(d.total), 'من غير تحديد شهر')}
        </div>
        ${adminDashCard('الإعلانات', list, 'الأحدث الأول')}`;
}

// ---------- مناديب ----------
function adminMoreRepsBody(d) {
    const rows = Array.isArray(d.rows) ? d.rows : [];
    const remaining = Number(d.remaining) || 0;
    const list = rows.length ? `<div class="divide-y divide-base-200">${rows.map((r, i) => {
        const rem = Number(r.remaining) || 0;
        const seen = r.last_seen_min != null ? 'آخر ظهور ' + adminPartyAgo(r.last_seen_min) : 'لسه ما دخلش';
        return adminMoreClick('adminMoreRepTap', i, `
            <div class="py-2">
                <div class="flex items-center justify-between gap-2 text-xs">
                    <span class="min-w-0 truncate font-semibold" dir="auto">${escapeHtmlValue(r.name)}${adminMoreChev()}</span>
                    <span class="flex-shrink-0 font-bold" style="${rem > 0 ? 'color:' + ADMIN_DASH_RED : ''}">${rem > 0 ? 'عليه ' + adminDashMoney(rem) : 'متصفّي'}</span>
                </div>
                <div class="text-[11px] text-base-content/50 mt-0.5 flex flex-wrap gap-x-3">
                    ${r.city ? `<span>${escapeHtmlValue(r.city)}</span>` : ''}
                    <span>حصّل ${adminDashMoney(r.due)} • سلّم ${adminDashMoney(r.confirmed)}</span>
                    <span>وصّل ${adminDashNum(r.delivered)} في الشهر</span>
                    ${Number(r.open_now) > 0 ? `<span>شغال على ${adminDashNum(r.open_now)} طلب</span>` : ''}
                    <span>${escapeHtmlValue(seen)}</span>
                </div>
            </div>`);
    }).join('')}</div>${adminMoreMore(d.total, rows.length)}` : adminDashEmpty();
    return `
        ${adminMoreNote(d)}
        <div class="grid grid-cols-2 gap-2">
            ${adminDashKpi('على المناديب', adminDashMoney(remaining), `${adminDashNum(d.with_debt)} مندوب عليه فلوس`, remaining > 0 ? 'bad' : '')}
            ${adminDashKpi('سلّموا', adminDashMoney(d.confirmed), `من ${adminDashMoney(d.due)} اتحصّلت`)}
            ${adminDashKpi('بانتظار تأكيد', adminDashMoney(d.pending), 'تسليمات لسه ما اتأكدتش')}
            ${adminDashKpi('اتوصّل في الشهر', adminDashNum(d.delivered), `${adminDashNum(d.total)} مندوب`)}
        </div>
        ${adminDashCard('المناديب', list, 'الأكتر عليه فلوس الأول • دوس على المندوب')}`;
}

// ---------- تفصيل مندوب ----------
function adminMoreRepBody(d) {
    const p = d.party || {}, m = d.money || {}, w = d.work || {};
    const due = Number(m.due) || 0, conf = Number(m.confirmed) || 0;
    const remaining = due - conf;
    const sinceDays = adminMoreDaysAgo(m.last_settlement_at);
    const seen = p.last_seen_min != null ? 'آخر ظهور ' + adminPartyAgo(p.last_seen_min) : 'لسه ما دخلش';
    const phone = p.phone ? `<a href="tel:${escapeHtmlValue(p.phone)}" class="font-semibold" dir="ltr">${escapeHtmlValue(p.phone)}</a>` : '';
    const head = `
        <section class="bg-base-100 border border-base-300 rounded-2xl p-3">
            <div class="flex items-center justify-between gap-2 flex-wrap">
                <div class="font-extrabold text-base min-w-0 truncate" dir="auto">${escapeHtmlValue(p.name)}</div>
                <div class="flex gap-1 flex-wrap">${adminPartyChip('مندوب', '#F2994A')} ${p.city ? adminPartyChip(p.city, '#9B51E0') : ''}</div>
            </div>
            <div class="text-[11px] text-base-content/60 mt-1 flex flex-wrap gap-x-3 gap-y-0.5">${phone}<span>${escapeHtmlValue(seen)}</span></div>
        </section>`;
    const avg = w.avg_hours;
    const kpis = `
        <div class="grid grid-cols-2 gap-2">
            ${adminDashKpi('الباقي عليه', adminDashMoney(Math.max(0, remaining)), `حصّل ${adminDashMoney(due)} • سلّم ${adminDashMoney(conf)}${Number(m.pending) > 0 ? ' • بانتظار تأكيد ' + adminDashMoney(m.pending) : ''}`, remaining > 0 ? 'bad' : '')}
            ${adminDashKpi('من آخر تسليم', adminDashMoney(m.since_last), sinceDays != null ? `آخر تسليم من ${adminDashNum(sinceDays)} يوم` : 'لسه ما سلّمش حاجة', Number(m.since_last) > 0 && (sinceDays == null || sinceDays >= 7) ? 'bad' : '')}
            ${adminDashKpi('وصّل في الشهر', adminDashNum(w.delivered), `استلم ${adminDashNum(w.picked)} • شغل جديد ${adminDashNum(w.jobs)}`, '', adminDashDelta(w.delivered, w.prev_delivered))}
            ${adminDashKpi('متوسط التوصيل', avg != null ? adminPartyDur(Number(avg) * 60) : 'غير متاح', Number(w.open_now) > 0 ? `شغال على ${adminDashNum(w.open_now)} طلب دلوقتي` : 'مفيش شغل مفتوح', '', w.avg_hours != null && w.prev_avg_hours != null ? adminDashDelta(w.avg_hours, w.prev_avg_hours, { invert: true }) : '')}
        </div>
        <div class="text-[11px] text-base-content/50">حصّل ${adminDashMoney(m.collected_in_period)} في الشهر المختار</div>`;
    const sellers = Array.isArray(m.sellers) ? m.sellers : [];
    const sellersHtml = sellers.length ? `<div class="divide-y divide-base-200">${sellers.map((r, i) => {
        const rem = Number(r.remaining) || 0;
        return adminMoreClick('adminMoreSellerTap', i, `
            <div class="py-2">
                <div class="flex items-center justify-between gap-2 text-xs">
                    <span class="min-w-0 truncate font-semibold" dir="auto">${escapeHtmlValue(r.name)}${adminMoreChev()}</span>
                    <span class="flex-shrink-0 font-bold" style="${rem > 0 ? 'color:' + ADMIN_DASH_RED : ''}">${rem > 0 ? 'باقي ' + adminDashMoney(rem) : 'متصفّي'}</span>
                </div>
                <div class="text-[11px] text-base-content/50 mt-0.5">حصّل ${adminDashMoney(r.due)} • سلّم ${adminDashMoney(r.handed)}${Number(r.pending) > 0 ? ' • بانتظار تأكيد ' + adminDashMoney(r.pending) : ''}</div>
            </div>`);
    }).join('')}</div>` : adminDashEmpty();
    const sets = Array.isArray(m.recent_settlements) ? m.recent_settlements : [];
    const setsHtml = sets.length ? `<div class="divide-y divide-base-200">${sets.map(r => `
        <div class="py-2 flex items-center justify-between gap-2 text-xs">
            <span class="min-w-0 truncate" dir="auto">${escapeHtmlValue(r.seller)} ${r.status === 'confirmed' ? adminPartyChip('اتأكد', ADMIN_DASH_GREEN) : adminPartyChip(r.status === 'pending' ? 'بانتظار التأكيد' : r.status, '#F2994A')}</span>
            <span class="flex-shrink-0 text-end"><b>${adminDashMoney(r.amount)}</b><div class="text-[10px] text-base-content/50">${adminProdWhen(r.created_at)}</div></span>
        </div>`).join('')}</div>` : adminDashEmpty();
    const recent = Array.isArray(d.recent) ? d.recent : [];
    const recentHtml = recent.length ? `<div class="divide-y divide-base-200">${recent.map(r => `
        <div class="py-2">
            <div class="flex items-start justify-between gap-2 text-xs">
                <span class="min-w-0" dir="auto"><b>${escapeHtmlValue(r.buyer_name || '؟')}</b> ← ${escapeHtmlValue(r.seller || '؟')}</span>
                <span class="font-bold flex-shrink-0">${r.amount != null ? adminDashMoney(r.amount) : '—'}</span>
            </div>
            <div class="flex items-center justify-between text-[11px] text-base-content/50 mt-0.5">
                <span>${escapeHtmlValue((ADMIN_DASH_SOURCE_LABELS[r.t] || r.t || '') + (r.stage ? ' • ' + (ADMIN_DASH_STAGE_LABELS[r.stage] || r.stage) : '') + (r.collected ? ' • اتحصّل' : ''))}</span>
                <span>${adminProdWhen(r.at)}</span>
            </div>
        </div>`).join('')}</div>` : adminDashEmpty();
    return `
        ${adminMoreNote(d)}
        ${head}
        ${kpis}
        ${adminDashCard('حسابه مع التجار', sellersHtml, 'دوس على التاجر لتفصيله')}
        ${adminDashCard('آخر التسليمات', setsHtml, 'آخر 10')}
        ${adminDashCard('آخر شغل', recentHtml, 'آخر 10')}`;
}

// ---------- الشاشة ----------
async function renderAdminMoreScreen() {
    closeSidebar();
    const v = ADMIN_MORE.view;
    if (!v) { renderAdminDashboardScreen(); return; }
    const container = document.getElementById('appContainer');
    container.innerHTML = `
        ${getHeaderTemplate()}
        <div class="flex items-center justify-between mb-3 flex-shrink-0 flex-wrap gap-2">
            <button type="button" onclick="adminMoreBack()" class="btn btn-sm btn-ghost bg-base-200 gap-1.5">
                <svg class="w-4 h-4 transform rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>
                <span>رجوع</span>
            </button>
            <h2 class="text-sm sm:text-base font-bold text-base-content flex items-center gap-2 min-w-0">
                <span class="w-3 h-3 bg-primary rounded-full animate-pulse flex-shrink-0"></span>
                <span class="truncate" dir="auto">${escapeHtmlValue(v.title)}</span>
            </h2>
        </div>
        <div id="adminMoreBody" class="flex-1 overflow-y-auto space-y-3 p-1 pb-6"></div>
    `;
    loadDynamicMenuIntoSidebar();
    await adminMoreLoad();
}

async function adminMoreLoad() {
    const body = document.getElementById('adminMoreBody');
    const v = ADMIN_MORE.view;
    if (!body || !v) return;
    body.innerHTML = `<div class="text-center text-base-content/50 text-sm py-10"><span class="loading loading-spinner loading-sm align-middle ms-2"></span> جاري جلب التفاصيل...</div>`;
    try {
        const res = v.kind === 'rep'
            ? await supabaseClient.rpc('admin_rep_detail', { p_user_id: currentUserId, p_rep_id: v.id, p_rep_name: v.name, p_month: ADMIN_DASH.month })
            : await supabaseClient.rpc('admin_more_list', { p_user_id: currentUserId, p_kind: v.kind, p_filter: v.filter, p_month: ADMIN_DASH.month });
        if (ADMIN_MORE.view !== v || !document.getElementById('adminMoreBody')) return;
        const data = res.data, error = res.error;
        if (error) {
            body.innerHTML = `<div class="text-center text-error text-sm py-8">تعذر جلب البيانات: ${escapeHtmlValue(error.message)}<div class="text-xs text-base-content/50 mt-2">اتأكد إن سكريبت الـ SQL بتاع الخطوة 6 اتشغّل في Supabase.</div></div>`;
            return;
        }
        if (!data || data.success !== true) {
            body.innerHTML = `<div class="text-center text-error text-sm py-8">${escapeHtmlValue((data && data.message) || 'غير مسموح')}</div>`;
            return;
        }
        ADMIN_MORE.data = data;
        const renderers = { users: adminMoreUsersBody, orders: adminMoreOrdersBody, ads: adminMoreAdsBody, reps: adminMoreRepsBody, rep: adminMoreRepBody };
        body.innerHTML = (renderers[v.kind] || adminMoreUsersBody)(data);
        body.scrollTop = 0;
    } catch (err) {
        console.error('More detail error:', err);
        body.innerHTML = `<div class="text-center text-error text-sm py-8">حدث خطأ غير متوقع</div>`;
    }
}

// =====================================================================
// ربط اللوحة: بعد ما كل تبويب يترسم نخلّي الأرقام والقوايم قابلة للضغط
// =====================================================================
function adminMoreSegKeys(obj) {
    return Object.entries(obj || {}).map(function (e) { return [e[0], Number(e[1]) || 0]; })
        .filter(function (e) { return e[1] > 0; }).sort(function (a, b) { return b[1] - a[1]; })
        .map(function (e) { return e[0]; });
}

function adminMoreMark(el, handler, chevHost) {
    if (!el || el.__moreMarked) return;
    el.__moreMarked = true;
    el.style.cursor = 'pointer';
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.addEventListener('click', handler);
    el.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); handler(); }
    });
    if (chevHost) chevHost.insertAdjacentHTML('beforeend', ' <span class="text-base-content/40">‹</span>');
}

function adminMoreDecorate() {
    const body = document.getElementById('adminDashBody');
    const entry = ADMIN_DASH.cache[ADMIN_DASH.month];
    if (!body || !entry || !entry.data) return;
    const d = entry.data;
    const open = function (kind, f) { return function () { adminMoreOpen(kind, f); }; };

    // أرقام (KPI) على حسب التبويب
    const kpiMaps = {
        users: { 'إجمالي المستخدمين': ['users', 'all'], 'مستخدمين جدد': ['users', 'new'], 'دخلوا التطبيق': ['users', 'active'], 'مرات الدخول': ['users', 'active'] },
        orders: { 'طلبات الفترة': ['orders', 'all'], 'مفتوحة دلوقتي': ['orders', 'open'], 'اتوصّلت': ['orders', 'delivered'], 'ملغية': ['orders', 'cancelled'] },
        money: { 'على المناديب': ['reps', 'all'] },
        market: {}
    };
    const kmap = kpiMaps[ADMIN_DASH.tab] || {};
    body.querySelectorAll('.grid > div').forEach(function (el) {
        const lab = el.firstElementChild;
        const label = lab ? lab.textContent.replace('‹', '').trim() : '';
        const t = kmap[label];
        if (t) adminMoreMark(el, open(t[0], t[1]), lab);
    });

    const section = function (title) {
        return Array.prototype.find.call(body.querySelectorAll('section'), function (s) {
            const h = s.querySelector('h3');
            return h && h.textContent.trim() === title;
        });
    };
    const legendRows = function (sec, obj, kind, prefix) {
        if (!sec) return;
        const keys = adminMoreSegKeys(obj);
        sec.querySelectorAll('.space-y-1\\.5 > div').forEach(function (row, i) {
            if (keys[i] != null) adminMoreMark(row, open(kind, prefix + keys[i]), row.querySelector('span'));
        });
    };
    const barRows = function (sec, list, kind, prefix) {
        if (!sec || !Array.isArray(list)) return;
        sec.querySelectorAll('.space-y-2\\.5 > div').forEach(function (row, i) {
            const it = list[i];
            if (it && it.name != null) adminMoreMark(row, open(kind, prefix + it.name), row.querySelector('span'));
        });
    };

    const tab = ADMIN_DASH.tab;
    if (tab === 'users') {
        const u = d.users || {};
        legendRows(section('المستخدمون حسب الرتبة'), u.by_role, 'users', 'role:');
        barRows(section('الأجهزة'), u.devices, 'users', 'device:');
        barRows(section('أكتر المحافظات'), u.by_city, 'users', 'city:');
    } else if (tab === 'orders') {
        const o = d.orders || {};
        legendRows(section('حالة الطلبات'), o.by_status, 'orders', 'status:');
        legendRows(section('مراحل الشحن'), o.by_stage, 'orders', 'stage:');
        legendRows(section('طريقة الشحن'), o.ship_mode, 'orders', 'ship:');
        legendRows(section('طريقة التحصيل'), o.collect_mode, 'orders', 'collect:');
    } else if (tab === 'money') {
        const sec = section('حسابات المناديب');
        const reps = (d.money && Array.isArray(d.money.reps)) ? d.money.reps : [];
        if (sec) {
            sec.querySelectorAll('tbody tr').forEach(function (tr, i) {
                const r = reps[i];
                if (r) adminMoreMark(tr, function () { adminMoreOpenRep(null, r.name); }, tr.firstElementChild);
            });
        }
    } else if (tab === 'market') {
        const sec = section('الإعلانات');
        if (sec) {
            legendRows(sec, (d.market || {}).ads_by_status, 'ads', 'status:');
            const live = sec.querySelector('.mb-3');
            if (live) adminMoreMark(live, open('ads', 'live'), live);
        }
    }

    if (!body.querySelector('#adminMoreHint')) {
        body.insertAdjacentHTML('afterbegin', '<div id="adminMoreHint" class="text-[11px] text-base-content/50">دوس على أي رقم أو قايمة فيها علامة ‹ لتفصيلها</div>');
    }
}

// لفّ دوال اللوحة من غير تعديل ملفاتها
(function () {
    if (window.__adminMoreWrapped) return;
    window.__adminMoreWrapped = true;

    const origPaint = window.adminDashPaint;
    if (typeof origPaint === 'function') {
        window.adminDashPaint = function () {
            ADMIN_MORE.partyBack = null;
            const r = origPaint.apply(this, arguments);
            try { adminMoreDecorate(); } catch (e) { console.warn('admin more decorate:', e); }
            return r;
        };
    }

    // الرجوع من شاشة تاجر/مشتري اتفتحت من الخطوة 6 يرجّعنا لنفس الشاشة
    const origPartyBack = window.adminPartyBack;
    if (typeof origPartyBack === 'function') {
        window.adminPartyBack = function () {
            if (ADMIN_MORE.partyBack && ADMIN_PARTY.stack.length === 0) {
                const f = ADMIN_MORE.partyBack;
                ADMIN_MORE.partyBack = null;
                f();
                return;
            }
            return origPartyBack.apply(this, arguments);
        };
    }

    // فتح تاجر/مشتري من اللوحة مباشرة: ننسى أي رجوع قديم
    const origFromList = window.adminPartyOpenFromList;
    if (typeof origFromList === 'function') {
        window.adminPartyOpenFromList = function () {
            ADMIN_MORE.partyBack = null;
            return origFromList.apply(this, arguments);
        };
    }
})();
