// ================= مركز الإشعارات: جرس + قايمة (3S) =================
// ملف مستقل، بيعتمد على: supabaseClient و currentUserId (من config.js)
(function () {
    'use strict';
    var parse = function (d) { if (typeof d === 'string') { try { return JSON.parse(d); } catch (e) { return null; } } return d; };
    var esc = function (x) {
        return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    };
    var me = function () { try { return (typeof currentUserId !== 'undefined' && currentUserId) ? currentUserId : null; } catch (e) { return null; } };
    var when = function (t) {
        try { return t ? new Date(t).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' }) : ''; } catch (e) { return ''; }
    };
    var ICONS = {
        new_order: '🛒', confirmed: '✅', rejected: '❌', cancelled: '🚫', rep_job: '🚚', rep_accepted: '🚚',
        picked_up: '📦', delivered: '✅', collected: '💰', received: '✅', shipped_by_seller: '🚚',
        confirm_receipt: '📬', rep_changed: '🔄', rep_removed: '🔄',
        payment_request: '💳', payment_confirmed: '✅', payment_rejected: '❌',
        pay_change: '🔄', pay_change_approved: '✅', pay_change_rejected: '❌',
        return_request: '↩️', return_confirmed: '↩️', return_rejected: '❌',
        settlement: '💰', settlement_confirm: '✅', settlement_reject: '❌', not_delivered: '⚠️'
    };
    var BELL = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M18 8a6 6 0 10-12 0c0 7-3 9-3 9h18s-3-2-3-9"/><path d="M13.7 21a2 2 0 01-3.4 0"/></svg>';

    var count = 0, lastUnread = null, lastUser = null;

    var st = document.createElement('style');
    st.textContent =
        '.s3-nbell{position:absolute;right:0;top:50%;transform:translateY(-50%);width:38px;height:38px;border-radius:12px;border:1px solid var(--s3-line,rgba(255,255,255,.14));background:var(--s3-card,#161616);color:var(--s3-ink,#f2f2f2);display:grid;place-items:center;cursor:pointer}'
        + '.s3-nbell b{position:absolute;top:-6px;left:-6px;min-width:18px;height:18px;padding:0 5px;border-radius:9px;background:#D93025;color:#fff;font-size:.65rem;display:grid;place-items:center}'
        + '.s3-nbell b[hidden]{display:none}'
        + '.s3-nov{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center}'
        + '.s3-nsheet{width:100%;max-width:560px;max-height:82vh;display:flex;flex-direction:column;background:var(--s3-card,#161616);color:var(--s3-ink,#f2f2f2);border-radius:20px 20px 0 0;padding-bottom:env(safe-area-inset-bottom,0px);direction:rtl}'
        + '.s3-nh{display:flex;align-items:center;justify-content:space-between;padding:14px 16px;border-bottom:1px solid var(--s3-line,rgba(255,255,255,.12));font-size:1rem}'
        + '.s3-nh span{display:flex;gap:8px;align-items:center}'
        + '.s3-nlink,.s3-nx{border:1px solid var(--s3-line,rgba(255,255,255,.14));background:transparent;color:inherit;border-radius:10px;padding:5px 10px;font-size:.8rem;cursor:pointer}'
        + '.s3-nbody{overflow:auto;padding:8px 12px 14px}'
        + '.s3-nempty{padding:28px 8px;text-align:center;color:var(--s3-sub,#9a9a9a);font-size:.9rem}'
        + '.s3-ni{display:flex;gap:10px;padding:11px 10px;margin:6px 0;border-radius:14px;border:1px solid var(--s3-line,rgba(255,255,255,.1));cursor:pointer}'
        + '.s3-ni .s3-go{flex:none;align-self:center;color:var(--s3-sub,#8a8a8a);font-size:1.1rem;font-style:normal}'
        + '@keyframes s3flash{0%,100%{box-shadow:0 0 0 0 rgba(34,165,89,0)}50%{box-shadow:0 0 0 6px rgba(34,165,89,.35)}}'
        + '.s3-flash{animation:s3flash 1s ease 3;outline:2px solid #22A559;outline-offset:2px;border-radius:14px}'
        + '.s3-ni.new{border-right:3px solid #22A559;background:rgba(34,165,89,.08)}'
        + '.s3-ni i{font-style:normal;font-size:1.25rem;line-height:1.4}'
        + '.s3-ni div{flex:1;min-width:0}'
        + '.s3-ni b{display:block;font-size:.9rem}'
        + '.s3-ni p{margin:2px 0 0;font-size:.82rem;line-height:1.6;color:var(--s3-sub,#a8a8a8);word-break:break-word}'
        + '.s3-ni small{display:block;margin-top:3px;font-size:.7rem;color:var(--s3-sub,#8a8a8a)}'
        + '.s3-ntoast{position:fixed;top:calc(env(safe-area-inset-top,0px) + 10px);left:50%;transform:translateX(-50%);z-index:100000;max-width:92vw;min-width:240px;display:flex;gap:10px;align-items:flex-start;padding:11px 14px;border-radius:14px;background:#0B0B0B;color:#fff;border:1px solid rgba(255,255,255,.18);box-shadow:0 12px 28px -12px rgba(0,0,0,.8);direction:rtl;cursor:pointer}'
        + '.s3-ntoast b{display:block;font-size:.85rem}.s3-ntoast p{margin:2px 0 0;font-size:.78rem;color:#cfcfcf}';
    document.head.appendChild(st);

    function paintBadge() {
        document.querySelectorAll('.s3-nbell b').forEach(function (b) {
            b.textContent = count > 99 ? '99+' : String(count);
            b.hidden = !count;
        });
    }

    function ensureBell() {
        var nav = document.querySelector('#appContainer .app-topbar .navbar');
        if (!nav) return;
        var ex = nav.querySelector('.s3-nbell');
        if (!me()) { if (ex) ex.remove(); return; }
        if (ex) return;
        var b = document.createElement('button');
        b.type = 'button';
        b.className = 's3-nbell';
        b.setAttribute('aria-label', 'الإشعارات');
        b.onclick = openList;
        b.innerHTML = BELL + '<b hidden></b>';
        nav.appendChild(b);
        paintBadge();
        refresh();
    }
    var host = document.getElementById('appContainer');
    if (host) new MutationObserver(ensureBell).observe(host, { childList: true });
    setTimeout(ensureBell, 800);

    function closeAll() {
        document.querySelectorAll('.s3-nov').forEach(function (n) { n.remove(); });
    }

    var lastList = [];
    function row(n, i) {
        return '<div class="s3-ni' + (n.is_read ? '' : ' new') + '" data-i="' + i + '"><i>' + (ICONS[n.kind] || '🔔') + '</i><div>'
            + '<b dir="auto">' + esc(n.title) + '</b>'
            + (n.body ? '<p dir="auto">' + esc(n.body) + '</p>' : '')
            + '<small>' + esc(when(n.created_at)) + '</small></div><em class="s3-go">‹</em></div>';
    }

    // ===== الانتقال للصفحة المرتبطة بالإشعار (لكل الرتب) =====
    var roleName = function () { try { return String(currentUserRole || ''); } catch (e) { return ''; } };
    var isRepRole = function () { return roleName() === 'مندوب'; };
    var isAdminRole = function () { var r = roleName(); return r === 'مدير' || r === 'أدمن'; };
    function waitFor(sel, ms) {
        return new Promise(function (res) {
            var t0 = Date.now();
            (function tick() {
                var el = document.querySelector(sel);
                if (el) return res(el);
                if (Date.now() - t0 > (ms || 3000)) return res(null);
                setTimeout(tick, 120);
            })();
        });
    }
    function flash(el) {
        if (!el) return;
        var t = (el.closest && el.closest('.s3-sec')) || el;
        try { t.scrollIntoView({ behavior: 'smooth', block: 'center' }); } catch (e) {}
        t.classList.add('s3-flash');
        setTimeout(function () { t.classList.remove('s3-flash'); }, 3200);
    }
    window.s3WaitFor = waitFor;
    window.s3Flash = flash;
    async function goShortage(id) {
        var box = null, boxes = ['in', 'out'];
        for (var bi = 0; bi < boxes.length && !box; bi++) {
            try {
                var r = await supabaseClient.rpc('get_shortage_orders', { p_user_id: me(), p_box: boxes[bi] });
                var l = parse(r.data);
                if (Array.isArray(l) && l.some(function (o) { return Number(o.id) === id; })) box = boxes[bi];
            } catch (e) {}
        }
        if (typeof window.nkOpen !== 'function') return;
        window.nkOpen(box || 'in');
        flash(await waitFor('[data-oid="shortage:' + id + '"]', 3500));
    }
    async function goPayment(id) {
        try {
            var r = await supabaseClient.rpc('ledger_payment_other', { p_user_id: me(), p_payment_id: id });
            var other = r && r.data ? String(r.data) : '';
            if (other && typeof window.ledgerOpenWith === 'function') {
                window.ledgerOpenWith(other);
                flash(await waitFor('[data-pid="' + id + '"]', 3500));
                return;
            }
        } catch (e) {}
        if (typeof window.ledgerOpen === 'function') window.ledgerOpen();
    }
    function go(n) {
        closeAll();
        if (!n) return;
        var k = String(n.kind || ''), ty = String(n.order_type || ''), id = n.order_id != null ? Number(n.order_id) : null;
        var call = function (fn) {
            if (typeof window[fn] !== 'function') return false;
            window[fn].apply(null, Array.prototype.slice.call(arguments, 1));
            return true;
        };
        if (ty === 'settlement' || /^settlement/.test(k)) { call('s3OfxLedger', isAdminRole() ? 'admin' : (isRepRole() ? 'rep' : 'seller')); return; }
        if (id && ty === 'payment') { goPayment(id); return; }
        if (/payment|ledger/.test(k) || ty === 'ledger') { call('ledgerOpen'); return; }
        if (id && ty === 'shortage') { goShortage(id); return; }
        if (id && (ty === 'purchase' || !ty)) {
            if (isAdminRole()) { call('s3GoAdmin', 'purchase', id); return; }
            if (isRepRole()) { call('s3GoRep', 'purchase', id); return; }
            call('s3GoOrder', id, /^(new_order|return_request)/.test(k) ? 'in' : 'out');
            return;
        }
        if (isRepRole()) call('s3RepOpen'); else call('s3OpenOrders');
    }
    window.s3GoNotification = go;

    async function openList() {
        var uid = me();
        if (!uid) return;
        closeAll();
        var ov = document.createElement('div');
        ov.className = 's3-nov';
        ov.innerHTML = '<div class="s3-nsheet" role="dialog" aria-label="الإشعارات">'
            + '<div class="s3-nh"><b>الإشعارات</b><span>'
            + '<button type="button" class="s3-nlink" data-a="orders">الطلبات</button>'
            + '<button type="button" class="s3-nx" data-a="close" aria-label="إغلاق">✕</button></span></div>'
            + '<div class="s3-nbody"><div class="s3-nempty">جاري التحميل...</div></div></div>';
        ov.addEventListener('click', function (e) {
            var a = e.target && e.target.getAttribute && e.target.getAttribute('data-a');
            var it = e.target && e.target.closest ? e.target.closest('.s3-ni[data-i]') : null;
            if (it && a !== 'close' && a !== 'orders') { go(lastList[Number(it.getAttribute('data-i'))]); return; }
            if (e.target === ov || a === 'close') closeAll();
            else if (a === 'orders') { closeAll(); if (typeof window.s3OpenOrders === 'function') window.s3OpenOrders(); }
        });
        document.body.appendChild(ov);
        var box = ov.querySelector('.s3-nbody');
        try {
            var r = await supabaseClient.rpc('get_my_notifications', { p_user_id: uid, p_limit: 50 });
            if (r.error) throw r.error;
            var list = parse(r.data);
            list = Array.isArray(list) ? list : [];
            lastList = list;
            box.innerHTML = list.length ? list.map(row).join('') : '<div class="s3-nempty">لا توجد إشعارات حتى الآن</div>';
            if (list.some(function (n) { return !n.is_read; })) {
                await supabaseClient.rpc('mark_notifications_read', { p_user_id: uid });
            }
            count = 0; lastUnread = 0; paintBadge();
        } catch (e) {
            box.innerHTML = '<div class="s3-nempty">تعذر تحميل الإشعارات</div>';
        }
    }

    function toast(n) {
        document.querySelectorAll('.s3-ntoast').forEach(function (t) { t.remove(); });
        var t = document.createElement('div');
        t.className = 's3-ntoast';
        t.innerHTML = '<i style="font-style:normal;font-size:1.2rem">' + (ICONS[n.kind] || '🔔') + '</i><div><b dir="auto">' + esc(n.title) + '</b>'
            + (n.body ? '<p dir="auto">' + esc(n.body) + '</p>' : '') + '</div>';
        t.onclick = function () { t.remove(); go(n); };
        document.body.appendChild(t);
        setTimeout(function () { if (t.parentNode) t.remove(); }, 5000);
    }

    async function announce() {
        try {
            var r = await supabaseClient.rpc('get_my_notifications', { p_user_id: me(), p_limit: 1 });
            var a = parse(r.data);
            if (Array.isArray(a) && a[0]) toast(a[0]);
        } catch (e) {}
    }

    async function refresh() {
        var uid = me();
        if (!uid) { count = 0; lastUnread = null; lastUser = null; paintBadge(); return; }
        if (document.hidden) return;
        if (lastUser !== uid) { lastUser = uid; lastUnread = null; }
        try {
            var r = await supabaseClient.rpc('get_unread_notifications_count', { p_user_id: uid });
            if (r.error) return;
            var n = Number(parse(r.data)) || 0;
            var prev = lastUnread;
            lastUnread = n; count = n; paintBadge();
            if (prev !== null && n > prev && !document.querySelector('.s3-nov')) announce();
        } catch (e) {}
    }
    window.s3RefreshNotifications = refresh;
    window.s3OpenNotifications = openList;
    setInterval(refresh, 20000);
    setTimeout(refresh, 3000);
    document.addEventListener('visibilitychange', function () { if (!document.hidden) refresh(); });
})();
