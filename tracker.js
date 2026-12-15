// ================= تتبع رحلة المستخدم (الخطوة 2) =================
// بيسجّل: بداية/نهاية الجلسة، الشاشات، البحث (حتى اللي مالقاش نتيجة)، مشاهدة أسعار قطعة وموديل،
// الإضافة للسلة، الطلب، الاتصال والواتساب. كله بيتجمّع ويتبعت دفعات لدالة track_batch.
// مبيعدّلش في أي ملف تاني: بيلفّ supabaseClient.rpc ودوال العرض الموجودة (نفس أسلوب staff.js).
// لو حصل أي خطأ جوّاه بيتجاهله، والتطبيق يكمل عادي.
(function () {
    'use strict';
    if (window.__tracker) return;

    var FLUSH_MS = 10000, IDLE_MS = 30 * 60 * 1000, MAX_QUEUE = 300, MAX_BATCH = 50;
    var queue = [], sid = null, lastScreenKey = '', hint = '', sending = false, curDeep = 0;
    var origRpc = null;

    // ---------- تخزين خفيف (لو مش متاح نشتغل من الذاكرة) ----------
    function lsGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
    function lsSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
    function uuid() {
        if (window.crypto && crypto.randomUUID) return crypto.randomUUID();
        return 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, function (c) {
            var r = Math.random() * 16 | 0; return (c === 'x' ? r : (r & 3 | 8)).toString(16);
        });
    }

    // ---------- الجلسة: بتتجدد لو عدّى 30 دقيقة من غير نشاط ----------
    var isNew = false;
    function session() {
        var now = Date.now(), last = Number(lsGet('trk_last') || 0);
        if (!sid) sid = lsGet('trk_sid');
        if (!sid || !last || now - last > IDLE_MS) { sid = uuid(); lsSet('trk_sid', sid); isNew = true; }
        lsSet('trk_last', String(now));
        return sid;
    }
    function resetSession() { sid = null; lsSet('trk_sid', ''); lsSet('trk_last', '0'); lastScreenKey = ''; }

    // حساب الأدمن/المدير مبيتسجّلش له أي تتبع (بيجرّب التطبيق ومش مستخدم حقيقي)
    function isAdmin() {
        try { return typeof currentUserRole !== 'undefined' && ['أدمن', 'مدير'].indexOf(String(currentUserRole || '').trim()) !== -1; }
        catch (e) { return false; }
    }

    // ---------- التسجيل في الطابور ----------
    function add(ev) {
        try {
            if (isAdmin()) { queue.length = 0; return; }
            session();
            if (isNew) {
                isNew = false;
                queue.push({ e: 'session_start', t: Date.now(), screen: curScreen(), meta: { ref: (document.referrer || '').slice(0, 80) } });
            }
            ev.t = Date.now();
            queue.push(ev);
            if (queue.length > MAX_QUEUE) queue.splice(0, queue.length - MAX_QUEUE);
            if (queue.length >= 20) flush();
        } catch (e) {}
    }
    function curScreen() { return lastScreenKey ? lastScreenKey.split('|')[0] : ''; }

    function device() {
        var ua = navigator.userAgent || '';
        var os = /Android/i.test(ua) ? 'Android' : /iPhone|iPad|iPod/i.test(ua) ? 'iOS' : /Windows/i.test(ua) ? 'Windows' : /Mac/i.test(ua) ? 'Mac' : 'Other';
        var app = (window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) ? 'APK' : 'Web';
        return app + ' / ' + os + ' / ' + (window.screen ? window.screen.width : '?');
    }

    // ---------- الإرسال ----------
    function takeBatch() { return queue.splice(0, MAX_BATCH); }
    function payload(batch) {
        return {
            p_session: sid, p_user: (typeof currentUserId !== 'undefined' && currentUserId) ? currentUserId : null,
            p_staff: !!window.currentStaff, p_device: device(), p_events: batch
        };
    }
    function flush() {
        if (isAdmin()) { queue = []; return; }
        if (sending || !queue.length || !origRpc) return;
        session();
        var batch = takeBatch();
        sending = true;
        var p;
        try { p = Promise.resolve(origRpc('track_batch', payload(batch))); } catch (e) { p = Promise.reject(e); }
        p.then(function (r) {
            sending = false;
            if (!r || r.error || !r.data || r.data.ok === false) queue = batch.concat(queue).slice(-MAX_QUEUE);
            else if (queue.length) setTimeout(flush, 50);
        }).catch(function () { sending = false; queue = batch.concat(queue).slice(-MAX_QUEUE); });
    }
    // عند قفل الصفحة: fetch بـ keepalive عشان يكمل بعد ما الصفحة تتقفل
    function flushOnExit() {
        try {
            if (isAdmin()) { queue = []; return; }
            add({ e: 'session_end', screen: curScreen() });
            if (!queue.length) return;
            var batch = takeBatch();
            fetch(SUPABASE_URL + '/rest/v1/rpc/track_batch', {
                method: 'POST', keepalive: true,
                headers: { 'Content-Type': 'application/json', apikey: SUPABASE_KEY, Authorization: 'Bearer ' + SUPABASE_KEY },
                body: JSON.stringify(payload(batch))
            }).then(function (res) { if (!res || !res.ok) queue = batch.concat(queue).slice(-MAX_QUEUE); })
              .catch(function () { queue = batch.concat(queue).slice(-MAX_QUEUE); });
        } catch (e) {}
    }
    setInterval(flush, FLUSH_MS);
    document.addEventListener('visibilitychange', function () { if (document.hidden) flushOnExit(); else session(); });
    window.addEventListener('pagehide', flushOnExit);

    // ---------- أرقام وكلام نضيف ----------
    function parse(d) { if (typeof d === 'string') { try { return JSON.parse(d); } catch (e) { return null; } } return d; }
    function digits(v) {
        var d = String(v || '').replace(/\D/g, '');
        if (d.indexOf('00') === 0) d = d.slice(2);
        if (d.indexOf('20') === 0 && d.length === 12) d = '0' + d.slice(2);   // 2010… ← 010…
        return d.slice(0, 15);
    }
    function ctx() {
        return {
            brand: (typeof selectedBrand !== 'undefined' && selectedBrand) || '',
            model: (typeof selectedModel !== 'undefined' && selectedModel) || '',
            part: (typeof selectedPart !== 'undefined' && selectedPart) || ''
        };
    }

    // ---------- الشاشات ----------
    var HINTS = {
        renderMainDashboard: 'الرئيسية', renderBrandsScreen: 'الماركات', renderModelsScreen: 'الموديلات',
        renderPartsScreenAfterModel: 'قطع الموديل', renderPartDetailsFinal: 'تفاصيل القطعة', renderBuyPartScreen: 'أسعار التجار',
        renderMenuScreen: 'القائمة', renderAccountScreen: 'حسابي', renderFlowPartsScreen: 'الأقسام',
        renderLoginScreen: 'تسجيل الدخول'
    };
    var DEEP = { renderBrandsScreen: 0, renderModelsScreen: 1, renderPartsScreenAfterModel: 2, renderPartDetailsFinal: 3, renderBuyPartScreen: 3 };
    var deep = 0, hintAt = 0;
    function wrapScreens() {
        Object.keys(HINTS).forEach(function (n) {
            var f = window[n];
            if (typeof f !== 'function' || f.__trk) return;
            var w = function () { hint = HINTS[n]; deep = DEEP[n] || 0; hintAt = Date.now(); return f.apply(this, arguments); };
            w.__trk = true;
            window[n] = w;
        });
    }
    function readScreen() {
        var host = document.getElementById('appContainer');
        if (!host || !host.children.length) return;     // الشاشة لسه فاضية
        var fresh = Date.now() - hintAt < 2500;          // الدالة اللي رسمت الشاشة دي لسه قريبة
        var h = fresh ? hint : '', dp = fresh ? deep : 0;
        var name = '';
        if (host.querySelector('#partitionsContainer')) name = 'الرئيسية';
        else if (host.querySelector('.auth-screen')) name = 'تسجيل الدخول';
        else if (h) name = h;
        else {
            var t = host.querySelector('.s3-title, h2');
            name = (t && t.textContent || '').replace(/\s+/g, ' ').trim().slice(0, 60);
            if (name.length < 2) name = 'شاشة';
        }
        var g = ctx();
        var brand = dp >= 1 ? g.brand : '', model = dp >= 2 ? g.model : '', part = dp >= 3 ? g.part : '';
        var key = name + '|' + brand + '|' + model + '|' + part;
        if (key === lastScreenKey) return;
        lastScreenKey = key;
        curDeep = dp;
        add({ e: 'screen', screen: name, brand: brand, model: model, part: part });
    }
    var scrTimer = null;
    function watchScreens() {
        var host = document.getElementById('appContainer');
        if (!host) return false;
        new MutationObserver(function () { clearTimeout(scrTimer); scrTimer = setTimeout(readScreen, 350); })
            .observe(host, { childList: true });
        readScreen();
        return true;
    }

    // ---------- البحث ----------
    function wrapSearch() {
        var f = window.s3SearchInput;
        if (typeof f !== 'function' || f.__trk) return;
        var timer = null, lastQ = '';
        var w = function (q) {
            try {
                clearTimeout(timer);
                var s = String(q || '').trim();
                if (s.length >= 2) {
                    timer = setTimeout(function () {
                        if (s === lastQ) return;
                        lastQ = s;
                        var box = document.getElementById('s3SearchResults');
                        var n = box ? box.querySelectorAll('button').length : 0;
                        var near = !!(box && /مفيش تطابق تام/.test(box.textContent || ''));
                        add({ e: 'search', q: s, n: n, meta: near ? { near: true } : null });
                    }, 1600);
                }
            } catch (e) {}
            return f.apply(this, arguments);
        };
        w.__trk = true;
        window.s3SearchInput = w;
    }

    // ---------- الاتصال والواتساب ----------
    document.addEventListener('click', function (ev) {
        try {
            var a = ev.target && ev.target.closest && ev.target.closest('a[href^="tel:"], a[href*="wa.me"], a[href*="api.whatsapp.com"]');
            if (!a) return;
            var href = a.getAttribute('href') || '';
            var tel = href.indexOf('tel:') === 0;
            var num = tel ? href.slice(4) : ((href.match(/wa\.me\/(\d+)/) || href.match(/phone=(\d+)/) || [])[1] || '');
            var c = ctx();
            add({ e: 'contact_click', screen: curScreen(), brand: curDeep >= 1 ? c.brand : '', model: curDeep >= 2 ? c.model : '', part: curDeep >= 3 ? c.part : '',
                  meta: { kind: tel ? 'call' : 'whatsapp', phone: digits(num) } });
        } catch (e) {}
    }, true);

    // ---------- الأحداث من استدعاءات قاعدة البيانات ----------
    function ok(r) { return r && !r.error && !(r.data && r.data.success === false); }
    function onRpc(fn, args, r) {
        args = args || {};
        var d = r && parse(r.data);
        switch (fn) {
            case 'get_spare_part_prices_for_buyers':
            case 'get_spare_part_prices_for_group': {
                if (!r || r.error) return;
                var sellers = (d && Array.isArray(d.sellers)) ? d.sellers : [];
                add({ e: 'price_view', screen: curScreen(), brand: args.p_brand, part: args.p_part,
                      model: args.p_model_name || args.p_group, n: sellers.length,
                      meta: { group: fn === 'get_spare_part_prices_for_group', sellers: sellers.slice(0, 20).map(function (s) { return s.seller_id; }) } });
                return;
            }
            case 'cart_add':
                if (!ok(r)) return;
                add({ e: 'cart_add', screen: curScreen(), seller: args.p_seller_id, brand: args.p_brand, model: args.p_model_name, part: args.p_part,
                      qty: args.p_qty, meta: { type: args.p_price_type, info: String(args.p_price_info || '').slice(0, 120) } });
                return;
            case 'create_purchase_request':
                if (!ok(r)) return;
                add({ e: 'order_create', screen: curScreen(), seller: args.p_seller_id, brand: args.p_brand, model: args.p_model_name, part: args.p_part,
                      qty: args.p_qty, meta: { type: args.p_price_type, info: String(args.p_price_info || '').slice(0, 120), id: d && d.id } });
                return;
            case 'cart_checkout':
            case 'cart_checkout_all':
                if (!ok(r)) return;
                add({ e: 'checkout', screen: curScreen(), seller: args.p_seller_id, meta: { all: fn === 'cart_checkout_all' } });
                return;
            case 'add_shortage_item':
                if (!ok(r)) return;
                add({ e: 'shortage_add', screen: curScreen(), brand: args.p_brand, model: args.p_model, part: args.p_part, qty: args.p_qty });
                return;
            case 'send_shortage_order':
                if (!ok(r)) return;
                add({ e: 'shortage_send', screen: curScreen(), seller: args.p_to_id });
                return;
            case 'login':
                if (r && !r.error && d && d.id) add({ e: 'login', meta: { staff: false } });
                return;
            case 'staff_login':
                if (r && !r.error && d && d.success !== false) add({ e: 'login', meta: { staff: true } });
                return;
        }
    }
    var WATCH = { get_spare_part_prices_for_buyers: 1, get_spare_part_prices_for_group: 1, cart_add: 1, create_purchase_request: 1,
                  cart_checkout: 1, cart_checkout_all: 1, add_shortage_item: 1, send_shortage_order: 1, login: 1, staff_login: 1 };
    function wrapRpc() {
        if (typeof supabaseClient === 'undefined' || supabaseClient.__trk) return;
        origRpc = supabaseClient.rpc.bind(supabaseClient);
        var inner = origRpc;
        supabaseClient.rpc = function (fn, args, opts) {
            var p = inner(fn, args, opts);
            if (!WATCH[fn]) return p;
            if (fn === 'login' || fn === 'staff_login') { try { flush(); } catch (e) {} }   // أحداث الزائر تتبعت قبل الدخول
            return Promise.resolve(p).then(function (r) { try { onRpc(fn, args, r); } catch (e) {} return r; });
        };
        supabaseClient.__trk = true;
    }

    // ---------- الخروج ----------
    function wrapLogout() {
        var f = window.logoutUser;
        if (typeof f !== 'function' || f.__trk) return;
        window.logoutUser = function () {
            try { add({ e: 'logout', screen: curScreen() }); flushOnExit(); resetSession(); } catch (e) {}
            return f.apply(this, arguments);
        };
        window.logoutUser.__trk = true;
    }

    function init() {
        wrapRpc();
        wrapScreens();
        wrapSearch();
        wrapLogout();
        if (!watchScreens()) setTimeout(watchScreens, 500);
    }
    window.__tracker = { flush: flush, queue: function () { return queue.slice(); }, session: session };
    // نستنى تحميل كل السكريبتات (التغليف لازم يتم بعد ما الدوال تتعرّف)
    init();                                                       // كل السكريبتات اللي قبله اتحمّلت خلاص
    window.addEventListener('load', function () { setTimeout(init, 0); });   // وبعد التحميل للدوال اللي بتتعرّف متأخر
})();
