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

// أرقام الطراز لأسماء الأجهزة (للماركة وأخواتها). بترجّع دالة: الاسم ← "الاسم (الرقم)"
async function mprCodeLabeler(slug) {
    const fam = ((typeof CADM_FAMILIES !== 'undefined' && CADM_FAMILIES.find(f => f.includes(slug))) || [slug]);
    const slugs = [slug, ...fam.filter(b => b !== slug)];
    const key = n => String(n || '').toLowerCase().replace(/^\s*(samsung|galaxy|xiaomi|redmi|oppo|realme|huawei|honor|infinix|tecno|techno|itel|vivo|nokia|apple)\s+/g, '').replace(/^\s*galaxy\s+/, '').replace(/[\s\-_]+/g, '');
    const full = n => String(n || '').toLowerCase().replace(/[\s\-_]+/g, '');
    const exact = new Map(), loose = new Map();
    for (const b of slugs) {
        try { await cadmModels(b); } catch (e) { continue; }
        ((cadm.rowsCache || {})[b] || []).forEach(r => {
            const code = String(r.model_code || '').trim();
            if (!code) return;
            if (!exact.has(full(r.model_name))) exact.set(full(r.model_name), code);
            if (!loose.has(key(r.model_name))) loose.set(key(r.model_name), code);
        });
    }
    const one = n => exact.get(full(n)) || loose.get(key(n)) || '';
    return name => {
        const whole = one(name);
        if (whole) return `${name} (${whole})`;
        // اسم مجموعة فيه كذا جهاز: "A12 / A13"
        return String(name).split(/\s*[\/|]\s*/).map(p => (one(p) ? `${p} (${one(p)})` : p)).join(' / ');
    };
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
    const label = kind === 'compat' ? await mprCodeLabeler(slug) : (n => n);
    if (mainCol) {
        const items = row ? mprItems(row[mainCol], cfg.splitRe) : [];
        sections.push(mprSectionHtml(kind === 'alerts' ? `تنبيهات صيانة ${partName}` : `توافقات ${partName}`, items, kind, cfg.empty, kind === 'compat' ? (x => mprChipHtml(label(x))) : undefined));
    }
    if (groupsCol) {
       const items = row ? mprItems(row[groupsCol], cfg.splitRe).filter(x => !x.includes('(منفرد)')) : [];
        // صورة المجموعة بتتحط جوه مربع الهيدر فوق (مش قسم لوحده)
        sections.headImg = giHeadImgHtml(slug, partKey, items);
        sections.push(mprSectionHtml(`مجموعات توافق ${partName}`, items, kind, cfg.empty, x => mprGroupChipHtml(slug, partKey, x).replace(`<span>${escapeHtmlValue(x)}</span></span>`, () => `<span>${escapeHtmlValue(label(x))}</span></span>`)) + giAdminBarHtml(slug, partKey));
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

// ---------- شريط التنقل بين قطع نفس الموديل (سحب يمين وشمال) ----------
let mprPartsCache = null;
async function mprPartsStrip(current) {
    const box = document.getElementById('mprBox');
    if (!box) return;
    const strip = document.createElement('div');
    strip.className = 's3-parts';
    box.before(strip);
    if (!mprPartsCache) {
        try {
            const { data, error } = await supabaseClient.rpc('get_spare_parts');
            if (!error && data && data.length) mprPartsCache = data;
        } catch (e) { console.error('Parts strip error:', e); }
    }
    if (!strip.isConnected) return;
    // لو فشل الجلب نشيل الشريط، وأول فتح جاي هيحاول تاني
    if (!mprPartsCache) { strip.remove(); return; }
    strip.innerHTML = mprPartsCache.map(p => {
        const k = partImgKey(p);
        const on = p === current;
        const name = String(p).split(/\s+[-–—]\s+/)[0];
        return `<button type="button" class="s3-part${on ? ' on' : ''}" ${on ? 'aria-current="true"' : `onclick="renderPartDetailsFinal(${jsArg(p)})"`}>
            ${k ? `<img src="${k}.webp" alt="">` : uiIcon('cog', 'w-5 h-5')}<span>${escapeHtmlValue(name)}</span></button>`;
    }).join('');
    // نجيب القطعة المختارة في نص الشريط من غير ما الصفحة نفسها تتحرك
    const act = strip.querySelector('.on');
    if (act) {
        const a = act.getBoundingClientRect(), s = strip.getBoundingClientRect();
        strip.scrollBy({ left: a.left + a.width / 2 - (s.left + s.width / 2) });
    }
}

async function renderBuyPartScreen(partName = '') {
    document.getElementById('appContainer').innerHTML = mprShellHtml('شراء قطعة غيار');
    loadDynamicMenuIntoSidebar();
    const box = document.getElementById('mprBox');
    mprPartsStrip(partName);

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
const BRAND_IMG_KEYS = ['htc', 'infinix', 'oppo', 'itel', 'apple', 'techno', 'redmi', 'realme', 'samsung', 'vivo', 'nokia', 'huawei', 'honor', 'xiaomi'];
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

// ================= جداول مجموعات التوافقات (للأدمن فقط) =================
// المسار: عائلة الماركات ← القطعة ← جدول من عمودين (المجموعة = الموديلات | اسم المجموعة)
// بيستخدم اللي في dashboard.js: supabaseClient, currentUserId, showSystemAlert, escapeHtmlValue,
// getHeaderTemplate, s3BarHtml, s3InjectStyles, loadDynamicMenuIntoSidebar, sdcBrandSlug, sdcPartSuffix, uiIcon.

const CADM_CSS = `
.cadm-row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
.cadm-row>*{flex:1;min-width:110px}
.cadm-in,.cadm-sel,.cadm-ta{width:100%;padding:10px 12px;border-radius:14px;border:1px solid var(--s3-line);background:var(--s3-card);color:var(--s3-ink);font:inherit;font-size:.85rem}
.cadm-ta{min-height:110px;line-height:1.7}
.cadm-ta.mono{direction:ltr;text-align:left;font-family:ui-monospace,Menlo,monospace;font-size:.75rem;white-space:pre;min-height:130px}
.cadm-btn{padding:10px 16px;border-radius:14px;border:1px solid var(--s3-line);background:var(--s3-soft);color:var(--s3-ink);font:inherit;font-weight:800;font-size:.82rem;cursor:pointer}
.cadm-btn.pri{background:var(--s3-g);color:#0E1317;border-color:transparent}
.cadm-btn.del{background:var(--s3-redbg);color:var(--s3-red);border-color:transparent}
.cadm-btn:disabled{opacity:.5}
.cadm-sw{display:flex;align-items:center;gap:8px;font-size:.84rem;padding:6px 0;color:var(--s3-ink)}
.cadm-tbl{border:1px solid var(--s3-line);border-radius:18px;overflow:hidden;background:var(--s3-card)}
.cadm-tr{display:grid;grid-template-columns:minmax(0,2fr) minmax(0,1fr);gap:10px;padding:10px 12px;border-bottom:1px solid var(--s3-line);align-items:start}
.cadm-tr:last-child{border-bottom:0}
.cadm-tr.hd{background:var(--s3-soft);font-weight:800;font-size:.8rem;color:var(--s3-sub)}
.cadm-tr .acts{grid-column:1/-1;display:flex;gap:8px;justify-content:flex-end}
.cadm-tr .acts .cadm-btn{padding:6px 14px;font-size:.76rem}
.cadm-models{font-size:.84rem;line-height:1.8;word-break:break-word}
.cadm-name{font-weight:800;font-size:.86rem;word-break:break-word}
.cadm-msg{font-size:.8rem;padding:8px 12px;border-radius:14px;background:var(--s3-soft);color:var(--s3-ink);line-height:1.7;white-space:pre-line}
.cadm-msg.err{background:var(--s3-redbg);color:var(--s3-red)}
.cadm-hint{font-size:.74rem;color:var(--s3-sub);line-height:1.7}
.cv-wrap{overflow-x:auto;border:1px solid var(--s3-line);border-radius:18px;background:var(--s3-card)}
.cv-tbl{border-collapse:collapse;width:100%;min-width:660px;font-size:.78rem}
.cv-tbl th,.cv-tbl td{padding:8px 6px;border-bottom:1px solid var(--s3-line);text-align:center;white-space:nowrap;color:var(--s3-ink)}
.cv-tbl tr:last-child td{border-bottom:0}
.cv-tbl th{background:var(--s3-soft);color:var(--s3-sub);font-weight:800}
.cv-tbl td:first-child,.cv-tbl th:first-child{text-align:start;font-weight:800;position:sticky;inset-inline-start:0}
.cv-tbl td:first-child{background:var(--s3-card)}
.cv-cell{border:0;border-radius:10px;padding:4px 8px;font:inherit;font-weight:800;font-size:.74rem;cursor:pointer}
.cv-hi{background:var(--s3-g);color:#0E1317}
.cv-mid{background:#F5C451;color:#0E1317}
.cv-lo{background:var(--s3-redbg);color:var(--s3-red)}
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

const cadm = { brands: [], parts: [], fams: [], modelsCache: {}, fam: null, partObj: null, groupsAll: [] };

async function cadmModels(slug) {
    if (cadm.modelsCache[slug]) return cadm.modelsCache[slug];
    const { data, error } = await supabaseClient.rpc('get_models', { p_brand: slug });
    if (error) throw error;
    let rows = data;
    if (typeof rows === 'string') { try { rows = JSON.parse(rows); } catch (e) { rows = []; } }
    rows = Array.isArray(rows) ? rows : [];
    cadm.rowsCache = cadm.rowsCache || {};
    cadm.rowsCache[slug] = rows;
    cadm.modelsCache[slug] = rows.map(r => r.model_name).filter(Boolean);
    return cadm.modelsCache[slug];
}
const cadmBrandName = slug => (cadm.brands.find(b => b.slug === slug) || { name: slug }).name;

// عائلات الماركات المشتركة. أي ماركة برّه العائلات بتظهر لوحدها
const CADM_FAMILIES = [['oppo', 'realme'], ['xiaomi', 'redmi'], ['huawei', 'honor'], ['infinix', 'techno', 'tecno', 'itel']];
function cadmBuildFamilies() {
    const used = new Set(), out = [];
    CADM_FAMILIES.forEach(f => {
        const bs = cadm.brands.filter(b => f.includes(b.slug));
        if (bs.length) { bs.forEach(b => used.add(b.slug)); out.push(bs); }
    });
    cadm.brands.forEach(b => { if (!used.has(b.slug)) out.push([b]); });
    cadm.fams = out.map(bs => ({ brands: bs, slugs: bs.map(b => b.slug), name: bs.map(b => b.name).join(' + ') }));
}

// ---------- فواصل الموديلات: أي علامة ما عدا المسافة و + ----------
const CADM_SEP = /[\/\\,،;؛|\-–—\.\r\n]+/;
const cadmSplit = cell => String(cell || '').replace(/["“”]/g, '').split(CADM_SEP).map(x => x.trim()).filter(Boolean);

// قراءة جدول منسوخ من Excel/Sheets (أعمدة بـ Tab) وبيدعم الخلية اللي فيها سطر جديد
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

// مطابقة الموديلات مع موديلات الموقع (لماركات العائلة بس)
async function cadmFamIdx(brands) {
    const idx = {};
    await Promise.all(brands.map(async b => {
        const m = new Map();
        try { (await cadmModels(b.slug)).forEach(n => m.set(cadmNorm(n, b.slug), n)); } catch (e) {}
        idx[b.slug] = m;
    }));
    return idx;
}
function cadmBrandOfWord(word, brands) {
    const l = String(word).toLowerCase(); let k = '';
    try { k = sdcBrandSlug(word); } catch (e) {}
    return brands.find(b => b.slug === l || b.slug === k || b.name.toLowerCase() === l) || null;
}
function cadmResolveItem(item, brands, idx) {
    const first = item.split(/\s+/)[0];
    const pb = cadmBrandOfWord(first, brands);
    if (pb) {
        const hit = idx[pb.slug].get(cadmNorm(item, pb.slug));
        return { brand: pb.slug, model: hit || item, found: !!hit };
    }
    const other = cadmBrandOfWord(first, cadm.brands);
    if (other) return { error: 'الماركة ' + other.name + ' مش من العائلة دي', kind: 'outside' };
    const matches = brands.filter(b => idx[b.slug].has(cadmNorm(item, b.slug)));
    if (matches.length === 1) return { brand: matches[0].slug, model: idx[matches[0].slug].get(cadmNorm(item, matches[0].slug)), found: true };
    if (matches.length > 1) return { error: 'الاسم موجود في أكتر من ماركة (' + matches.map(b => b.name).join(' و ') + ')', kind: 'ambiguous', brands: matches };
    if (brands.length === 1) return { brand: brands[0].slug, model: item, found: false };
    return { error: 'مش عارف الماركة بتاعته', kind: 'unknown', brands: brands };
}
function cadmLev(a, b) {
    if (Math.abs(a.length - b.length) > 1) return 2;
    const d = Array.from({ length: a.length + 1 }, (_, i) => [i]);
    for (let j = 1; j <= b.length; j++) d[0][j] = j;
    for (let i = 1; i <= a.length; i++) for (let j = 1; j <= b.length; j++)
        d[i][j] = Math.min(d[i - 1][j] + 1, d[i][j - 1] + 1, d[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    return d[a.length][b.length];
}
// أقرب أسماء في الموقع لاسم مش متطابق (a96 ← OPPO A96 4G / OPPO A96 5G)
function cadmSuggest(item, brands, idx, limit) {
    limit = limit || 4;
    const out = [];
    brands.forEach(b => {
        const q = cadmNorm(item, b.slug);
        if (q.length < 2 || !idx[b.slug]) return;
        idx[b.slug].forEach((name, norm) => {
            if (norm === q) return;
            let score = null;
            if (norm.startsWith(q)) score = 1 + (norm.length - q.length) / 100;
            else if (norm.includes(q)) score = 2 + (norm.length - q.length) / 100;
            else if (q.length >= 4 && norm.length >= 4 && q.includes(norm)) score = 3 + (q.length - norm.length) / 100;
            else if (q.length >= 4 && cadmLev(q, norm) <= 1) score = 2.5;
            if (score !== null) out.push({ brand: b.slug, name, score });
        });
    });
    out.sort((x, y) => x.score - y.score);
    return out.slice(0, limit).map(o => ({ brand: o.brand, name: o.name }));
}

// قرارات المستخدم على الأسماء: fix = اختيار ماركة/اسم، text = اسم بديل، accept = كمّل بالاسم زي ما هو
function cadmNewOv() { return { fix: new Map(), text: new Map(), accept: new Set() }; }

// بترجّع: members (الجاهزين)، missing (مش في الموقع ومفيش اقتراح)، accepted، issues (محتاجة قرار)
function cadmResolveModels(text, brands, idx, ov) {
    ov = ov || cadmNewOv();
    const members = [], missing = [], accepted = [], errors = [], issues = [], seen = new Set();
    cadmSplit(text).forEach(it => {
        const cur = ov.text.get(it) || it;
        const r = ov.fix.get(it) || cadmResolveItem(cur, brands, idx);
        if (r.error) {
            issues.push({ item: it, kind: r.kind || 'unknown', msg: r.error,
                brandOptions: r.kind === 'outside' ? [] : (r.brands || []), suggestions: cadmSuggest(cur, brands, idx) });
            return;
        }
        const k = r.brand + '|' + cadmNorm(r.model, r.brand);
        if (seen.has(k)) return;
        seen.add(k);
        members.push({ brand: r.brand, model: r.model });
        if (!r.found) {
            const sg = cadmSuggest(cur, brands, idx);
            if (ov.accept.has(it)) accepted.push({ brand: r.brand, model: r.model });
            else if (sg.length) issues.push({ item: it, kind: 'missing', msg: 'مش موجود في الموقع', brandOptions: [], suggestions: sg, canAccept: true });
            else missing.push({ brand: r.brand, model: r.model, suggestions: [] });
        }
    });
    return { members, missing, accepted, errors, issues };
}
const cadmIssueText = is => '"' + is.item + '": ' + is.msg + (is.suggestions && is.suggestions.length ? ' — تقصد: ' + is.suggestions.map(x => x.name).join(' أو ') + '؟' : '');

// لوحة الأسئلة: بدل رسالة الخطأ، أزرار تختار منها
function cadmIssuesPanel(issues, ov, idx, brands, onChange) {
    const wrap = cadmEl('div');
    const multi = brands.length > 1;
    issues.forEach(is => {
        const box = cadmEl('div', { className: 'cadm-msg err' });
        box.style.marginTop = '6px';
        box.append(cadmEl('div', { textContent: '"' + is.item + '" — ' + is.msg }));
        const line = (label, kids) => {
            const r = cadmEl('div', { className: 'cadm-row' }, [cadmEl('span', { className: 'cadm-hint', textContent: label })].concat(kids));
            r.style.marginTop = '6px';
            box.append(r);
        };
        if (is.brandOptions && is.brandOptions.length) {
            line('الماركة؟', is.brandOptions.map(b => cadmEl('button', { className: 'cadm-btn', textContent: b.name, onclick: () => {
                const hit = idx[b.slug] && idx[b.slug].get(cadmNorm(is.item, b.slug));
                ov.fix.set(is.item, hit ? { brand: b.slug, model: hit, found: true } : { brand: b.slug, model: is.item, found: false });
                onChange();
            } })));
        }
        if (is.suggestions && is.suggestions.length) {
            line('تقصد؟', is.suggestions.map(sg => cadmEl('button', { className: 'cadm-btn', textContent: sg.name + (multi ? ' · ' + cadmBrandName(sg.brand) : ''), onclick: () => {
                ov.fix.set(is.item, { brand: sg.brand, model: sg.name, found: true });
                onChange();
            } })));
        }
        const extra = [];
        if (is.canAccept) extra.push(cadmEl('button', { className: 'cadm-btn', textContent: 'لا، كمّل بالاسم ده', onclick: () => { ov.accept.add(is.item); onChange(); } }));
        const inp = cadmEl('input', { className: 'cadm-in', placeholder: 'اكتب اسم تاني' });
        extra.push(inp, cadmEl('button', { className: 'cadm-btn pri', textContent: 'تمام', onclick: () => {
            if (!inp.value.trim()) return;
            ov.text.set(is.item, inp.value.trim()); ov.fix.delete(is.item);
            onChange();
        } }));
        line('أو:', extra);
        wrap.append(box);
    });
    return wrap;
}

// اسم تلقائي للمجموعة لو مكتوبش
// ---------- تعارض كود البطارية (اعتمد / احذف / استثناء) ----------
const cadmCfKey = (brand, model, group) => brand + '|' + cadmNorm(model, brand) + '|' + group;
async function cadmBatteryCheck(rows) {
    return (await cadmRpc('compat_admin_check_battery', { p_rows: rows.map(x => ({ group: x.group, brand: x.brand, model: x.model })) }, 'فحص كود البطارية')) || [];
}
// conflicts: [{brand, model, code, group}]، dec: كائن بيتملى بالقرارات، onChange: بتتنادى بعد أي اختيار، confirmFn: (اختياري) زرار تأكيد
function cadmBatteryPanel(conflicts, dec, onChange, confirmFn) {
    const DEC = [['approve', 'اعتمد الكود الجديد'], ['delete', 'احذف من المجموعة'], ['exception', 'استثناء']];
    const box = cadmEl('div', { className: 's3-sec' });
    const items = [];
    const allDone = () => conflicts.every(c => dec[cadmCfKey(c.brand, c.model, c.group)]);
    const okBtn = confirmFn ? cadmEl('button', { className: 'cadm-btn pri', textContent: 'تأكيد وحفظ', onclick: () => confirmFn() }) : null;
    function repaint() {
        items.forEach(it => it.btns.forEach(([k, b]) => { b.className = 'cadm-btn' + (dec[cadmCfKey(it.c.brand, it.c.model, it.c.group)] === k ? ' pri' : ''); }));
        if (okBtn) okBtn.disabled = !allDone();
    }
    function choose(c, k) { dec[cadmCfKey(c.brand, c.model, c.group)] = k; repaint(); onChange(); }
    box.append(cadmEl('div', { className: 'cadm-row' }, DEC.map(([k, t]) => cadmEl('button', { className: 'cadm-btn', textContent: t + ' للكل', onclick: () => { conflicts.forEach(c => { dec[cadmCfKey(c.brand, c.model, c.group)] = k; }); repaint(); onChange(); } }))));
    conflicts.forEach(c => {
        const btns = DEC.map(([k, t]) => [k, cadmEl('button', { className: 'cadm-btn', textContent: t, onclick: () => choose(c, k) })]);
        items.push({ c, btns });
        box.append(
            cadmEl('div', { className: 'cadm-hint', textContent: cadmBrandName(c.brand) + ' · ' + c.model + ' — كوده المسجل "' + c.code + '" وكود المجموعة "' + c.group + '"' }),
            cadmEl('div', { className: 'cadm-row' }, btns.map(x => x[1]))
        );
    });
    if (okBtn) box.append(okBtn);
    repaint();
    return box;
}

function cadmAutoName(members, taken) {
    let base = members[0].model + (members.length > 1 ? ' +' + (members.length - 1) : ''), name = base, i = 2;
    while (taken.has(name)) name = base + ' #' + (i++);
    return name;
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

// ---------- تقرير التغطية (قراءة فقط: مفيش أي كتابة في الداتابيز) ----------
const CADM_COV_PARTS = [['screen', 'شاشة'], ['battery', 'بطارية'], ['internal_speaker', 'سماعة داخلية'], ['external_speaker', 'سماعة خارجية'], ['socket', 'سوكت']];
const CADM_COV_LABEL = {
    screen: 'بدون مجموعة شاشة', battery: 'بدون مجموعة بطارية', internal_speaker: 'بدون مجموعة سماعة داخلية',
    external_speaker: 'بدون مجموعة سماعة خارجية', socket: 'بدون مجموعة سوكت',
    model_code: 'بدون رقم طراز', battery_code: 'بدون كود بطارية'
};

function cadmDownloadGaps(brand, kind, rows) {
    const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const csv = '﻿' + ['الماركة', 'اسم الجهاز', 'رقم الطراز', 'كود البطارية'].map(q).join(',') + '\r\n' +
        rows.map(m => [cadmBrandName(brand), m.model, m.model_code || '', m.battery_code || ''].map(q).join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: 'gaps-' + brand + '-' + kind + '.csv' });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// بيعرض الأجهزة الناقصة (kind = قطعة أو model_code أو battery_code) لماركة جوه host
// لو kind قطعة من الخمسة: تقدر تعلّم أجهزة وتعمل منها مجموعة أو تضيفها لمجموعة موجودة
const CADM_GROUP_KINDS = ['screen', 'battery', 'internal_speaker', 'external_speaker', 'socket'];
async function cadmGapsInto(host, brand, kind) {
    host.innerHTML = '';
    host.append(cadmEl('div', { className: 'cadm-hint', textContent: 'جاري التحميل...' }));
    let rows;
    try { rows = (await cadmRpc('compat_admin_gaps', { p_brand: brand, p_kind: kind }, 'جلب الأجهزة الناقصة')) || []; }
    catch (e) { host.innerHTML = ''; return; }
    host.innerHTML = '';
    const canGroup = CADM_GROUP_KINDS.includes(kind);
    if (kind === 'model_code') {
        const inputs = [];
        const list = cadmEl('div');
        rows.slice(0, 200).forEach(r => {
            const line = cadmEl('div');
            line.style.cssText = 'display:flex;gap:8px;align-items:center;margin:4px 0';
            const lab = cadmEl('span', { textContent: r.model });
            lab.style.flex = '1';
            const inp = cadmEl('input', { type: 'text', placeholder: 'رقم الطراز' });
            inp.style.cssText = 'width:150px;padding:4px 8px;border:1px solid #d1d5db;border-radius:8px';
            inp.dir = 'ltr';
            inputs.push([r.model, inp]);
            line.append(lab, inp); list.append(line);
        });
        const sv = cadmEl('button', { type: 'button', className: 'cadm-btn pri', textContent: 'حفظ أرقام الطراز' });
        const msg2 = cadmEl('div', { className: 'cadm-hint' });
        sv.addEventListener('click', async () => {
            const items = inputs.map(([model, inp]) => ({ model, code: inp.value.trim() })).filter(i => i.code);
            if (!items.length) { msg2.textContent = 'اكتب رقم طراز لجهاز واحد على الأقل'; return; }
            sv.disabled = true;
            try {
                const res = await cadmRpc('compat_admin_set_model_codes', { p_brand: brand, p_items: items }, 'حفظ أرقام الطراز');
                await cadmGapsInto(host, brand, kind);
                host.prepend(cadmEl('div', { className: 's3-note', textContent: String(res) }));
            } catch (e) { sv.disabled = false; msg2.textContent = 'ما اتحفظش. راجع الرسالة.'; }
        });
        const dl2 = cadmEl('button', { className: 'cadm-btn', textContent: 'تحميل Excel', onclick: () => cadmDownloadGaps(brand, kind, rows) });
        dl2.style.marginInlineStart = '6px';
        if (!rows.length) list.append(cadmEl('div', { className: 's3-note', textContent: 'مفيش ناقص هنا' }));
        if (rows.length > 200) list.append(cadmEl('span', { className: 'cadm-hint', textContent: 'أول 200 جهاز. احفظهم وهتظهر الباقي.' }));
        host.append(cadmEl('div', { className: 's3-sec' }, [
            cadmEl('div', { className: 's3-sec-h' }, [
                cadmEl('b', { textContent: cadmBrandName(brand) + ' — ' + (CADM_COV_LABEL[kind] || kind) }),
                cadmEl('span', { className: 's3-count', textContent: String(rows.length) })]),
            list, rows.length ? sv : cadmEl('span'), rows.length ? dl2 : cadmEl('span'), msg2
        ]));
        return;
    }
    const picked = new Set();
    const msg = cadmEl('div', { className: 'cadm-hint' });
    const chips = cadmEl('div', { className: 's3-chips' });
    rows.slice(0, 200).forEach(r => {
        const chip = cadmEl('span', { className: 's3-chip',
            textContent: r.model + (kind === 'battery' && r.battery_code ? ' · ' + r.battery_code : '') });
        if (canGroup) {
            chip.style.cursor = 'pointer';
            chip.addEventListener('click', () => {
                if (picked.has(r.model)) { picked.delete(r.model); chip.style.outline = ''; }
                else { picked.add(r.model); chip.style.outline = '2px solid #84cc16'; }
                msg.textContent = picked.size ? 'محدد: ' + picked.size : '';
            });
        }
        chips.append(chip);
    });
    if (!rows.length) chips.append(cadmEl('div', { className: 's3-note', textContent: 'مفيش ناقص هنا' }));
    if (rows.length > 200) chips.append(cadmEl('span', { className: 'cadm-hint', textContent: '... و' + (rows.length - 200) + ' كمان (في ملف Excel)' }));
    const dl = cadmEl('button', { className: 'cadm-btn pri', textContent: 'تحميل Excel', onclick: () => cadmDownloadGaps(brand, kind, rows) });
    dl.style.display = rows.length ? '' : 'none';
    const kn = s => String(s || '').toLowerCase().replace(/[\s\-_]+/g, '');
    const refresh = () => cadmGapsInto(host, brand, kind);
    const members = names => names.map(m => ({ brand, model: m }));
    const actions = cadmEl('div');
    actions.style.margin = '10px 0';

    if (canGroup && rows.length) {
        const mk = cadmEl('button', { type: 'button', className: 'cadm-btn pri', textContent: 'اعمل مجموعة من المحدد' });
        mk.addEventListener('click', async () => {
            if (!picked.size) { msg.textContent = 'علّم أجهزة الأول'; return; }
            const sel = rows.filter(r => picked.has(r.model));
            let def = '';
            if (kind === 'battery') {
                const codes = [...new Set(sel.map(r => kn(r.battery_code)).filter(Boolean))];
                if (codes.length > 1) { msg.textContent = 'الأجهزة المحددة أكوادها مختلفة. علّم أجهزة بنفس الكود.'; return; }
                def = (sel.find(r => r.battery_code) || {}).battery_code || '';
            }
            const name = prompt(kind === 'battery' ? 'كود المجموعة (اسمها):' : 'اسم المجموعة:', def);
            if (!name || !name.trim()) return;
            try {
                const res = await cadmRpc('compat_admin_save_group', { p_part: kind, p_group: name.trim(), p_members: members([...picked]), p_old_group: null }, 'حفظ المجموعة');
                await refresh(); host.prepend(cadmEl('div', { className: 's3-note', textContent: String(res || 'تم الحفظ') }));
            } catch (e) { msg.textContent = 'ما اتحفظتش. راجع الرسالة.'; }
        });
        const add = cadmEl('button', { type: 'button', className: 'cadm-btn', textContent: 'ضيف المحدد لمجموعة موجودة' });
        add.style.marginInlineStart = '6px';
        add.addEventListener('click', async () => {
            if (!picked.size) { msg.textContent = 'علّم أجهزة الأول'; return; }
            let groups;
            try { groups = (await cadmRpc('compat_admin_list', { p_part: kind }, 'جلب المجموعات')) || []; } catch (e) { return; }
            const name = prompt('اكتب اسم المجموعة بالظبط:\n' + groups.slice(0, 15).map(g => g.group).join(' | ') + (groups.length > 15 ? ' ...' : ''));
            if (!name) return;
            const g = groups.find(x => kn(x.group) === kn(name));
            if (!g) { msg.textContent = 'المجموعة مش موجودة'; return; }
            const sel = rows.filter(r => picked.has(r.model));
            if (kind === 'battery' && sel.some(r => r.battery_code && kn(r.battery_code) !== kn(g.group))) {
                msg.textContent = 'فيه أجهزة كودها مختلف عن المجموعة. ضيفها من تعديل المجموعة علشان تحسم التعارض.'; return;
            }
            try {
                const all = (g.members || []).map(m => ({ brand: m.brand, model: m.model })).concat(members([...picked]));
                const res = await cadmRpc('compat_admin_save_group', { p_part: kind, p_group: g.group, p_members: all, p_old_group: g.group }, 'حفظ المجموعة');
                await refresh(); host.prepend(cadmEl('div', { className: 's3-note', textContent: String(res || 'تم الحفظ') }));
            } catch (e) { msg.textContent = 'ما اتحفظتش. راجع الرسالة.'; }
        });
        actions.append(mk, add);

        if (kind === 'battery' && rows.some(r => r.battery_code)) {
            const auto = cadmEl('button', { type: 'button', className: 'cadm-btn', textContent: 'اعمل مجموعات من الأكواد' });
            auto.style.marginInlineStart = '6px';
            auto.addEventListener('click', async () => {
                const byCode = {};
                rows.filter(r => r.battery_code && kn(r.battery_code)).forEach(r => { (byCode[kn(r.battery_code)] = byCode[kn(r.battery_code)] || { name: r.battery_code, models: [] }).models.push(r.model); });
                const codes = Object.values(byCode);
                if (!codes.length) { msg.textContent = 'مفيش أكواد'; return; }
                let groups;
                try { groups = (await cadmRpc('compat_admin_list', { p_part: 'battery' }, 'جلب المجموعات')) || []; } catch (e) { return; }
                const exist = c => groups.find(g => kn(g.group) === kn(c.name));
                const nNew = codes.filter(c => !exist(c)).length;
                if (!confirm('هيتعمل ' + nNew + ' مجموعة جديدة وهيتضاف ' + (codes.length - nNew) + ' كود لمجموعات موجودة، بإجمالي ' + codes.reduce((n, c) => n + c.models.length, 0) + ' جهاز (اسم المجموعة = الكود).\nالأجهزة اللي من غير كود ما بتتلمسش. تكمّل؟')) return;
                auto.disabled = true; let done = 0, fail = [];
                for (const c of codes) {
                    msg.textContent = 'جاري: ' + (++done) + ' / ' + codes.length;
                    const g = exist(c);
                    try {
                        const all = (g ? (g.members || []).map(m => ({ brand: m.brand, model: m.model })) : []).concat(members(c.models));
                        await cadmRpc('compat_admin_save_group', { p_part: 'battery', p_group: g ? g.group : c.name, p_members: all, p_old_group: g ? g.group : null }, 'حفظ المجموعة');
                    } catch (e) { fail.push(c.name); }
                }
                await refresh();
                host.prepend(cadmEl('div', { className: 's3-note', textContent: 'خلص: ' + (codes.length - fail.length) + ' كود اتحفظ' + (fail.length ? '، وما اتحفظش: ' + fail.join(', ') : '') }));
            });
            actions.append(auto);
        }
    }

    host.append(cadmEl('div', { className: 's3-sec' }, [
        cadmEl('div', { className: 's3-sec-h' }, [
            cadmEl('b', { textContent: cadmBrandName(brand) + ' — ' + (CADM_COV_LABEL[kind] || kind) }),
            cadmEl('span', { className: 's3-count', textContent: String(rows.length) })]),
        chips, actions, msg, dl
    ]));
}

async function cadmCoverageScreen() {
    const box = cadmShell('renderCompatAdminScreen()', 'تغطية بيانات الموديلات');
    let rows;
    try { rows = (await cadmRpc('compat_admin_coverage', {}, 'جلب التغطية')) || []; }
    catch (e) { box.innerHTML = '<div class="s3-sec"><div class="s3-errt">تعذر جلب التغطية</div></div>'; return; }
    box.innerHTML = '';
    const detail = cadmEl('div');
    detail.style.marginTop = '12px';
    const cls = p => (p >= 90 ? 'cv-hi' : p >= 60 ? 'cv-mid' : 'cv-lo');
    const cell = (brand, kind, missing, total) => {
        const pct = total ? Math.round((total - missing) / total * 100) : 100;
        const b = cadmEl('button', { type: 'button', className: 'cv-cell ' + cls(pct),
            textContent: pct + '%' + (missing ? ' · ' + missing : ''), title: CADM_COV_LABEL[kind] });
        b.addEventListener('click', () => cadmGapsInto(detail, brand, kind));
        return cadmEl('td', {}, [b]);
    };
    const head = cadmEl('tr', {}, ['الماركة', 'الأجهزة'].concat(CADM_COV_PARTS.map(p => p[1]), ['بدون رقم طراز', 'بدون كود بطارية'])
        .map(t => cadmEl('th', { textContent: t })));
    const body = rows.map(r => cadmEl('tr', {}, [
        cadmEl('td', { textContent: cadmBrandName(r.brand) }),
        cadmEl('td', { textContent: String(r.total) })
    ].concat(
        CADM_COV_PARTS.map(p => cell(r.brand, p[0], r.total - ((r.covered || {})[p[0]] || 0), r.total)),
        [cell(r.brand, 'model_code', r.no_model_code, r.total), cell(r.brand, 'battery_code', r.no_battery_code, r.total)]
    )));
    box.append(
        cadmEl('div', { className: 'cadm-hint', textContent: 'النسبة = الأجهزة اللي داخل مجموعة ÷ كل الأجهزة، والرقم بعدها = عدد الناقص. اضغط على أي خانة تشوف الأجهزة الناقصة وتنزّلها Excel.' }),
        cadmEl('div', { className: 'cv-wrap' }, [cadmEl('table', { className: 'cv-tbl' }, [cadmEl('thead', {}, [head]), cadmEl('tbody', {}, body)])]),
        detail
    );
}

// شريط صغير فوق جدول المجموعات: كام جهاز لسه ملوش مجموعة في القطعة دي
async function cadmCoverageStrip(host, fam, part) {
    if (!CADM_COV_PARTS.some(p => p[0] === part.key)) return;
    let rows;
    try {
        const { data, error } = await supabaseClient.rpc('compat_admin_coverage', { p_user_id: currentUserId });
        if (error) throw error;
        rows = typeof data === 'string' ? JSON.parse(data) : data;
    } catch (e) { host.innerHTML = ''; return; }
    host.innerHTML = '';
    const detail = cadmEl('div');
    const line = cadmEl('div', { className: 'cadm-row' });
    (rows || []).filter(r => fam.slugs.includes(r.brand)).forEach(r => {
        const missing = r.total - ((r.covered || {})[part.key] || 0);
        const pct = r.total ? Math.round((r.total - missing) / r.total * 100) : 100;
        const b = cadmEl('button', { type: 'button', className: 'cv-cell ' + (pct >= 90 ? 'cv-hi' : pct >= 60 ? 'cv-mid' : 'cv-lo'),
            textContent: cadmBrandName(r.brand) + ': ' + pct + '% مغطّى' + (missing ? ' · ' + missing + ' بدون مجموعة (عرض)' : '') });
        b.addEventListener('click', () => cadmGapsInto(detail, r.brand, part.key));
        line.append(b);
    });
    host.append(line, detail);
}

// ---------- زرار الدخول للأدمن بس ----------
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
            <div class="s3-rt"><b>جداول مجموعات التوافقات</b><small>للأدمن</small></div>
            ${S3_CHEV_SVG}`;
        row.addEventListener('click', renderCompatAdminScreen);
        host.after(row);
    } catch (e) { console.error('compatAdminMountEntry', e); }
}

function cadmShell(backJs, title) {
    s3InjectStyles(); cadmInjectStyles();
    document.getElementById('appContainer').innerHTML = `
        ${getHeaderTemplate(true)}
        ${s3BarHtml(backJs, title)}
        <div id="cadmBox" class="s3-scroll s3-box"><div class="s3-empty">جاري التحميل...</div></div>`;
    loadDynamicMenuIntoSidebar();
    return document.getElementById('cadmBox');
}

// ---------- 1) عائلات الماركات ----------
async function renderCompatAdminScreen() {
    const box = cadmShell('renderMainDashboard()', 'جداول مجموعات التوافقات');
    try {
        const [sw, brands, parts] = await Promise.all([
            cadmRpc('compat_admin_get_switch', {}, 'جلب المفاتيح'),
            supabaseClient.rpc('get_brands').then(r => { if (r.error) throw r.error; return r.data || []; }),
            supabaseClient.rpc('get_spare_parts').then(r => { if (r.error) throw r.error; return r.data || []; })
        ]);
        cadm.brands = brands.map(n => ({ name: n, slug: sdcBrandSlug(n) })).filter(b => b.slug);
        cadm.parts = parts.map(n => ({ name: n, key: sdcPartSuffix(n) })).filter(p => p.key);
        cadmBuildFamilies();

        box.innerHTML = '<div class="s3-hd" style="margin-top:0"><h3>اختر نوع الماركة</h3></div><div class="s3-grid" id="cadmFams"></div><div id="cadmExtra"></div>';
        document.getElementById('cadmFams').innerHTML = cadm.fams.map((f, i) =>
            `<button type="button" class="s3-tile" onclick="cadmOpenFamily(${i})"><div class="s3-ci">${uiIcon('device', 'w-6 h-6')}</div><h3 dir="auto">${escapeHtmlValue(f.name)}</h3></button>`).join('');

        const extra = document.getElementById('cadmExtra');
        const missRow = cadmEl('div', { className: 's3-row', role: 'button', tabIndex: 0 });
        missRow.style.marginTop = '12px';
        missRow.innerHTML = `<div class="s3-ri">${uiIcon('cog', 'w-5 h-5')}</div><div class="s3-rt"><b>موديلات في التوافقات وليست في الموقع</b><small>قايمة بتتحدّث لوحدها + ملف Excel</small></div>${S3_CHEV_SVG}`;
        missRow.addEventListener('click', cadmMissingScreen);
        const covRow = cadmEl('div', { className: 's3-row', role: 'button', tabIndex: 0 });
        covRow.style.marginTop = '12px';
        covRow.innerHTML = `<div class="s3-ri">${uiIcon('cog', 'w-5 h-5')}</div><div class="s3-rt"><b>تغطية بيانات الموديلات</b><small>نسبة المغطّى والناقص لكل ماركة وقطعة + ملف Excel</small></div>${S3_CHEV_SVG}`;
        covRow.addEventListener('click', cadmCoverageScreen);
        const syncRow = cadmEl('div', { className: 's3-row', role: 'button', tabIndex: 0 });
        syncRow.style.marginTop = '12px';
        syncRow.innerHTML = `<div class="s3-ri">${uiIcon('link', 'w-5 h-5')}</div><div class="s3-rt"><b>مزامنة على الموقع</b><small id="cadmSyncBadge">جاري الحساب...</small></div>${S3_CHEV_SVG}`;
        syncRow.addEventListener('click', cadmSyncScreen);
        extra.append(syncRow);
        const revRow = cadmEl('div', { className: 's3-row', role: 'button', tabIndex: 0 });
        revRow.style.marginTop = '12px';
        revRow.innerHTML = `<div class="s3-ri">${uiIcon('database', 'w-5 h-5')}</div><div class="s3-rt"><b>مراجعة المجموعات</b><small>مجموعات صغيرة/كبيرة، استثناءات، أكواد من غير مجموعة</small></div>${S3_CHEV_SVG}`;
        revRow.addEventListener('click', cadmReviewScreen);
        extra.append(revRow);
        cadmSyncRows().then(rows => {
            const b = document.getElementById('cadmSyncBadge');
            if (b) b.textContent = cadmSyncTotal(rows) ? 'غير متزامن: ' + cadmSyncTotal(rows) + ' تغيير (معاينة قبل التنفيذ)' : 'كل حاجة متزامنة';
        }).catch(() => { const b = document.getElementById('cadmSyncBadge'); if (b) b.textContent = 'معاينة قبل التنفيذ'; });
        extra.append(covRow);
        extra.append(missRow);

        const useBox = cadmEl('input', { type: 'checkbox', checked: !!(sw && sw.use_groups) });
        const strictBox = cadmEl('input', { type: 'checkbox', checked: !!(sw && sw.strict) });
        const swMsg = cadmEl('div', { className: 'cadm-hint' });
        const saveSwitch = async (key, el) => {
            try { await cadmRpc('compat_admin_set_switch', { p_key: key, p_value: el.checked }, 'تغيير المفتاح'); swMsg.textContent = 'تم حفظ المفتاح'; }
            catch (e) { el.checked = !el.checked; }
        };
        useBox.addEventListener('change', () => saveSwitch('use_groups', useBox));
        strictBox.addEventListener('change', () => saveSwitch('strict', strictBox));
        const sec = cadmEl('div', { className: 's3-sec' }, [
            cadmEl('div', { className: 's3-sec-h' }, [cadmEl('b', { textContent: 'التشغيل' })]),
            cadmEl('label', { className: 'cadm-sw' }, [useBox, 'تشغيل نظام المجموعات (لو مقفول الموقع يرجع للنص القديم فورًا)']),
            cadmEl('label', { className: 'cadm-sw' }, [strictBox, 'إخفاء النص القديم للماركات اللي ليها مجموعات في القطعة']),
            swMsg
        ]);
        sec.style.marginTop = '12px';
        extra.append(sec);
    } catch (err) {
        box.innerHTML = `<div class="s3-sec"><div class="s3-errt" dir="auto">${escapeHtmlValue(err.message || 'حدث خطأ')}</div></div>`;
    }
}

// ---------- معاينة المزامنة (قراءة فقط) ----------
async function cadmSyncRows() { return (await cadmRpc('compat_sync_preview', {}, 'معاينة المزامنة')) || []; }
function cadmSyncTotal(rows) {
    return (rows || []).reduce((n, r) => n + (r.action !== 'ok' ? 1 : 0) + (r.new_models || 0) + (r.to_write || 0) + (r.battery_writes || 0) + (r.to_clear || 0), 0);
}
async function cadmSyncScreen() {
    const box = cadmShell('renderCompatAdminScreen()', 'مزامنة على الموقع');
    let rows;
    try { rows = await cadmSyncRows(); }
    catch (e) { box.innerHTML = '<div class="s3-sec"><div class="s3-errt">تعذر حساب المعاينة</div></div>'; return; }
    const act = { create: 'جديدة', link: 'هتتربط', ok: 'متزامنة' };
    const partName = k => (CADM_COV_PARTS.find(p => p[0] === k) || [k, k])[1];
    let ready = {};
    try { (await cadmRpc('compat_brand_readiness', {}, 'فحص جاهزية الماركات') || []).forEach(x => { ready[x.brand] = x; }); } catch (e) { ready = {}; }
    let cur = (CADM_COV_PARTS.find(p => rows.some(r => r.part === p[0] && cadmSyncTotal([r]))) || CADM_COV_PARTS[0])[0];
    let curBrand = null;
    const draw = () => {
        const brandsOfPart = [...new Set(rows.filter(r => r.part === cur).map(r => r.brand))];
        if (!brandsOfPart.includes(curBrand)) curBrand = (brandsOfPart.find(b => cadmSyncTotal(rows.filter(r => r.part === cur && r.brand === b))) || brandsOfPart[0] || null);
        const list = rows.filter(r => r.part === cur && r.brand === curBrand);
        const sum = f => list.reduce((n, r) => n + f(r), 0);
        const items = [
            ['موديلات جديدة هتتضاف للموقع', sum(r => r.new_models || 0)],
            ['مجموعات جديدة هتتكتب في الجدول القديم', sum(r => r.action === 'create' ? 1 : 0)],
            ['مجموعات اسمها موجود قديمًا وهتتربط (الأسعار تفضل)', sum(r => r.action === 'link' ? 1 : 0)],
            ['أجهزة هتاخد اسم مجموعتها', sum(r => r.to_write || 0)],
            ['أكواد بطارية هتتكتب', sum(r => r.battery_writes || 0)],
            ['أجهزة هتتشال منها المجموعة القديمة', sum(r => r.to_clear || 0)]
        ];
        box.innerHTML = '';
        const tabs = cadmEl('div', { className: 's3-chips' });
        CADM_COV_PARTS.forEach(p => {
            const n = cadmSyncTotal(rows.filter(r => r.part === p[0]));
            const t = cadmEl('button', { type: 'button', className: 'cadm-btn' + (p[0] === cur ? ' pri' : ''),
                textContent: p[1] + (n ? ' (' + n + ')' : ''), onclick: () => { cur = p[0]; draw(); } });
            tabs.append(t);
        });
        const btabs = cadmEl('div', { className: 's3-chips' });
        brandsOfPart.forEach(b => {
            const n = cadmSyncTotal(rows.filter(r => r.part === cur && r.brand === b));
            btabs.append(cadmEl('button', { type: 'button', className: 'cadm-btn' + (b === curBrand ? ' pri' : ''),
                textContent: cadmBrandName(b) + (n ? ' (' + n + ')' : ''), onclick: () => { curBrand = b; draw(); } }));
        });
        box.append(tabs, btabs, cadmEl('div', { className: 's3-sec' }, [
            cadmEl('div', { className: 's3-sec-h' }, [cadmEl('b', { textContent: 'معاينة: ' + (curBrand ? cadmBrandName(curBrand) + ' — ' : '') + partName(cur) }),
                cadmEl('span', { className: 's3-count', textContent: String(cadmSyncTotal(list)) })]),
            ...items.map(i => cadmEl('div', { className: 'cadm-hint', textContent: i[0] + ': ' + i[1] })),
            cadmEl('div', { className: 's3-note', textContent: 'راجع المعاينة. المزامنة بتتنفّذ على الماركة والقطعة المختارين بس.' })
        ]));
        if (!list.length) { box.append(cadmEl('div', { className: 'cadm-hint', textContent: 'مفيش مجموعات للنوع ده لسه' })); return; }
        const total = cadmSyncTotal(list);
        const msg = cadmEl('div', { className: 'cadm-hint' });
        const run = cadmEl('button', { type: 'button', className: 'cadm-btn pri', textContent: 'نفّذ المزامنة: ' + cadmBrandName(curBrand) + ' — ' + partName(cur) });
        run.style.margin = '10px 0';
        const rd = ready[curBrand];
        run.disabled = !total || (rd && !rd.ready);
        if (rd && !rd.ready) box.append(cadmEl('div', { className: 's3-errt', textContent: 'الماركة دي مش جاهزة للمزامنة. ناقص: ' + (rd.missing || []).join('، ') }));
        run.addEventListener('click', async () => {
            if (!confirm('هتتكتب التغييرات دي في الجداول القديمة لـ ' + cadmBrandName(curBrand) + ' — ' + partName(cur) + ':\n' + items.map(i => i[0] + ': ' + i[1]).join('\n') + '\n\nتكمّل؟')) return;
            run.disabled = true; msg.textContent = 'جاري المزامنة...';
            try {
                const res = await cadmRpc('compat_sync_run', { p_brand: curBrand, p_part: cur }, 'تنفيذ المزامنة');
                rows = await cadmSyncRows();
                draw();
                const m2 = cadmEl('div', { className: 's3-note', textContent: String(res) });
                box.prepend(m2);
            } catch (e) { run.disabled = false; msg.textContent = 'ما اتنفّذش. مفيش حاجة اتكتبت.'; }
        });
        const undo = cadmEl('button', { type: 'button', className: 'cadm-btn', textContent: 'تراجع عن آخر مزامنة' });
        undo.style.margin = '10px 6px';
        undo.addEventListener('click', async () => {
            if (!confirm('هيتراجع عن آخر مزامنة اتعملت (أي ماركة/قطعة). الموديلات اللي اتضافت للموقع هتفضل موجودة. تكمّل؟')) return;
            try { const res = await cadmRpc('compat_sync_undo', {}, 'التراجع عن المزامنة'); rows = await cadmSyncRows(); draw(); box.prepend(cadmEl('div', { className: 's3-note', textContent: String(res) })); }
            catch (e) { msg.textContent = 'ما اتنفّذش التراجع. مفيش حاجة اتغيّرت.'; }
        });
        const clean = cadmEl('button', { type: 'button', className: 'cadm-btn', textContent: 'تنضيف أسماء +N' });
        clean.style.margin = '10px 0';
        clean.addEventListener('click', async () => {
            try {
                const pv = await cadmRpc('compat_names_cleanup', { p_apply: false }, 'معاينة التنضيف');
                const ok = (pv || []).filter(x => x.status === 'ok');
                const sk = (pv || []).length - ok.length;
                if (!ok.length) { msg.textContent = 'مفيش أسماء فيها +N محتاجة تنضيف' + (sk ? ' (' + sk + ' هيتعارضوا فاتعدّوا)' : ''); return; }
                const sample = ok.slice(0, 12).map(x => x.old + '  ←  ' + x.new).join('\n');
                if (!confirm('هيتغيّر اسم ' + ok.length + ' مجموعة' + (sk ? ' (و' + sk + ' هيتعدّوا لتعارض)' : '') + ':\n' + sample + (ok.length > 12 ? '\n...' : '') + '\n\nتكمّل؟')) return;
                await cadmRpc('compat_names_cleanup', { p_apply: true }, 'تنضيف الأسماء');
                rows = await cadmSyncRows(); draw();
                box.prepend(cadmEl('div', { className: 's3-note', textContent: 'اتنضّف ' + ok.length + ' اسم' }));
            } catch (e) { msg.textContent = 'ما اتنفّذش التنضيف.'; }
        });
        box.append(run, undo, clean, msg);
        const head = cadmEl('tr', {}, ['المجموعة', 'تسمية', 'أجهزة', 'الحالة', 'الاسم في القديم', 'موديل جديد', 'هتتكتب', 'كود بطارية', 'هتتشال']
            .map(t => cadmEl('th', { textContent: t })));
        const body = list.map(r => cadmEl('tr', {}, [
            r.group, '__rename__', r.members, act[r.action] || r.action, r.action === 'create' ? '—' : (r.legacy_name || ''),
            r.new_models || 0, r.to_write || 0, r.battery_writes || 0, r.to_clear || 0
        ].map(v => {
            if (v !== '__rename__') return cadmEl('td', { textContent: String(v) });
            return cadmEl('td', {}, []);
        })));
        body.forEach((tr, i) => {
            const r = list[i];
            const b = cadmEl('button', { type: 'button', className: 'cadm-btn', textContent: 'غيّر' });
            b.addEventListener('click', async () => {
                const nn = prompt('الاسم الجديد للمجموعة:', r.group);
                if (!nn || nn.trim() === r.group) return;
                try {
                    const res = await cadmRpc('compat_rename_group', { p_part: cur, p_old: r.group, p_new: nn.trim() }, 'إعادة التسمية');
                    rows = await cadmSyncRows(); draw(); box.prepend(cadmEl('div', { className: 's3-note', textContent: String(res) }));
                } catch (e) { msg.textContent = 'ما اتغيّرش الاسم.'; }
            });
            tr.children[1].append(b);
        });
        box.append(cadmEl('div', { className: 'cv-wrap' }, [cadmEl('table', { className: 'cv-tbl' }, [cadmEl('thead', {}, [head]), cadmEl('tbody', {}, body)])]));
    };
    draw();
}

function cadmDownloadCsv(filename, headers, rows) {
    const q = v => '"' + String(v == null ? '' : v).replace(/"/g, '""') + '"';
    const csv = '\ufeff' + [headers].concat(rows).map(r => r.map(q).join(',')).join('\r\n');
    const url = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' }));
    const a = Object.assign(document.createElement('a'), { href: url, download: filename });
    document.body.appendChild(a); a.click(); a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
}

// ---------- مراجعة المجموعات (قراءة فقط) ----------
async function cadmReviewScreen() {
    const box = cadmShell('renderCompatAdminScreen()', 'مراجعة المجموعات');
    let d;
    try { d = await cadmRpc('compat_review', {}, 'مراجعة المجموعات'); }
    catch (e) { box.innerHTML = '<div class="s3-sec"><div class="s3-errt">تعذر تحميل المراجعة</div></div>'; return; }
    const partName = k => (CADM_COV_PARTS.find(p => p[0] === k) || [k, k])[1];
    const section = (title, list, cols, rowFn, fileName) => {
        box.append(cadmEl('div', { className: 's3-sec' }, [
            cadmEl('div', { className: 's3-sec-h' }, [cadmEl('b', { textContent: title }), cadmEl('span', { className: 's3-count', textContent: String(list.length) })])
        ]));
        if (!list.length) { box.append(cadmEl('div', { className: 'cadm-hint', textContent: 'مفيش' })); return; }
        if (fileName) box.append(cadmEl('button', { type: 'button', className: 'cadm-btn', textContent: 'تحميل Excel',
            onclick: () => cadmDownloadCsv(fileName + '.csv', cols, list.map(rowFn)) }));
        const head = cadmEl('tr', {}, cols.map(t => cadmEl('th', { textContent: t })));
        const body = list.map(x => cadmEl('tr', {}, rowFn(x).map(v => cadmEl('td', { textContent: String(v == null ? '' : v) }))));
        box.append(cadmEl('div', { className: 'cv-wrap' }, [cadmEl('table', { className: 'cv-tbl' }, [cadmEl('thead', {}, [head]), cadmEl('tbody', {}, body)])]));
    };
    box.innerHTML = '';
    section('مجموعات فيها جهاز واحد أو فاضية', d.small || [], ['القطعة', 'المجموعة', 'أجهزة'], x => [partName(x.part), x.group, x.members], 'review-small-groups');
    section('مجموعات فيها أكتر من 40 جهاز', d.big || [], ['القطعة', 'المجموعة', 'أجهزة'], x => [partName(x.part), x.group, x.members], 'review-big-groups');
    section('مجموعات بين أكتر من ماركة (التاجر هيسعّرها مرة لكل ماركة)', d.cross_brand || [], ['القطعة', 'المجموعة', 'الماركات', 'أجهزة'], x => [partName(x.part), x.group, x.brands, x.members], 'review-cross-brand');
    section('استثناءات (كود الجهاز مختلف عن المجموعة)', d.exceptions || [], ['الماركة', 'الجهاز', 'كود المجموعة', 'كوده القديم'], x => [cadmBrandName(x.brand), x.model_name || x.model, x.group_code, x.old_code], 'review-exceptions');
    section('أجهزة كودها في الجدول من غير مجموعة بطارية' + (d.code_no_group_shown > 200 ? ' (أول 200)' : ''), d.code_no_group || [], ['الماركة', 'الجهاز', 'الكود'], x => [cadmBrandName(x.brand), x.model, x.code], 'review-codes-without-group');
}

// ---------- 2) القطع ----------
function cadmOpenFamily(i) {
    cadm.fam = cadm.fams[i];
    cadmPartsScreen();
}
function cadmPartsScreen() {
    const box = cadmShell('renderCompatAdminScreen()', `اختر قطعة الغيار <span style="color:var(--s3-t)">(${escapeHtmlValue(cadm.fam.name)})</span>`);
    box.innerHTML = '<div class="s3-grid">' + cadm.parts.map((p, j) =>
        `<button type="button" class="s3-tile" onclick="cadmOpenPart(${j})"><div class="s3-ci">${uiIcon('cog', 'w-6 h-6')}</div><h3>${bilingualLabelHtml(p.name)}</h3></button>`).join('') + '</div>';
}
function cadmOpenPart(j) {
    cadm.partObj = cadm.parts[j];
    cadmTableScreen();
}

// ---------- 3) الجدول: المجموعة (الموديلات) | اسم المجموعة ----------
async function cadmTableScreen() {
    const fam = cadm.fam, part = cadm.partObj;
    const box = cadmShell('cadmPartsScreen()', `${escapeHtmlValue(fam.name)} <span style="color:var(--s3-t)">(${escapeHtmlValue(part.name)})</span>`);
    const isBattery = part.key === 'battery';

    const msg = cadmEl('div'); msg.style.display = 'none';
    const show = (t, err) => { msg.textContent = t; msg.className = 'cadm-msg' + (err ? ' err' : ''); msg.style.display = t ? '' : 'none'; };
    const tbl = cadmEl('div', { className: 'cadm-tbl' });
    const pasteBox = cadmEl('div');
    const strip = cadmEl('div');
    let idx = {}, famGroups = [], editing = null, adding = false;

    async function reload() {
        try {
            cadm.groupsAll = (await cadmRpc('compat_admin_list', { p_part: part.key }, 'جلب المجموعات')) || [];
            idx = await cadmFamIdx(fam.brands);
        } catch (e) { return show(e.message || 'حدث خطأ', true); }
        famGroups = cadm.groupsAll.filter(g => g.members.some(m => fam.slugs.includes(m.brand)));
        editing = null; adding = false;
        drawTable();
        cadmCoverageStrip(strip, fam, part);
    }
    const takenMap = exceptGroup => {
        const t = {};
        cadm.groupsAll.forEach(g => { if (g.group !== exceptGroup) g.members.forEach(m => { t[m.brand + '|' + cadmNorm(m.model, m.brand)] = g.group; }); });
        return t;
    };

    function drawTable() {
        tbl.innerHTML = '';
        tbl.append(cadmEl('div', { className: 'cadm-tr hd' }, [cadmEl('div', { textContent: 'المجموعة' }), cadmEl('div', { textContent: isBattery ? 'اسم المجموعة (كود البطارية)' : 'اسم المجموعة' })]));
        if (adding) tbl.append(editRow(null));
        famGroups.forEach(g => tbl.append(editing === g.group ? editRow(g) : viewRow(g)));
        if (!famGroups.length && !adding) tbl.append(cadmEl('div', { className: 's3-note', textContent: 'مفيش مجموعات للقطعة دي لسه. اضغط "+ مجموعة جديدة" أو الصق جدول من Excel.' }));
    }

    function viewRow(g) {
        const del = cadmEl('button', { className: 'cadm-btn del', textContent: 'مسح' });
        del.addEventListener('click', async () => {
            if (!confirm('مسح مجموعة "' + g.group + '"؟')) return;
            try { await cadmRpc('compat_admin_delete_group', { p_part: part.key, p_group: g.group }, 'مسح المجموعة'); show('تم مسح: ' + g.group); reload(); } catch (e) {}
        });
        return cadmEl('div', { className: 'cadm-tr' }, [
            cadmEl('div', { className: 'cadm-models', textContent: g.members.map(m => m.model).join(' / ') }),
            cadmEl('div', { className: 'cadm-name', textContent: g.group }),
            cadmEl('div', { className: 'acts' }, [cadmEl('button', { className: 'cadm-btn', textContent: 'تعديل', onclick: () => { editing = g.group; adding = false; drawTable(); } }), del])
        ]);
    }

    function editRow(g) {
        const ta = cadmEl('textarea', { className: 'cadm-ta', value: g ? g.members.map(m => m.model).join(' / ') : '', placeholder: 'اكتب الموديل وهتظهر اقتراحات من الموقع. الفواصل: / , ، ; | - . (ما عدا المسافة و +)' });
        const nm = cadmEl('input', { className: 'cadm-in', value: g ? g.group : '', placeholder: isBattery ? 'كود البطارية' : 'اسم المجموعة (لو فاضي بيتولّد لوحده)' });
        const sugBox = cadmEl('div', { className: 's3-chips' });
        const fixBox = cadmEl('div');
        const ov = cadmNewOv();
        const bdec = {};
        const save = cadmEl('button', { className: 'cadm-btn pri', textContent: 'حفظ' });
        const allNames = [].concat(...fam.brands.map(b => [...(idx[b.slug] ? idx[b.slug].values() : [])]));
        const SEPCH = /[\/\\,،;؛|\-–—\.\r\n]/;

        function tokenInfo() {
            const pos = ta.selectionStart == null ? ta.value.length : ta.selectionStart;
            const before = ta.value.slice(0, pos);
            let start = 0;
            for (let i = before.length - 1; i >= 0; i--) if (SEPCH.test(before[i])) { start = i + 1; break; }
            return { pos, start, token: before.slice(start).trim() };
        }
        function drawSug() {
            sugBox.innerHTML = '';
            const q = tokenInfo().token.toLowerCase().replace(/[\s\-_]+/g, '');
            if (q.length < 2) return;
            allNames.filter(n => s3Plus(n).replace(/[\s\-_]+/g, '').includes(s3Plus(q).replace(/\s+/g, ''))).slice(0, 8).forEach(n => {
                const chip = cadmEl('span', { className: 's3-chip', textContent: n });
                chip.style.cursor = 'pointer';
                chip.addEventListener('mousedown', e => e.preventDefault());
                chip.addEventListener('click', () => {
                    const t = tokenInfo();
                    const head = ta.value.slice(0, t.start), tail = ta.value.slice(t.pos).replace(/^\s+/, '');
                    const ins = (t.start > 0 ? ' ' : '') + n + ' / ';
                    ta.value = head + ins + tail;
                    ta.focus();
                    const np = (head + ins).length;
                    try { ta.setSelectionRange(np, np); } catch (e) {}
                    drawSug();
                });
                sugBox.append(chip);
            });
        }
        ['input', 'keyup', 'click'].forEach(ev => ta.addEventListener(ev, drawSug));

        async function finalSave(name, r) {
            save.disabled = true;
            try {
                show(await cadmRpc('compat_admin_save_group', { p_part: part.key, p_group: name, p_members: r.members, p_old_group: g ? g.group : null }, 'حفظ المجموعة') || 'تم الحفظ');
                reload();
            } catch (e) { save.disabled = false; }
        }

        save.addEventListener('click', async () => {
            fixBox.innerHTML = ''; show('');
            const r = cadmResolveModels(ta.value, fam.brands, idx, ov);
            if (r.issues.length) {
                show('فيه أسماء محتاجة قرارك (اختار وهيتحفظ تلقائي):', true);
                fixBox.append(cadmIssuesPanel(r.issues, ov, idx, fam.brands, () => save.click()));
                return;
            }
            if (!r.members.length) return show('اكتب موديل واحد على الأقل', true);
            const taken = takenMap(g ? g.group : null);
            const conflicts = r.members.filter(m => taken[m.brand + '|' + cadmNorm(m.model, m.brand)])
                .map(m => '"' + m.model + '" موجود في مجموعة "' + taken[m.brand + '|' + cadmNorm(m.model, m.brand)] + '"');
            if (conflicts.length) {
                if (!confirm('الموديلات دي موجودة في مجموعات تانية لنفس القطعة:\n' + conflicts.join('\n') + '\n\nتنقلها للمجموعة دي؟ (الجهاز بيبقى في مجموعة واحدة بس)')) return;
                r.members.forEach(m => { if (taken[m.brand + '|' + cadmNorm(m.model, m.brand)]) m.move = true; });
            }
            let name = nm.value.trim();
            if (!isBattery && name && (!g || name !== g.group) && window.compatHubAsk && !(await window.compatHubAsk.siteDevice(fam.slugs, name))) return show('اسم المجموعة لازم يكون جهاز من الموقع. اختاره من الاقتراحات.', true);
            const names = new Set(cadm.groupsAll.filter(x => !g || x.group !== g.group).map(x => x.group));
            if (!name) {
                if (isBattery) return show('اكتب كود البطارية في اسم المجموعة', true);
                name = cadmAutoName(r.members, names);
            } else if (names.has(name)) return show('فيه مجموعة بنفس الاسم "' + name + '"', true);
            if (r.missing.length && !confirm('الموديلات دي مش موجودة في الموقع وهتتضاف تلقائي (من غير رقم طراز):\n' + r.missing.map(m => m.model).join('\n') + '\n\nتكمل؟')) return;
            if (isBattery) {
                let cf = [];
                try { cf = await cadmBatteryCheck(r.members.map(m => ({ group: name, brand: m.brand, model: m.model }))); } catch (e) { return; }
                if (cf.length) {
                    if (!cf.every(c => bdec[cadmCfKey(c.brand, c.model, c.group)])) {
                        show('فيه تعارض في كود البطارية. اختار لكل جهاز وبعدها اضغط \"تأكيد وحفظ\":', true);
                        fixBox.append(cadmBatteryPanel(cf, bdec, () => {}, () => save.click()));
                        return;
                    }
                    r.members = r.members.filter(m => bdec[cadmCfKey(m.brand, m.model, name)] !== 'delete');
                    r.members.forEach(m => { const d = bdec[cadmCfKey(m.brand, m.model, name)]; if (d === 'approve' || d === 'exception') m.code = d; });
                    if (!r.members.length) return show('كل الأجهزة اتشالت من المجموعة. امسح المجموعة لو مش عايزها.', true);
                }
            }
            finalSave(name, r);
        });
        const cancel = cadmEl('button', { className: 'cadm-btn', textContent: 'إلغاء', onclick: () => { editing = null; adding = false; drawTable(); } });
        const left = cadmEl('div', {}, [ta, sugBox, fixBox]);
        // زرار جوجل تحت اسم المجموعة: السؤال باسم المجموعة المختار
        const nameBox = cadmEl('div', {}, [nm]);
        if (window.compatHubAsk) nameBox.append(window.compatHubAsk.nameTools(nm, fam.slugs, part.key, t => show(t, true)));
        return cadmEl('div', { className: 'cadm-tr' }, [left, nameBox, cadmEl('div', { className: 'acts' }, [save, cancel])]);
    }

    const addBtn = cadmEl('button', { className: 'cadm-btn pri', textContent: '+ مجموعة جديدة', onclick: () => { adding = true; editing = null; drawTable(); } });
    const pasteBtn = cadmEl('button', { className: 'cadm-btn', textContent: 'لصق جدول من Excel' });
    pasteBtn.addEventListener('click', () => { pasteBox.style.display = pasteBox.style.display === 'none' ? '' : 'none'; });
    pasteBox.style.display = 'none';
    const ctx = { fam, part, isBattery, isReady: () => idx, taken: takenMap, show, reload };
    buildPasteBox(pasteBox, ctx);
    const draftBtn = cadmEl('button', { className: 'cadm-btn', textContent: 'مسودة من البيانات القديمة' });
    const draftBox = cadmEl('div');
    draftBox.style.display = 'none';
    buildDraftBox(draftBox, ctx);
    draftBtn.addEventListener('click', () => { draftBox.style.display = draftBox.style.display === 'none' ? '' : 'none'; });

    box.innerHTML = '';
    box.append(cadmEl('div', { className: 'cadm-row' }, [addBtn, pasteBtn, draftBtn]), strip, msg, tbl, pasteBox, draftBox);
    reload();
}

// ---------- لصق جدول من Excel (عمودين: المجموعة | اسم المجموعة) ----------
function buildPasteBox(host, ctx) {
    const { fam, part, isBattery } = ctx;
    const ta = cadmEl('textarea', { className: 'cadm-ta mono', placeholder: 'المجموعة\tاسم المجموعة\nOPPO A17 / OPPO A17k / realme C35\t' + (isBattery ? 'BLP123' : 'شاشة 1') });
    const allowBox = cadmEl('input', { type: 'checkbox' });
    const out = cadmEl('div');
    const undoBox = cadmEl('div');
    const checkBtn = cadmEl('button', { className: 'cadm-btn', textContent: 'فحص' });
    const importBtn = cadmEl('button', { className: 'cadm-btn pri', textContent: 'استيراد', disabled: true });
    let parsed = null, ov = cadmNewOv();

    const addMsg = (t, err) => out.append(cadmEl('div', { className: 'cadm-msg' + (err ? ' err' : ''), textContent: t }));
    const lines = (arr, max) => arr.slice(0, max).join('\n') + (arr.length > max ? '\n... و' + (arr.length - max) + ' كمان' : '');

    checkBtn.addEventListener('click', async () => {
        parsed = null; importBtn.disabled = true; out.innerHTML = '';
        const data = cadmParseTSV(ta.value);
        if (!data.length) return addMsg('الصق الجدول الأول', true);
        if (['المجموعة', 'الموديلات', 'models'].includes((data[0][0] || '').toLowerCase())) data.shift();
        const idx = ctx.isReady();
        if (!idx || !Object.keys(idx).length) return addMsg('استنى لحد ما الجدول يتحمّل وجرّب تاني', true);

        const errors = [], rows = [], missing = [], missSeen = new Set(), usedNames = new Set(), owner = {}, moves = [];
        const issues = [], issueSeen = new Set(), extra = [];
        const existingNames = new Set(cadm.groupsAll.map(g => g.group));
        const takenAll = ctx.taken(null);
        let replaced = 0;

        data.forEach((c, i) => {
            const n = i + 1;
            const r = cadmResolveModels(c[0], fam.brands, idx, ov);
            if (r.issues.length) {
                r.issues.forEach(is => { if (!issueSeen.has(is.item)) { issueSeen.add(is.item); issues.push(Object.assign({ row: n }, is)); } });
                return;
            }
            if (!r.members.length) return errors.push('سطر ' + n + ': مفيش موديلات');
            let name = (c[1] || '').trim();
            if (!name) {
                if (isBattery) return errors.push('سطر ' + n + ': اكتب كود البطارية في عمود اسم المجموعة');
                name = cadmAutoName(r.members, new Set([...usedNames, ...existingNames]));
            }
            if (usedNames.has(name)) return errors.push('سطر ' + n + ': اسم المجموعة "' + name + '" مكرر في الجدول');
            usedNames.add(name);
            if (existingNames.has(name)) replaced++;

            r.members.forEach(m => {
                const k = m.brand + '|' + cadmNorm(m.model, m.brand);
                if (owner[k]) return errors.push('سطر ' + n + ': "' + m.model + '" موجود كمان في سطر ' + owner[k] + ' (لازم مجموعة واحدة)');
                owner[k] = n;
                const t = takenAll[k];
                const mv = !!(t && t !== name);
                if (mv) moves.push('"' + m.model + '" هيتنقل من "' + t + '" إلى "' + name + '"');
                rows.push({ part: part.key, group: name, brand: m.brand, model: m.model, move: mv });
            });
            r.missing.forEach(m => {
                const mk = m.brand + '|' + cadmNorm(m.model, m.brand);
                if (!missSeen.has(mk)) { missSeen.add(mk); missing.push({ brand: m.brand, model: m.model, battery_code: isBattery ? name : '' }); }
            });
            r.accepted.forEach(m => {
                const mk = m.brand + '|' + cadmNorm(m.model, m.brand);
                if (!missSeen.has(mk)) { missSeen.add(mk); extra.push({ brand: m.brand, model: m.model, battery_code: isBattery ? name : '' }); }
            });
        });

        addMsg('تم قراءة ' + rows.length + ' موديل في ' + usedNames.size + ' مجموعة' + (replaced ? ' (منهم ' + replaced + ' مجموعة موجودة هتتبدّل أعضاءها)' : '') + '.');
        if (issues.length) {
            addMsg('فيه ' + issues.length + ' اسم محتاج قرارك. اختار وهيتفحص تاني تلقائي:', true);
            out.append(cadmIssuesPanel(issues.slice(0, 12), ov, idx, fam.brands, () => checkBtn.click()));
            if (issues.length > 12) addMsg('... و' + (issues.length - 12) + ' كمان هيظهروا بعد ما تخلص دول');
        }
        if (errors.length) addMsg('أخطاء لازم تتصلح:\n' + lines([...new Set(errors)], 40), true);
        if (moves.length) addMsg('أجهزة هتتنقل من مجموعة لمجموعة (' + moves.length + '):\n' + lines(moves, 40));
        if (missing.length) addMsg('موديلات جديدة هتتضاف للموقع تلقائي (' + missing.length + '):\n' + lines(missing.map(m => cadmBrandName(m.brand) + ' · ' + m.model), 40));
        if (extra.length) addMsg('موديلات هتتضاف للموقع زي ما هي (' + extra.length + '):\n' + lines(extra.map(m => cadmBrandName(m.brand) + ' · ' + m.model), 40));
        if (missing.length || extra.length) out.append(cadmEl('button', { className: 'cadm-btn', textContent: 'تحميل الناقص لـ Excel', onclick: () => cadmDownloadMissing(missing.concat(extra)) }));
        let conflicts = [];
        if (isBattery && rows.length && !errors.length && !issues.length) {
            try { conflicts = await cadmBatteryCheck(rows); } catch (e) { conflicts = []; }
        }
        parsed = { rows, errors, missing, issues, conflicts, bdec: {} };
        if (conflicts.length) {
            addMsg('فيه ' + conflicts.length + ' تعارض في كود البطارية. اختار لكل جهاز (أو \"للكل\"):', true);
            out.append(cadmBatteryPanel(conflicts, parsed.bdec, refreshBtn));
        }
        refreshBtn();
    });

    function refreshBtn() {
        importBtn.disabled = !(parsed && parsed.rows.length && !parsed.errors.length && !parsed.issues.length
            && (!parsed.conflicts || parsed.conflicts.every(c => parsed.bdec[cadmCfKey(c.brand, c.model, c.group)])));
    }
    allowBox.addEventListener('change', refreshBtn);

    importBtn.addEventListener('click', async () => {
        if (!parsed) return;
        importBtn.disabled = true;
        try {
            let sendRows = parsed.rows;
            if (parsed.conflicts && parsed.conflicts.length) {
                sendRows = parsed.rows.filter(x => parsed.bdec[cadmCfKey(x.brand, x.model, x.group)] !== 'delete')
                    .map(x => { const d = parsed.bdec[cadmCfKey(x.brand, x.model, x.group)]; return (d === 'approve' || d === 'exception') ? Object.assign({}, x, { code: d }) : x; });
                if (!sendRows.length) { ctx.show('كل الأجهزة اتشالت، مفيش حاجة تتستورد', true); refreshBtn(); return; }
            }
            const res = await cadmRpc('compat_admin_import', { p_rows: sendRows }, 'استيراد المجموعات');
            ta.value = ''; out.innerHTML = ''; parsed = null; ov = cadmNewOv();
            ctx.show(res || 'تم الاستيراد');
            ctx.reload();
            loadLast();
        } catch (e) { refreshBtn(); }
    });

    async function loadLast() {
        undoBox.innerHTML = '';
        let b = null;
        try { b = await cadmRpc('compat_admin_last_batch', {}, 'جلب آخر استيراد'); } catch (e) { return; }
        if (!b) return;
        const btn = cadmEl('button', { className: 'cadm-btn del', textContent: 'تراجع عن آخر استيراد' });
        btn.addEventListener('click', async () => {
            if (!confirm('التراجع عن آخر استيراد (' + b.summary + ')؟')) return;
            btn.disabled = true;
            try { ctx.show(await cadmRpc('compat_admin_undo_import', { p_batch_id: b.id }, 'التراجع')); ctx.reload(); loadLast(); }
            catch (e) { btn.disabled = false; }
        });
        undoBox.append(cadmEl('div', { className: 'cadm-hint', textContent: 'آخر استيراد: ' + b.summary + ' — ' + new Date(b.created_at).toLocaleString('ar-EG') }), btn);
    }
    loadLast();

    host.append(cadmEl('div', { className: 's3-sec' }, [
        cadmEl('div', { className: 's3-sec-h' }, [cadmEl('b', { textContent: 'لصق جدول من Excel' })]),
        cadmEl('div', { className: 'cadm-hint', textContent: 'عمودين: المجموعة (الموديلات بينها أي فاصل ما عدا المسافة و +) | اسم المجموعة' + (isBattery ? ' (كود البطارية)' : ' (اختياري)') + '. الماركة بتتعرف من اسم الموديل داخل ' + fam.name + '.' }),
        ta,
        cadmEl('div', { className: 'cadm-row' }, [checkBtn, importBtn]),
        out, undoBox
    ]));
}

// ---------- قايمة الموديلات الناقصة ----------
async function cadmMissingScreen() {
    const box = cadmShell('renderCompatAdminScreen()', 'موديلات في التوافقات وليست في الموقع');
    let rows = [];
    try { rows = (await cadmRpc('compat_admin_missing', {}, 'جلب الموديلات الناقصة')) || []; }
    catch (e) { box.innerHTML = '<div class="s3-sec"><div class="s3-errt">تعذر جلب القايمة</div></div>'; return; }
    box.innerHTML = '';
    const chips = cadmEl('div', { className: 's3-chips' });
    rows.slice(0, 150).forEach(r => chips.append(cadmEl('span', { className: 's3-chip',
        textContent: cadmBrandName(r.brand) + ' · ' + r.model + (r.battery_code ? ' · ' + r.battery_code : '') })));
    if (!rows.length) chips.append(cadmEl('div', { className: 's3-note', textContent: 'مفيش موديلات ناقصة' }));
    if (rows.length > 150) chips.append(cadmEl('span', { className: 'cadm-hint', textContent: '... و' + (rows.length - 150) + ' كمان (في ملف Excel)' }));
    const dl = cadmEl('button', { className: 'cadm-btn pri', textContent: 'تحميل Excel (الماركة | اسم الجهاز | كود البطارية)', onclick: () => cadmDownloadMissing(rows) });
    dl.style.display = rows.length ? '' : 'none';
    box.append(cadmEl('div', { className: 's3-sec' }, [
        cadmEl('div', { className: 's3-sec-h' }, [cadmEl('b', { textContent: 'الناقص' }), cadmEl('span', { className: 's3-count', textContent: String(rows.length) })]),
        cadmEl('div', { className: 'cadm-hint', textContent: 'بتتحدّث لوحدها: الموديل بيختفي أول ما تضيفه في الموقع. كود البطارية = اسم مجموعة البطارية اللي الموديل فيها.' }),
        chips, dl
    ]));
}

// ---------- مسودة مجموعات من نصوص التوافق القديمة ----------
function cadmSplitOld(t) {
    return String(t == null ? '' : t).replace(/["“”]/g, '').split(/[\r\n,،;\/|]+/)
        .map(x => x.trim()).filter(x => x && !/^(no|null|none|n\/a)$/i.test(x));
}

// دالة نقية (بتتجرب لوحدها): بتبني مجموعات من الصفوف القديمة.
// o = { brands, idx, rowsByBrand, partKey, battery, batteryCodes, taken, existingNames }
function cadmBuildDraft(o) {
    const parent = new Map(), info = {}, listed = {}, unmatched = {};
    const find = x => { while (parent.get(x) !== x) { parent.set(x, parent.get(parent.get(x))); x = parent.get(x); } return x; };
    const ensure = k => { if (!parent.has(k)) parent.set(k, k); listed[k] = listed[k] || new Set(); unmatched[k] = unmatched[k] || []; };
    const union = (a, b) => { const ra = find(a), rb = find(b); if (ra !== rb) parent.set(ra, rb); };

    o.brands.forEach(b => {
        (o.rowsByBrand[b.slug] || []).forEach(row => {
            const model = row[b.slug + '_model_names'];
            if (!model || !String(model).trim()) return;
            const sk = b.slug + '|' + cadmNorm(model, b.slug);
            info[sk] = info[sk] || { brand: b.slug, model: String(model).trim() };
            ensure(sk);
            cadmSplitOld(row[b.slug + '_model_' + o.partKey + '_compatibility']).forEach(it => {
                const r = cadmResolveItem(it, o.brands, o.idx);
                if (r.error || !r.found) { unmatched[sk].push(it); return; }
                const k = r.brand + '|' + cadmNorm(r.model, r.brand);
                info[k] = info[k] || { brand: r.brand, model: r.model };
                ensure(k);
                if (k !== sk) { union(sk, k); listed[sk].add(k); }
            });
        });
    });

    const comps = {};
    Object.keys(info).forEach(k => { (comps[find(k)] = comps[find(k)] || []).push(k); });
    const groups = []; let skipped = 0;
    const used = new Set(o.existingNames || []);

    Object.values(comps).forEach(keys => {
        if (keys.length < 2) return;
        if (keys.some(k => o.taken[k])) { skipped++; return; }
        const set = new Set(keys);
        let incons = 0;
        keys.forEach(k => { const a = new Set([k, ...listed[k]]); if (a.size !== set.size) incons++; });
        const members = keys.map(k => info[k]).sort((a, b) => a.model.localeCompare(b.model));
        const flags = [];
        if (incons) flags.push('غير متماثلة (' + incons + ' موديل قايمته مختلفة)');
        if (members.length > 25) flags.push('مجموعة كبيرة (' + members.length + ')');

        let name = '';
        if (o.battery) {
            const tally = {};
            keys.forEach(k => { const c = (o.batteryCodes[k] || '').trim(); if (c) tally[c] = (tally[c] || 0) + 1; });
            const codes = Object.keys(tally).sort((a, b) => tally[b] - tally[a]);
            name = codes[0] || '';
            if (codes.length > 1) flags.push('أكواد بطارية مختلفة: ' + codes.join(' / '));
            if (!name) flags.push('محتاج كود بطارية');
            else if (used.has(name)) flags.push('كود مكرر في مجموعة تانية');
        } else {
            name = cadmAutoName(members, used);
        }
        if (name) used.add(name);
        const um = [...new Set([].concat(...keys.map(k => unmatched[k])))];
        groups.push({ name, members, unmatched: um, flags, selected: flags.length === 0 });
    });
    groups.sort((a, b) => a.name.localeCompare(b.name));
    return { groups, skipped };
}

function buildDraftBox(host, ctx) {
    const { fam, part, isBattery } = ctx;
    const out = cadmEl('div'), list = cadmEl('div');
    const runBtn = cadmEl('button', { className: 'cadm-btn pri', textContent: 'ابنِ المسودة' });
    let draft = [];

    const addMsg = (t, err) => out.append(cadmEl('div', { className: 'cadm-msg' + (err ? ' err' : ''), textContent: t }));

    runBtn.addEventListener('click', async () => {
        out.innerHTML = ''; list.innerHTML = '';
        const idx = ctx.isReady();
        if (!idx || !Object.keys(idx).length) return addMsg('استنى لحد ما الجدول يتحمّل وجرّب تاني', true);
        addMsg('جاري قراءة البيانات القديمة...');
        const rowsByBrand = {}, batteryCodes = {};
        try {
            for (const b of fam.brands) {
                const { data, error } = await supabaseClient.rpc('get_compatibility', { p_brand: b.slug });
                if (error) throw error;
                let rows = data; if (typeof rows === 'string') { try { rows = JSON.parse(rows); } catch (e) { rows = []; } }
                rowsByBrand[b.slug] = Array.isArray(rows) ? rows : [];
                await cadmModels(b.slug);
                ((cadm.rowsCache || {})[b.slug] || []).forEach(r => { if (r.model_name) batteryCodes[b.slug + '|' + cadmNorm(r.model_name, b.slug)] = r.battery_code || ''; });
            }
        } catch (e) { out.innerHTML = ''; return addMsg('تعذر قراءة البيانات القديمة: ' + (e.message || e), true); }

        const hasCol = fam.brands.some(b => (rowsByBrand[b.slug][0] || {}).hasOwnProperty(b.slug + '_model_' + part.key + '_compatibility'));
        if (!hasCol) { out.innerHTML = ''; return addMsg('مفيش عمود توافق قديم للقطعة دي في جداول ' + fam.name, true); }

        const res = cadmBuildDraft({
            brands: fam.brands, idx, rowsByBrand, partKey: part.key, battery: isBattery, batteryCodes,
            taken: ctx.taken(null), existingNames: new Set(cadm.groupsAll.map(g => g.group))
        });
        draft = res.groups;
        out.innerHTML = '';
        addMsg('المسودة: ' + draft.length + ' مجموعة' + (res.skipped ? ' (و' + res.skipped + ' تانيين اتخطوا لأن موديلاتهم في مجموعات مسجلة)' : '') +
            '. اللي عليه ملاحظات مش متعلّم. راجع وصلّح وعلّم اللي تعتمده.');
        drawDraft();
    });

    function drawDraft() {
        list.innerHTML = '';
        if (!draft.length) return;
        const importBtn = cadmEl('button', { className: 'cadm-btn pri' });
        const refresh = () => { const n = draft.filter(d => d.selected).length; importBtn.textContent = 'اعتماد المحدد (' + n + ')'; importBtn.disabled = !n; };
        const bar = cadmEl('div', { className: 'cadm-row' }, [
            cadmEl('button', { className: 'cadm-btn', textContent: 'تحديد الكل', onclick: () => { draft.forEach(d => d.selected = true); drawDraft(); } }),
            cadmEl('button', { className: 'cadm-btn', textContent: 'إلغاء التحديد', onclick: () => { draft.forEach(d => d.selected = false); drawDraft(); } }),
            importBtn
        ]);
        list.append(bar);

        draft.forEach(d => {
            const cb = cadmEl('input', { type: 'checkbox', checked: d.selected });
            cb.addEventListener('change', () => { d.selected = cb.checked; refresh(); });
            const nm = cadmEl('input', { className: 'cadm-in', value: d.name, placeholder: isBattery ? 'كود البطارية' : 'اسم المجموعة' });
            nm.addEventListener('input', () => { d.name = nm.value; });
            const ta = cadmEl('textarea', { className: 'cadm-ta', value: d.members.map(m => m.model).join(' / ') });
            ta.addEventListener('input', () => { d._text = ta.value; });
            d._text = ta.value;
            const parts = [cadmEl('label', { className: 'cadm-sw' }, [cb, nm]), ta];
            if (d.flags.length) parts.push(cadmEl('div', { className: 'cadm-msg err', textContent: d.flags.join(' · ') }));
            if (d.unmatched.length) parts.push(cadmEl('div', { className: 'cadm-hint', textContent: 'أسماء في النص القديم مش موجودة في الموقع (مش هتتسجل): ' + d.unmatched.join(' / ') }));
            list.append(cadmEl('div', { className: 's3-sec' }, parts));
        });

        importBtn.addEventListener('click', async () => {
            const sel = draft.filter(d => d.selected);
            const errors = [], rows = [], names = new Set(), owner = {};
            const takenAll = ctx.taken(null);
            sel.forEach((d, i) => {
                const label = 'مجموعة "' + (d.name || ('#' + (i + 1))) + '"';
                const name = (d.name || '').trim();
                if (!name) return errors.push(label + ': اكتب اسم المجموعة' + (isBattery ? ' (كود البطارية)' : ''));
                if (names.has(name) || cadm.groupsAll.some(g => g.group === name)) return errors.push('اسم المجموعة "' + name + '" مكرر');
                names.add(name);
                const r = cadmResolveModels(d._text, fam.brands, ctx.isReady());
                if (r.issues.length) return r.issues.forEach(is => errors.push(label + ': ' + cadmIssueText(is)));
                if (r.members.length < 1) return errors.push(label + ': مفيش موديلات');
                r.members.forEach(m => {
                    const k = m.brand + '|' + cadmNorm(m.model, m.brand);
                    if (owner[k]) return errors.push('"' + m.model + '" في مجموعتين: "' + owner[k] + '" و "' + name + '"');
                    owner[k] = name;
                    if (takenAll[k]) errors.push('"' + m.model + '" موجود بالفعل في مجموعة "' + takenAll[k] + '"');
                    rows.push({ part: part.key, group: name, brand: m.brand, model: m.model });
                });
            });
            out.innerHTML = '';
            if (errors.length) { addMsg('أخطاء لازم تتصلح:\n' + [...new Set(errors)].slice(0, 40).join('\n'), true); return; }
            if (isBattery) {
                let cf = [];
                try { cf = await cadmBatteryCheck(rows); } catch (e) { return; }
                if (cf.length) { addMsg('تعارض في كود البطارية (احسمه من \"لصق جدول\" أو من تعديل المجموعة):\n' + cf.slice(0, 40).map(c => cadmBrandName(c.brand) + ' · ' + c.model + ': كوده ' + c.code + ' ومجموعته ' + c.group).join('\n'), true); return; }
            }
            importBtn.disabled = true;
            try {
                const res = await cadmRpc('compat_admin_import', { p_rows: rows }, 'اعتماد المسودة');
                draft = []; list.innerHTML = ''; out.innerHTML = '';
                ctx.show(res || 'تم الاعتماد');
                ctx.reload();
            } catch (e) { importBtn.disabled = false; }
        });
        refresh();
    }

    host.append(cadmEl('div', { className: 's3-sec' }, [
        cadmEl('div', { className: 's3-sec-h' }, [cadmEl('b', { textContent: 'مسودة من البيانات القديمة' })]),
        cadmEl('div', { className: 'cadm-hint', textContent: 'بتقرا نصوص التوافق القديمة لموديلات ' + fam.name + ' في القطعة دي، وتجمع الموديلات المتوافقة في مجموعات مقترحة. مفيش حاجة بتتسجل غير لما تعتمد. الأسماء اللي مش موجودة في الموقع بتتجاهل. (الاعتماد بيتسجل كدفعة وتقدر تتراجع عنه من "لصق جدول")' }),
        runBtn, out, list
    ]));
}
