// ================= سجل التصفح (للأدمن): جلسات المستخدمين ورحلة كل جلسة =================
// بيقرا من دوال track_admin_* اللي اتعملت في الخطوة 2. الأدمن بس.
(function () {
    'use strict';
    var S = { days: 7, rows: [], stats: null, open: null, q: '' };
    var esc = function (x) { return escapeHtmlValue(String(x == null ? '' : x)); };
    var num = function (n) { return Number(n || 0).toLocaleString('en-US'); };

    var EV = {
        session_start: ['🟢', 'دخل التطبيق'], session_end: ['⏹', 'خرج / سابها'], screen: ['📱', 'فتح شاشة'],
        search: ['🔍', 'بحث'], price_view: ['💰', 'شاف أسعار'], cart_add: ['🛒', 'أضاف للسلة'],
        order_create: ['📦', 'أرسل طلب شراء'], checkout: ['✅', 'أرسل السلة'], contact_click: ['📞', 'تواصل'],
        login: ['🔑', 'سجّل دخول'], logout: ['🚪', 'سجّل خروج'], shortage_add: ['📝', 'أضاف نواقص'], shortage_send: ['📤', 'أرسل نواقص']
    };

    function dur(s) {
        s = Number(s) || 0;
        if (s < 60) return s + ' ث';
        var m = Math.round(s / 60);
        return m < 60 ? m + ' د' : Math.floor(m / 60) + ' س ' + (m % 60) + ' د';
    }
    function when(t) { try { return new Date(t).toLocaleString('ar-EG', { dateStyle: 'short', timeStyle: 'short' }); } catch (e) { return ''; } }
    function clock(t) { try { return new Date(t).toLocaleTimeString('ar-EG', { hour: '2-digit', minute: '2-digit', second: '2-digit' }); } catch (e) { return ''; } }
    function item(e) { return [e.brand, e.model, e.part].filter(Boolean).join(' • '); }

    function line(e) {
        var m = EV[e.event] || ['•', e.event];
        var d = '';
        if (e.event === 'screen') d = e.screen + (item(e) ? ' — ' + item(e) : '');
        else if (e.event === 'search') d = '«' + (e.query || '') + '»' + (e.n === 0 ? ' — بدون نتيجة ⚠️' : (e.n != null ? ' — ' + e.n + ' نتيجة' : '')) + (e.meta && e.meta.near ? ' (نتائج تقريبية)' : '');
        else if (e.event === 'price_view') d = item(e) + (e.n === 0 ? ' — مفيش تاجر بيبيعها ⚠️' : ' — ' + e.n + ' تاجر');
        else if (e.event === 'cart_add' || e.event === 'order_create') d = item(e) + (e.qty ? ' × ' + e.qty : '') + (e.seller_name ? ' من ' + e.seller_name : '') + (e.meta && e.meta.info ? ' — ' + e.meta.info : '');
        else if (e.event === 'contact_click') d = (e.meta && e.meta.kind === 'whatsapp' ? 'واتساب' : 'اتصال') + (e.meta && e.meta.phone ? ' ' + e.meta.phone : '') + (item(e) ? ' — ' + item(e) : '');
        else if (e.event === 'checkout') d = e.meta && e.meta.all ? 'كل السلة' : (e.seller_name || '');
        else if (e.event === 'shortage_add') d = item(e) + (e.qty ? ' × ' + e.qty : '');
        else if (e.event === 'shortage_send') d = e.seller_name || '';
        return '<div class="flex gap-2 py-1.5 border-b border-base-200 last:border-0 text-xs">'
            + '<span class="w-5 text-center flex-shrink-0">' + m[0] + '</span>'
            + '<div class="flex-1 min-w-0"><b>' + m[1] + '</b> <span class="text-base-content/70" dir="auto">' + esc(d) + '</span></div>'
            + '<span class="text-base-content/40 flex-shrink-0" dir="ltr">' + clock(e.at) + '</span></div>';
    }

    function sessionCard(s) {
        var on = S.open === s.id;
        return '<div class="bg-base-100 border border-base-300 rounded-2xl p-3 mb-2">'
            + '<button type="button" class="w-full text-right" onclick="browseLogToggle(\'' + esc(s.id) + '\')">'
            + '<div class="flex items-center justify-between gap-2"><b class="text-sm" dir="auto">' + esc(s.name) + '</b>'
            + '<span class="badge badge-sm badge-outline">' + esc(s.role) + (s.is_staff ? ' • موظف' : '') + '</span></div>'
            + '<div class="text-xs text-base-content/60 mt-1">' + when(s.started_at) + ' • ' + dur(s.seconds) + ' • ' + esc(s.device || '') + '</div>'
            + '<div class="text-xs mt-1">' + num(s.screens_count) + ' شاشة • ' + num(s.searches_count) + ' بحث • ' + num(s.events_count) + ' حدث'
            + (s.exit_screen ? ' • آخر شاشة: <span dir="auto">' + esc(s.exit_screen) + '</span>' : '') + '</div></button>'
            + (on ? '<div id="browseLogJourney" class="mt-2 pt-2 border-t border-base-300"><div class="text-center text-xs py-3"><span class="loading loading-spinner loading-sm"></span></div></div>' : '')
            + '</div>';
    }

    function paintTop() {
        var box = document.getElementById('browseLogTop');
        if (!box) return;
        var st = S.stats, ev = (st && st.events) || {};
        var kpi = function (t, v) { return '<div class="bg-base-200 rounded-xl p-2 text-center"><div class="text-base font-bold">' + v + '</div><div class="text-[11px] text-base-content/60">' + t + '</div></div>'; };
        var days = [[1, 'اليوم'], [7, '7 أيام'], [30, '30 يوم']].map(function (d) {
            return '<button type="button" onclick="browseLogDays(' + d[0] + ')" class="btn btn-xs ' + (S.days === d[0] ? 'btn-primary' : 'btn-ghost bg-base-200') + '">' + d[1] + '</button>';
        }).join('');
        var empty = st && st.empty_searches && st.empty_searches.length
            ? '<div class="mt-2 text-xs"><b>بحث بدون نتيجة:</b> ' + st.empty_searches.map(function (x) { return '<span class="badge badge-sm badge-warning badge-outline m-0.5" dir="auto">' + esc(x.q) + ' (' + x.c + ')</span>'; }).join('') + '</div>' : '';
        box.innerHTML = '<div class="flex gap-1 mb-2">' + days + '</div>'
            + (st ? '<div class="grid grid-cols-3 gap-2">'
                + kpi('جلسات', num(st.sessions)) + kpi('مستخدمين', num(st.users)) + kpi('زوّار', num(st.visitors))
                + kpi('متوسط المدة', dur(st.avg_seconds)) + kpi('بحث', num(ev.search)) + kpi('أضاف للسلة', num(ev.cart_add))
                + kpi('طلبات', num(ev.order_create)) + kpi('اتصال/واتساب', num(ev.contact_click)) + kpi('شاف أسعار', num(ev.price_view)) + '</div>' + empty : '')
            + '<input type="search" id="browseLogQ" value="' + esc(S.q) + '" oninput="browseLogSearch(this.value)" placeholder="ابحث بالاسم أو الدور" class="input input-bordered input-sm w-full mt-3">';
    }
    function paintList() {
        var box = document.getElementById('browseLogList');
        if (!box) return;
        var q = S.q.trim().toLowerCase();
        var rows = S.rows.filter(function (s) { return !q || (String(s.name) + ' ' + s.role).toLowerCase().indexOf(q) !== -1; });
        box.innerHTML = rows.length ? rows.map(sessionCard).join('')
            : '<div class="text-center text-base-content/50 text-sm py-10">مفيش جلسات في الفترة دي. التسجيل بيبدأ من أول ما المستخدمين يفتحوا النسخة الجديدة.</div>';
        if (S.open) loadJourney(S.open);
    }

    async function loadJourney(id) {
        var box = document.getElementById('browseLogJourney');
        if (!box) return;
        try {
            var r = await supabaseClient.rpc('track_admin_session_events', { p_user_id: currentUserId, p_session: id });
            box = document.getElementById('browseLogJourney');
            if (!box || S.open !== id) return;
            var d = r.data;
            if (typeof d === 'string') { try { d = JSON.parse(d); } catch (e) {} }
            if (r.error || !d || !d.success) { box.innerHTML = '<div class="text-error text-xs text-center py-3">تعذر جلب الرحلة</div>'; return; }
            box.innerHTML = d.events.length ? d.events.map(line).join('') : '<div class="text-xs text-center py-3 text-base-content/50">مفيش أحداث</div>';
        } catch (e) { if (box) box.innerHTML = '<div class="text-error text-xs text-center py-3">حدث خطأ</div>'; }
    }

    async function load() {
        var list = document.getElementById('browseLogList');
        if (!list) return;
        list.innerHTML = '<div class="text-center text-base-content/50 text-sm py-10"><span class="loading loading-spinner loading-sm align-middle ms-2"></span> جاري الجلب...</div>';
        var days = S.days;
        try {
            var res = await Promise.all([
                supabaseClient.rpc('track_admin_sessions', { p_user_id: currentUserId, p_days: days, p_limit: 150 }),
                supabaseClient.rpc('track_admin_stats', { p_user_id: currentUserId, p_days: days })
            ]);
            if (days !== S.days || !document.getElementById('browseLogList')) return;
            var a = res[0], b = res[1], da = a.data, db = b.data;
            if (typeof da === 'string') { try { da = JSON.parse(da); } catch (e) {} }
            if (typeof db === 'string') { try { db = JSON.parse(db); } catch (e) {} }
            if (a.error || !da || !da.success) {
                list.innerHTML = '<div class="text-center text-error text-sm py-8">' + esc((a.error && a.error.message) || (da && da.message) || 'غير مسموح')
                    + '<div class="text-xs text-base-content/50 mt-2">اتأكد إن سكريبت الخطوة 2 اتشغّل في Supabase.</div></div>';
                return;
            }
            S.rows = da.sessions || [];
            S.stats = (db && db.success) ? db : null;
            paintTop();
            paintList();
        } catch (e) {
            console.error('browse log', e);
            list.innerHTML = '<div class="text-center text-error text-sm py-8">حدث خطأ غير متوقع</div>';
        }
    }


    // لو بند «سجل التصفح» مش موجود في قائمة مركز البيانات (القائمة جاية من قاعدة البيانات)، نضيفه للأدمن من هنا
    function ensureMenuItem() {
        try {
            var box = document.getElementById('dataCenterContainer');
            if (!box || box.querySelector('[data-browse-log]')) return;
            if (['أدمن', 'مدير'].indexOf(String(currentUserRole || '').trim()) === -1) return;
            var has = Array.prototype.some.call(box.children, function (c) { return (c.textContent || '').trim() === 'سجل التصفح'; });
            if (has) return;
            if (!box.children.length || box.querySelector('.loading')) return;
            var d = document.createElement('div');
            d.setAttribute('data-browse-log', '1');
            d.onclick = function () { renderBrowseLogScreen(); };
            d.className = 'w-full bg-base-200 border border-base-300 p-4 rounded-2xl shadow-sm flex items-center justify-between cursor-pointer text-sm';
            d.innerHTML = '<span class="font-bold text-base-content">سجل التصفح</span><svg class="w-5 h-5 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>';
            box.appendChild(d);
        } catch (e) {}
    }
    window.addEventListener('load', function () {
        var f = window.fetchAndDisplayDataCenterMenu;
        if (typeof f !== 'function' || f.__bl) return;
        window.fetchAndDisplayDataCenterMenu = async function () {
            var r = await f.apply(this, arguments);
            ensureMenuItem();
            return r;
        };
        window.fetchAndDisplayDataCenterMenu.__bl = true;
    });

    window.renderBrowseLogScreen = function () {
        closeSidebar();
        S.open = null; S.q = ''; S.rows = []; S.stats = null;
        document.getElementById('appContainer').innerHTML = getHeaderTemplate()
            + '<div class="flex items-center justify-between mb-3 flex-shrink-0 flex-wrap gap-2">'
            + '<div class="flex items-center gap-2">'
            + '<button type="button" onclick="renderDataCenterScreen()" class="btn btn-sm btn-ghost bg-base-200 gap-1.5"><svg class="w-4 h-4 transform rotate-180" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg><span>رجوع</span></button>'
            + '<button type="button" onclick="browseLogReload()" class="btn btn-sm btn-outline btn-primary">تحديث</button></div>'
            + '<h2 class="text-sm sm:text-base font-bold flex items-center gap-2"><span class="w-3 h-3 bg-primary rounded-full animate-pulse"></span>سجل التصفح</h2></div>'
            + '<div id="browseLogTop" class="flex-shrink-0"></div><div id="browseLogList" class="flex-1 overflow-y-auto p-1 pb-6 mt-3"></div>';
        if (typeof loadDynamicMenuIntoSidebar === 'function') loadDynamicMenuIntoSidebar();
        paintTop();
        load();
    };
    window.browseLogReload = load;
    window.browseLogDays = function (n) { if (S.days === n) return; S.days = n; S.open = null; paintTop(); load(); };
    window.browseLogSearch = function (v) { S.q = v; paintList(); };
    window.browseLogToggle = function (id) { S.open = (S.open === id) ? null : id; paintList(); };
})();
