// ================= زرار الرجوع بتاع التليفون يرجّع جوه التطبيق (3S) =================
// ملف مستقل. بيتحط في index.html بعد orders-flow.js.
// القاعدة: كل ضغطة رجوع بتعمل حاجة واحدة بس وبالترتيب ده:
//   1) تقفل أي نافذة/قائمة مفتوحة.   2) تدوس زرار "رجوع" الظاهر في الشاشة الحالية (يرجّعك خطوة واحدة بس).
//   3) لو أنت في شاشة رئيسية تانية من غير زرار رجوع (زي القائمة) ترجع للرئيسية.
//   4) من الرئيسية: ضغطة تانية خلال ثانيتين تقفل التطبيق.
// (شلنا الوجهة المحفوظة القديمة "savedBack" لأنها كانت ساعات بتفضل لشاشة قديمة وترميك عدة خطوات لورا.)
(function () {
    'use strict';
    var EXIT_WINDOW = 2200;
    var lastExit = 0, lastBackAt = 0, lastScreenChange = 0, leaving = false, nativeApp = null;
    var host = document.getElementById('appContainer');

    // وقت آخر تبديل شاشة (عشان ما نتصرفش وسط رسم شاشة جديدة)
    if (host) {
        new MutationObserver(function () { lastScreenChange = Date.now(); }).observe(host, { childList: true });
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

    function visible(el) {
        if (!el || el.disabled) return false;
        var r = el.getBoundingClientRect();
        if (r.width === 0 || r.height === 0) return false;
        var cs = getComputedStyle(el);
        return cs.visibility !== 'hidden' && cs.display !== 'none';
    }

    // 2) زرار رجوع ظاهر في الشاشة: الأول زرار الشريط (.s3-back / aria-label=رجوع)، وبعدين أي زرار نصه "رجوع..."
    function domBack() {
        var i, b, list = document.querySelectorAll('#appContainer .s3-back, #appContainer [aria-label="رجوع"]');
        for (i = 0; i < list.length; i++) {
            if (visible(list[i])) { list[i].click(); return true; }
        }
        list = document.querySelectorAll('#appContainer button, #appContainer a[href], #appContainer [role="button"]');
        for (i = 0; i < list.length; i++) {
            b = list[i];
            if (!visible(b)) continue;
            var t = String(b.textContent || '').replace(/\s+/g, ' ').trim();
            if (/^(رجوع|عودة|السابق)(\s|$)/.test(t) || /^[←‹›»«]/.test(t)) { b.click(); return true; }
        }
        return false;
    }

    function isHome() { return !!(host && host.querySelector('#partitionsContainer')); }
    function isAuth() { return !!(host && host.querySelector('.auth-screen')); }

    // 3) شاشة رئيسية تانية (زي القائمة) من غير زرار رجوع: نرجع للرئيسية
    function goHomeIfNeeded() {
        if (!host || !host.firstElementChild || isHome() || isAuth()) return false;
        if (Date.now() - lastScreenChange < 400) return true;       // شاشة لسه بتترسم: نتجاهل الضغطة بدل ما نرميك لورا
        if (typeof renderMainDashboard === 'function') {
            try { renderMainDashboard(); } catch (e) { console.error('back-nav', e); }
            return true;
        }
        return false;
    }

    function backAction() { return closeOverlay() || domBack() || goHomeIfNeeded(); }

    // ---- التليفون الأصلي (Capacitor): نمسك زرار الرجوع مباشرة ----
    function onNativeBack() {
        var now = Date.now();
        if (now - lastBackAt < 250) return;
        lastBackAt = now;
        if (backAction()) return;
        if (now - lastExit < EXIT_WINDOW) { if (nativeApp && nativeApp.exitApp) nativeApp.exitApp(); return; }
        lastExit = now;
        toast('اضغط رجوع مرة تانية للخروج');
    }
    (function attach(tries) {
        var C = window.Capacitor;
        var A = C && C.Plugins && C.Plugins.App;
        if (A && A.addListener) { nativeApp = A; A.addListener('backButton', onNativeBack); return; }
        // الإضافة ممكن تتأخر شوية في التحميل: نحاول كام مرة (في التليفون الأصلي بس)
        var isNative = C && typeof C.isNativePlatform === 'function' && C.isNativePlatform();
        if (isNative && tries < 40) setTimeout(function () { attach(tries + 1); }, 250);
    })(0);

    // ---- المتصفح: حرس واحد في تاريخ المتصفح ----
    function arm() {
        try {
            if (history.state && history.state.s3 === 1) return;   // الحرس موجود فعلًا
            history.pushState({ s3: 1 }, '');
        } catch (e) {}
    }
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
        if (leaving) return;
        var now = Date.now();
        if (now - lastBackAt < 250) { arm(); return; }
        lastBackAt = now;
        if (backAction()) { arm(); return; }
        if (now - lastExit < EXIT_WINDOW) {
            // خروج: ما بنعملش arm، فالرجوع ده بيطلّعك من الموقع (خطوة واحدة بس)
            leaving = true;
            setTimeout(function () { leaving = false; }, 1500);
            try { history.back(); } catch (e) {}
            return;
        }
        lastExit = now;
        arm();
        toast('اضغط رجوع مرة تانية للخروج');
    });

    // رسالة تظهر مرة واحدة بس عشان نتأكد إن النسخة الجديدة اتحمّلت
    try {
        if (localStorage.getItem('s3bn') !== 'v3') {
            localStorage.setItem('s3bn', 'v3');
            setTimeout(function () { toast('تم تحديث زرار الرجوع ✓'); }, 1500);
        }
    } catch (e) {}
})();
