// ================= ستايل 3S (بيتحقن مرة واحدة) — متعدّل ليطابق تصميم ملف الـ HTML (سلات + ليموني) =================
const S3_CSS = `
:root{--s3-g:#C8FF2E;--s3-y:#C8FF2E;--s3-grad:linear-gradient(135deg,#1C232A,#0E1317);--s3-on:#FFFFFF;--s3-ink:#0E1317;--s3-sub:#5F6B76;--s3-line:#E3E7EB;--s3-card:#F5F7F9;--s3-t:#516579;--s3-soft:#EDF0F3;--s3-red:#D93025;--s3-redbg:#FFE9E7;--s3-glow:radial-gradient(circle at 15% 10%,rgba(200,255,46,.22),transparent 45%)}
html.dk,html.dark,html[data-theme="dark"],html[data-theme="night"],html[data-theme="dim"]{--s3-ink:#EEF2F5;--s3-sub:#9AA6B1;--s3-line:#26303A;--s3-card:#161D23;--s3-t:#C8FF2E;--s3-soft:#232930;--s3-red:#FF8A82;--s3-redbg:#3A1A1A}
#appContainer,#appContainer button{font-family:Cairo,Tahoma,sans-serif}
.s3-scroll{flex:1;min-height:0;overflow-y:auto;padding:2px}
.s3-bar{display:flex;align-items:center;gap:12px;margin:2px 0 14px;flex-shrink:0}
.s3-back{width:40px;height:40px;flex:none;border-radius:14px;border:1px solid var(--s3-line);background:var(--s3-card);color:var(--s3-ink);display:grid;place-items:center;cursor:pointer;transition:.2s}
.s3-back:active{background:var(--s3-g);color:#0E1317;border-color:transparent}
.s3-back svg{width:20px;height:20px;transform:rotate(180deg)}
.s3-title{font-size:1.02rem;font-weight:800;color:var(--s3-ink);line-height:1.4;min-width:0}
.s3-hd{display:flex;align-items:center;justify-content:space-between;margin:18px 4px 9px}
.s3-hd h3{font-size:1.02rem;font-weight:800;color:var(--s3-ink)}
.s3-grid,.s3-bento{display:grid;grid-template-columns:1fr 1fr;gap:10px;grid-auto-flow:dense}
.s3-tile{position:relative;display:flex;flex-direction:column;align-items:flex-start;justify-content:space-between;gap:8px;min-height:120px;padding:12px;border-radius:24px 24px 24px 8px;border:1px solid var(--s3-line);background:var(--s3-card);color:var(--s3-ink);text-align:start;cursor:pointer;overflow:hidden;box-shadow:0 12px 26px -18px rgba(26,31,36,.4);transition:transform .2s}
.s3-tile:active{transform:scale(.97)}
.s3-tile h3{font-size:.9rem;font-weight:800;line-height:1.4;position:relative;z-index:1}
.s3-tile p{font-size:.68rem;color:var(--s3-sub);line-height:1.5;position:relative;z-index:1}
.s3-ci{width:44px;height:44px;flex:none;border-radius:15px;background:#fff;color:var(--s3-t);display:grid;place-items:center;box-shadow:0 6px 14px -8px rgba(26,31,36,.4);position:relative;z-index:1}
html.dk .s3-ci,html.dark .s3-ci,html[data-theme="dark"] .s3-ci,html[data-theme="night"] .s3-ci{background:#24282D}
.s3-tile.big{grid-row:span 2;min-height:236px;justify-content:flex-end;background:var(--s3-grad);color:#fff;border:0}
.s3-tile.big:after{content:"";position:absolute;width:190px;height:190px;left:-70px;top:-60px;border-radius:50%;background:rgba(255,255,255,.16)}
.s3-tile.big .s3-ci{background:rgba(255,255,255,.25);color:#fff;box-shadow:none;margin-bottom:auto}
.s3-tile.big p{color:rgba(255,255,255,.9)}
.s3-tile.has-img{background-image:linear-gradient(180deg,rgba(0,0,0,.05),rgba(0,0,0,.62)),var(--card-img);background-size:cover;background-position:center;border:0;color:#fff}
.s3-tile.has-img p{color:rgba(255,255,255,.85)}
.s3-tile.has-img .s3-ci{background:rgba(255,255,255,.2);color:#fff}
.s3-tile.wide{grid-column:1/-1;flex-direction:row;align-items:center;min-height:84px}
.s3-chev{width:20px;height:20px;opacity:.6;flex:none;position:relative;z-index:1}
.lbl-ar{display:block;font-weight:800}.lbl-en{display:block;font-size:.68rem;font-weight:600;color:var(--s3-sub);margin-top:1px}
.s3-tile.big .lbl-en,.s3-tile.has-img .lbl-en{color:inherit;opacity:.8}
.s3-row{display:flex;align-items:center;gap:11px;width:100%;padding:11px 12px;border-radius:18px;border:1px solid var(--s3-line);background:var(--s3-card);color:var(--s3-ink);cursor:pointer;transition:.2s;text-align:start;margin-bottom:8px}
.s3-row:active{border-color:var(--s3-g);box-shadow:0 0 0 1px var(--s3-g),0 10px 24px -14px var(--s3-g)}
.s3-ri{width:38px;height:38px;flex:none;border-radius:13px;background:var(--s3-g);color:#0E1317;display:grid;place-items:center;box-shadow:0 12px 22px -10px rgba(200,255,46,.8)}
.s3-rt{flex:1;min-width:0}.s3-rt b{display:block;font-size:.9rem;font-weight:800}.s3-rt small{display:block;font-size:.68rem;color:var(--s3-sub);margin-top:1px}
.s3-row .s3-chev{color:var(--s3-sub)}
.s3-empty{text-align:center;color:var(--s3-sub);font-size:.85rem;padding:28px 8px;line-height:1.7}
.s3-err{color:var(--s3-red);font-size:.72rem;margin-top:8px}
.s3-skel{height:84px;border-radius:24px 24px 24px 8px;margin-bottom:10px;background:linear-gradient(90deg,var(--s3-card) 25%,var(--s3-line) 50%,var(--s3-card) 75%);background-size:200% 100%;animation:s3sh 1.3s infinite}
@keyframes s3sh{to{background-position:-200% 0}}
.s3-box{display:flex;flex-direction:column;gap:12px}
.s3-head{border-radius:26px 26px 26px 8px;padding:16px;background:linear-gradient(rgba(200,255,46,.07) 1px,transparent 1px) 0 0/22px 22px,linear-gradient(90deg,rgba(200,255,46,.07) 1px,transparent 1px) 0 0/22px 22px,var(--s3-glow),var(--s3-grad);color:#fff;display:flex;align-items:center;justify-content:space-between;gap:12px;position:relative;overflow:hidden}
.s3-head:after{content:"";position:absolute;width:170px;height:170px;left:-60px;bottom:-80px;border-radius:50%;background:rgba(200,255,46,.12)}
.s3-head>*{position:relative;z-index:1;min-width:0}
.s3-head small{display:block;font-size:.68rem;font-weight:700;opacity:.8}.s3-head b{display:block;font-size:1rem;font-weight:800;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.s3-sec{border-radius:24px 24px 24px 8px;border:1px solid var(--s3-line);background:var(--s3-card);padding:14px;box-shadow:0 12px 26px -18px rgba(26,31,36,.4)}
.s3-sec-h{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:10px}
.s3-sec-h b{font-size:.92rem;font-weight:800;color:var(--s3-ink)}
.s3-count{min-width:26px;text-align:center;font-size:.7rem;font-weight:800;padding:2px 10px;border-radius:20px;background:var(--s3-g);color:#0E1317}
.s3-alerts{display:flex;flex-direction:column;gap:8px}
.s3-alert{display:flex;align-items:flex-start;gap:10px;padding:11px 12px;border-radius:18px;background:var(--s3-redbg);border:1px solid rgba(217,48,37,.28);font-size:.82rem;line-height:1.7;color:var(--s3-ink)}
.s3-alert svg{width:20px;height:20px;flex:none;margin-top:2px;color:var(--s3-red)}
.s3-chips{display:flex;flex-wrap:wrap;gap:6px}
.s3-chip{font-size:.74rem;font-weight:800;padding:5px 12px;border-radius:20px;background:var(--s3-soft);border:1px solid var(--s3-line);color:var(--s3-t)}
.s3-battery{display:flex;align-items:center;justify-content:space-between;gap:12px;border-radius:22px;padding:14px 16px;background:#0E1317;color:#fff;border:1px solid #26303A}
.s3-battery b{font-size:.9rem}.s3-battery code{font-family:ui-monospace,Menlo,monospace;font-weight:800;color:var(--s3-g);font-size:1rem;direction:ltr}
.s3-seller{border-radius:24px 24px 24px 8px;border:1px solid var(--s3-line);background:var(--s3-card);padding:14px;box-shadow:0 12px 26px -18px rgba(26,31,36,.4)}
.s3-seller-h{display:flex;align-items:center;gap:9px;margin-bottom:10px}
.s3-seller-h i{width:30px;height:30px;border-radius:10px;background:var(--s3-g);color:#0E1317;display:grid;place-items:center;flex:none}
.s3-seller-h i svg{width:17px;height:17px}.s3-seller-h b{font-size:.92rem;font-weight:800}
.s3-item+.s3-item{margin-top:12px}.s3-item>.s3-chips{margin-bottom:8px}
.s3-ph,.s3-pr{display:grid;gap:8px;align-items:center}
.s3-ph{font-size:.7rem;font-weight:800;color:var(--s3-sub);padding-bottom:6px;border-bottom:1px solid var(--s3-line)}
.s3-pr{padding:9px 0;border-bottom:1px solid var(--s3-line);font-size:.84rem}.s3-pr:last-child{border-bottom:0}
.s3-pr .n{font-weight:700}.s3-pr .v{text-align:center;font-family:ui-monospace,Menlo,monospace;font-weight:800;direction:ltr}
.s3-ph .c{text-align:center}
.s3-note{text-align:center;color:var(--s3-sub);font-size:.82rem;padding:6px 0}
.s3-errt{color:var(--s3-red);font-size:.78rem;text-align:center;padding:6px 0}
`;
function s3InjectStyles() {
    if (typeof document === 'undefined') return;
    const host = document.head || document.documentElement;
    if (!document.getElementById('s3-font')) {
        const l = document.createElement('link');
        l.id = 's3-font'; l.rel = 'stylesheet';
        l.href = 'https://fonts.googleapis.com/css2?family=Cairo:wght@500;700;800&display=swap';
        host.appendChild(l);
    }
    if (!document.getElementById('s3-dash-style')) {
        const s = document.createElement('style');
        s.id = 's3-dash-style';
        s.textContent = S3_CSS;
        host.appendChild(s);
    }
}
s3InjectStyles();

const S3_BACK_SVG = '<svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2.2" d="M15 19l-7-7 7-7"></path></svg>';
const S3_CHEV_SVG = '<svg class="s3-chev" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7"></path></svg>';

// شريط الرجوع + العنوان (مشترك في كل الشاشات)
function s3BarHtml(onclickJs, title) {
    return `
        <div class="s3-bar">
            <button type="button" onclick="${onclickJs}" class="s3-back" aria-label="رجوع">${S3_BACK_SVG}</button>
            <h2 class="s3-title">${title}</h2>
        </div>`;
}

// يقسم الاسم "عربي - English" لسطرين: العربي فوق والإنجليزي تحته (بيعتمد على وجود حروف عربية مش على الترتيب)
function bilingualLabelHtml(text) {
    const str = String(text == null ? '' : text);
    const parts = str.split(/\s+[-–—]\s+/);
    if (parts.length < 2) return escapeHtmlValue(str);
    const hasAr = (s) => /[\u0600-\u06FF]/.test(s);
    const ar = parts.filter(hasAr).join(' - ').trim();
    const en = parts.filter((p) => !hasAr(p)).join(' - ').trim();
    if (!ar || !en) return escapeHtmlValue(str);
    return `<span class="lbl-ar" dir="rtl">${escapeHtmlValue(ar)}</span><span class="lbl-en" dir="ltr">${escapeHtmlValue(en)}</span>`;
}

// مسار الرحلة الحالية: 'buy' (شراء قطع الغيار) أو 'alerts' (تنبيهات الصيانة)
let currentFlow = 'buy'; // 'buy' | 'alerts' | 'compat'

// الترتيب الجديد لكل الرحلات (شراء / تنبيهات / توافقات): قطع الغيار ← الماركات ← الموديلات ← صفحة العرض

// بداية رحلة شراء قطع الغيار
function startBuyFlow() {
    currentFlow = 'buy';
    selectedPart = '';
    renderFlowPartsScreen();
}

// بداية رحلة تنبيهات الصيانة
function startMaintenanceAlertsFlow() {
    currentFlow = 'alerts';
    selectedPart = '';
    renderFlowPartsScreen();
}

// بداية رحلة التوافقات
function startCompatFlow() {
    currentFlow = 'compat';
    selectedPart = '';
    renderFlowPartsScreen();
}

// اسم الرحلة الحالية (للعناوين)
function flowTitle() {
    if (currentFlow === 'alerts') return 'تنبيهات الصيانة';
    if (currentFlow === 'compat') return 'التوافقات';
    return 'شراء قطع الغيار';
}

// ================= أول شاشة في الرحلة: قطع الغيار =================
async function renderFlowPartsScreen() {
    s3InjectStyles();
    document.getElementById('appContainer').innerHTML = `
        ${getHeaderTemplate(true)}
        ${s3BarHtml('renderMainDashboard()', `اختر قطعة الغيار <span style="color:var(--s3-t)">(${escapeHtmlValue(flowTitle())})</span>`)}
        <div id="flowPartsListContainer" class="s3-scroll">
            <div class="s3-empty">جاري جلب قطع الغيار...</div>
        </div>
    `;

    loadDynamicMenuIntoSidebar();

    let sparePartsList = [];
    try {
        const { data, error } = await supabaseClient.rpc('get_spare_parts');
        if (error) {
            showSystemAlert("فشل جلب قطع الغيار", currentUserId || "غير معروف", "دالة get_spare_parts", error.message);
        } else if (data) {
            sparePartsList = data;
        }
    } catch (err) {
        showSystemAlert("استثناء في جلب قطع الغيار", currentUserId || "غير معروف", "تنفيذ RPC", err.message);
    }

    const container = document.getElementById('flowPartsListContainer');
    if (!container) return;

    if (sparePartsList.length > 0) {
        container.innerHTML = '<div class="s3-grid">' + sparePartsList.map(part => `
         <button type="button" onclick="selectFlowPart(${jsArg(part)})"${partTileAttrs(part)}>
                                ${partPicHtml(part)}
                <h3>${bilingualLabelHtml(part)}</h3>
            </button>`).join('') + '</div>';
    } else {
        container.innerHTML = `<div class="s3-empty">لا توجد قطع غيار متاحة حالياً</div>`;
    }
}

// اختيار قطعة الغيار ← شاشة الماركات
function selectFlowPart(part) {
    selectedPart = part;
    renderBrandsScreen();
}

// ================= بيانات كل قسم: الإجراء + الأيقونة + الوصف =================
// الترتيب مهم (نفس ترتيب الشروط القديم): "شراء قطع الغيار" لازم قبل "قطع الغيار".
function partitionMeta(name) {
    const n = String(name);
    if (n.includes('بحث بالكاميرا')) return { action: `alert(${jsArg('جارِ فتح الكاميرا للمسح الضوئي...')})`, icon: 'camera', desc: '' };
    if (n.includes('تنبيهات الصيانة')) return { action: 'startMaintenanceAlertsFlow()', icon: 'bell', desc: 'ملاحظات تركيب قطعة الغيار', img: 'maintenance-alerts.jpg' };
    if (n.includes('التوافقات')) return { action: 'startCompatFlow()', icon: 'link', desc: 'توافق الموديلات فى قطع الغيار', img: 'compat.jpg' };
    if (n.includes('شراء قطع الغيار')) return { action: 'startBuyFlow()', icon: 'cart', desc: '', feature: true, img: 'buy-parts.jpg' };
    if (n.includes('قطع الغيار')) return { action: 'renderPartsScreen()', icon: 'cog', desc: '' };
    if (n.includes('الماركات')) return { action: 'renderBrandsScreen()', icon: 'tag', desc: '' };
    if (n.includes('الموديلات')) return { action: "renderModelsScreen('Samsung')", icon: 'device', desc: '' };
    if (n.includes('محلات الصيانة')) return { action: `alert(${jsArg('قسم ' + n)})`, icon: 'cog', desc: '', img: 'repair-shops.jpg' };
    if (n.includes('منافذ البيع') || n.includes('متاجر')) return { action: `alert(${jsArg('قسم ' + n)})`, icon: 'store', desc: '' };
    return { action: `alert(${jsArg('قسم ' + n)})`, icon: 'bolt', desc: '' };
}

// كارت القسم بشكل 3S: القسم المميز (شراء قطع الغيار) بيطلع كارت كبير بالتدرج الغامق.
// compact=true بيخلّي الكارت جوه شبكة (bento)، وغير كده بياخد عرض الصف كله.
function partitionCardHtml(name, compact) {
    s3InjectStyles();
    const m = partitionMeta(name);
    const cls = ['s3-tile'];
    if (m.feature && compact) cls.push('big');
    if (!compact) cls.push('wide');
    if (m.img) cls.push('has-img');
    const imgStyle = m.img ? ` style="--card-img:url('${m.img}')"` : '';
    return `
        <button type="button" onclick="${m.action}" class="${cls.join(' ')}"${imgStyle}>
            <div class="s3-ci">${uiIcon(m.icon, 'w-6 h-6')}</div>
            <div style="min-width:0;flex:1">
                <h3 dir="auto">${escapeHtmlValue(name)}</h3>
                ${m.desc ? `<p>${m.desc}</p>` : ''}
            </div>
            ${compact ? '' : S3_CHEV_SVG}
        </button>`;
}

// بيعرض الأقسام بنفس ترتيبها في قاعدة البيانات داخل شبكة bento (عمودين).
function groupedPartitionsHtml(list) {
    return `<div class="s3-bento">${list.map(n => partitionCardHtml(n, true)).join('')}</div>`;
}

// ================= الشاشة الرئيسية =================
async function renderMainDashboard() {
    s3InjectStyles();
    currentFlow = 'buy';
    const html = `
        ${getHeaderTemplate('home')}
        <div class="flex-1 overflow-y-auto home-scroll s3-scroll">
            
            ${getSearchBarHtml()}
            ${typeof phone3dSectionHtml === 'function' ? phone3dSectionHtml() : ''}
            <div class="s3-hd"><h3>الأقسام</h3></div>
            <div id="partitionsContainer" class="pb-4" style="padding-bottom:16px">
                <span class="sr-only">جاري تحميل الأقسام...</span>
                <div class="s3-skel"></div>
                <div class="s3-skel"></div>
                <div class="s3-skel"></div>
            </div>
        </div>
    `;
    document.getElementById('appContainer').innerHTML = html;
    
       if (typeof phone3dMount === 'function') setTimeout(function () { (window.requestIdleCallback || setTimeout)(phone3dMount); }, 1200);
    loadDynamicMenuIntoSidebar();

    try {
        const { data, error } = await supabaseClient.rpc('get_partitions');

        if (error) {
            showSystemAlert("فشل جلب الأقسام", currentUserId || "غير معروف", "قاعدة البيانات", error.message);
            document.getElementById('partitionsContainer').innerHTML = `<div class="s3-errt">تعذر تحميل الأقسام</div>`;
            return;
        }

        let partitionsList = [];
        if (Array.isArray(data)) {
            partitionsList = data;
        } else if (typeof data === 'string') {
            try { partitionsList = JSON.parse(data); } catch(e){}
        }

        const container = document.getElementById('partitionsContainer');
        if (container && partitionsList && partitionsList.length > 0) {
            container.innerHTML = groupedPartitionsHtml(partitionsList);
        } else if (container) {
            container.innerHTML = `<div class="s3-empty">لا توجد أقسام متاحة</div>`;
        }
    } catch (err) {
        showSystemAlert("استثناء غير متوقع", currentUserId || "غير معروف", "تنفيذ JavaScript", err.message);
    }
    compatAdminMountEntry();
}

// ================= شاشة الماركات =================
async function renderBrandsScreen(partName = '') {
    s3InjectStyles();
    if (partName) selectedPart = partName;

    document.getElementById('appContainer').innerHTML = `
        ${getHeaderTemplate(true)}
        ${s3BarHtml('renderFlowPartsScreen()', `اختر الماركة <span style="color:var(--s3-t)">(${escapeHtmlValue(selectedPart || flowTitle())})</span>`)}
        <div id="brandsListContainer" class="s3-scroll">
            <div class="s3-empty">جاري جلب الماركات...</div>
        </div>
    `;

    loadDynamicMenuIntoSidebar();

    let brands = [];
    try {
        const { data, error } = await supabaseClient.rpc('get_brands');

        if (error) {
            showSystemAlert("فشل جلب الماركات", currentUserId || "غير معروف", "دالة get_brands", error.message);
        } else if (data) {
            brands = data;
        }
    } catch (err) {
        showSystemAlert("استثناء في جلب الماركات", currentUserId || "غير معروف", "تنفيذ RPC", err.message);
    }

    const container = document.getElementById('brandsListContainer');
    if (!container) return;

    if (brands.length > 0) {
        container.innerHTML = '<div class="s3-grid">' + brands.map(brand => `
           <button type="button" onclick="renderModelsScreen(${jsArg(brand)})"${brandTileAttrs(brand)}> 
               ${brandPicHtml(brand)}
                <h3>${bilingualLabelHtml(brand)}</h3>
            </button>`).join('') + '</div>';
    } else {
        container.innerHTML = `<div class="s3-empty">لا توجد ماركات متاحة حالياً</div>`;
    }
}

// ================= شاشة الموديلات =================
async function renderModelsScreen(brand) {
    s3InjectStyles();
    selectedBrand = brand;

    // الموديلات بتتجاب من الدالة العامة get_models (زي get_brands)
    const brandSlug = (typeof sdcBrandSlug === 'function') ? sdcBrandSlug(brand) : '';
    let models = [];
    let modelsError = '';

    if (!brandSlug) {
        modelsError = 'الماركة غير معروفة: ' + brand;
    } else {
        try {
            const { data, error } = await supabaseClient.rpc('get_models', {
                p_brand: brandSlug
            });
            if (error) {
                modelsError = error.message;
            } else {
                let rows = data;
                if (typeof rows === 'string') { try { rows = JSON.parse(rows); } catch (e) {} }
                models = (Array.isArray(rows) ? rows : []).map(r => ({
                    device_name: r.model_name,
                    model_code: r.model_code,
                    screen_compatibility: null,
                    battery_model: r.battery_code
                }));
            }
        } catch (err) {
            modelsError = err.message;
        }
    }

    let modelsHtml = "";
    if (models.length > 0) {
        modelsHtml = models.map((m) => {
            const escapedCompat = m.screen_compatibility ? encodeURIComponent(m.screen_compatibility) : '';
            const escapedBattery = m.battery_model ? encodeURIComponent(m.battery_model) : '';
            const escapedCode = m.model_code ? encodeURIComponent(m.model_code) : '';
            return `
                <div role="button" tabindex="0" onclick="renderPartsScreenAfterModel(${jsArg(m.device_name)}, ${jsArg(escapedCode)}, ${jsArg(escapedCompat)}, ${jsArg(escapedBattery)})" class="s3-row">
                    <div class="s3-ri">${uiIcon('device', 'w-5 h-5')}</div>
                    <div class="s3-rt">
                        <b dir="auto">${escapeHtmlValue(m.device_name)}</b>
                        ${m.model_code ? `<small dir="auto">الكود: ${escapeHtmlValue(m.model_code)}</small>` : ''}
                    </div>
                    ${S3_CHEV_SVG}
                </div>
            `;
        }).join('');
    } else {
        modelsHtml = `<div class="s3-empty">لا توجد موديلات متاحة${modelsError ? `<div class="s3-err" dir="ltr">${escapeHtmlValue(modelsError)}</div>` : ''}</div>`;
    }

    const html = `
        ${getHeaderTemplate(true)}
        ${s3BarHtml('renderBrandsScreen()', `اختر موديل <span style="color:var(--s3-t)">(${escapeHtmlValue(brand)})</span>`)}
        <div class="s3-scroll">
            ${modelsHtml}
        </div>
    `;
    document.getElementById('appContainer').innerHTML = html;
    loadDynamicMenuIntoSidebar();
}

// ================= اختيار الموديل ← صفحة العرض مباشرة =================
// (الاسم القديم محفوظ عشان كارت الموديل بينادي عليه). قطعة الغيار اتختارت قبل كده في أول الرحلة.
async function renderPartsScreenAfterModel(modelName = '', modelCode = '', screenCompat = '', batteryModel = '') {
    selectedModel = modelName;
    selectedModelCode = modelCode ? decodeURIComponent(modelCode) : '';
    currentScreenCompatibility = screenCompat ? decodeURIComponent(screenCompat) : '';
    currentBatteryModel = batteryModel ? decodeURIComponent(batteryModel) : '';
    renderPartDetailsFinal(selectedPart);
}

async function renderPartDetailsFinal(partName = '') {
    selectedPart = partName;
    if (currentFlow === 'alerts' || currentFlow === 'compat') {
        renderModelPartResultScreen(currentFlow, partName);
        return;
    }
    renderBuyPartScreen(partName);
}


// ================= الشاشة النهائية: تنبيهات / توافقات (الموديل + قطعة الغيار) =================
// التنبيهات: بتجيب جدول الماركة من مركز البيانات، وتدوّر على صف الموديل (تطابق تام على الاسم).
// التوافقات: بتجيب صف الموديل مباشرة من الدالة get_compatibility.
function mprNorm(v) {
    return String(v ?? '').toLowerCase().replace(/\s+/g, '');
}

const MPR_CONFIG = {
    alerts: {
        title: 'تنبيهات الصيانة',
        splitRe: /\r\n|\n|\r/,
        empty: 'لا توجد تنبيهات صيانة لهذه القطعة'
    },
    compat: {
        title: 'التوافقات',
        splitRe: /\r\n|\n|\r|,|،/,
        empty: 'لا توجد توافقات لهذه القطعة'
    }
};

function mprItems(raw, splitRe) {
    return String(raw ?? '').split(splitRe).map(x => x.trim()).filter(Boolean);
}

function mprAlertItemHtml(text) {
    return `
        <div class="s3-alert">
            <svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z"></path></svg>
            <div style="flex:1" dir="auto">${escapeHtmlValue(text)}</div>
        </div>`;
}

function mprChipHtml(text) {
    return `<span class="s3-chip" dir="auto">${escapeHtmlValue(text)}</span>`;
}

function mprSectionHtml(title, items, kind, emptyText, chipFn) {
    const body = items.length
        ? (kind === 'alerts'
            ? `<div class="s3-alerts">${items.map(mprAlertItemHtml).join('')}</div>`
            : `<div class="s3-chips">${items.map(x => (chipFn || mprChipHtml)(x)).join('')}</div>`)
        : `<div class="s3-note">${escapeHtmlValue(emptyText)}</div>`;
    return `
        <div class="s3-sec">
            <div class="s3-sec-h">
                <b>${escapeHtmlValue(title)}</b>
                <span class="s3-count">${items.length}</span>
            </div>
            ${body}
        </div>`;
}

// ---------- إطار صفحة العرض (الهيدر + رجوع للموديلات + عنوان + صندوق النتائج mprBox) ----------
function mprShellHtml(title) {
    s3InjectStyles();
    return `
        ${getHeaderTemplate(true)}
        ${s3BarHtml(mprBackAction(), `${escapeHtmlValue(title)} <span style="color:var(--s3-t)">(${escapeHtmlValue(selectedBrand)})</span>`)}
        <div id="mprBox" class="s3-scroll s3-box"></div>
    `;
}

function mprBackAction() {
    return `renderModelsScreen(${jsArg(selectedBrand)})`;
}

// headImgHtml: مربع صورة المجموعة (من giHeadImgHtml). لو فاضي → المربع مش بيظهر خالص لحد ما تتحمّل صورة.
function mprHeaderCardHtml(partName, headImgHtml = '') {
    return `
        <div class="s3-head s3-head2">
            ${headImgHtml}
            <div class="s3-head-info">
                <small dir="auto">${escapeHtmlValue(selectedBrand)}</small>
                <b dir="auto">${escapeHtmlValue(selectedModel)}</b>
                <span class="s3-head-chip" dir="auto">${escapeHtmlValue(partName)}</span>
            </div>
        </div>`;
}

function mprErrorSectionHtml(title, msg) {
    return `
        <div class="s3-sec">
            <div class="s3-sec-h"><b>${escapeHtmlValue(title)}</b></div>
            <div class="s3-errt" dir="auto">${escapeHtmlValue(msg)}</div>
        </div>`;
}

// بيرجّع أقسام HTML (قسم للتنبيهات/التوافقات، وقسم تاني لمجموعات التوافق لو موجود). بيرمي Error برسالة واضحة لو حصل خطأ.
async function mprBuildSections(kind, partName) {
    const cfg = MPR_CONFIG[kind];
    const slug = (typeof sdcBrandSlug === 'function') ? sdcBrandSlug(selectedBrand) : '';
    const partKey = (typeof sdcPartSuffix === 'function') ? sdcPartSuffix(partName) : '';
    if (!slug) throw new Error('الماركة غير معروفة: ' + selectedBrand);
    if (!partKey) throw new Error(`قطعة الغيار "${partName}" غير مربوطة بعمود في الجدول`);

    let row = null, mainCol, groupsCol;

    if (kind === 'compat') {
        // الدالة الجديدة: بترجّع صف الموديل بس (أو null)
        const { data, error } = await supabaseClient.rpc('get_compatibility', {
            p_brand: slug,
            p_model_name: selectedModel
        });
        if (error) throw new Error(error.message);

        row = data;
        if (typeof row === 'string') { try { row = JSON.parse(row); } catch (e) { row = null; } }

        mainCol = `${slug}_model_${partKey}_compatibility`;
        groupsCol = `${slug}_model_${partKey}_compatibility_selected_groups`;

        if (row && !(mainCol in row) && !(groupsCol in row)) {
            throw new Error(`لا يوجد عمود للقطعة "${partName}" في الجدول`);
        }
    } else {
        // الدالة الجديدة: بترجّع صف الموديل بس (أو null)
        const { data, error } = await supabaseClient.rpc('get_maintenance_alerts', {
            p_brand: slug,
            p_model_name: selectedModel
        });
        if (error) throw new Error(error.message);

        row = data;
        if (typeof row === 'string') { try { row = JSON.parse(row); } catch (e) { row = null; } }

        // أعمدة التنبيهات: {brand}_{part}_maintenance_alerts (من غير كلمة model)
        mainCol = `${slug}_${partKey}_maintenance_alerts`;
        groupsCol = null;

        if (row && !(mainCol in row)) {
            throw new Error(`لا يوجد عمود للقطعة "${partName}" في الجدول`);
        }
    }

    const sections = [];
    if (mainCol) {
        const items = row ? mprItems(row[mainCol], cfg.splitRe) : [];
        sections.push(mprSectionHtml(kind === 'alerts' ? `تنبيهات صيانة ${partName}` : `توافقات ${partName}`, items, kind, cfg.empty));
    }
    if (groupsCol) {
        const items = row ? mprItems(row[groupsCol], cfg.splitRe) : [];
        // صورة المجموعة بتتحط جوه مربع الهيدر فوق (مش قسم لوحده)
        sections.headImg = giHeadImgHtml(slug, partKey, items);
        sections.push(mprSectionHtml(`مجموعات توافق ${partName}`, items, kind, cfg.empty, x => mprGroupChipHtml(slug, partKey, x)) + giAdminBarHtml(slug, partKey));
    }
    return sections;
}

// ---------- الشاشة النهائية لرحلة التوافقات أو التنبيهات ----------
async function renderModelPartResultScreen(kind, partName = '') {
    document.getElementById('appContainer').innerHTML = mprShellHtml(MPR_CONFIG[kind].title);
    loadDynamicMenuIntoSidebar();
    const box = document.getElementById('mprBox');

    try {
        const sections = await mprBuildSections(kind, partName);
        box.innerHTML = mprHeaderCardHtml(partName, sections.headImg || '') + sections.join('');
    } catch (err) {
        console.error('Model part result error:', err);
        box.innerHTML = mprHeaderCardHtml(partName) + mprErrorSectionHtml(MPR_CONFIG[kind].title, err.message);
    }
}

// ---------- الشاشة النهائية لرحلة شراء قطع الغيار ----------
// الترتيب: كود البطارية (لو القطعة بطارية) ← الشراء (التجار وأسعارهم) ← التوافقات ← التنبيهات
function mprBatteryCodeHtml() {
    return `
        <div class="s3-battery">
            <b>كود البطارية</b>
            <code dir="ltr">${currentBatteryModel ? escapeHtmlValue(currentBatteryModel) : '—'}</code>
        </div>`;
}

// ---------- قسم الشراء: كارت لكل تاجر وأسعاره (من دالة get_spare_part_prices_for_buyers) ----------
// بيحوّل أعمدة الأسعار (سعر <النوع> "جملة" / "قطاعى") لجدول صغير: النوع | جملة | قطاعى
function mprPriceTableHtml(prices) {
    const types = [];
    const map = {};
    let hasWholesale = false;
    (prices || []).forEach(p => {
        const m = String(p.label).match(/^\s*سعر\s*(.*?)\s*"(جملة|قطاعى)"\s*$/);
        const type = m ? m[1].trim() : String(p.label);
        const kind = m ? m[2] : 'سعر';
        if (kind === 'جملة') hasWholesale = true;
        if (!(type in map)) { map[type] = {}; types.push(type); }
        map[type][kind] = p.value;
    });
    const fmt = v => (v === undefined || v === null) ? '—' : Number(v).toLocaleString('en-US');
    // الفنى بيشوف القطاعى بس (السيرفر مش بيبعت أسعار الجملة له)، فبنخفى عمود الجملة
    const gridStyle = `grid-template-columns:${hasWholesale ? '1.5fr 1fr 1fr' : '1.5fr 1fr'}`;
    const priceCell = (v, span = false) => `<div class="v" ${span ? 'style="grid-column:span 2"' : ''} dir="ltr">${escapeHtmlValue(fmt(v))}</div>`;

    const rows = types.map(type => {
        const r = map[type];
        let cells;
        if (r['سعر'] !== undefined) {
            cells = priceCell(r['سعر'], hasWholesale);
        } else {
            cells = (hasWholesale ? priceCell(r['جملة']) : '') + priceCell(r['قطاعى']);
        }
        return `
            <div class="s3-pr" style="${gridStyle}">
                <div class="n" dir="auto">${escapeHtmlValue(type || 'السعر')}</div>
                ${cells}
            </div>`;
    }).join('');

    return `
        <div class="s3-ph" style="${gridStyle}">
            <div>النوع</div>${hasWholesale ? '<div class="c">جملة</div>' : ''}<div class="c">قطاعى</div>
        </div>
        ${rows}`;
}

function mprSellerCardHtml(seller, groupBased) {
    const items = (seller.items || []).map(it => `
        <div class="s3-item">
            ${groupBased && it.key ? `<div class="s3-chips">${mprChipHtml(it.key)}</div>` : ''}
            ${mprPriceTableHtml(it.prices)}
        </div>`).join('');
    return `
        <div class="s3-seller">
            <div class="s3-seller-h">
                <i><svg fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 10h18M5 10v10h14V10M4 10l1-6h14l1 6"></path></svg></i>
                <b dir="auto">${escapeHtmlValue(seller.seller_name)}</b>
            </div>
            ${items}
        </div>`;
}

async function mprBuildPurchaseSection(partName) {
    const slug = (typeof sdcBrandSlug === 'function') ? sdcBrandSlug(selectedBrand) : '';
    const partKey = (typeof sdcPartSuffix === 'function') ? sdcPartSuffix(partName) : '';
    if (!slug) throw new Error('الماركة غير معروفة: ' + selectedBrand);
    if (!partKey) throw new Error(`قطعة الغيار "${partName}" غير مربوطة بجدول أسعار`);

    const { data, error } = await supabaseClient.rpc('get_spare_part_prices_for_buyers', {
        p_brand: slug,
        p_part: partKey,
        p_model_name: selectedModel,
        p_user_id: currentUserId
    });
    if (error) throw new Error(error.message);

    let payload = data;
    if (typeof payload === 'string') { try { payload = JSON.parse(payload); } catch (e) {} }
    const sellers = payload && Array.isArray(payload.sellers) ? payload.sellers : [];
    const groupBased = !!(payload && payload.group_based);

    const title = `
        <div class="s3-buy-title">
            <b>الشراء · ${sellers.length} ${sellers.length === 1 ? 'عرض' : 'عروض'}</b>
            ${sellers.length > 1 ? '<small>اسحب لعروض أكثر</small>' : ''}
        </div>`;

    if (!sellers.length) {
        return [`
            <div class="s3-sec">
                <div class="s3-sec-h"><b>الشراء</b></div>
                <div class="s3-note">لا يوجد تجار عارضين لهذه القطعة حالياً</div>
            </div>`];
    }
    return [title, ...sellers.map(sl => mprSellerCardHtml(sl, groupBased))];
}

async function renderBuyPartScreen(partName = '') {
    document.getElementById('appContainer').innerHTML = mprShellHtml('شراء قطعة غيار');
    loadDynamicMenuIntoSidebar();
    const box = document.getElementById('mprBox');

    const partKey = (typeof sdcPartSuffix === 'function') ? sdcPartSuffix(partName) : '';
    const [purchaseRes, compatRes, alertsRes] = await Promise.allSettled([
        mprBuildPurchaseSection(partName),
        mprBuildSections('compat', partName),
        mprBuildSections('alerts', partName)
    ]);

    const part = (res, title) => res.status === 'fulfilled'
        ? res.value.join('')
        : mprErrorSectionHtml(title, res.reason && res.reason.message ? res.reason.message : 'حدث خطأ');

    box.innerHTML = [
        mprHeaderCardHtml(partName, compatRes.status === 'fulfilled' ? (compatRes.value.headImg || '') : ''),
        partKey === 'battery' ? mprBatteryCodeHtml() : '',
        part(purchaseRes, 'الشراء'),
        part(compatRes, `توافقات ${partName}`),
        part(alertsRes, `تنبيهات صيانة ${partName}`)
    ].join('');
}
// ===== صور قطع الغيار في شاشة "اختر قطعة الغيار" =====
const PART_IMG_KEYS = ['screen', 'battery', 'back_cover', 'charging_flex_cable', 'charging_linking_flex_cable', 'screen_linking_flex_cable', 'power_flex_cable', 'frame', 'middle_frame', 'external_speaker', 'internal_speaker', 'loud_speaker', 'socket'];
function partImgKey(part) {
    let k = '';
    try { k = sdcPartSuffix(part); } catch (e) { k = ''; }
    return PART_IMG_KEYS.includes(k) ? k : '';
}
function partPicHtml(part) {
    return partImgKey(part) ? '' : `<div class="s3-ci">${uiIcon('cog', 'w-6 h-6')}</div>`;
}
function partTileAttrs(part) {
    const k = partImgKey(part);
    if (!k) return ' class="s3-tile"';
    return ` class="s3-tile has-img" style="--card-img:url('${k}.webp');min-height:170px;justify-content:flex-end"`;
}
// ===== صور الماركات في شاشة "اختر الماركة" (الكرت بحجم الصورة والاسم فوقها) =====
const BRAND_IMG_KEYS = ['htc', 'infinix', 'oppo', 'itel', 'apple', 'techno', 'redmi', 'realme', 'samsung', 'vivo', 'nokia', 'huawei', 'honor'];
function brandImgKey(brand) {
    let k = '';
    try { k = sdcBrandSlug(brand); } catch (e) { k = ''; }
    return BRAND_IMG_KEYS.includes(k) ? k : '';
}
function brandTileCss() {
    if (document.getElementById('brandTileCss')) return;
    const st = document.createElement('style');
    st.id = 'brandTileCss';
    st.textContent = `
html body #appContainer .s3-tile.brand-tile{aspect-ratio:1/1;min-height:0;padding:0;justify-content:flex-end;align-items:stretch;border:1px solid rgba(255,255,255,.12);color:#fff;background-color:#0b120b !important;background-image:linear-gradient(0deg,rgba(0,0,0,.78) 0%,rgba(0,0,0,0) 42%),var(--card-img) !important;background-size:cover !important;background-position:center !important;background-repeat:no-repeat !important}
html body #appContainer .s3-tile.brand-tile h3{color:#fff;text-align:center;padding:0 8px 10px;text-shadow:0 2px 8px rgba(0,0,0,.8)}
html body #appContainer .s3-tile.brand-tile .lbl-en{color:#fff;opacity:.85}`;
    document.head.appendChild(st);
}
function brandTileAttrs(brand) {
    const k = brandImgKey(brand);
    if (!k) return ' class="s3-tile"';
    brandTileCss();
   return ` class="s3-tile brand-tile" style="--card-img:url('${k}.webp')"`;
}
function brandPicHtml(brand) {
    return brandImgKey(brand) ? '' : `<div class="s3-ci">${uiIcon('device', 'w-6 h-6')}</div>`;
}

// ================= إدارة مجموعات التوافقات (للأدمن فقط) - النسخة 2 =================
// بيستخدم اللي في dashboard.js: supabaseClient, currentUserId, showSystemAlert, escapeHtmlValue,
// getHeaderTemplate, s3BarHtml, s3InjectStyles, loadDynamicMenuIntoSidebar, sdcBrandSlug, sdcPartSuffix, uiIcon.

const CADM_CSS = `
.cadm-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.cadm-row>*{flex:1;min-width:120px}
.cadm-in,.cadm-sel,.cadm-ta{width:100%;padding:10px 12px;border-radius:14px;border:1px solid var(--s3-line);background:var(--s3-card);color:var(--s3-ink);font:inherit;font-size:.85rem}
.cadm-ta{min-height:130px;direction:ltr;text-align:left;font-family:ui-monospace,Menlo,monospace;font-size:.75rem;white-space:pre}
.cadm-btn{padding:10px 16px;border-radius:14px;border:1px solid var(--s3-line);background:var(--s3-soft);color:var(--s3-ink);font:inherit;font-weight:800;font-size:.82rem;cursor:pointer}
.cadm-btn.pri{background:var(--s3-g);color:#0E1317;border-color:transparent}
.cadm-btn.del{background:var(--s3-redbg);color:var(--s3-red);border-color:transparent}
.cadm-btn:disabled{opacity:.5}
.cadm-sw{display:flex;align-items:center;gap:8px;font-size:.84rem;padding:6px 0;color:var(--s3-ink)}
.cadm-grp{padding:10px 0;border-bottom:1px solid var(--s3-line)}
.cadm-grp:last-child{border-bottom:0}
.cadm-grp-h{display:flex;align-items:center;justify-content:space-between;gap:8px;margin-bottom:6px}
.cadm-list{max-height:300px;overflow:auto;border:1px solid var(--s3-line);border-radius:14px;padding:6px 10px;background:var(--s3-card)}
.cadm-m{display:flex;align-items:center;gap:8px;padding:7px 0;font-size:.84rem;border-bottom:1px solid var(--s3-line)}
.cadm-m:last-child{border-bottom:0}
.cadm-m.off{opacity:.5}
.cadm-m small{color:var(--s3-sub);font-size:.7rem}
.cadm-msg{font-size:.8rem;padding:8px 12px;border-radius:14px;background:var(--s3-soft);color:var(--s3-ink);line-height:1.7}
.cadm-msg.err{background:var(--s3-redbg);color:var(--s3-red)}
.cadm-x{cursor:pointer;margin-inline-start:6px;font-weight:800}
.cadm-hint{font-size:.74rem;color:var(--s3-sub);line-height:1.7}
`;
function cadmInjectStyles() {
    if (document.getElementById('cadm-style')) return;
    const s = document.createElement('style');
    s.id = 'cadm-style';
    s.textContent = CADM_CSS;
    (document.head || document.documentElement).appendChild(s);
}

// نفس منطق norm_model في قاعدة البيانات
function cadmNorm(name, slug) {
    return String(name || '').toLowerCase()
        .replace(new RegExp('^\\s*' + slug + '\\s*'), '')
        .replace(/[\s\-_]+/g, '');
}

function cadmEl(tag, props, kids) {
    const e = Object.assign(document.createElement(tag), props || {});
    (kids || []).forEach(k => e.append(k));
    return e;
}

async function cadmRpc(fn, args, where) {
    const { data, error } = await supabaseClient.rpc(fn, Object.assign({ p_user_id: currentUserId }, args || {}));
    if (error) {
        showSystemAlert('فشل ' + (where || fn), currentUserId || 'غير معروف', 'دالة ' + fn, error.message);
        throw error;
    }
    if (typeof data === 'string') { try { return JSON.parse(data); } catch (e) {} }
    return data;
}

const cadm = { brands: [], parts: [], modelsCache: {}, groups: [], part: '', partKey: '' };

// موديلات ماركة (من get_models زي باقي الموقع) مع كاش
async function cadmModels(slug) {
    if (cadm.modelsCache[slug]) return cadm.modelsCache[slug];
    const { data, error } = await supabaseClient.rpc('get_models', { p_brand: slug });
    if (error) throw error;
    let rows = data;
    if (typeof rows === 'string') { try { rows = JSON.parse(rows); } catch (e) { rows = []; } }
    cadm.modelsCache[slug] = (Array.isArray(rows) ? rows : []).map(r => r.model_name).filter(Boolean);
    return cadm.modelsCache[slug];
}
const cadmBrandName = slug => (cadm.brands.find(b => b.slug === slug) || { name: slug }).name;

// ---------- زرار الدخول: بيظهر للأدمن بس في الشاشة الرئيسية ----------
async function compatAdminMountEntry() {
    try {
        if (!currentUserId) return;
        const { data, error } = await supabaseClient.rpc('compat_is_admin', { p_user_id: currentUserId });
        if (error || data !== true) return;
        const host = document.getElementById('partitionsContainer');
        if (!host || document.getElementById('cadmEntry')) return;
        s3InjectStyles();
        const row = cadmEl('div', { id: 'cadmEntry', className: 's3-row', role: 'button', tabIndex: 0 });
        row.style.marginTop = '10px';
        row.innerHTML = `
            <div class="s3-ri">${uiIcon('link', 'w-5 h-5')}</div>
            <div class="s3-rt"><b>إدارة مجموعات التوافقات</b><small>تجربة نظام المجموعات (للأدمن)</small></div>
            ${S3_CHEV_SVG}`;
        row.addEventListener('click', renderCompatAdminScreen);
        host.after(row);
    } catch (e) { console.error('compatAdminMountEntry', e); }
}

// ---------- الشاشة ----------
async function renderCompatAdminScreen() {
    s3InjectStyles();
    cadmInjectStyles();
    document.getElementById('appContainer').innerHTML = `
        ${getHeaderTemplate(true)}
        ${s3BarHtml('renderMainDashboard()', 'إدارة مجموعات التوافقات')}
        <div id="cadmBox" class="s3-scroll s3-box"><div class="s3-empty">جاري التحميل...</div></div>`;
    loadDynamicMenuIntoSidebar();
    const box = document.getElementById('cadmBox');

    try {
        const [sw, brands, parts] = await Promise.all([
            cadmRpc('compat_admin_get_switch', {}, 'جلب المفاتيح'),
            supabaseClient.rpc('get_brands').then(r => { if (r.error) throw r.error; return r.data || []; }),
            supabaseClient.rpc('get_spare_parts').then(r => { if (r.error) throw r.error; return r.data || []; })
        ]);
        cadm.brands = brands.map(n => ({ name: n, slug: sdcBrandSlug(n) })).filter(b => b.slug);
        cadm.parts = parts.map(n => ({ name: n, key: sdcPartSuffix(n) })).filter(p => p.key);
        buildCompatAdmin(box, sw || {});
    } catch (err) {
        box.innerHTML = `<div class="s3-sec"><div class="s3-errt" dir="auto">${escapeHtmlValue(err.message || 'حدث خطأ')}</div></div>`;
    }
}

function buildCompatAdmin(box, sw) {
    box.innerHTML = '';

    // --- المفاتيح ---
    const useBox = cadmEl('input', { type: 'checkbox', checked: !!sw.use_groups });
    const strictBox = cadmEl('input', { type: 'checkbox', checked: !!sw.strict });
    const swMsg = cadmEl('div');
    const saveSwitch = async (key, el) => {
        try { await cadmRpc('compat_admin_set_switch', { p_key: key, p_value: el.checked }, 'تغيير المفتاح'); swMsg.textContent = 'تم حفظ المفتاح'; swMsg.className = 'cadm-msg'; }
        catch (e) { el.checked = !el.checked; }
    };
    useBox.addEventListener('change', () => saveSwitch('use_groups', useBox));
    strictBox.addEventListener('change', () => saveSwitch('strict', strictBox));

    const secSwitch = cadmEl('div', { className: 's3-sec' }, [
        cadmEl('div', { className: 's3-sec-h' }, [cadmEl('b', { textContent: 'التشغيل' })]),
        cadmEl('label', { className: 'cadm-sw' }, [useBox, 'تشغيل نظام المجموعات (لو مقفول الموقع يرجع للنص القديم فورًا)']),
        cadmEl('label', { className: 'cadm-sw' }, [strictBox, 'إخفاء النص القديم للماركات المعتمدة على المجموعات في القطعة']),
        swMsg
    ]);

    // --- اختيار القطعة ---
    const partSel = cadmEl('select', { className: 'cadm-sel' },
        cadm.parts.map((p, i) => cadmEl('option', { value: i, textContent: p.name })));
    const listBox = cadmEl('div');
    const editBox = cadmEl('div');
    const msg = cadmEl('div');
    const show = (text, isErr) => { msg.textContent = text; msg.className = 'cadm-msg' + (isErr ? ' err' : ''); msg.style.display = text ? '' : 'none'; };
    show('');

    const secPick = cadmEl('div', { className: 's3-sec' }, [
        cadmEl('div', { className: 's3-sec-h' }, [cadmEl('b', { textContent: 'القطعة' })]),
        cadmEl('div', { className: 'cadm-row' }, [partSel,
            cadmEl('button', { className: 'cadm-btn pri', textContent: 'عرض المجموعات', onclick: load })]),
        cadmEl('div', { className: 'cadm-hint', textContent: 'المجموعة الواحدة ممكن تجمع موديلات من ماركات مختلفة (مثلاً أوبو وريلمي).' })
    ]);
    const secGroups = cadmEl('div', { className: 's3-sec' }, [listBox]);
    secGroups.style.display = 'none';

    // --- الاستيراد من جدول ---
    const secMissing = buildMissingSection();
    const secImport = buildImportSection(partSel, () => { if (cadm.partKey) load(); else secMissing.reload(); }, show);

    box.append(secSwitch, secPick, msg, secGroups, editBox, secImport, secMissing);
    secMissing.reload();

    async function load() {
        const p = cadm.parts[partSel.value];
        if (!p) return;
        cadm.part = p.name; cadm.partKey = p.key;
        editBox.innerHTML = ''; show('');
        try {
            cadm.groups = (await cadmRpc('compat_admin_list', { p_part: p.key }, 'جلب المجموعات')) || [];
            drawGroups();
            secMissing.reload();
        } catch (err) { show(err.message || 'حدث خطأ', true); }
    }

    function drawGroups() {
        secGroups.style.display = '';
        listBox.innerHTML = '';
        listBox.append(cadmEl('div', { className: 's3-sec-h' }, [
            cadmEl('b', { textContent: 'مجموعات: ' + cadm.part }),
            cadmEl('span', { className: 's3-count', textContent: String(cadm.groups.length) })
        ]));
        listBox.append(cadmEl('button', { className: 'cadm-btn pri', textContent: '+ مجموعة جديدة', onclick: () => edit(null) }));
        if (!cadm.groups.length) listBox.append(cadmEl('div', { className: 's3-note', textContent: 'مفيش مجموعات للقطعة دي لسه' }));
        cadm.groups.forEach(g => {
            const del = cadmEl('button', { className: 'cadm-btn del', textContent: 'مسح' });
            del.addEventListener('click', async () => {
                if (!confirm('مسح مجموعة "' + g.group + '"؟')) return;
                try {
                    await cadmRpc('compat_admin_delete_group', { p_part: cadm.partKey, p_group: g.group }, 'مسح المجموعة');
                    show('تم مسح: ' + g.group);
                    load();
                } catch (e) { /* اتعرض في showSystemAlert */ }
            });
            const chips = cadmEl('div', { className: 's3-chips' }, g.members.map(m =>
                cadmEl('span', { className: 's3-chip', textContent: m.model + ' · ' + cadmBrandName(m.brand) })));
            listBox.append(cadmEl('div', { className: 'cadm-grp' }, [
                cadmEl('div', { className: 'cadm-grp-h' }, [
                    cadmEl('b', { textContent: g.group + ' (' + g.members.length + ')' }),
                    cadmEl('div', { className: 'cadm-row' }, [
                        cadmEl('button', { className: 'cadm-btn', textContent: 'تعديل', onclick: () => edit(g) }), del])
                ]),
                chips
            ]));
        });
    }

    function edit(g) {
        // الموديلات اللي في مجموعات تانية (من أي ماركة) بتتعطّل. القاعدة في قاعدة البيانات هتمنعها برضه
        const taken = {};
        cadm.groups.forEach(x => {
            if (g && x.group === g.group) return;
            x.members.forEach(m => { taken[m.brand + '|' + cadmNorm(m.model, m.brand)] = x.group; });
        });
        const chosen = new Map();   // مفتاح: brand|norm
        (g ? g.members : []).forEach(m => chosen.set(m.brand + '|' + cadmNorm(m.model, m.brand), { brand: m.brand, model: m.model }));

        const nameIn = cadmEl('input', { className: 'cadm-in', value: g ? g.group : '', placeholder: 'اسم المجموعة' });
        const brandSel = cadmEl('select', { className: 'cadm-sel' },
            cadm.brands.map(b => cadmEl('option', { value: b.slug, textContent: b.name })));
        const search = cadmEl('input', { className: 'cadm-in', placeholder: 'بحث في موديلات الماركة' });
        const counter = cadmEl('span', { className: 's3-count' });
        const chipsBox = cadmEl('div', { className: 's3-chips' });
        const list = cadmEl('div', { className: 'cadm-list' });
        let models = [];

        function drawChips() {
            chipsBox.innerHTML = '';
            chosen.forEach((v, k) => {
                const x = cadmEl('span', { className: 'cadm-x', textContent: '×' });
                x.addEventListener('click', () => { chosen.delete(k); drawChips(); draw(); });
                chipsBox.append(cadmEl('span', { className: 's3-chip' }, [v.model + ' · ' + cadmBrandName(v.brand), x]));
            });
            counter.textContent = chosen.size;
        }

        function draw() {
            list.innerHTML = '';
            const slug = brandSel.value;
            const q = search.value.trim().toLowerCase();
            models.filter(m => !q || m.toLowerCase().includes(q)).forEach(m => {
                const key = slug + '|' + cadmNorm(m, slug);
                const other = taken[key];
                const cb = cadmEl('input', { type: 'checkbox', checked: chosen.has(key), disabled: !!other });
                cb.addEventListener('change', () => {
                    if (cb.checked) chosen.set(key, { brand: slug, model: m }); else chosen.delete(key);
                    drawChips();
                });
                const label = cadmEl('label', { className: 'cadm-m' + (other ? ' off' : '') }, [cb, cadmEl('span', { textContent: m })]);
                if (other) label.append(cadmEl('small', { textContent: '(في مجموعة: ' + other + ')' }));
                list.append(label);
            });
            if (!list.childNodes.length) list.append(cadmEl('div', { className: 's3-note', textContent: 'مفيش موديلات' }));
        }

        async function loadBrand() {
            list.innerHTML = '';
            list.append(cadmEl('div', { className: 's3-note', textContent: 'جاري التحميل...' }));
            try { models = await cadmModels(brandSel.value); } catch (e) { models = []; show(e.message || 'تعذر جلب الموديلات', true); }
            draw();
        }
        brandSel.addEventListener('change', loadBrand);
        search.addEventListener('input', draw);

        const saveBtn = cadmEl('button', { className: 'cadm-btn pri', textContent: 'حفظ' });
        saveBtn.addEventListener('click', async () => {
            if (!nameIn.value.trim()) return show('اكتب اسم المجموعة', true);
            if (chosen.size < 1) return show('اختار موديل واحد على الأقل', true);
            saveBtn.disabled = true;
            try {
                const res = await cadmRpc('compat_admin_save_group', {
                    p_part: cadm.partKey, p_group: nameIn.value.trim(),
                    p_members: [...chosen.values()], p_old_group: g ? g.group : null
                }, 'حفظ المجموعة');
                editBox.innerHTML = '';
                show(res || 'تم الحفظ');
                load();
            } catch (e) { saveBtn.disabled = false; }
        });
        const cancelBtn = cadmEl('button', { className: 'cadm-btn', textContent: 'إلغاء', onclick: () => { editBox.innerHTML = ''; } });

        editBox.innerHTML = '';
        editBox.append(cadmEl('div', { className: 's3-sec' }, [
            cadmEl('div', { className: 's3-sec-h' }, [cadmEl('b', { textContent: g ? 'تعديل: ' + g.group : 'مجموعة جديدة' }), counter]),
            nameIn,
            cadmEl('div', { className: 'cadm-hint', textContent: 'الأعضاء المختارين (من كل الماركات). اضغط × للشيل:' }),
            chipsBox,
            cadmEl('div', { className: 'cadm-hint', textContent: 'اختار ماركة وعلّم الموديلات اللي تضيفها:' }),
            brandSel, search, list,
            cadmEl('div', { className: 'cadm-row' }, [saveBtn, cancelBtn])
        ]));
        drawChips();
        loadBrand();
        editBox.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// ---------- أدوات الاستيراد ----------
// فواصل الموديلات: أي علامة ما عدا المسافة و + (لأنهم جزء من الاسم زي "A57 4G" و"Note 10+")
const CADM_SEP = /[\/\\,،;؛|\-–—\.\r\n]+/;
const cadmSplit = cell => String(cell || '').replace(/["“”]/g, '').split(CADM_SEP).map(x => x.trim()).filter(Boolean);

// قراءة جدول منسوخ من Excel/Sheets (أعمدة بـ Tab). بيدعم الخلية اللي فيها سطر جديد (بتتحط بين علامات تنصيص)
function cadmParseTSV(text) {
    const rows = []; let row = [], cell = '', q = false;
    for (let i = 0; i < text.length; i++) {
        const ch = text[i];
        if (q) {
            if (ch === '"') { if (text[i + 1] === '"') { cell += '"'; i++; } else q = false; }
            else cell += ch;
        } else if (ch === '"' && cell === '') q = true;
        else if (ch === '\t') { row.push(cell); cell = ''; }
        else if (ch === '\n' || ch === '\r') { if (ch === '\r' && text[i + 1] === '\n') i++; row.push(cell); rows.push(row); row = []; cell = ''; }
        else cell += ch;
    }
    if (cell !== '' || row.length) { row.push(cell); rows.push(row); }
    return rows.map(r => r.map(c => c.trim())).filter(r => r.some(Boolean));
}

// ملف يفتح في Excel: الماركة | اسم الجهاز | كود البطارية
function cadmDownloadMissing(rows) {
    const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const csv = '\uFEFF' + ['الماركة', 'اسم الجهاز', 'كود البطارية'].map(q).join(',') + '\r\n' +
        rows.map(m => [cadmBrandName(m.brand), m.model, m.battery_code || ''].map(q).join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: 'missing-models.csv' });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ---------- قايمة: موديلات في التوافقات وليست في الموقع (بتتحدّث لوحدها) ----------
function buildMissingSection() {
    const count = cadmEl('span', { className: 's3-count', textContent: '0' });
    const chips = cadmEl('div', { className: 's3-chips' });
    const dl = cadmEl('button', { className: 'cadm-btn pri', textContent: 'تحميل Excel (الماركة | اسم الجهاز | كود البطارية)' });
    const refresh = cadmEl('button', { className: 'cadm-btn', textContent: 'تحديث' });
    const note = cadmEl('div', { className: 'cadm-hint', textContent: 'أي موديل يتسجل في مجموعة ومش موجود في موديلات الموقع بيظهر هنا، وبيختفي لوحده أول ما تضيفه للموقع. كود البطارية = اسم مجموعة البطارية اللي الموديل فيها.' });
    let rows = [];

    async function reload() {
        try {
            rows = (await cadmRpc('compat_admin_missing', {}, 'جلب الموديلات الناقصة')) || [];
        } catch (e) { return; }
        count.textContent = rows.length;
        chips.innerHTML = '';
        rows.slice(0, 80).forEach(r => chips.append(cadmEl('span', { className: 's3-chip',
            textContent: cadmBrandName(r.brand) + ' · ' + r.model + (r.battery_code ? ' · ' + r.battery_code : '') })));
        if (rows.length > 80) chips.append(cadmEl('span', { className: 'cadm-hint', textContent: '... و' + (rows.length - 80) + ' كمان (في ملف Excel)' }));
        if (!rows.length) chips.append(cadmEl('div', { className: 's3-note', textContent: 'مفيش موديلات ناقصة' }));
        dl.style.display = rows.length ? '' : 'none';
    }
    dl.addEventListener('click', () => cadmDownloadMissing(rows));
    refresh.addEventListener('click', reload);

    const el = cadmEl('div', { className: 's3-sec' }, [
        cadmEl('div', { className: 's3-sec-h' }, [cadmEl('b', { textContent: 'موديلات في التوافقات وليست في الموقع' }), count]),
        note, chips, cadmEl('div', { className: 'cadm-row' }, [dl, refresh])
    ]);
    el.reload = reload;
    return el;
}

// ---------- استيراد من جدول: كل سطر في Excel = مجموعة كاملة ----------
function buildImportSection(partSel, onDone, show) {
    const ta = cadmEl('textarea', { className: 'cadm-ta', placeholder: 'القطعة\tالموديلات\tاسم المجموعة (اختياري)\nscreen\tOPPO A17 / OPPO A17k / realme C35\nbattery\tOPPO A38 / OPPO A58 5G\tBLP123' });
    const allowBox = cadmEl('input', { type: 'checkbox' });
    const defBrandSel = cadmEl('select', { className: 'cadm-sel' },
        [cadmEl('option', { value: '', textContent: 'ماركة الموديلات اللي من غير اسم ماركة (اختياري)' })]
            .concat(cadm.brands.map(b => cadmEl('option', { value: b.slug, textContent: b.name }))));
    const out = cadmEl('div');
    const undoBox = cadmEl('div');
    const checkBtn = cadmEl('button', { className: 'cadm-btn', textContent: 'فحص' });
    const importBtn = cadmEl('button', { className: 'cadm-btn pri', textContent: 'استيراد', disabled: true });
    let parsed = null;

    const note = (text, err) => { out.innerHTML = ''; out.append(cadmEl('div', { className: 'cadm-msg' + (err ? ' err' : ''), textContent: text })); };
    const lines = (arr, max) => arr.slice(0, max).join('\n') + (arr.length > max ? '\n... و' + (arr.length - max) + ' كمان' : '');
    const addMsg = (text, err) => { const d = cadmEl('div', { className: 'cadm-msg' + (err ? ' err' : ''), textContent: text }); d.style.whiteSpace = 'pre-line'; out.append(d); };

    function resolvePart(cell) {
        const c = String(cell || '').trim(), l = c.toLowerCase();
        let k = ''; try { k = sdcPartSuffix(c); } catch (e) {}
        const p = cadm.parts.find(p => p.key === l || p.key === k || p.name === c);
        return p ? p.key : '';
    }
    function resolveBrand(cell) {
        const c = String(cell || '').trim().toLowerCase();
        let k = ''; try { k = sdcBrandSlug(cell); } catch (e) {}
        const b = cadm.brands.find(b => b.slug === c || b.slug === k || b.name.toLowerCase() === c);
        return b ? b.slug : '';
    }

    checkBtn.addEventListener('click', async () => {
        parsed = null; importBtn.disabled = true;
        const data = cadmParseTSV(ta.value);
        if (!data.length) return note('الصق الجدول الأول', true);
        if (['القطعة', 'part'].includes((data[0][0] || '').toLowerCase())) data.shift();
        note('جاري الفحص...');

        // فهرس موديلات كل الماركات (من نفس مصدر الموقع)
        const idx = {};
        await Promise.all(cadm.brands.map(async b => {
            const m = new Map();
            try { (await cadmModels(b.slug)).forEach(n => m.set(cadmNorm(n, b.slug), n)); } catch (e) {}
            idx[b.slug] = m;
        }));

        const fallbackPart = cadm.parts[partSel.value] ? cadm.parts[partSel.value].key : '';
        const defBrand = defBrandSel.value;
        const errors = [], rows = [], missing = [], missSeen = new Set();
        const usedNames = new Set(), owner = {}, groupsByPart = {};

        // تحديد الماركة والاسم الرسمي لكل موديل
        function resolveItem(item) {
            const first = item.split(/\s+/)[0];
            const pb = resolveBrand(first);
            if (pb) {
                const hit = idx[pb].get(cadmNorm(item, pb));
                return hit ? { brand: pb, model: hit, found: true } : { brand: pb, model: item, found: false };
            }
            const matches = cadm.brands.filter(b => idx[b.slug].has(cadmNorm(item, b.slug)));
            if (matches.length === 1) return { brand: matches[0].slug, model: idx[matches[0].slug].get(cadmNorm(item, matches[0].slug)), found: true };
            if (matches.length > 1) {
                const d = matches.find(b => b.slug === defBrand);
                if (d) return { brand: d.slug, model: idx[d.slug].get(cadmNorm(item, d.slug)), found: true };
                return { error: 'الاسم موجود في أكتر من ماركة (' + matches.map(b => b.name).join(' و ') + ')، اكتب اسم الماركة قبله' };
            }
            if (defBrand) return { brand: defBrand, model: item, found: false };
            return { error: 'ماركة غير معروفة، اكتب اسم الماركة قبل الموديل أو اختار ماركة افتراضية' };
        }

        data.forEach((c, i) => {
            const n = i + 1;
            const partCell = c.length >= 2 ? c[0] : '';
            const modelsCell = c.length >= 2 ? c[1] : c[0];
            const groupCell = c.length >= 3 ? c[2] : '';
            const part = partCell ? resolvePart(partCell) : fallbackPart;
            if (!part) return errors.push('سطر ' + n + ': قطعة غير معروفة "' + partCell + '"');
            const items = cadmSplit(modelsCell);
            if (!items.length) return errors.push('سطر ' + n + ': مفيش موديلات');

            const members = [], seen = new Set();
            items.forEach(it => {
                const r = resolveItem(it);
                if (r.error) return errors.push('سطر ' + n + ': "' + it + '" — ' + r.error);
                const k = r.brand + '|' + cadmNorm(r.model, r.brand);
                if (seen.has(k)) return;
                seen.add(k);
                members.push(r);
            });
            if (!members.length) return;

            let group = groupCell;
            if (group) {
                if (usedNames.has(part + '|' + group)) return errors.push('سطر ' + n + ': اسم المجموعة "' + group + '" مكرر في الجدول');
            } else {
                group = members[0].model + (members.length > 1 ? ' +' + (members.length - 1) : '');
                if (usedNames.has(part + '|' + group)) group += ' #' + n;
            }
            usedNames.add(part + '|' + group);
            (groupsByPart[part] = groupsByPart[part] || new Set()).add(group);

            members.forEach(m => {
                const k = part + '|' + m.brand + '|' + cadmNorm(m.model, m.brand);
                if (owner[k]) return errors.push('سطر ' + n + ': "' + m.model + '" موجود كمان في سطر ' + owner[k].row + ' (مجموعتين لنفس القطعة)');
                owner[k] = { row: n, group };
                rows.push({ part, group, brand: m.brand, model: m.model });
                if (!m.found) {
                    const mk = m.brand + '|' + cadmNorm(m.model, m.brand);
                    if (!missSeen.has(mk)) { missSeen.add(mk); missing.push({ brand: m.brand, model: m.model, battery_code: part === 'battery' ? group : '' }); }
                }
            });
        });

        // مقارنة مع المجموعات الموجودة: نفس الموديل في مجموعة تانية = خطأ، ونفس اسم المجموعة = هتتبدّل
        let replaced = 0;
        for (const part of Object.keys(groupsByPart)) {
            let existing = [];
            try { existing = (await cadmRpc('compat_admin_list', { p_part: part }, 'جلب المجموعات')) || []; } catch (e) { return note('تعذر فحص المجموعات الموجودة', true); }
            const taken = {};
            existing.forEach(g => g.members.forEach(m => { taken[m.brand + '|' + cadmNorm(m.model, m.brand)] = g.group; }));
            groupsByPart[part].forEach(gn => { if (existing.some(g => g.group === gn)) replaced++; });
            rows.filter(r => r.part === part).forEach(r => {
                const t = taken[r.brand + '|' + cadmNorm(r.model, r.brand)];
                if (t && t !== r.group) errors.push('"' + r.model + '" موجود في مجموعة "' + t + '" (استخدم نفس اسم المجموعة أو امسحها الأول)');
            });
        }

        const nGroups = new Set(rows.map(r => r.part + '|' + r.group)).size;
        out.innerHTML = '';
        addMsg('تم قراءة ' + rows.length + ' موديل في ' + nGroups + ' مجموعة' + (replaced ? ' (منهم ' + replaced + ' مجموعة موجودة هتتبدّل أعضاءها)' : '') + '.');
        if (errors.length) addMsg('أخطاء لازم تتصلح:\n' + lines([...new Set(errors)], 40), true);
        if (missing.length) {
            addMsg('موديلات مش موجودة في الموقع (' + missing.length + '):\n' + lines(missing.map(m => cadmBrandName(m.brand) + ' · ' + m.model), 40), true);
            out.append(cadmEl('button', { className: 'cadm-btn', textContent: 'تحميل الناقص لـ Excel', onclick: () => cadmDownloadMissing(missing) }));
        }
        parsed = { rows, errors, missing };
        refreshBtn();
    });

    function refreshBtn() {
        importBtn.disabled = !(parsed && parsed.rows.length && !parsed.errors.length && (!parsed.missing.length || allowBox.checked));
    }
    allowBox.addEventListener('change', refreshBtn);

    importBtn.addEventListener('click', async () => {
        if (!parsed) return;
        importBtn.disabled = true;
        try {
            const res = await cadmRpc('compat_admin_import', { p_rows: parsed.rows }, 'استيراد المجموعات');
            ta.value = ''; out.innerHTML = ''; parsed = null;
            show(res || 'تم الاستيراد');
            loadLast();
            onDone();
        } catch (e) { refreshBtn(); }
    });

    // التراجع عن آخر استيراد
    async function loadLast() {
        undoBox.innerHTML = '';
        let b = null;
        try { b = await cadmRpc('compat_admin_last_batch', {}, 'جلب آخر استيراد'); } catch (e) { return; }
        if (!b) return;
        const btn = cadmEl('button', { className: 'cadm-btn del', textContent: 'تراجع عن آخر استيراد' });
        btn.addEventListener('click', async () => {
            if (!confirm('التراجع عن آخر استيراد (' + b.summary + ')؟')) return;
            btn.disabled = true;
            try {
                show(await cadmRpc('compat_admin_undo_import', { p_batch_id: b.id }, 'التراجع'));
                loadLast(); onDone();
            } catch (e) { btn.disabled = false; }
        });
        undoBox.append(cadmEl('div', { className: 'cadm-hint', textContent: 'آخر استيراد: ' + b.summary + ' — ' + new Date(b.created_at).toLocaleString('ar-EG') }), btn);
    }
    loadLast();

    return cadmEl('div', { className: 's3-sec' }, [
        cadmEl('div', { className: 's3-sec-h' }, [cadmEl('b', { textContent: 'استيراد من جدول (نسخ ولصق من Excel)' })]),
        cadmEl('div', { className: 'cadm-hint', textContent: 'كل سطر = مجموعة. الأعمدة: القطعة | الموديلات | اسم المجموعة (اختياري). الموديلات في خلية واحدة بينها أي فاصل (/ \\ , ، ; | - . أو سطر جديد)، ما عدا المسافة و + لأنهم جزء من الاسم. لو العمود الأول مش موجود، القطعة بتتاخد من القايمة اللي فوق. لمجموعات البطارية اكتب كود البطارية في عمود اسم المجموعة. الماركة بتتعرف من اسم الموديل أو من موديلات الموقع.' }),
        defBrandSel, ta,
        cadmEl('label', { className: 'cadm-sw' }, [allowBox, 'استورد حتى لو فيه موديلات مش موجودة في الموقع']),
        cadmEl('div', { className: 'cadm-row' }, [checkBtn, importBtn]),
        out, undoBox
    ]);
}
