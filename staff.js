// ================= حسابات الموظفين للتاجر =================
// ملف مستقل. بيتحمّل بعد orders-flow.js و auth.js (انظر index.html).
// الفكرة: الموظف بيدخل برقم تليفونه والرمز، وبيشتغل على حساب التاجر (currentUserId = id التاجر)
// فكل الدوال الحالية شغالة زي ما هي. الصلاحيات بتتطبّق مركزياً عن طريق لفّ supabaseClient.rpc.
(function () {
    'use strict';

    // ---------- كتالوج الصلاحيات (لازم يطابق _staff_allowed_perms في ملف SQL) ----------
    var PERMS = [
        { key: 'edit_prices',      label: 'تعديل أسعار المنتجات المعروضة للبيع' },
        { key: 'respond_orders',   label: 'تأكيد أو رفض الطلبات الواردة' },
        { key: 'set_shipping',     label: 'تحديد الشحن والتحصيل وتعديل مبلغ الطلب' },
        { key: 'confirm_money',    label: 'تأكيد استلام الفلوس (من المندوب / تم التحصيل)' },
        { key: 'shortage_edit',    label: 'التسجيل في سلة النواقص وإرسالها' },
        { key: 'shortage_respond', label: 'الرد على طلبات النواقص الواردة' },
        { key: 'buy_from_traders', label: 'الشراء من تجار تانيين (طلب / إلغاء / تأكيد استلام)' },
        { key: 'see_wholesale',    label: 'رؤية أسعار الجملة' }
    ];

    // أي دالة سيرفر تحتاج أنهي صلاحية، وإيه النص اللي يتسجّل في سجل نشاط الموظف
    var RPC_RULES = {
        update_model_spare_part_price_tabls_for_seller_data_center: ['edit_prices', 'عدّل جدول أسعار'],
        respond_to_purchase_request: ['respond_orders', 'رد على طلب وارد'],
        respond_to_purchase_group:   ['respond_orders', 'رد على طلب وارد (مجمّع)'],
        set_order_shipping:          ['set_shipping', 'حدّد شحن وتحصيل طلب'],
        set_order_amount:            ['set_shipping', 'عدّل مبلغ طلب'],
        seller_respond_settlement:   ['confirm_money', 'رد على تسليم فلوس من مندوب'],
        seller_mark_collected:       ['confirm_money', 'سجّل تحصيل طلب'],
        add_shortage_item:           ['shortage_edit', 'أضاف صنف لسلة النواقص'],
        update_shortage_item:        ['shortage_edit', 'عدّل صنف في سلة النواقص'],
        set_shortage_item_type:      ['shortage_edit', 'غيّر جودة صنف في سلة النواقص'],
        delete_shortage_item:        ['shortage_edit', 'حذف صنف من سلة النواقص'],
        send_shortage_order:         ['shortage_edit', 'أرسل طلب نواقص'],
        respond_shortage_order:      ['shortage_respond', 'رد على طلب نواقص'],
        create_purchase_request:     ['buy_from_traders', 'أرسل طلب شراء'],
        cancel_pending_order:        ['buy_from_traders', 'ألغى طلب'],
        buyer_confirm_received:      ['buy_from_traders', 'أكّد استلام طلب']
    };
    // الدوال دي السيرفر نفسه بيفحص فيها الصلاحية وبيسجّل النشاط (p_staff_id) — راجع staff-server-enforcement.sql
    var SERVER_GATED = {
        add_shortage_item: 1, send_shortage_order: 1, respond_shortage_order: 1,
        respond_to_purchase_request: 1, respond_to_purchase_group: 1, set_order_shipping: 1, set_order_amount: 1,
        seller_mark_collected: 1, seller_respond_settlement: 1
    };
    // دول للتاجر نفسه بس، الموظف مالوش فيهم أي صلاحية
    var OWNER_ONLY = [
        'update_personal_profile', 'delete_personal_profile',
        'initialize_seller_data_center', 'delete_seller_data_center',
        'staff_create', 'staff_list', 'staff_update', 'staff_delete', 'staff_actions_list'
    ];

    var esc = function (x) {
        return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    };
    var parse = function (d) { if (typeof d === 'string') { try { return JSON.parse(d); } catch (e) { return null; } } return d; };
    var toast = function (m) {
        var t = document.createElement('div');
        t.className = 'stf-toast'; t.textContent = m;
        document.body.appendChild(t);
        setTimeout(function () { t.remove(); }, 3500);
    };

    // ---------- حالة الموظف الحالي ----------
    window.currentStaff = window.currentStaff || null;   // { id, name, permissions }
    var STAFF_KEY = 'app_staff';

    window.isStaffSession = function () { return !!window.currentStaff; };
    window.staffCan = function (perm) {
        var s = window.currentStaff;
        return !s || !!(s.permissions && s.permissions[perm] === true);
    };

    function saveStaff() {
        try {
            localStorage.removeItem(STAFF_KEY);
            if (window.currentStaff) localStorage.setItem(STAFF_KEY, JSON.stringify(window.currentStaff));
        } catch (e) {}
    }
    window.staffSave = saveStaff;
    window.staffClear = function () {
        window.currentStaff = null;
        try { localStorage.removeItem(STAFF_KEY); } catch (e) {}
    };

    // ---------- دخول الموظف (بيتنادى من auth.js لما دخول التاجر العادي يفشل) ----------
    // بترجّع true لو الموظف دخل بنجاح، وfalse لو البيانات مش بتاعة موظف.
    window.staffTryLogin = async function (phone, code) {
        var res;
        try { res = await supabaseClient.rpc('staff_login', { p_phone_number: phone, p_code: code }); }
        catch (e) { return false; }
        var d = parse(res && res.data);
        if (res && res.error) return false;
        if (!d || d.success !== true) {
            if (d && d.message && d.message !== 'بيانات غير صحيحة') alert(d.message);   // مثلاً: الحساب موقوف
            return false;
        }
        window.currentStaff = { id: d.staff_id, name: d.staff_name, permissions: d.permissions || {} };
        currentUserId = d.id;
        saveStaff();
        return true;
    };

    // ---------- متابعة حالة الموظف: لو اتمسح أو اتوقف يطلع فوراً، ولو اتغيّرت صلاحياته تتحدّث ----------
    async function checkStaffStatus() {
        var s = window.currentStaff;
        if (!s || !currentUserId) return;
        try {
            var res = await supabaseClient.rpc('staff_me', { p_staff_id: s.id, p_owner_id: String(currentUserId) });
            if (res.error) return;                      // مشكلة اتصال: منطردش الموظف
            var d = parse(res.data);
            if (!d || d.success !== true) {
                alert('تم إيقاف حسابك أو مسحه. كلّم التاجر.');
                if (typeof logoutUser === 'function') logoutUser();
                return;
            }
            s.name = d.staff_name || s.name;
            s.permissions = d.permissions || {};
            saveStaff();
        } catch (e) {}
    }
    window.staffCheckStatus = checkStaffStatus;
    setInterval(checkStaffStatus, 120000);
    window.addEventListener('load', function () { setTimeout(checkStaffStatus, 1500); });

    // ---------- الإنفاذ المركزي: لفّ supabaseClient.rpc ----------
    function wrapClient() {
        if (typeof supabaseClient === 'undefined' || supabaseClient.__stf) return;
        var orig = supabaseClient.rpc.bind(supabaseClient);
        supabaseClient.rpc = function (fn, args, opts) {
            var s = window.currentStaff;
            if (!s) return orig(fn, args, opts);

            if (OWNER_ONLY.indexOf(fn) !== -1) {
                return Promise.resolve({ data: null, error: { message: 'العملية دي للتاجر نفسه بس' } });
            }
            // بروفايل الموظف: دالة بديلة ما بترجّعش كلمة سر التاجر
            if (fn === 'get_personal_profile') {
                return orig('staff_profile', { p_staff_id: s.id, p_owner_id: String((args && args.p_user_id) || currentUserId) }, opts);
            }
            var rule = RPC_RULES[fn];
            if (rule && !window.staffCan(rule[0])) {
                return Promise.resolve({ data: null, error: { message: 'مفيش عندك صلاحية للعملية دي، كلّم التاجر' } });
            }
            if (SERVER_GATED[fn]) {
                // السيرفر بيفحص ويسجّل بنفسه، فمنسجّلش من هنا عشان ما يتكررش
                return orig(fn, Object.assign({}, args, { p_staff_id: s.id }), opts);
            }
            var p = orig(fn, args, opts);
            if (rule) {
                // نسجّل النشاط باسم الموظف بعد ما العملية تنجح
                return Promise.resolve(p).then(function (r) {
                    if (r && !r.error) {
                        try { orig('staff_log_action', { p_staff_id: s.id, p_owner_id: String(currentUserId), p_action: rule[1] }); } catch (e) {}
                    }
                    return r;
                });
            }
            // الجملة: لو الموظف مالوش صلاحية، نشيل أسعار الجملة من الرد
            if ((fn === 'get_spare_part_prices_for_buyers' || fn === 'get_spare_part_prices_for_group') && !window.staffCan('see_wholesale')) {
                return Promise.resolve(p).then(function (r) {
                    if (r && !r.error) r.data = stripWholesale(r.data);
                    return r;
                });
            }
            return p;
        };
        supabaseClient.__stf = true;
    }
    function stripWholesale(data) {
        var wasString = typeof data === 'string';
        var d = wasString ? parse(data) : data;
        if (!d || !Array.isArray(d.sellers)) return data;
        d.sellers.forEach(function (sl) {
            (sl.items || []).forEach(function (it) {
                it.prices = (it.prices || []).filter(function (p) { return !/"جملة"\s*$/.test(String(p.label)); });
            });
        });
        return wasString ? JSON.stringify(d) : d;
    }
    wrapClient();

    // ---------- حجب شاشات للموظف ----------
    function blockScreen(name) {
        var orig = window[name];
        if (typeof orig !== 'function' || orig.__stf) return;
        window[name] = function () {
            if (window.currentStaff) { toast('الشاشة دي للتاجر نفسه بس'); return; }
            return orig.apply(this, arguments);
        };
        window[name].__stf = true;
    }

    // ---------- ستايل ----------
    var st = document.createElement('style');
    st.textContent =
        '.stf-toast{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(90px + env(safe-area-inset-bottom,0px));z-index:100001;background:#0B0B0B;color:#C8F000;padding:10px 18px;border-radius:16px;font:800 .85rem Cairo,sans-serif;max-width:90vw;text-align:center}'
        + '.stf-card{margin-bottom:10px}'
        + '.stf-meta{font-size:.76rem;line-height:1.8;color:var(--s3-sub,#888);margin-top:4px}'
        + '.stf-tags{display:flex;flex-wrap:wrap;gap:4px;margin-top:6px}'
        + '.stf-tag{font-size:.68rem;font-weight:800;padding:2px 8px;border-radius:10px;background:var(--s3-soft,#222);color:var(--s3-t,#C8F000)}'
        + '.stf-off{opacity:.55}'
        + '.stf-ov{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center}'
        + '.stf-sheet{width:100%;max-width:560px;max-height:88vh;overflow:auto;background:var(--s3-card,#161616);color:var(--s3-ink,#f2f2f2);border-radius:20px 20px 0 0;padding:14px 14px calc(14px + env(safe-area-inset-bottom,0px))}'
        + '.stf-sheet h4{font-size:1rem;font-weight:800;margin-bottom:10px}'
        + '.stf-sheet label.f{display:block;font-size:.74rem;font-weight:800;color:var(--s3-sub,#999);margin:10px 0 4px}'
        + '.stf-in{width:100%;height:42px;padding:0 12px;border-radius:12px;border:1px solid var(--s3-line,#333);background:var(--s3-card,#161616);color:var(--s3-ink,#f2f2f2);font:700 .85rem Cairo,sans-serif}'
        + '.stf-perm{display:flex;align-items:center;gap:10px;padding:9px 4px;border-bottom:1px solid var(--s3-line,#2a2a2a);font-size:.82rem;font-weight:700;cursor:pointer}'
        + '.stf-perm input{width:20px;height:20px;flex-shrink:0}'
        + '.stf-row{display:flex;gap:8px;margin-top:14px}'
        + '.stf-row button{flex:1}';
    document.head.appendChild(st);

    // ---------- شاشة إدارة الموظفين (للتاجر بس) ----------
    var staffList = [];

    function shellHtml(title, body) {
        return getHeaderTemplate() + s3BarHtml('renderMenuScreen()', title) + '<div class="s3-scroll">' + body + '</div>';
    }

    window.renderStaffScreen = async function () {
        if (!currentUserId) { renderLoginScreen(); return; }
        if (window.currentStaff) { toast('الشاشة دي للتاجر نفسه بس'); return; }
        document.getElementById('appContainer').innerHTML = shellHtml('حسابات الموظفين',
            '<div class="s3-req-a" style="margin-bottom:10px"><button type="button" class="s3-buy" onclick="staffOpenForm()">+ إضافة موظف</button></div>'
            + '<div id="stfBody"><div class="s3-empty">جاري التحميل...</div></div>');
        await loadStaff();
    };

    async function loadStaff() {
        var box = document.getElementById('stfBody');
        try {
            var res = await supabaseClient.rpc('staff_list', { p_owner_id: String(currentUserId) });
            if (res.error) throw res.error;
            staffList = parse(res.data) || [];
        } catch (e) {
            if (box) box.innerHTML = '<div class="s3-errt">تعذر التحميل: ' + esc(e.message || e) + '</div>';
            return;
        }
        box = document.getElementById('stfBody');
        if (!box) return;
        if (!staffList.length) {
            box.innerHTML = '<div class="s3-empty">لسه مضفتش موظفين.<br>اضغط «إضافة موظف» وحدّد له الصلاحيات.</div>';
            return;
        }
        box.innerHTML = staffList.map(function (s, i) {
            var tags = PERMS.filter(function (p) { return s.permissions && s.permissions[p.key] === true; })
                .map(function (p) { return '<span class="stf-tag">' + esc(p.label.split(' (')[0]) + '</span>'; }).join('')
                || '<span class="stf-meta">من غير أي صلاحية</span>';
            var last = s.last_action ? ('آخر نشاط: ' + esc(s.last_action) + ' • ' + esc(whenAr(s.last_action_at))) : 'لسه معملش أي نشاط';
            return '<div class="s3-sec s3-req stf-card' + (s.active ? '' : ' stf-off') + '">'
                + '<div class="s3-sec-h"><b dir="auto">' + esc(s.staff_name) + '</b>'
                + (s.active ? '' : '<span class="s3-chip">موقوف</span>') + '</div>'
                + '<div class="stf-meta" dir="ltr" style="text-align:right">' + esc(s.phone_number) + '</div>'
                + '<div class="stf-tags">' + tags + '</div>'
                + '<div class="stf-meta">' + last + '</div>'
                + '<div class="s3-req-a"><button type="button" class="s3-buy" onclick="staffOpenForm(' + i + ')">تعديل</button>'
                + '<button type="button" class="s3-buy alt" onclick="staffShowLog(' + i + ')">سجل النشاط</button>'
                + '<button type="button" class="s3-buy no" onclick="staffRemove(' + i + ')">مسح</button></div></div>';
        }).join('');
    }

    function whenAr(t) {
        try { return t ? new Date(t).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' }) : ''; } catch (e) { return ''; }
    }

    function closeSheet() { var o = document.getElementById('stfOv'); if (o) o.remove(); }
    window.staffCloseSheet = closeSheet;

    // نموذج الإضافة / التعديل (i = undefined => إضافة)
    window.staffOpenForm = function (i) {
        closeSheet();
        var s = (i === undefined) ? null : staffList[i];
        var perms = PERMS.map(function (p) {
            var on = s && s.permissions && s.permissions[p.key] === true;
            return '<label class="stf-perm"><input type="checkbox" data-perm="' + p.key + '"' + (on ? ' checked' : '') + '><span>' + esc(p.label) + '</span></label>';
        }).join('');
        var ov = document.createElement('div');
        ov.id = 'stfOv'; ov.className = 'stf-ov';
        ov.innerHTML = '<div class="stf-sheet"><h4>' + (s ? 'تعديل الموظف' : 'موظف جديد') + '</h4>'
            + '<label class="f">اسم الموظف</label><input class="stf-in" id="stfName" maxlength="60" dir="auto" value="' + esc(s ? s.staff_name : '') + '">'
            + '<label class="f">رقم التليفون (بيدخل بيه)</label><input class="stf-in" id="stfPhone" inputmode="tel" dir="ltr" maxlength="15" value="' + esc(s ? s.phone_number : '') + '">'
            + '<label class="f">' + (s ? 'رمز جديد (سيبه فاضي لو مش عايز تغيّره)' : 'الرمز (4 أحرف أو أرقام على الأقل)') + '</label>'
            + '<input class="stf-in" id="stfCode" dir="ltr" maxlength="40" autocomplete="off">'
            + '<label class="f">الصلاحيات اللي بتفوّضها له</label>' + perms
            + (s ? '<label class="stf-perm"><input type="checkbox" id="stfActive"' + (s.active ? ' checked' : '') + '><span>الحساب شغّال (شيل العلامة لإيقاف دخوله مؤقتاً)</span></label>' : '')
            + '<div class="stf-row"><button type="button" class="s3-buy" id="stfSave" onclick="staffSubmit(' + (s ? i : '') + ')">حفظ</button>'
            + '<button type="button" class="s3-buy alt" onclick="staffCloseSheet()">إلغاء</button></div></div>';
        ov.addEventListener('click', function (e) { if (e.target === ov) closeSheet(); });
        document.body.appendChild(ov);
    };

    function readPerms() {
        var out = {};
        document.querySelectorAll('#stfOv input[data-perm]').forEach(function (c) { out[c.getAttribute('data-perm')] = c.checked; });
        return out;
    }
    var toEnDigits = function (v) { return String(v || '').replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 1632); }).trim(); };

    window.staffSubmit = async function (i) {
        var s = (i === undefined || i === '') ? null : staffList[i];
        var name = document.getElementById('stfName').value.trim();
        var phone = toEnDigits(document.getElementById('stfPhone').value);
        var code = toEnDigits(document.getElementById('stfCode').value);
        if (!name) { alert('اكتب اسم الموظف'); return; }
        if (!/^[0-9+]{8,15}$/.test(phone)) { alert('رقم التليفون غير صحيح'); return; }
        if (!s && code.length < 4) { alert('الرمز لازم يكون 4 أحرف أو أرقام على الأقل'); return; }
        if (s && code && code.length < 4) { alert('الرمز لازم يكون 4 أحرف أو أرقام على الأقل'); return; }
        var btn = document.getElementById('stfSave'); if (btn) btn.disabled = true;
        try {
            var res = s
                ? await supabaseClient.rpc('staff_update', {
                    p_owner_id: String(currentUserId), p_staff_id: s.id, p_name: name, p_phone: phone,
                    p_code: code || null, p_permissions: readPerms(),
                    p_active: document.getElementById('stfActive').checked })
                : await supabaseClient.rpc('staff_create', {
                    p_owner_id: String(currentUserId), p_name: name, p_phone: phone, p_code: code, p_permissions: readPerms() });
            if (res.error) throw res.error;
            var d = parse(res.data);
            if (!d || d.success !== true) { alert((d && d.message) || 'تعذر الحفظ'); if (btn) btn.disabled = false; return; }
            closeSheet();
            toast(d.message || 'تم الحفظ ✓');
            await loadStaff();
        } catch (e) {
            alert('خطأ: ' + (e.message || e));
            if (btn) btn.disabled = false;
        }
    };

    window.staffRemove = async function (i) {
        var s = staffList[i]; if (!s) return;
        if (!confirm('مسح الموظف «' + s.staff_name + '»؟ هيتقفل دخوله فوراً.')) return;
        try {
            var res = await supabaseClient.rpc('staff_delete', { p_owner_id: String(currentUserId), p_staff_id: s.id });
            if (res.error) throw res.error;
            var d = parse(res.data);
            toast((d && d.message) || 'تم المسح');
            await loadStaff();
        } catch (e) { alert('خطأ: ' + (e.message || e)); }
    };

    window.staffShowLog = async function (i) {
        var s = staffList[i]; if (!s) return;
        closeSheet();
        var ov = document.createElement('div');
        ov.id = 'stfOv'; ov.className = 'stf-ov';
        ov.innerHTML = '<div class="stf-sheet"><h4>نشاط ' + esc(s.staff_name) + '</h4><div id="stfLog"><div class="s3-empty">جاري التحميل...</div></div>'
            + '<div class="stf-row"><button type="button" class="s3-buy alt" onclick="staffCloseSheet()">إغلاق</button></div></div>';
        ov.addEventListener('click', function (e) { if (e.target === ov) closeSheet(); });
        document.body.appendChild(ov);
        try {
            var res = await supabaseClient.rpc('staff_actions_list', { p_owner_id: String(currentUserId), p_staff_id: s.id, p_limit: 50 });
            if (res.error) throw res.error;
            var list = parse(res.data) || [];
            var box = document.getElementById('stfLog');
            if (box) box.innerHTML = list.length
                ? list.map(function (a) { return '<div class="stf-perm" style="cursor:default"><span>' + esc(a.action) + '<br><span class="stf-meta">' + esc(whenAr(a.created_at)) + '</span></span></div>'; }).join('')
                : '<div class="s3-empty">لا يوجد نشاط مسجّل</div>';
        } catch (e) {
            var b2 = document.getElementById('stfLog');
            if (b2) b2.innerHTML = '<div class="s3-errt">تعذر التحميل: ' + esc(e.message || e) + '</div>';
        }
    };

    // ---------- كارت «حسابات الموظفين» في القائمة (للتاجر نفسه بس) + إخفاء ما لا يخص الموظف ----------
    var MERCHANT_ROLES = ['تاجر', 'merchant', 'trader'];

    // بتتحط في القائمة لو لسه مش موجودة. آمنة لو اتنادت أكتر من مرة.
    function injectStaffCard() {
        try {
            var box = document.getElementById('menuPageContent');
            if (!box || !currentUserId || typeof menuListCardHtml !== 'function') return;
            if (window.currentStaff) {
                if (!box.querySelector('[data-stf-who]')) {
                    box.insertAdjacentHTML('afterbegin', '<div data-stf-who class="s3-wait" style="margin-bottom:8px">حساب موظف: ' + esc(window.currentStaff.name) + '</div>');
                }
                return;
            }
            if (MERCHANT_ROLES.indexOf(String(currentUserRole || '').trim()) === -1) return;
            if (box.querySelector('[data-stf]')) return;
            var col = box.querySelector('.flex.flex-col');
            if (!col) return;                         // القائمة لسه بتتحمّل: الـ observer هينادينا تاني
            col.insertAdjacentHTML('beforeend', '<div data-stf class="flex flex-col gap-3">' + menuListCardHtml('حسابات الموظفين', 'renderStaffScreen()') + '</div>');
        } catch (e) { console.error(e); }
    }
    window.staffInjectCard = injectStaffCard;

    window.addEventListener('load', function () {
        wrapClient();
        blockScreen('renderPersonalProfileScreen');

        // بنراقب الصفحة: أول ما شاشة القائمة تظهر (مهما اتعدّلت من ملفات تانية) نحط الكارت
        var pending = false;
        new MutationObserver(function () {
            if (pending) return;
            pending = true;
            setTimeout(function () { pending = false; injectStaffCard(); }, 60);
        }).observe(document.body, { childList: true, subtree: true });
    });
})();
