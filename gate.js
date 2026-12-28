// ================= موافقات التجار وعروض فتح المتجر =================
// الدوال في ملف approvals.sql. بتتحمّل قبل auth.js.
(function () {
    'use strict';
    const ADMINS = ['أدمن', 'admin', 'مدير', 'head', 'manager'];
    const STATUS = { pending: 'مستني موافقة', approved: 'شغال', rejected: 'مرفوض', suspended: 'مقفول' };
    let admin = null;   // آخر بيانات للوحة المدير

    const esc = x => escapeHtmlValue(x == null ? '' : x);
    const card = inner => `<div class="bg-base-200 border border-base-300 rounded-2xl p-4 space-y-2">${inner}</div>`;
    const text = (label, value) => value ? `<div class="text-xs"><b>${label}</b><div class="whitespace-pre-line text-base-content/70" dir="auto">${esc(value)}</div></div>` : '';

    async function call(name, args) {
        const { data, error } = await supabaseClient.rpc(name, Object.assign({ p_user_id: String(currentUserId) }, args || {}));
        if (error) throw new Error(error.message);
        if (!data || data.success !== true) throw new Error((data && data.message) || 'تعذر تنفيذ الطلب');
        return data;
    }

    // ---------- قفل الحساب كله ----------
    window.gateBlocked = async function () {
        let g;
        // لو الفحص نفسه فشل (نت ضعيف أو الملف لسه ما اتشغلش) ما نقفلش الناس؛ قاعدة البيانات ليها قفلها
        try { g = await call('store_gate'); } catch (e) { console.error('gate', e); return false; }
        document.getElementById('gateScreen')?.remove();
        if (g.account === 'approved') return false;
        const msg = {
            pending: ['حسابك تحت المراجعة', 'المدير لازم يأكد إنك تاجر قبل ما الحساب يفتح.'],
            rejected: ['طلب التسجيل اترفض', 'لو شايف إن فيه غلط، كلّم الإدارة.'],
            suspended: ['حسابك مقفول', 'كلّم الإدارة علشان يتفتح تاني.']
        }[g.account];
        document.body.insertAdjacentHTML('beforeend', `
            <div id="gateScreen" class="fixed inset-0 bg-base-100 flex items-center justify-center p-6" style="z-index:2147483000">
                <div class="max-w-xs w-full text-center space-y-4">
                    <h1 class="text-xl font-bold">${msg[0]}</h1>
                    <p class="text-sm text-base-content/70">${msg[1]}</p>
                    <button type="button" class="btn btn-primary btn-block" onclick="location.reload()">تحديث الحالة</button>
                    <button type="button" class="btn btn-ghost btn-block" onclick="document.getElementById('gateScreen').remove(); logoutUser()">تسجيل الخروج</button>
                </div>
            </div>`);
        return true;
    };

    // ---------- التاجر: عروض فتح المتجر ----------
    window.gateSellBlocked = async function () {
        if (String(currentUserRole).trim() !== 'تاجر') return false;
        let g;
        try { g = await call('store_gate'); } catch (e) { console.error('gate', e); return false; }
        let closed = false;
        try { closed = (await call('store_closed_info')).mine; } catch (e) { console.error('gate', e); }
        if (closed) {
            sdcShell('renderMenuScreen()', 'المتجر', 'sdcBody');
            document.getElementById('sdcBody').innerHTML = card('<b>متجرك مقفول</b><p class="text-sm">أسعارك مش ظاهرة للمشترين. كلّم الإدارة علشان يتفتح.</p>');
            return true;
        }
        if (g.store_ok) return false;
        sdcShell('renderMenuScreen()', 'فتح المتجر', 'sdcBody');
        const body = document.getElementById('sdcBody');
        const r = g.request;
        if (r && r.status === 'pending') {
            body.innerHTML = card(`<b>طلبك وصل، ومستني موافقة المدير</b>
                <div class="text-sm">${esc(r.title)} ${esc(r.price)}</div>${text('المميزات', r.features)}${text('الشروط اللي وافقت عليها', r.terms)}`);
            return true;
        }
        const note = r && r.status === 'rejected' ? '<p class="text-sm text-error">طلبك اللي فات اترفض. تقدر تقدم تاني.</p>' : '';
        body.innerHTML = note + (g.offers.length
            ? '<p class="text-sm">علشان تبيع، اختار عرض ووافق على شروطه:</p>' + g.offers.map(o => card(`
                <div class="flex justify-between gap-2"><b dir="auto">${esc(o.title)}</b><b dir="auto">${esc(o.price)}</b></div>
                ${text('المميزات', o.features)}${text('الشروط', o.terms)}
                <label class="flex items-center gap-2 text-sm"><input type="checkbox" class="checkbox checkbox-sm" id="gateOk${o.id}"> قريت الشروط وموافق عليها</label>
                <button type="button" class="btn btn-primary btn-block btn-sm" onclick="gateApply(${Number(o.id)}, this)">اطلب فتح المتجر بالعرض ده</button>`)).join('')
            : card('لسه مفيش عروض متاحة. ارجع بعدين.'));
        return true;
    };

    window.gateApply = async function (id, btn) {
        if (!document.getElementById('gateOk' + id).checked) { alert('علّم على الموافقة على الشروط الأول'); return; }
        btn.disabled = true;
        try {
            await call('store_apply', { p_offer_id: id, p_accept: true });
            await window.gateSellBlocked();
        } catch (e) { alert(e.message); btn.disabled = false; }
    };

    // ---------- المدير ----------
    window.storeAdminButtonHtml = function () {
        if (window.currentStaff || !ADMINS.includes(String(currentUserRole).trim())) return '';
        return `<div class="w-full">${menuListCardHtml('الموافقات وعروض المتاجر', 'openStoreAdmin()')}</div>`;
    };

    // keep = تحديث بعد إجراء: من غير ما الشاشة تترسم من الأول
    window.openStoreAdmin = async function (keep) {
        if (!keep) sdcShell('renderAccountScreen()', 'الموافقات وعروض المتاجر', 'sdcBody');
        const body = document.getElementById('sdcBody');
        try { admin = await call('store_admin_overview'); }
        catch (e) { body.innerHTML = `<div class="text-center text-error text-sm py-8">${esc(e.message)}</div>`; return; }
        try { admin.closed = (await call('store_closed_info')).closed; } catch (e) { console.error('gate', e); admin.closed = []; }
        let scroller = body;
        while (scroller && !scroller.scrollTop) scroller = scroller.parentElement;
        const top = scroller ? scroller.scrollTop : 0;
        const query = body.querySelector('input[type=search]')?.value || '';
        admin.members = admin.members.filter(m => !String(m.phone || '').startsWith('deleted-'));   // المحذوفين
        const waiting = admin.members.filter(m => m.account === 'pending');
        body.innerHTML = `<div class="space-y-3 pb-6">
            <h2 class="font-bold">تجار مستنيين التأكيد (${waiting.length})</h2>
            ${waiting.map(member).join('') || card('مفيش حد مستني')}
            <h2 class="font-bold">طلبات فتح المتاجر (${admin.requests.length})</h2>
            ${admin.requests.map(r => card(`
                <b dir="auto">${esc(r.store || r.name)}</b>
                <div class="text-xs">${esc(r.name)} <span dir="ltr">${esc(r.phone)}</span></div>
                <div class="text-sm">العرض: ${esc(r.title)} ${esc(r.price)}</div>${text('المميزات', r.features)}${text('الشروط اللي وافق عليها', r.terms)}
                <div class="flex gap-2"><button type="button" class="btn btn-primary btn-sm flex-1" onclick="gateDecide(${Number(r.id)}, true)">افتح المتجر</button>
                <button type="button" class="btn btn-outline btn-error btn-sm flex-1" onclick="gateDecide(${Number(r.id)}, false)">ارفض</button></div>`)).join('') || card('مفيش طلبات')}
            <div class="flex items-center justify-between"><h2 class="font-bold">العروض (${admin.offers.length})</h2>
                <button type="button" class="btn btn-sm btn-primary" onclick="gateOfferForm()">عرض جديد</button></div>
            <div id="gateOfferForm"></div>
            ${admin.offers.map(o => card(`<div class="flex justify-between gap-2"><b dir="auto">${esc(o.title)}</b><b>${esc(o.price)}</b></div>
                ${text('المميزات', o.features)}${text('الشروط', o.terms)}
                <div class="flex gap-2"><button type="button" class="btn btn-sm flex-1" onclick="gateOfferForm(${Number(o.id)})">تعديل</button>
                <button type="button" class="btn btn-outline btn-error btn-sm flex-1" onclick="gateOfferStop(${Number(o.id)})">وقّف العرض</button></div>`)).join('')}
            <h2 class="font-bold">التجار والفنيين</h2>
            <input type="search" class="input input-bordered w-full" placeholder="دوّر بالاسم أو الرقم" oninput="gateSearch(this.value)">
            <div id="gateMembers" class="space-y-2"></div></div>`;
        body.querySelector('input[type=search]').value = query;
        window.gateSearch(query);
        if (scroller) scroller.scrollTop = top;
    };

    function member(m) {
        const btn = (status, label, cls) => `<button type="button" class="btn btn-sm flex-1 ${cls}" onclick="gateAccount('${esc(m.id)}', '${status}')">${label}</button>`;
        const actions = m.account === 'pending' ? btn('approved', 'أكّد إنه تاجر', 'btn-primary') + btn('rejected', 'ارفض', 'btn-outline btn-error')
            : m.account === 'approved' ? btn('suspended', 'اقفل الحساب', 'btn-outline btn-error')
            : btn('approved', 'افتح الحساب', 'btn-primary');
        const shut = admin.closed.includes(m.id);
        const hasStore = m.role === 'تاجر' && m.account === 'approved' && m.store_ok;
        const storeBtn = hasStore ? `<button type="button" class="btn btn-sm flex-1 ${shut ? 'btn-primary' : 'btn-outline btn-warning'}" onclick="gateStore('${esc(m.id)}', ${!shut})">${shut ? 'افتح المتجر' : 'اقفل المتجر'}</button>` : '';
        return card(`<div class="flex justify-between gap-2"><b dir="auto">${esc(m.store || m.name)}</b><span class="text-xs">${STATUS[m.account]}${hasStore && shut ? '، المتجر مقفول' : ''}</span></div>
            <div class="text-xs">${esc(m.role)}، ${esc(m.name)} <span dir="ltr">${esc(m.phone)}</span></div>
            <div class="flex gap-2">${storeBtn}${actions}</div>
            <button type="button" class="btn btn-ghost btn-xs text-error w-full" onclick="gateDeleteOpen('${esc(m.id)}')">امسح الحساب نهائياً</button>`);
    }

    window.gateSearch = function (q) {
        const s = q.trim().toLowerCase();
        const found = admin.members.filter(m => [m.name, m.store, m.phone].join(' ').toLowerCase().includes(s));
        document.getElementById('gateMembers').innerHTML = found.slice(0, 30).map(member).join('')
            + (found.length > 30 ? '<p class="text-xs text-center">ظاهر أول 30. دوّر علشان توصل للباقي.</p>' : '');
    };

    async function act(name, args) {
        try { await call(name, args); await window.openStoreAdmin(true); } catch (e) { alert(e.message); }
    }
    window.gateAccount = (id, status) => {
        if (status !== 'approved' && !confirm('متأكد؟ الشخص ده مش هيقدر يستخدم الحساب.')) return;
        act('store_admin_set_account', { p_target: id, p_status: status });
    };
    window.gateStore = (id, closed) => {
        if (closed && !confirm('تقفل المتجر؟ أسعاره هتختفي من المشترين، وحسابه يفضل يشتري عادي.')) return;
        act('store_admin_set_store', { p_target: id, p_closed: closed });
    };
    // ---------- مسح الحساب: تحذير بالأرقام + رقم الشخص + رمز المدير ----------
    let del = null;
    window.gateDeleteClose = () => { document.getElementById('gateDelete')?.remove(); del = null; };
    window.gateDeleteOpen = async function (id) {
        let p;
        try { p = await call('store_admin_delete_preview', { p_target: id }); } catch (e) { alert(e.message); return; }
        window.gateDeleteClose();
        del = { id, check: String(p.phone || p.name || '').trim() };
        const mode = (value, title, note) => `<label class="flex gap-2 items-start border border-base-300 rounded-xl p-3">
            <input type="radio" name="delMode" value="${value}" class="radio radio-sm radio-error" onchange="gateDeleteReady()">
            <span><b>${title}</b><span class="block text-xs text-base-content/70">${note}</span></span></label>`;
        document.body.insertAdjacentHTML('beforeend', `
            <div id="gateDelete" class="fixed inset-0 overflow-y-auto p-4" style="z-index:2147483000;background:rgba(0,0,0,.6)">
                <div class="bg-base-100 rounded-2xl max-w-sm mx-auto p-4 space-y-3" role="dialog" aria-modal="true">
                    <h2 class="text-lg font-bold text-error">تحذير: المسح مفيهوش رجوع</h2>
                    <p class="text-sm">هتمسح حساب <b dir="auto">${esc(p.name)}</b> <span dir="ltr">${esc(p.phone)}</span></p>
                    <ul class="text-sm list-disc pr-5">
                        <li>طلباته: ${Number(p.orders)} (منها لسه مفتوح: <b>${Number(p.open_orders)}</b>)</li>
                        <li>ليه عند الناس تقريباً: <b>${Number(p.owed_to_him)}</b> جنيه</li>
                        <li>عليه للناس تقريباً: <b>${Number(p.he_owes)}</b> جنيه</li>
                        <li>ناس تانية ليها معاملات معاه: ${Number(p.others)}</li>
                    </ul>
                    ${mode('keep', 'امسح بياناته بس', 'دخوله ومتجره وأسعاره وبياناته تتمسح. الطلبات والحسابات تفضل باسم "حساب محذوف".')}
                    ${mode('all', 'امسح كل حاجة', 'كمان الطلبات والفلوس بينه وبين الناس هتختفي من عندهم هما كمان.')}
                    <label class="block text-sm">للتأكيد اكتب: <b dir="ltr">${esc(del.check)}</b>
                        <input id="delCheck" class="input input-bordered w-full" autocomplete="off" oninput="gateDeleteReady()"></label>
                    <label class="block text-sm">رمز حساب المدير
                        <input id="delPw" type="password" class="input input-bordered w-full" autocomplete="new-password" oninput="gateDeleteReady()"></label>
                    <button type="button" id="delGo" class="btn btn-error btn-block" disabled onclick="gateDeleteRun()">امسح نهائياً</button>
                    <button type="button" class="btn btn-block" onclick="gateDeleteClose()">إلغاء</button>
                </div>
            </div>`);
    };
    const delMode = () => document.querySelector('input[name=delMode]:checked')?.value;
    window.gateDeleteReady = function () {
        const typed = signupToEnglishDigits(document.getElementById('delCheck').value).trim();
        document.getElementById('delGo').disabled = !(delMode() && typed === signupToEnglishDigits(del.check) && document.getElementById('delPw').value);
    };
    window.gateDeleteRun = async function () {
        const mode = delMode();
        if (!confirm(mode === 'all' ? 'آخر تأكيد: هتمسح كل حاجة، ومن عند الناس التانية كمان. متأكد؟' : 'آخر تأكيد: هتمسح بيانات الحساب ده. متأكد؟')) return;
        const btn = document.getElementById('delGo');
        btn.disabled = true;
        try {
            await call('store_admin_delete_account', { p_target: del.id, p_password: document.getElementById('delPw').value, p_mode: mode });
        } catch (e) { alert(e.message); btn.disabled = false; return; }
        window.gateDeleteClose();
        alert('تم المسح');
        window.openStoreAdmin(true);
    };
    window.gateDecide = (id, ok) => { if (confirm(ok ? 'تفتح المتجر ده؟' : 'ترفض الطلب ده؟')) act('store_admin_decide', { p_request_id: id, p_approve: ok }); };

    function offerArgs(o, active) {
        return { p_id: o.id || null, p_title: o.title, p_price: o.price, p_features: o.features, p_terms: o.terms, p_active: active };
    }
    window.gateOfferForm = function (id) {
        const o = admin.offers.find(x => x.id === id) || {};
        const box = document.getElementById('gateOfferForm');
        box.innerHTML = card(`
            <input id="ofTitle" class="input input-bordered w-full" placeholder="اسم العرض" value="${esc(o.title)}">
            <input id="ofPrice" class="input input-bordered w-full" placeholder="السعر (مثلاً 200 جنيه في الشهر)" value="${esc(o.price)}">
            <textarea id="ofFeatures" class="textarea textarea-bordered w-full" rows="4" placeholder="المميزات، كل ميزة في سطر">${esc(o.features)}</textarea>
            <textarea id="ofTerms" class="textarea textarea-bordered w-full" rows="7" placeholder="الشروط">${esc(o.terms)}</textarea>
            <button type="button" class="btn btn-primary btn-block btn-sm" onclick="gateOfferSave(${o.id ? Number(o.id) : 'null'})">حفظ العرض</button>`);
        box.scrollIntoView({ block: 'center' });
    };
    window.gateOfferSave = function (id) {
        const v = x => document.getElementById(x).value;
        act('store_admin_offer_save', offerArgs({ id, title: v('ofTitle'), price: v('ofPrice'), features: v('ofFeatures'), terms: v('ofTerms') }, true));
    };
    window.gateOfferStop = function (id) {
        if (confirm('العرض مش هيظهر للتجار الجداد. توقفه؟')) act('store_admin_offer_save', offerArgs(admin.offers.find(x => x.id === id), false));
    };
})();
