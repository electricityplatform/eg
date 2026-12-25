// شريط الكمبيوتر (1024px فأكتر): صف واحد والبحث في النص. الموبايل مش بيتأثر.
(function () {
    const nav = document.querySelector('nav.bottom-nav');
    if (!nav) return;
    const mq = window.matchMedia('(min-width: 1024px)');
    const pill = document.createElement('label');
    pill.className = 'dk-search';
    pill.innerHTML = uiIcon('search', 'w-5 h-5') + '<input type="text" placeholder="ابحث" aria-label="ابحث" autocomplete="off">';
    const input = pill.querySelector('input');
    const q = s => document.querySelector(s);

    async function run() {
        if (!q('#s3SearchResults')) {            // الشاشة الحالية مفيهاش بحث: روح للرئيسية
            await renderMainDashboard();
            for (let i = 0; i < 30 && !q('#s3SearchResults'); i++) await new Promise(r => setTimeout(r, 100));
            input.focus();
        }
        const real = q('#appContainer .app-search-bar input');
        if (real) real.value = input.value;
        window.s3SearchInput(input.value);
    }
    input.addEventListener('input', run);
    document.addEventListener('click', e => {
        const box = q('#s3SearchResults');
        if (box && !pill.contains(e.target) && !box.contains(e.target)) { box.hidden = true; input.value = ''; }
    });

    function place() {
        const mic = nav.querySelector('.s3-mid');
        if (!mq.matches) { pill.remove(); return; }
        if (mic && pill.nextElementSibling !== mic) nav.insertBefore(pill, mic);
    }
    new MutationObserver(place).observe(nav, { childList: true });
    if (mq.addEventListener) mq.addEventListener('change', place);
    place();

    const P = 'html:has(#appContainer) body main';
    const T = P + ' #appContainer .app-topbar.s3-top';
    const style = document.createElement('style');
    style.textContent = `@media (min-width:1024px){
    html:has(#appContainer) body{--dk-nav-h:76px}
    ${P} nav.bottom-nav.bottom-nav{padding:0 170px 0 125px!important;gap:10px!important}
    ${P} nav.bottom-nav .bottom-nav-item{justify-content:center!important;flex:0 1 150px!important;height:48px;background:rgba(127,140,150,.12)!important;box-shadow:inset 0 -3px 0 rgba(127,140,150,.18)!important;white-space:nowrap}
    ${P} nav.bottom-nav .bottom-nav-item.rd-on{background:rgba(160,220,40,.18)!important;box-shadow:inset 0 -3px 0 #9BE02A!important}
    ${P} nav.bottom-nav .dk-search{flex:0 1 340px;display:flex;align-items:center;gap:10px;height:52px;min-width:200px;padding:0 18px 0 60px;border-radius:99px;border:2px solid #86C92A;box-shadow:0 0 0 4px rgba(155,224,42,.16);color:var(--rd-sub,#5F6B76)}
    .dk-search input{flex:1;min-width:0;background:none;border:0;outline:0;font:700 1rem Cairo,sans-serif;color:var(--rd-ink,#0E1317)}
    ${P} nav.bottom-nav .s3-mid{margin:0 0 0 0!important;margin-inline-start:-62px!important;margin-inline-end:10px!important;width:42px!important;height:42px!important;border-radius:50%!important;border:0!important;background:#C8FF2E!important;animation:none!important;z-index:2}
    ${P} nav.bottom-nav .s3-mid svg{color:#0E1317!important}
    ${P} #appContainer .app-search-bar.s3-search,${P} #appContainer .search-sentinel{display:none!important}
    ${P} #appContainer #s3SearchResults:not([hidden]){position:fixed;top:calc(var(--dk-nav-h) + 4px);left:50%;transform:translateX(-50%);width:min(640px,92vw);max-height:70vh;overflow:auto;z-index:90;background:var(--rd-surface,#fff);border-radius:16px;padding:10px;box-shadow:0 20px 50px -15px rgba(0,0,0,.6)}
    ${T} .topbar-center{position:absolute;right:64px;left:auto;top:50%;transform:translateY(-50%);margin:0!important;width:auto!important;flex:none!important}
    ${T} .brand-chip{width:64px!important;min-width:0!important;height:46px!important;padding:0!important;background:transparent!important;box-shadow:inset 0 -4px 0 #86C92A!important;border-radius:0!important}
    ${T} .brand-chip:before{font-size:32px!important;color:var(--rd-ink,#0E1317)!important;-webkit-text-fill-color:var(--rd-ink,#0E1317)!important}
    ${T} .brand-chip:after{display:none!important}
    ${T} .s3-nbell{width:42px;height:42px;right:0}
    ${T} .s3-tg,${T} .s3-dl,${T} .s3-nbell{width:42px;height:42px;padding:0;justify-content:center;border-radius:50%}
    ${T} .s3-tg{left:0}
    ${T} .s3-dl{left:52px;background:#C8FF2E}
    ${T} .s3-dl span,${T} .nk-cartbtn,${T} .s3-bell{display:none!important}
    /* صفحة التسعير (طبقة ثابتة): تبدأ من تحت الشريط */
    html body #sdcQBox{top:var(--dk-nav-h,76px)!important;bottom:0!important}
    html body:has(#sdcQBox:not(.sq-split) [data-a="save"]) #sdcQBox{top:0!important}
    /* النور الأحمر (كل الجودات في النواقص): الشريط شفاف فيندمج مع الصفحة */
    html:has(#appContainer) body main:has(#mprBox.nk-allout) nav.bottom-nav.bottom-nav{background:transparent!important;box-shadow:none!important}
    }`;
    document.head.appendChild(style);
})();
