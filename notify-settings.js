// ===== زرار قفل الإشعارات + صفحة إعدادات الإشعارات (3S) — جوه التطبيق بس =====
(function () {
    'use strict';
    var KINDS = [ // [النوع، الاسم، رنة افتراضي، للمندوب؟]
        ['new_order', 'طلب جديد', 1], ['return_request', 'طلب مرتجع', 1], ['confirm_receipt', 'تأكيد الاستلام', 1],
        ['batch_decision', 'جزء من طلبك جاهز', 1], ['payment_request', 'طلب دفع', 1], ['pay_change', 'تغيير طريقة الدفع', 1],
        ['settlement', 'تسوية حساب', 1], ['rep_job', 'مشوار جديد', 1, 1],
        ['confirmed', 'الطلب اتأكد'], ['rejected', 'الطلب اترفض'], ['cancelled', 'الطلب اتلغى'],
        ['picked_up', 'المندوب استلم', 0, 1], ['collected', 'اتحصّل', 0, 1]
    ];
    var MODES = [['ring', 'رنة'], ['normal', 'عادي'], ['silent', 'صامت']];
    var data = { muted_until: null, prefs: {} }, loadedFor = '';

    var st = document.createElement('style');
    st.textContent = '.s3-mute{position:absolute;right:46px;top:50%;transform:translateY(-50%);width:38px;height:38px;border-radius:12px;border:1px solid var(--s3-line,rgba(128,128,128,.3));background:var(--s3-card,#161616);color:var(--s3-ink,#f2f2f2);display:grid;place-items:center;cursor:pointer}'
        + '.s3-mute.off{color:#D93025;border-color:#D93025}'
        + '.s3-set{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center;direction:rtl}'
        + '.s3-set>div{width:100%;max-width:560px;max-height:85vh;overflow:auto;background:var(--s3-card,#161616);color:var(--s3-ink,#f2f2f2);border-radius:20px 20px 0 0;padding:16px 16px calc(16px + env(safe-area-inset-bottom,0px))}'
        + '.s3-set h3{margin:0 0 10px;font-size:1rem}'
        + '.s3-set button{font:inherit;font-size:.82rem;color:inherit;background:transparent;border:1px solid var(--s3-line,rgba(128,128,128,.35));border-radius:10px;padding:7px 11px;cursor:pointer}'
        + '.s3-set button.on{background:#22A559;border-color:#22A559;color:#fff}'
        + '.s3-row{display:flex;flex-wrap:wrap;gap:6px;align-items:center;padding:9px 0;border-top:1px solid var(--s3-line,rgba(128,128,128,.2))}'
        + '.s3-row span{flex:1;min-width:120px;font-size:.88rem}';
    document.head.appendChild(st);

    function muted() { return !!data.muted_until && new Date(data.muted_until) > new Date(); }
    function icon() {
        return '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" aria-hidden="true">'
            + '<path d="M4 9v6h4l5 4V5L8 9H4z"/>' + (muted() ? '<path d="M17 9l5 6M22 9l-5 6"/>' : '<path d="M16.5 9a4 4 0 010 6M19 6.5a8 8 0 010 11"/>') + '</svg>';
    }
    function paint() {
        var b = document.querySelector('.s3-mute');
        if (!b) return;
        b.innerHTML = icon();
        b.classList.toggle('off', muted());
        b.setAttribute('aria-label', muted() ? 'إشعارات الموبايل مقفولة' : 'إعدادات الإشعارات');
    }
    async function call(fn, args) {
        args.p_token = window.s3PushToken;
        var r = await supabaseClient.rpc(fn, args);
        if (r.error || !r.data) throw r.error || new Error('device');
        data = typeof r.data === 'string' ? JSON.parse(r.data) : r.data;
        paint();
    }
    function btn(label, attr, on) { return '<button type="button" ' + attr + (on ? ' class="on"' : '') + '>' + label + '</button>'; }

    function render(box) {
        var rep = false;
        try { rep = String(currentUserRole || '') === 'مندوب'; } catch (e) {}
        var h = '<h3>إشعارات الموبايل ده</h3>';
        if (muted()) {
            var far = new Date(data.muted_until).getFullYear() > 9000;
            h += '<div class="s3-row"><span>مقفولة ' + (far ? 'لحد ما تشغلها' : 'لحد ' + new Date(data.muted_until).toLocaleString('ar-EG', { weekday: 'long', hour: 'numeric', minute: '2-digit' })) + '</span>' + btn('شغّلها', 'data-m="0"', true) + '</div>';
        } else {
            h += '<div class="s3-row"><span>اقفلها</span>' + btn('ساعة', 'data-m="h"') + btn('لحد بكرة', 'data-m="d"') + btn('لحد ما أشغلها', 'data-m="x"') + '</div>';
        }
        h += '<p style="font-size:.75rem;opacity:.7;margin:6px 0">وهي مقفولة، كل حاجة بتفضل تتسجل في الجرس.</p>';
        KINDS.forEach(function (k) {
            if (rep !== !!k[3]) return;
            var cur = data.prefs[k[0]] || (k[2] ? 'ring' : 'normal');
            h += '<div class="s3-row"><span>' + k[1] + '</span>' + MODES.map(function (m) {
                return btn(m[1], 'data-k="' + k[0] + '" data-v="' + m[0] + '" aria-pressed="' + (cur === m[0]) + '"', cur === m[0]);
            }).join('') + '</div>';
        });
        box.innerHTML = h + '<div class="s3-row"><span></span>' + btn('تم', 'data-close') + '</div>';
    }

    async function waiting() { // فيه حاجة لسه ماتقرتش ومستنية رد؟
        try {
            var r = await supabaseClient.rpc('get_my_notifications', { p_user_id: currentUserId, p_limit: 20 });
            var l = typeof r.data === 'string' ? JSON.parse(r.data) : r.data;
            return l.some(function (n) { return !n.is_read && KINDS.some(function (k) { return k[2] && k[0] === n.kind; }); });
        } catch (e) { return false; }
    }

    async function open() {
        var ov = document.createElement('div');
        ov.className = 's3-set';
        ov.innerHTML = '<div role="dialog" aria-label="إعدادات الإشعارات">جاري التحميل...</div>';
        document.body.appendChild(ov);
        var box = ov.firstChild;
        ov.onclick = async function (e) {
            var t = e.target.closest('button');
            if (e.target === ov || (t && t.hasAttribute('data-close'))) { ov.remove(); return; }
            if (!t || t.disabled) return;
            t.disabled = true;
            try {
                var m = t.getAttribute('data-m');
                if (m !== null) {
                    if (m !== '0' && await waiting() && !window.confirm('فيه حاجة واقفة على ردك. تقفل الإشعارات برضه؟')) { t.disabled = false; return; }
                    var until = null, d = new Date();
                    if (m === 'h') until = new Date(d.getTime() + 3600000).toISOString();
                    if (m === 'd') { d.setDate(d.getDate() + 1); d.setHours(8, 0, 0, 0); until = d.toISOString(); }
                    if (m === 'x') until = '9999-01-01T00:00:00Z';
                    await call('set_notify_mute', { p_until: until });
                } else {
                    await call('set_notify_pref', { p_kind: t.getAttribute('data-k'), p_mode: t.getAttribute('data-v') });
                }
                render(box);
            } catch (err) { t.disabled = false; window.alert('ماتحفظش. اتأكد من النت وجرب تاني.'); }
        };
        try { await call('get_notify_settings', {}); render(box); }
        catch (e) { box.textContent = 'تعذر تحميل الإعدادات. اقفل وجرب تاني.'; }
    }

    setInterval(function () {
        var nav = document.querySelector('#appContainer .app-topbar .navbar');
        var uid = null;
        try { uid = currentUserId || null; } catch (e) {}
        var ex = document.querySelector('.s3-mute');
        if (!nav || !uid || !window.s3PushToken) { if (ex) ex.remove(); loadedFor = ''; return; }
        if (!ex) {
            ex = document.createElement('button');
            ex.type = 'button'; ex.className = 's3-mute'; ex.onclick = open;
            nav.appendChild(ex);
            paint();
        }
        var key = uid + '|' + ((window.currentStaff && window.currentStaff.id) || 0);
        if (loadedFor !== key) { loadedFor = key; call('get_notify_settings', {}).catch(function () { loadedFor = ''; }); }
        else paint();
    }, 3000);
})();
