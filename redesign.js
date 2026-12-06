// 3S — حركة الشريط السفلي فقط (مؤشر القسم النشط). مفيش أي لمس لقاعدة البيانات أو الطلبات أو البحث.
// السكريبت بيضيف كلاس شكلي (rd-on) ومتغيرين CSS على الشريط، وبس.
(function () {
    'use strict';
    var nav = document.querySelector('nav.bottom-nav');
    if (!nav) return;
    var activeLabel = 'الرئيسية';

    function items() { return Array.prototype.slice.call(nav.querySelectorAll('.bottom-nav-item')); }

    function paint() {
        var list = items(), target = null;
        list.forEach(function (b) {
            var on = b.getAttribute('aria-label') === activeLabel;
            b.classList.toggle('rd-on', on);
            if (on) target = b;
        });
        if (!target || !target.offsetWidth) { nav.style.setProperty('--rd-ind-o', '0'); return; }
        nav.style.setProperty('--rd-ind-x', target.offsetLeft + 'px');
        nav.style.setProperty('--rd-ind-w', target.offsetWidth + 'px');
        nav.style.setProperty('--rd-ind-o', '1');
    }
    var queued = false;
    function schedule() {
        if (queued) return;
        queued = true;
        requestAnimationFrame(function () { queued = false; paint(); });
    }

    // لمس زرار في الشريط = بقى هو النشط (الزرار نفسه بيشتغل بدالته الأصلية زي ما هو)
    nav.addEventListener('click', function (e) {
        var b = e.target.closest && e.target.closest('.bottom-nav-item');
        if (b) { activeLabel = b.getAttribute('aria-label'); schedule(); }
    }, true);

    // ترتيب الصفحة الرئيسية زي التصميم: [المجسم] ← [الإعلان الرئيسي] ← [الأقسام] ← [شريط إعلانات التجار]
    // (بننقل العناصر الموجودة من مكانها بس — مفيش حاجة جديدة بتتعمل ولا بتتحذف)
    function arrange() {
        var hostEl = document.getElementById('appContainer');
        if (!hostEl) return;
        var hero = hostEl.querySelector('.s3-hero'),
            stage = hostEl.querySelector('.phone-stage'),
            parts = hostEl.querySelector('#partitionsContainer');
        if (!hero || !stage || !parts) return;
        if (stage.nextElementSibling !== hero) stage.insertAdjacentElement('afterend', hero);
        var head = hero.querySelector('.s3-hero-h');
        if (head) {
            head.classList.add('rd-strip');
            parts.insertAdjacentElement('afterend', head);
        }
    }

    // لو الشاشة الرئيسية اتفتحت (من أي مكان، زي زرار الرجوع) يبقى "الرئيسية" هي النشطة
    var host = document.getElementById('appContainer');
    if (host) new MutationObserver(function () {
        if (host.querySelector('#partitionsContainer')) activeLabel = 'الرئيسية';
        arrange();
        schedule();
    }).observe(host, { childList: true });

    // الشريط بيتبني من جديد كل مرة الشاشة بتتغير — نعيد رسم المؤشر
    new MutationObserver(schedule).observe(nav, { childList: true });
    window.addEventListener('resize', schedule);
    window.addEventListener('orientationchange', schedule);
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(schedule);
    arrange();
    schedule();
})();

// لون أيقونات شريط الحالة (الساعة والبطارية) جوه الـ APK بس: فاتحة في الوضع الليلي وغامقة في النهاري.
// بيستخدم إضافة SystemBars الموجودة جاهزة في Capacitor. في المتصفح مبيعملش حاجة ومبيأثرش على أي وظيفة.
(function () {
    'use strict';
    var root = document.documentElement;
    function sync() {
        try {
            var cap = window.Capacitor;
            if (!cap || typeof cap.nativePromise !== 'function') return;
            var dark = root.classList.contains('dark');
            cap.nativePromise('SystemBars', 'setStyle', { style: dark ? 'DARK' : 'LIGHT' }).catch(function () {});
        } catch (e) {}
    }
    new MutationObserver(sync).observe(root, { attributes: true, attributeFilter: ['class'] });
    window.addEventListener('load', sync);
    sync();
})();
