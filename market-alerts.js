// مركز البيانات (16) - الإخطارات والتوصيات (الخطوة 8): تنبيهات ملوّنة بالخطورة في أول لوحة التحكم.
// بتعتمد على دالة السيرفر admin_market_alerts_v1 (محمية للأدمن والمدير، من سكريبت step-8.sql)
// ومساعدات من 11-data-center-dashboard.js.
//
// مفيش أي ملف قديم اتعدّل: الملف ده بيلفّ دالتي adminDashPaint و adminDashLoad الموجودتين وبيضيف صندوق التنبيهات
// بين شريط التحكم وجسم اللوحة (#adminAlertsBox). لو الدالة مش متسطّبة على السيرفر بيظهر سطر صغير بس واللوحة تفضل شغّالة.
// لازم يتحمّل بعد 11-data-center-dashboard.js (وبعد market-signals.js و market-opportunities.js).
(function () {
    'use strict';

    var A = { days: 30, data: null, at: 0, loading: false, error: '', open: null, all: false, collapsed: false };
    var TTL = 5 * 60 * 1000;
    var esc = function (x) { return escapeHtmlValue(String(x == null ? '' : x)); };
    var num = function (n) { return adminDashNum(n); };

    var SEV = {
        high: { dot: '🔴', label: 'خطير', color: '#E5484D' },
        medium: { dot: '🟠', label: 'متوسط', color: '#F2994A' },
        low: { dot: '🟡', label: 'للعلم', color: '#E0A800' }
    };
    var BRAND = { apple: 'Apple', samsung: 'Samsung', xiaomi: 'Xiaomi', redmi: 'Redmi', infinix: 'Infinix', oppo: 'Oppo', realme: 'Realme',
        huawei: 'Huawei', vivo: 'Vivo', honor: 'Honor', htc: 'HTC', nokia: 'Nokia', techno: 'Tecno', itel: 'itel' };
    var TYPE_LABEL = { cancel_rate: 'نسبة الإلغاء', rep_overdue: 'فلوس المناديب', seller_stopped: 'التجار الموقوفين', price_outlier: 'الأسعار الشاذة',
        no_seller: 'قطع بدون تاجر', price_rise: 'الغلا المتوقع', ad_expiring: 'الإعلانات' };

    function parse(d) { if (typeof d === 'string') { try { return JSON.parse(d); } catch (e) { return null; } } return d; }
    function stamp(t) {
        try { return new Date(t).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' }); } catch (e) { return ''; }
    }

    // ---------- اتصال: أرقام التليفون (بتتنضّف قبل ما تدخل أي لينك) ----------
    function digits(p) { return String(p == null ? '' : p).replace(/[^0-9]/g, ''); }
    function waNumber(p) {
        var d = digits(p);
        if (!d) return '';
        if (d.indexOf('00') === 0) d = d.slice(2);
        else if (d.charAt(0) === '0') d = '20' + d.slice(1);
        return d.length >= 10 ? d : '';
    }

    // ---------- الخطوات المقترحة لكل نوع (بالأسماء من بنود التنبيه) ----------
    function names(items, n) {
        var out = [], seen = {};
        (items || []).forEach(function (it) {
            var t = it && it.title ? String(it.title).trim() : '';
            if (t && !seen[t] && out.length < n) { seen[t] = 1; out.push(t); }
        });
        return out;
    }
    function nameList(items, n) {
        var l = names(items, n);
        if (!l.length) return '';
        return '«' + l.join('» و«') + '»' + ((items || []).length > l.length ? ' وباقي القايمة' : '');
    }
    function brandList(items) {
        var seen = {}, out = [];
        (items || []).forEach(function (it) { var b = it && it.brand; if (b && !seen[b]) { seen[b] = 1; out.push(BRAND[b] || b); } });
        return out.slice(0, 4).join('، ');
    }

    var STEPS = {
        cancel_rate: function (a) {
            var who = nameList(a.items, 3);
            return [
                who ? 'كلّم ' + who + ' واعرف ليه الطلبات بتتلغي أو بتترفض عندهم (القطعة خلصت؟ سعر قديم؟ مش بيرد؟).' : 'راجع أسباب الإلغاء في تبويب «الطلبات» وشوف أكتر مرحلة بتتلغي فيها.',
                'لو السبب إن القطعة مش موجودة، اطلب منهم يحدّثوا أسعارهم أو يشيلوا الأصناف اللي خلصت.',
                'راقب نسبة الإلغاء بعد كده، ولو التاجر لسه مستمر كده فكّر تنبّهه رسميًا أو توقّف ظهوره.'
            ];
        },
        rep_overdue: function (a) {
            var who = nameList(a.items, 3);
            return [
                'كلّم ' + (who || 'المناديب اللي في القايمة') + ' وحدّد ميعاد تسليم الفلوس النهارده.',
                'راجع المبالغ في تبويب «الفلوس» ← «حسابات المناديب» وقارنها باللي مسجّل عندك.',
                'متسندش للمناديب دول طلبات تحصيل جديدة لحد ما يسلّموا.'
            ];
        },
        seller_stopped: function (a) {
            var who = nameList(a.items, 3);
            return [
                'كلّم ' + (who || 'التجار اللي في القايمة') + ' واسأل: لسه بيبيعوا؟ ولا في مشكلة في التطبيق أو الأسعار؟',
                'لو محتاجين مساعدة في تحديث الأسعار أو الكميات، ساعدهم يرجعوا.',
                'لو مفيش رد، شوف تاجر بديل لنفس القطع من «السوق الذكي» عشان الطلب ما يضيعش.'
            ];
        },
        price_outlier: function (a) {
            var who = nameList(a.items, 3);
            return [
                'كلّم ' + (who || 'أصحاب الأسعار الشاذة') + ' وتأكد من السعر (غالبًا غلطة في صفر زيادة أو ناقصة).',
                'لو غلطة، اطلب منهم يصحّحوه من شاشة الأسعار.',
                'لو السعر صح وهو عرض حقيقي، اعتبره فرصة: ممكن تبلّغ المشترين المهتمين بيه.'
            ];
        },
        no_seller: function (a) {
            var br = brandList(a.items);
            return [
                'دوّر على تجار للقطع دي' + (br ? ' (ماركات: ' + br + ')' : '') + ' وكلّمهم يسعّروها.',
                'افتح «الفرص والقمع» وشوف المشترين المحتملين لكل قطعة (بحثوا أو سجّلوها ناقصة) عشان تبلّغهم أول ما تتوفر.',
                'بلّغ التجار اللي بيبيعوا ماركات قريبة إن في طلب مفتوح مفيش حد بيغطّيه.'
            ];
        },
        price_rise: function (a) {
            var br = brandList(a.items);
            return [
                'كلّم التجار اللي عندهم المنتجات دي' + (br ? ' (' + br + ')' : '') + ' وانبّههم قبل ما السعر يتحرك.',
                'افتح «السوق الذكي» ← «شحيح / هيغلى» وشوف الأسباب والتجار والمشترين المسجّلينه ناقص.',
                'عرّف المشترين اللي مسجّلينه ناقص إنه ممكن يغلى، عشان يطلبوا بدري.'
            ];
        },
        ad_expiring: function (a) {
            var who = nameList(a.items, 3);
            return [
                'كلّم ' + (who || 'أصحاب الإعلانات') + ' واعرض عليهم التجديد قبل ما الإعلان يقف.',
                'لو مش هيجددوا، افتح الإعلانات وشوف مين بعدهم في الدور عشان المكان ما يفضلش فاضي.'
            ];
        }
    };

    // أزرار الانتقال لتبويبات اللوحة (بتفتح التفصيل في المكان المناسب)
    var GO = {
        cancel_rate: [['tab', 'orders', 'افتح الطلبات']],
        rep_overdue: [['tab', 'money', 'افتح الفلوس']],
        seller_stopped: [['tab', 'signals', 'افتح السوق الذكي']],
        price_outlier: [['view', 'signals', 'افتح السوق الذكي']],
        no_seller: [['view', 'opps', 'افتح الفرص والقمع']],
        price_rise: [['view', 'signals', 'افتح شحيح / هيغلى']],
        ad_expiring: []
    };

    // ---------- العرض ----------
    function personActions(it) {
        var out = '';
        var tel = digits(it.phone);
        var wa = waNumber(it.whatsapp || it.phone);
        if (tel) out += ' <a class="link link-primary" dir="ltr" href="tel:' + esc(tel) + '">' + esc(it.phone) + '</a>';
        if (wa) out += ' <a class="link link-success" href="https://wa.me/' + esc(wa) + '" target="_blank" rel="noopener">واتساب</a>';
        return out;
    }

    function itemsHtml(a) {
        var items = Array.isArray(a.items) ? a.items : [];
        if (!items.length) return '<div class="text-xs text-base-content/50 py-1">مفيش تفاصيل</div>';
        var rows = items.map(function (it) {
            var brand = it.brand ? '<span class="text-[11px] text-base-content/50"> ' + esc(BRAND[it.brand] || it.brand) + '</span>' : '';
            return '<div class="py-1.5 border-b border-base-200 last:border-0 text-xs">'
                + '<b dir="auto">' + esc(it.title) + '</b>' + brand
                + '<div class="text-base-content/60 mt-0.5" dir="auto">' + esc(it.text) + personActions(it) + '</div></div>';
        }).join('');
        var more = Number(a.count) > items.length
            ? '<div class="text-[11px] text-base-content/50 pt-1">معروض أول ' + num(items.length) + ' من ' + num(a.count) + '</div>' : '';
        return rows + more;
    }

    function detailHtml(a, idx) {
        var gen = STEPS[a.type];
        var steps = gen ? gen(a) : [];
        var go = (GO[a.type] || []).map(function (g, k) {
            return '<button type="button" onclick="maAlertGo(' + idx + ',' + k + ')" class="btn btn-xs btn-outline btn-primary">' + esc(g[2]) + '</button>';
        }).join('');
        return '<div class="pb-3 px-1"><div class="bg-base-200/60 rounded-xl p-2.5">'
            + '<div class="text-xs font-bold mb-1">التفاصيل</div>' + itemsHtml(a)
            + (steps.length ? '<div class="text-xs font-bold mt-3 mb-1">الخطوات المقترحة</div><ol class="text-xs list-decimal ps-5 space-y-1" dir="auto">'
                + steps.map(function (s) { return '<li>' + esc(s) + '</li>'; }).join('') + '</ol>' : '')
            + (go ? '<div class="flex flex-wrap gap-1.5 mt-3">' + go + '</div>' : '')
            + '</div></div>';
    }

    function rowHtml(a, idx) {
        var sv = SEV[a.severity] || SEV.low, on = A.open === idx;
        return '<div class="border-b border-base-200 last:border-0" style="border-inline-start:4px solid ' + sv.color + ';padding-inline-start:8px">'
            + '<button type="button" onclick="maAlertToggle(' + idx + ')" class="w-full text-right py-2 flex items-start gap-2">'
            + '<div class="flex-1 min-w-0"><div class="flex items-center gap-1.5 flex-wrap"><span>' + sv.dot + '</span><b class="text-sm" dir="auto">' + esc(a.title) + '</b>'
            + '<span class="text-[11px] font-bold" style="color:' + sv.color + '">' + sv.label + '</span></div>'
            + '<div class="text-[11px] text-base-content/60 mt-0.5" dir="auto">' + esc(a.summary) + '</div></div>'
            + '<span class="text-base-content/40 text-xs flex-shrink-0 mt-1">' + (on ? '▲' : '▼') + '</span></button>'
            + (on ? detailHtml(a, idx) : '') + '</div>';
    }

    function chips(c) {
        return ['high', 'medium', 'low'].map(function (k) {
            var n = Number(c && c[k]) || 0;
            if (!n) return '';
            return '<span class="text-[11px] font-bold px-1.5 py-0.5 rounded-full" style="background:' + SEV[k].color + '22;color:' + SEV[k].color + '">' + SEV[k].dot + ' ' + num(n) + '</span>';
        }).join(' ');
    }

    function bodyHtml() {
        if (A.error && !A.data) {
            return '<div class="text-[11px] text-base-content/60 py-1">تعذر جلب التنبيهات: ' + esc(A.error)
                + ' — اتأكد إن سكريبت الخطوة 8 (step-8.sql) اتشغّل في Supabase.</div>';
        }
        var d = A.data;
        if (!d) return '<div class="text-center text-xs text-base-content/50 py-3"><span class="loading loading-spinner loading-xs align-middle ms-2"></span> جاري فحص التنبيهات...</div>';
        var list = Array.isArray(d.alerts) ? d.alerts : [];
        var stale = A.error ? '<div class="text-[11px] text-base-content/50 mt-1">تعذر التحديث (' + esc(A.error) + ')، المعروض آخر نسخة ناجحة.</div>' : '';
        var warn = Array.isArray(d.warnings) && d.warnings.length
            ? '<div class="text-[11px] mt-1" style="color:' + SEV.medium.color + '" title="' + esc(d.warnings.join('\n')) + '">⚠ تعذّر حساب: '
                + esc(d.warnings.map(function (w) { var k = String(w).split(':')[0]; return TYPE_LABEL[k] || k; }).join('، ')) + '</div>' : '';
        if (!list.length) return '<div class="text-center text-xs py-3" style="color:' + ADMIN_DASH_GREEN + '">✅ مفيش تنبيهات دلوقتي، كله تمام</div>' + warn;
        var shown = A.all ? list : list.slice(0, 3);
        var more = list.length > 3
            ? '<button type="button" onclick="maAlertAll()" class="btn btn-xs btn-ghost w-full mt-1">' + (A.all ? 'إخفاء' : 'عرض الكل (' + num(list.length) + ')') + '</button>' : '';
        return '<div style="max-height:45vh;overflow-y:auto">' + shown.map(function (a) { return rowHtml(a, list.indexOf(a)); }).join('') + '</div>' + more + warn + stale;
    }

    function cardHtml() {
        var d = A.data, c = d && d.counts;
        var title = '<div class="flex items-center gap-2 min-w-0"><h3 class="text-sm font-bold">🔔 التنبيهات</h3>' + chips(c) + '</div>';
        var tools = '<div class="flex items-center gap-1.5 flex-shrink-0">'
            + (d && d.generated_at ? '<span class="text-[11px] text-base-content/50">' + esc(stamp(d.generated_at)) + '</span>' : '')
            + '<button type="button" onclick="maAlertRefresh()" class="btn btn-xs btn-ghost" title="تحديث التنبيهات">' + (A.loading ? '<span class="loading loading-spinner loading-xs"></span>' : '↻') + '</button>'
            + '<button type="button" onclick="maAlertCollapse()" class="btn btn-xs btn-ghost" title="' + (A.collapsed ? 'إظهار' : 'طيّ') + '">' + (A.collapsed ? '▼' : '▲') + '</button></div>';
        return '<section class="bg-base-100 border border-base-300 rounded-2xl p-3 mb-2">'
            + '<div class="flex items-center justify-between gap-2' + (A.collapsed ? '' : ' mb-1') + '">' + title + tools + '</div>'
            + (A.collapsed ? '' : bodyHtml()) + '</section>';
    }

    // ---------- الصندوق ----------
    function box() {
        var b = document.getElementById('adminAlertsBox');
        if (b) return b;
        var ctl = document.getElementById('adminDashControls');
        if (!ctl) return null;
        b = document.createElement('div');
        b.id = 'adminAlertsBox';
        b.className = 'flex-shrink-0';
        ctl.insertAdjacentElement('afterend', b);
        return b;
    }
    function paint() {
        var b = box();
        if (b) b.innerHTML = cardHtml();
    }
    function mount() {
        if (!document.getElementById('adminDashControls')) return;
        paint();
        if ((!A.data || Date.now() - A.at > TTL) && !A.loading) setTimeout(function () { if (!A.data || Date.now() - A.at > TTL) load(); }, 0);
    }

    async function load() {
        if (A.loading) return;
        A.loading = true; A.error = '';
        paint();
        try {
            var r = await supabaseClient.rpc('admin_market_alerts_v1', { p_user_id: currentUserId, p_days: A.days });
            var d = parse(r.data);
            if (r.error) A.error = r.error.message || 'خطأ';
            else if (!d || d.success !== true) A.error = (d && d.message) || 'غير مسموح';
            else { A.data = d; A.at = Date.now(); A.open = null; }
        } catch (e) { console.error('market alerts', e); A.error = 'حدث خطأ غير متوقع'; }
        finally { A.loading = false; }
        paint();
    }

    // ---------- أزرار ----------
    window.maAlertToggle = function (i) { A.open = A.open === i ? null : i; paint(); };
    window.maAlertAll = function () { A.all = !A.all; if (!A.all) A.open = null; paint(); };
    window.maAlertCollapse = function () { A.collapsed = !A.collapsed; paint(); };
    window.maAlertRefresh = function () { A.at = 0; load(); };
    window.maAlertGo = function (i, k) {
        var a = A.data && A.data.alerts && A.data.alerts[i];
        var g = a && GO[a.type] && GO[a.type][k];
        if (!g) return;
        if (typeof adminDashSetTab === 'function') adminDashSetTab(g[0] === 'tab' ? g[1] : 'signals');
        if (g[0] === 'view' && typeof msView === 'function') msView(g[1]);
        var b = document.getElementById('adminDashBody');
        if (b && b.scrollIntoView) b.scrollIntoView({ block: 'start', behavior: 'smooth' });
    };

    // ---------- الربط من غير تعديل الملفات القديمة ----------
    function wrap(name, before) {
        var orig = window[name];
        if (typeof orig !== 'function' || orig.__maWrapped) return;
        var w = function () {
            if (before) { try { mount(); } catch (e) { console.error('market alerts', e); } }
            var r = orig.apply(this, arguments);
            if (!before) { try { mount(); } catch (e) { console.error('market alerts', e); } }
            return r;
        };
        w.__maWrapped = true;
        window[name] = w;
    }
    wrap('adminDashLoad', true);   // أول ما تتفتح اللوحة (قبل ما أرقامها توصل)
    wrap('adminDashPaint', false); // وبعد كل رسم (تغيير تبويب أو شهر)
})();
