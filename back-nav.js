// ================= زرار الرجوع بتاع التليفون يرجّع جوه التطبيق (3S) =================
// ملف مستقل. بيتحط في index.html بعد orders-flow.js.
// الفكرة: بنحط "حرس" في تاريخ المتصفح، فلما المستخدم يدوس رجوع بنلقطها (popstate)
// وننفّذ نفس رجوع الشاشة (زرار الرجوع اللي فوق)، ومن الرئيسية بنطلب ضغطة تانية للخروج.
(function () {
    'use strict';
    var pendingBack = null, curBack = null, lastExit = 0;

    // نلتقط وجهة الرجوع من s3BarHtml(back, title) (بتتنادى مع رسم كل شاشة فيها شريط رجوع)
    window.addEventListener('load', function () {
        var f = window.s3BarHtml;
        if (typeof f === 'function' && !f.__bn) {
            window.s3BarHtml = function (back) { pendingBack = back; return f.apply(this, arguments); };
            window.s3BarHtml.__bn = true;
        }
    });

    // لما الشاشة تتبدّل (innerHTML جديد) الوجهة المعلّقة تبقى هي الحالية
    var host = document.getElementById('appContainer');
    if (host) {
        new MutationObserver(function (muts) {
            var fresh = muts.some(function (m) { return m.removedNodes.length > 0 || m.addedNodes.length > 1; });
            if (fresh) { curBack = pendingBack; pendingBack = null; }
        }).observe(host, { childList: true });
    }

    function toast(msg) {
        var t = document.createElement('div');
        t.textContent = msg;
        t.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:calc(96px + env(safe-area-inset-bottom,0px));z-index:100000;background:#0B0B0B;color:#C8F000;padding:10px 18px;border-radius:16px;font:800 .85rem Cairo,sans-serif;max-width:88vw;text-align:center;box-shadow:0 12px 30px -10px rgba(0,0,0,.6)';
        document.body.appendChild(t);
        setTimeout(function () { t.remove(); }, 2200);
    }

    // 1) أي نافذة مفتوحة فوق الشاشة تتقفل الأول
    function closeOverlay() {
        // كارت تأكيد تسجيل الخروج
        var lo = document.getElementById('logoutConfirmModal');
        if (lo && (lo.classList.contains('modal-open') || lo.hasAttribute('open'))) {
            var cancel = lo.querySelector('.btn-outline');
            if (cancel) cancel.click();
            if (document.getElementById('logoutConfirmModal') === lo && lo.classList.contains('modal-open')) {
                lo.classList.remove('modal-open'); lo.removeAttribute('open');
            }
            return true;
        }
        // نافذة الصورة الشخصية
        if (document.getElementById('photoSheet') && typeof closeProfilePhotoSheet === 'function') {
            closeProfilePhotoSheet(); return true;
        }
        // القائمة الجانبية
        var sb = document.getElementById('sideMenu');
        if (sb && !sb.classList.contains('translate-x-full') && typeof toggleSidebar === 'function') {
            toggleSidebar(); return true;
        }
        var o = document.querySelector('.s3-nov, .ofx-ov');
        if (o) { o.remove(); return true; }
        var a = document.querySelector('.s3-aov.on');
        if (a) { a.classList.remove('on'); return true; }
        return false;
    }
    // 2) زرار رجوع ظاهر في الشاشة (الرئيسي فوق، أو "← رجوع" داخل الشاشة)
    function domBack() {
        var els = document.querySelectorAll('#appContainer button, #appContainer a[href], #appContainer [role="button"]');
        for (var i = 0; i < els.length; i++) {
            var b = els[i];
            if (b.disabled || b.getBoundingClientRect().width === 0) continue;
            var t = (b.getAttribute('aria-label') || '') + ' ' + String(b.textContent || '').trim().slice(0, 30);
            if (/رجوع|عودة|السابق|^\s*[←‹›»«]/.test(t)) { b.click(); return true; }
        }
        return false;
    }
    // 3) وجهة الرجوع اللي اتلقطت من s3BarHtml
    function savedBack() {
        if (!curBack) return false;
        try { (new Function(curBack))(); return true; } catch (e) { console.error('back-nav', e); return false; }
    }
    function backAction() { return closeOverlay() || domBack() || savedBack(); }

    function arm() { try { history.pushState({ s3: 1 }, ''); } catch (e) {} }
    try { history.replaceState({ s3: 0 }, ''); } catch (e) {}
    // كروم بيتجاهل أي سجل بيتضاف قبل أول لمسة من المستخدم، فنستنى أول لمسة ونضيف الحرس
    var armed = false, EVS = ['pointerup', 'touchend', 'click', 'keydown'];
    function firstTouch() {
        if (armed) return;
        armed = true;
        EVS.forEach(function (ev) { document.removeEventListener(ev, firstTouch, true); });
        arm();
    }
    EVS.forEach(function (ev) { document.addEventListener(ev, firstTouch, true); });

     window.addEventListener('popstate', function () {
        arm();
        if (backAction()) return;
        var now = Date.now();
        if (now - lastExit < 2200) {
            history.go(-2);
            return;
        }
        lastExit = now;
        toast('اضغط رجوع مرة تانية للخروج');
    });

    // لو التطبيق Capacitor وفيه إضافة App: نمسك زرار الرجوع الأصلي مباشرة
    try {
        var A = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
        if (A && A.addListener) {
            A.addListener('backButton', function () {
                if (backAction()) return;
                var now = Date.now();
                if (now - lastExit < 2200) { if (A.exitApp) A.exitApp(); return; }
                lastExit = now;
                toast('اضغط رجوع مرة تانية للخروج');
            });
        }
    } catch (e) {}

    // رسالة تظهر مرة واحدة بس عشان نتأكد إن النسخة الجديدة اتحمّلت
    try {
        if (localStorage.getItem('s3bn') !== 'v2') {
            localStorage.setItem('s3bn', 'v2');
            setTimeout(function () { toast('تم تفعيل رجوع التليفون ✓'); }, 1500);
        }
    } catch (e) {}
})();
