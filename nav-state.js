// ================= مكانك في الموقع: زر الرجوع بتاع التليفون + الرفرش =================
// لازم يتحمّل بعد كل ملفات الشاشات وقبل main.js.
// 1) الرجوع: يقفل النافذة المفتوحة الأول، وبعدين زر "رجوع" بتاع الشاشة، ولو الشاشة مفيهاش زر يرجع للشاشة اللي قبلها.
// 2) الرفرش: آخر شاشة بتتحفظ (sessionStorage) وبترجع زي ما هي بعد التحديث.
// أي شاشة جديدة تضيفها: ضيف اسم دالتها في SCREENS. أي نافذة منبثقة جديدة: ضيفها في OVERLAYS.
(function setupNavState() {
    const container = document.getElementById('appContainer');
    if (!container) return;

    const HOME = 'renderMainDashboard';
    const KEY = 's3_nav';
    const SCREENS = [
        HOME, 'renderMenuScreen', 'renderAccountScreen', 'renderPersonalProfileScreen', 'renderGeneralSettingsScreen',
        'renderAppearanceScreen', 'renderSignupScreen',
        'renderFlowPartsScreen', 'renderBrandsScreen', 'renderModelsScreen', 'renderPartsScreenAfterModel', 'renderPartDetailsFinal',
        'renderModelPartResultScreen', 'renderBuyPartScreen', 'renderCompatAdminScreen',
        'renderDataCenterScreen', 'renderUsersDataCenterSheet', 'renderActiveUsersScreen', 'renderLoginHistoryScreen',
        'renderNewUsersScreen', 'renderDataCenterBrandsScreen', 'renderDataCenterModelsSheet', 'renderCompatGroupsBrandsScreen',
        'renderCompatGroupsSheet', 'renderCompatBrandsScreen', 'renderCompatSheet', 'renderAlertsBrandsScreen', 'renderAlertsSheet',
        'renderBrandsSheet', 'renderSparePartsSheet', 'renderPartitionsSheet', 'renderAdminDashboardScreen', 'renderSalesLogScreen',
        'renderAdminProductScreen', 'renderAdminPartyScreen', 'renderAdminMoreScreen', 'renderUserProfilesScreen',
        'renderBrowseLogScreen', 'renderOperationCenterScreen', 'renderRegisterRepresentativeScreen',
        'renderMyProductsScreen', 'sdcShowBrands', 'sdcOpenBrand', 'sdcOpenPart',
        'nkOpen', 's3OpenOrders', 'bkOpenCart', 'bkOpenAdmin', 'ledgerOpen', 'ledgerOpenWith', 's3OpsSales', 's3OpsBuys',
        's3AdmOpen', 's3OfxAdmOpen', 's3OfxLedger', 's3RepOpen', 's3OpenIdentity', 'renderStaffScreen'
    ];
    // شاشات الوسيط فيها مجرد تبويب: كلها تعتبر نفس الشاشة
    const TABBED = ['nkOpen', 's3OpenOrders', 's3AdmOpen'];

    const ROOTS = ['renderMenuScreen', 's3OpenOrders', 'bkOpenCart'];

    // متغيرات الاختيار الحالي اللي الشاشات بتعتمد عليها
    const VARS = {
        selectedBrand: [() => selectedBrand, v => { selectedBrand = v; }],
        selectedModel: [() => selectedModel, v => { selectedModel = v; }],
        selectedPart: [() => selectedPart, v => { selectedPart = v; }],
        selectedModelCode: [() => selectedModelCode, v => { selectedModelCode = v; }],
        currentScreenCompatibility: [() => currentScreenCompatibility, v => { currentScreenCompatibility = v; }],
        currentBatteryModel: [() => currentBatteryModel, v => { currentBatteryModel = v; }],
        currentFlow: [() => currentFlow, v => { currentFlow = v; }],
        sdcBrands: [() => sdcBrands, v => { sdcBrands = v; }],
        sdcParts: [() => sdcParts, v => { sdcParts = v; }],
        sdcBrand: [() => sdcBrand, v => { sdcBrand = v; }],
        sdcPart: [() => sdcPart, v => { sdcPart = v; }]
    };
    function takeVars() {
        const o = {};
        Object.keys(VARS).forEach(k => { try { o[k] = VARS[k][0](); } catch (e) {} });
        return o;
    }
    function putVars(o) {
        Object.keys(o || {}).forEach(k => { try { if (VARS[k]) VARS[k][1](o[k]); } catch (e) {} });
    }
    const uid = () => { try { return currentUserId || null; } catch (e) { return null; } };

    // بنقرا المحفوظ دلوقتي، قبل ما أي شاشة تترسم وتكتب فوقه
    let saved = null;
    try { saved = JSON.parse(sessionStorage.getItem(KEY) || 'null'); } catch (e) {}

    let stack = [];
    let nested = 0;          // شاشة بتنادي شاشة تانية: بنسجّل الأولى (اللي المستخدم طلبها) بس
    const originals = {};

    function persist(scroll) {
        try { sessionStorage.setItem(KEY, JSON.stringify({ u: uid(), stack: stack, scroll: scroll || null })); } catch (e) {}
    }
    const keyOf = e => e.f + (TABBED.indexOf(e.f) >= 0 ? '' : JSON.stringify(e.a));

    function record(f, args) {
        let a;
        try { a = JSON.parse(JSON.stringify(args)); } catch (e) { a = []; }
        const entry = { f: f, a: a, v: takeVars() };
        if (f === HOME) stack = [entry];
        // صفحات الشريط السفلي: الرجوع منها بيودّي للرئيسية
        else if (ROOTS.indexOf(f) >= 0) stack = [{ f: HOME, a: [], v: entry.v }, entry];
        else {
            const k = keyOf(entry);
            const i = stack.findIndex(x => keyOf(x) === k);
            if (i >= 0) stack.length = i;
            stack.push(entry);
            if (stack.length > 20) stack.splice(1, stack.length - 20);
        }
        persist();
    }

    SCREENS.forEach(function (name) {
        const fn = window[name];
        if (typeof fn !== 'function') return;
        originals[name] = fn;
        window[name] = function () {
            const args = Array.prototype.slice.call(arguments);
            const quiet = name === 's3RepOpen' && args[0] === true;   // تحديث صامت في الخلفية
            const outer = nested === 0 && !quiet;
            nested++;
            try { return fn.apply(this, args); }
            finally { nested--; if (outer) record(name, args); }
        };
    });

    // تبويبات "الطلبات" بتتغيّر بدالة تانية: نحفظ التبويب عشان يرجع بعد الرفرش
    const ofxTab = window.s3OfxTab;
    if (typeof ofxTab === 'function') window.s3OfxTab = function (t) {
        const top = stack[stack.length - 1];
        if (top && top.f === 's3OpenOrders') { top.a = [t]; persist(); }
        return ofxTab.apply(this, arguments);
    };

    function replay(entry) {
        const fn = window[entry.f];
        if (!originals[entry.f] || typeof fn !== 'function') return false;
        putVars(entry.v);
        nested++;
        try { fn.apply(window, entry.a); }
        catch (e) { console.error(e); return false; }
        finally { nested--; }
        return true;
    }

    // ---------- استرجاع المكان بعد الرفرش ----------
    function restoreScroll(pos) {
        if (!pos) return;
        let tries = 0, stopped = false;
        const stop = () => { stopped = true; };
        window.addEventListener('touchstart', stop, { once: true, passive: true });
        (function step() {
            if (stopped) return;
            const box = container.querySelector(':scope > .s3-scroll, :scope > .overflow-y-auto');
            window.scrollTo(0, pos.win);
            if (box) box.scrollTop = pos.box;
            const done = Math.abs(window.scrollY - pos.win) < 2 && (!box || Math.abs(box.scrollTop - pos.box) < 2);
            if (!done && ++tries < 30) setTimeout(step, 100);
        })();
    }
    window.addEventListener('pagehide', function () {
        const top = stack[stack.length - 1];
        if (top) top.v = takeVars();
        const box = container.querySelector(':scope > .s3-scroll, :scope > .overflow-y-auto');
        persist({ win: window.scrollY, box: box ? box.scrollTop : 0 });
    });

    window.s3NavRestore = function () {
        const s = saved;
        saved = null;
        if (!s || !s.stack || !s.stack.length || s.u !== uid()) return;
        const top = s.stack[s.stack.length - 1];
        if (!uid() && top.f !== 'renderSignupScreen') return;   // من غير تسجيل دخول: صفحة إنشاء الحساب بس
        if (top.f === HOME) { restoreScroll(s.scroll); return; }
        if (!replay(top)) return;
        stack = s.stack;
        persist();
        restoreScroll(s.scroll);
    };

    // ---------- النوافذ المنبثقة ----------
    function visible(el) { return !!el && el.getClientRects().length > 0 && getComputedStyle(el).visibility !== 'hidden'; }
    // زر إلغاء/إغلاق النافذة نفسها، ولو مفيش: ضغطة على الخلفية، ولو لسه موجودة نشيلها
    function dismiss(ov, cancelSelector) {
        const btn = cancelSelector && ov.querySelector(cancelSelector);
        if (btn) btn.click(); else ov.click();
        if (ov.isConnected && ov.matches('.nk-ov, .bk-ov, .ofx-ov, .s3-nov, .s3-set, .s3-imgv')) ov.remove();
    }
    const OVERLAYS = [
        ['#logoutConfirmModal.modal-open', el => { dismiss(el, '.btn-outline'); el.classList.remove('modal-open'); el.removeAttribute('open'); }],
        ['#usersFilterDialog', el => {
            const back = Array.prototype.find.call(el.querySelectorAll('button'), isBackButton);
            if (back) back.click(); else usersFilterClose();
        }],
        ['.s3-imgv', el => dismiss(el)],
        ['.s3-set', el => dismiss(el, '[data-close]')],
        ['.s3-nov', el => dismiss(el, '[data-a="close"]')],
        ['.nk-ov', el => dismiss(el, '[data-close], [data-v="x"], [data-no], [data-x]')],
        ['.bk-ov', el => dismiss(el, '[data-act="x"], [data-x]')],
        ['.ofx-ov', el => dismiss(el, '[data-x], [data-cm=""]')],
        ['#stfOv', () => staffCloseSheet()],
        ['#photoSheet', () => closeProfilePhotoSheet()],
        ['.s3-aov.on', el => el.classList.remove('on')]
    ];
    function closeTopOverlay() {
        // خطوة ٢ في تسعير التاجر: الرجوع يرجّع للخطوة ١
        if (typeof sdcQBack === 'function' && sdcQBack()) return true;
        // لو فيه أكتر من نافذة فوق بعض: نقفل اللي فوق (آخر واحدة اتضافت)
        let top = null, close = null;
        OVERLAYS.forEach(function (o) {
            document.querySelectorAll(o[0]).forEach(function (el) {
                if (!visible(el)) return;
                if (!top || (top.compareDocumentPosition(el) & Node.DOCUMENT_POSITION_FOLLOWING)) { top = el; close = o[1]; }
            });
        });
        if (top) { close(top); return true; }
        const side = document.getElementById('sideMenu');
        if (side && !side.classList.contains('translate-x-full')) { toggleSidebar(); return true; }
        const results = document.getElementById('s3SearchResults');
        if (results && !results.hidden && visible(results)) {
            const input = container.querySelector('.app-search-bar input');
            if (input) { input.value = ''; input.blur(); }
            results.hidden = true;
            results.innerHTML = '';
            return true;
        }
        return false;
    }

    // ---------- الرجوع ----------
    function isBackButton(btn) {
        if (btn.getAttribute('aria-label') === 'رجوع') return true;
        return /^(←\s*)?(رجوع|عودة|السابق)(\s|$)/.test((btn.textContent || '').replace(/\s+/g, ' ').trim())
            || btn.getAttribute('onclick') === 'nkPickBrand(-1)';
    }
    function screenBackButton() {
        // .nav-ghost = نسخة الشاشة القديمة أثناء حركة الانتقال: أزرارها مش محسوبة
        const list = Array.prototype.filter.call(container.querySelectorAll('button'),
            b => !b.closest('.nav-ghost') && isBackButton(b) && visible(b));
        // الزر اللي جوه المحتوى (خطوة داخلية) قبل زر شريط العنوان
        return list.find(b => b.classList.contains('nk-btn')) || list[0] || null;
    }
    const isHome = () => !!container.querySelector(':scope > :not(.nav-ghost) #partitionsContainer, :scope > #partitionsContainer');

    // بيرجع خطوة واحدة. false = إحنا في أول الموقع ومفيش حاجة نقفلها
    function goBack() {
        if (closeTopOverlay()) return true;
        if (isHome()) return false;
        const btn = screenBackButton();
        if (btn) { btn.click(); return true; }
        if (container.querySelector('.auth-screen')) return false;
        if (stack.length > 1) {
            stack.pop();
            persist();
            if (replay(stack[stack.length - 1])) return true;
        }
        window[HOME]();
        return true;
    }

    function exitToast() {
        const t = document.createElement('div');
        t.textContent = 'اضغط رجوع مرة تانية للخروج';
        t.style.cssText = 'position:fixed;left:50%;transform:translateX(-50%);bottom:96px;z-index:100000;background:#0B0B0B;color:#C8F000;padding:10px 18px;border-radius:16px;font-weight:800;white-space:nowrap';
        document.body.appendChild(t);
        setTimeout(function () { t.remove(); }, 2000);
    }

    // تطبيق الـ APK: زر الرجوع بييجي من إضافة App
    const nativeApp = window.Capacitor && window.Capacitor.Plugins && window.Capacitor.Plugins.App;
    if (nativeApp) {
        let lastExit = 0;
        nativeApp.addListener('backButton', function () {
            if (goBack()) return;
            if (Date.now() - lastExit < 2000) { nativeApp.exitApp(); return; }
            lastExit = Date.now();
            exitToast();
        });
        return;
    }

    // المتصفح: بنحط كام خطوة "حارس" في history وقت لمس المستخدم (كروم بيتجاهل اللي بيتضاف من غير لمس)،
    // وكل ضغطة رجوع بتستهلك خطوة وإحنا بنرجّع شاشة بنفسنا.
    if (!window.history || !history.pushState) return;
    const GUARDS = 8;
    let depth = 0;
    let ignorePop = false;
    if (history.state && history.state.s3) depth = history.state.n;   // بعد الرفرش الخطوات لسه موجودة
    else history.replaceState({ s3: 1, n: 0 }, '');

    function topUp() {
        while (depth < GUARDS) { depth++; history.pushState({ s3: 1, n: depth }, ''); }
    }
    // لمسة حقيقية بس (مش الضغطات اللي الكود بيعملها وهو بيرجّع)
    document.addEventListener('click', e => { if (e.isTrusted) topUp(); }, true);
    document.addEventListener('touchend', topUp, { capture: true, passive: true });

    window.addEventListener('popstate', function (e) {
        const st = e.state;
        if (!st || !st.s3) return;
        const forward = st.n > depth;
        depth = st.n;
        if (ignorePop) { ignorePop = false; return; }
        if (forward || goBack()) return;
        exitToast();
        if (depth > 0) { ignorePop = true; history.go(-depth); }   // الضغطة الجاية تخرج
    });
})();
