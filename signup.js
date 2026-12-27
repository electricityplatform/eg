// ================= شاشة إنشاء حساب جديد =================
// بتتحمّل بعد auth.js. بتنادي الدالة register_user في Supabase.
// الرتب المسموحة للتسجيل الذاتي: تاجر / فنى فقط.

const SIGNUP_ROLES = [
    { value: 'تاجر', label: 'تاجر', prefix: 'store', nameLabel: 'اسم المتجر', addrLabel: 'عنوان المتجر', cityLabel: 'محافظة المتجر', regionLabel: 'منطقة المتجر', areaLabel: 'نطاق المتجر' },
    { value: 'فنى', label: 'فني', prefix: 'shop', nameLabel: 'اسم المحل', addrLabel: 'عنوان المحل', cityLabel: 'محافظة المحل', regionLabel: 'منطقة المحل', areaLabel: 'نطاق المحل' }
];

function signupToEnglishDigits(s) {
    return String(s || '').replace(/[٠-٩]/g, d => '٠١٢٣٤٥٦٧٨٩'.indexOf(d)).replace(/[۰-۹]/g, d => '۰۱۲۳۴۵۶۷۸۹'.indexOf(d));
}

function signupField(label, inner) {
    return `<div><label class="block text-xs font-semibold text-base-content/70 mb-1">${label}</label>${inner}</div>`;
}

function renderSignupScreen() {
    const inputCls = 'a3-input';
    const selectCls = 'a3-input';
    const eye = `<svg id="signupEyeIcon" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"></path></svg>`;

    document.getElementById('appContainer').innerHTML = `
        <div class="auth-screen a3">
            ${a3Hero(true)}
            <div class="a3-side"><div class="a3-card">
                <div class="a3-badge">${uiIcon('user', 'a3-ico')}</div>
                <h1>إنشاء حساب</h1>
                <form id="signupForm" onsubmit="handleSignupSubmit(event)" class="space-y-3">
                    ${signupField('نوع الحساب', `
                        <select id="signupRole" required onchange="onSignupRoleChange()" class="${selectCls}">
                            <option value="">اختر نوع الحساب...</option>
                            ${SIGNUP_ROLES.map(r => `<option value="${r.value}">${r.label}</option>`).join('')}
                        </select>`)}
                    ${signupField('الاسم', `<input type="text" id="signupName" required maxlength="60" class="${inputCls}" dir="auto" placeholder="ادخل اسمك">`)}
                    ${signupField('رقم الهاتف', `<input type="tel" id="signupPhone" required inputmode="tel" autocomplete="username" class="${inputCls}" dir="ltr" placeholder="01xxxxxxxxx">`)}
                    ${signupField('رقم الواتساب (اختياري)', `<input type="tel" id="signupWhatsapp" inputmode="tel" class="${inputCls}" dir="ltr" placeholder="01xxxxxxxxx">`)}
                    ${signupField('البريد الإلكتروني (اختياري)', `<input type="email" id="signupGmail" class="${inputCls}" dir="ltr" placeholder="example@gmail.com">`)}

                    <div id="signupPlaceBox" class="space-y-3 hidden">
                        <div id="signupNameBox"></div>
                        <div id="signupCityBox"></div>
                        <div id="signupRegionBox"></div>
                        <div id="signupAreaBox"></div>
                        <div id="signupAddrBox"></div>
                    </div>

                    ${signupField('رمز المرور', `
                        <div class="relative">
                            <input type="password" id="signupPassword" required minlength="6" autocomplete="new-password" class="${inputCls}" dir="ltr" placeholder="••••••••">
                            <button type="button" onclick="togglePasswordVisibility('signupPassword', 'signupEyeIcon')" class="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/50 hover:text-primary focus:outline-none p-1" aria-label="إظهار أو إخفاء رمز المرور">${eye}</button>
                        </div>`)}
                    ${signupField('تأكيد رمز المرور', `
                        <div class="relative">
                            <input type="password" id="signupPassword2" required autocomplete="new-password" class="${inputCls}" dir="ltr" placeholder="••••••••">
                            <button type="button" onclick="togglePasswordVisibility('signupPassword2', 'signupEyeIcon2')" class="absolute left-3 top-1/2 -translate-y-1/2 text-base-content/50 hover:text-primary focus:outline-none p-1" aria-label="إظهار أو إخفاء تأكيد رمز المرور">${eye.replace('signupEyeIcon', 'signupEyeIcon2')}</button>
                        </div>`)}

                    <button type="submit" id="signupSubmitBtn" class="a3-btn">إنشاء الحساب</button>
                </form>
                <button type="button" class="a3-link" onclick="renderLoginScreen()">لديك حساب بالفعل؟ <b>تسجيل الدخول</b></button>
            </div></div>
        </div>
    `;
}

// بيظهر حقول المتجر/المحل حسب نوع الحساب
function onSignupRoleChange() {
    const role = SIGNUP_ROLES.find(r => r.value === document.getElementById('signupRole').value);
    const box = document.getElementById('signupPlaceBox');
    if (!role) { box.classList.add('hidden'); return; }

    const inputCls = 'a3-input';
    const selectCls = 'a3-input';
    document.getElementById('signupNameBox').innerHTML = signupField(role.nameLabel, `<input type="text" id="signupPlaceName" required maxlength="80" class="${inputCls}" dir="auto">`);
    document.getElementById('signupCityBox').innerHTML = signupField(role.cityLabel, `<select id="signupCity" required onchange="updateRegionsDropdown('signupCity','signupRegion','signupArea')" class="${selectCls}">${getGovernoratesOptionsHtml()}</select>`);
    document.getElementById('signupRegionBox').innerHTML = signupField(role.regionLabel, `<select id="signupRegion" required onchange="updateAreasDropdown('signupRegion','signupArea')" class="${selectCls}"><option value="">اختر المحافظة أولاً...</option></select>`);
    document.getElementById('signupAreaBox').innerHTML = signupField(role.areaLabel, `<select id="signupArea" required class="${selectCls}"><option value="">اختر المنطقة أولاً...</option></select>`);
    document.getElementById('signupAddrBox').innerHTML = signupField(role.addrLabel, `<input type="text" id="signupAddress" maxlength="200" class="${inputCls}" dir="auto" placeholder="الشارع / علامة مميزة">`);
    box.classList.remove('hidden');
}

async function handleSignupSubmit(e) {
    e.preventDefault();
    const btn = document.getElementById('signupSubmitBtn');
    const val = id => (document.getElementById(id)?.value || '').trim();

    const role = SIGNUP_ROLES.find(r => r.value === val('signupRole'));
    if (!role) { alert('اختر نوع الحساب'); return; }

    const phone = signupToEnglishDigits(val('signupPhone')).replace(/[\s-]/g, '');
    const whatsapp = signupToEnglishDigits(val('signupWhatsapp')).replace(/[\s-]/g, '');
    const phoneRe = /^01[0125]\d{8}$/;
    if (!phoneRe.test(phone)) { alert('رقم الهاتف غير صحيح (مثال: 01012345678)'); return; }
    if (whatsapp && !phoneRe.test(whatsapp)) { alert('رقم الواتساب غير صحيح'); return; }

    const password = document.getElementById('signupPassword').value;
    if (password.length < 6) { alert('رمز المرور لازم يكون 6 أحرف أو أرقام على الأقل'); return; }
    if (password !== document.getElementById('signupPassword2').value) { alert('رمز المرور غير متطابق'); return; }

    const p = role.prefix;
    const payload = {
        user_role: role.value,
        user_name: val('signupName'),
        phone_number: phone,
        whatsapp_number: whatsapp || null,
        gmail: val('signupGmail') || null,
        password: password
    };
    payload[p + '_name'] = val('signupPlaceName');
    payload[p + '_city'] = val('signupCity');
    payload[p + '_region'] = val('signupRegion');
    payload[p + '_area'] = val('signupArea');
    payload[p + '_address'] = val('signupAddress') || null;

    if (btn) { btn.disabled = true; btn.classList.add('loading'); }
    try {
        const { data, error } = await supabaseClient.rpc('register_user', { p_payload: payload });
        if (error) { alert('حدث خطأ أثناء إنشاء الحساب: ' + error.message); return; }
        if (!data || !data.success) { alert(data?.message || 'تعذر إنشاء الحساب'); return; }

        // دخول تلقائي بعد نجاح التسجيل
        const login = await supabaseClient.rpc('login', { p_phone_number: phone, p_password: password });
        if (login.error || !login.data || !login.data.id) {
            alert('تم إنشاء الحساب بنجاح، سجّل دخولك الآن');
            renderLoginScreen();
            return;
        }
        currentUserId = login.data.id;
        currentUserRole = role.value;
        currentUserName = payload.user_name;
        currentUserPhone = phone;
        try {
            const prof = await supabaseClient.rpc('get_personal_profile', { p_user_id: currentUserId });
            if (prof.data && prof.data.success !== false) {
                currentUserRole = prof.data.user_role || currentUserRole;
                currentUserName = prof.data.user_name || currentUserName;
                currentUserPhone = prof.data.phone_number || currentUserPhone;
            }
        } catch (err) { console.error('Signup profile fetch error:', err); }

        saveSession(true);
        if (typeof gateBlocked === 'function' && await gateBlocked()) return;
        startHeartbeat();
        renderMainDashboard();
        loadDynamicMenuIntoSidebar();
        if (typeof loadProfilePhoto === 'function') loadProfilePhoto();
    } catch (err) {
        console.error('Signup error:', err);
        alert('حدث خطأ غير متوقع أثناء إنشاء الحساب');
    } finally {
        if (btn) { btn.disabled = false; btn.classList.remove('loading'); }
    }
}
