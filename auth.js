// ================= شاشة تسجيل الدخول (DaisyUI: card / tabs / input / btn / divider) =================
function renderLoginScreen() {
    const eye = `<svg id="loginEyeIcon" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M13.875 18.825A10.05 10.05 0 0112 19c-4.478 0-8.268-2.943-9.543-7a9.97 9.97 0 011.563-3.029m5.858.908a3 3 0 114.243 4.243M9.878 9.878l4.242 4.242M9.88 9.88l-3.29-3.29m7.532 7.532l3.29 3.29M3 3l3.59 3.59m0 0A9.953 9.953 0 0112 5c4.478 0 8.268 2.943 9.543 7a10.025 10.025 0 01-4.132 5.411m0 0L21 21"></path></svg>`;
    const html = `
        <div class="auth-screen">
            <div class="auth-hero teal-floral">
                <div class="brand"><span class="brand-chip">${logoImg()}</span><span>ELECTRICITY</span></div>
            </div>
            <div class="auth-card">
                <div class="auth-avatar">${uiIcon('user', 'w-9 h-9')}</div>
                <h1 class="text-center font-bold text-lg text-primary mb-4">تسجيل الدخول</h1>
                <form id="loginFormContainer" onsubmit="handleLoginSubmit(event)" class="flex flex-col gap-2">
                    <div class="line-field">
                        ${uiIcon('device', 'w-5 h-5')}
                        <input type="text" id="loginPhone" required inputmode="tel" autocomplete="username" placeholder="رقم الهاتف" dir="ltr">
                    </div>
                    <div class="line-field">
                        ${uiIcon('cog', 'w-5 h-5')}
                        <input type="password" id="loginPassword" required autocomplete="current-password" placeholder="رمز المرور" dir="ltr">
                        <button type="button" onclick="togglePasswordVisibility('loginPassword', 'loginEyeIcon')" aria-label="إظهار أو إخفاء رمز المرور">${eye}</button>
                    </div>
                    <label class="label cursor-pointer justify-start gap-2 py-2">
                        <input type="checkbox" id="rememberMe" class="checkbox checkbox-primary checkbox-sm">
                        <span class="label-text text-primary font-semibold text-xs">تذكرني</span>
                    </label>
                    <button type="submit" class="btn btn-primary w-40 mx-auto">دخول</button>
                    <button type="button" onclick="loginAsVisitor()" class="btn btn-ghost btn-sm text-primary mx-auto mt-1">الدخول كزائر</button>
                <button type="button" onclick="renderSignupScreen()" class="btn btn-outline btn-primary w-40 mx-auto mt-2">إنشاء حساب جديد</button>
                </form>
              <div class="auth-foot" onclick="renderSignupScreen()">ليس لديك حساب؟ إنشاء حساب</div>
            </div>
        </div>
    `;
    document.getElementById('appContainer').innerHTML = html;

    if (localStorage.getItem('saved_phone')) {
        const phoneInput = document.getElementById('loginPhone');
        const passInput = document.getElementById('loginPassword');
        const rememberCheckbox = document.getElementById('rememberMe');
        if (phoneInput) phoneInput.value = localStorage.getItem('saved_phone');
        if (passInput) passInput.value = localStorage.getItem('saved_password');
        if (rememberCheckbox) rememberCheckbox.checked = true;
    }
}

async function handleLoginSubmit(e) {
    e.preventDefault();
    const phone = document.getElementById('loginPhone').value.trim();
    const password = document.getElementById('loginPassword').value.trim();
    const rememberMe = document.getElementById('rememberMe')?.checked;

    if (rememberMe) {
        localStorage.setItem('saved_phone', phone);
        localStorage.setItem('saved_password', password);
    } else {
        localStorage.removeItem('saved_phone');
        localStorage.removeItem('saved_password');
    }

    const { data, error } = await supabaseClient.rpc('login', {
        p_phone_number: phone,
        p_password: password
    });

    // رمز مؤقت من المدير: لازم يحط رمزه الجديد الأول
    if (data && data.must_change) {
        localStorage.removeItem('saved_password');
        renderTempPasswordChange(phone, password);
        return;
    }
    if (data && data.success === false && data.message && data.message.indexOf('انتهت صلاحيته') !== -1) {
        alert(data.message);
        return;
    }

    let staffLogin = false;
    if (error || !data || !data.id) {
        // مش حساب عادي؟ جرّب حساب موظف (رقم التليفون + الرمز)
        if (typeof staffTryLogin === 'function' && await staffTryLogin(phone, password)) {
            staffLogin = true;
        } else {
            showSystemAlert("خطأ في تسجيل الدخول", phone || "غير متوفر", "فشل التحقق", error?.message || "بيانات غير صحيحة");
            return;
        }
    }

    if (!staffLogin) {
        if (typeof staffClear === 'function') staffClear();   // دخول عادي: امسح أي جلسة موظف قديمة
        currentUserId = data.id;
    }

    try {
        const profileRes = await supabaseClient.rpc('get_personal_profile', {
            p_user_id: currentUserId
        });
        if (profileRes.data && profileRes.data.success !== false) {
            currentUserRole = profileRes.data.user_role || '';
            currentUserName = profileRes.data.user_name || '';
            currentUserPhone = profileRes.data.phone_number || '';
            if (staffLogin) currentUserPhone = phone;   // الموظف يشوف رقمه هو
        }
    } catch (err) {
        console.error("Error fetching user header profile:", err);
    }

    try {
        await supabaseClient.rpc('update_last_active_at', {
            target_user_id: currentUserId
        });
    } catch (err) {
        console.error("Instant heartbeat error:", err);
    }

    saveSession(true);   // الدخول بيفضل محفوظ زي واتساب وفيسبوك لحد ما تسجّل خروج
    startHeartbeat();
    renderMainDashboard();
    loadDynamicMenuIntoSidebar();
    if (typeof loadProfilePhoto === 'function') loadProfilePhoto();
}

// ================= تغيير الرمز المؤقت (أول دخول بعد ما المدير يعيّن رمز) =================
function renderTempPasswordChange(phone, temp) {
    window._tmpPw = { phone: phone, temp: temp };
    const html = `
        <div class="auth-screen">
            <div class="auth-hero teal-floral">
                <div class="brand"><span class="brand-chip">${logoImg()}</span><span>ELECTRICITY</span></div>
            </div>
            <div class="auth-card">
                <div class="auth-avatar">${uiIcon('key', 'w-9 h-9')}</div>
                <h1 class="text-center font-bold text-lg text-primary mb-2">اختار رمزك الجديد</h1>
                <p class="text-center text-xs text-base-content/70 mb-4">دخلت بالرمز المؤقت. حط رمز جديد (6 أحرف أو أرقام على الأقل) وتدخل بيه.</p>
                <form onsubmit="handleTempPasswordSubmit(event)" class="flex flex-col gap-2">
                    <div class="line-field">
                        ${uiIcon('cog', 'w-5 h-5')}
                        <input type="password" id="tmpNewPw" required minlength="6" autocomplete="new-password" placeholder="الرمز الجديد" dir="ltr">
                    </div>
                    <div class="line-field">
                        ${uiIcon('cog', 'w-5 h-5')}
                        <input type="password" id="tmpNewPw2" required minlength="6" autocomplete="new-password" placeholder="تأكيد الرمز الجديد" dir="ltr">
                    </div>
                    <button type="submit" class="btn btn-primary w-40 mx-auto mt-2">حفظ</button>
                    <button type="button" onclick="renderLoginScreen()" class="btn btn-ghost btn-sm text-primary mx-auto">رجوع</button>
                </form>
            </div>
        </div>`;
    document.getElementById('appContainer').innerHTML = html;
}

async function handleTempPasswordSubmit(e) {
    e.preventDefault();
    const t = window._tmpPw || {};
    const p1 = document.getElementById('tmpNewPw').value;
    const p2 = document.getElementById('tmpNewPw2').value;
    if (p1.length < 6) { alert('الرمز لازم يكون 6 أحرف أو أرقام على الأقل'); return; }
    if (p1 !== p2) { alert('الرمزين مش متطابقين'); return; }
    if (p1 === t.temp) { alert('الرمز الجديد لازم يكون مختلف عن المؤقت'); return; }
    const { data, error } = await supabaseClient.rpc('change_temp_password', {
        p_phone_number: t.phone, p_temp: t.temp, p_new: p1
    });
    if (error || !data || data.success !== true) {
        alert((data && data.message) || (error && error.message) || 'ما اتغيّرش الرمز');
        return;
    }
    window._tmpPw = null;
    alert(data.message || 'تم تغيير الرمز. ادخل بالرمز الجديد.');
    renderLoginScreen();
    const ph = document.getElementById('loginPhone');
    if (ph) ph.value = t.phone;
}

function loginAsVisitor() {
    if (typeof staffClear === 'function') staffClear();
    currentUserId = null;
    currentUserRole = "";
    currentUserName = "";
    currentUserPhone = "";
    if (heartbeatInterval) clearInterval(heartbeatInterval);
    saveSession(false);
    renderMainDashboard();
    loadDynamicMenuIntoSidebar();
}

// ================= تسجيل الخروج =================
function logoutUser() {
    // اقفل القائمة الجانبية لو مفتوحة
    const sb = document.getElementById('sideMenu');
    if (sb && !sb.classList.contains('translate-x-full')) toggleSidebar();

    // وقف الهيرت بيت وامسح بيانات الجلسة من الذاكرة
    if (heartbeatInterval) clearInterval(heartbeatInterval);
    heartbeatInterval = null;
    currentUserId = null;
    currentUserRole = "";
    currentUserName = "";
    currentUserPhone = "";
    if (typeof staffClear === 'function') staffClear();
    clearSession();
    if (typeof resetProfilePhoto === 'function') resetProfilePhoto();

    renderLoginScreen();
}

// ================= حفظ الجلسة =================
// - المستخدم المسجّل: الدخول بيتحفظ في localStorage ويفضل حتى بعد قفل المتصفح، لحد ما يسجّل خروج.
//   والمدة بتتجدد كل ما يفتح التطبيق (لو ما فتحوش 30 يوم يطلب دخول من جديد).
// - الزائر: sessionStorage بس (ريفرش بس).
// مفيش باسورد بيتحفظ هنا، بس id والدور والاسم والتليفون.
const APP_SESSION_KEY = 'app_session';
const APP_SESSION_MAX_AGE_MS = 30 * 24 * 60 * 60 * 1000;

function saveSession(persist) {
    const data = currentUserId
        ? { id: currentUserId, role: currentUserRole, name: currentUserName, phone: currentUserPhone, ts: Date.now() }
        : { visitor: true, ts: Date.now() };
    try {
        localStorage.removeItem(APP_SESSION_KEY);
        sessionStorage.removeItem(APP_SESSION_KEY);
        (persist && currentUserId ? localStorage : sessionStorage).setItem(APP_SESSION_KEY, JSON.stringify(data));
    } catch (e) { /* التخزين غير متاح */ }
}

function clearSession() {
    try {
        localStorage.removeItem(APP_SESSION_KEY);
        sessionStorage.removeItem(APP_SESSION_KEY);
    } catch (e) { /* مش مشكلة */ }
}

function readSession() {
    for (const store of [localStorage, sessionStorage]) {
        try {
            const s = JSON.parse(store.getItem(APP_SESSION_KEY) || 'null');
            if (s && (!s.ts || Date.now() - s.ts < APP_SESSION_MAX_AGE_MS)) return s;
        } catch (e) { /* نكمل */ }
    }
    return null;
}

// بترجّع true لو لقت جلسة ورجّعت المستخدم للرئيسية
function restoreSession() {
    const s = readSession();
    if (!s) return false;

    if (s.visitor) {
        loginAsVisitor();
        return true;
    }
    if (!s.id) return false;

    currentUserId = s.id;
    currentUserRole = s.role || '';
    currentUserName = s.name || '';
    currentUserPhone = s.phone || '';
    try {   // لو الجلسة بتاعة موظف نرجّع صلاحياته
        const st = JSON.parse(localStorage.getItem('app_staff') || 'null');
        window.currentStaff = (st && st.id) ? st : null;
    } catch (e) { window.currentStaff = null; }
    saveSession(true);          // تجديد المدة
    startHeartbeat();
    renderMainDashboard();
    loadDynamicMenuIntoSidebar();
    refreshSessionProfile();    // تحديث الاسم والدور في الخلفية
    if (typeof loadProfilePhoto === 'function') loadProfilePhoto();
    return true;
}

// بيجيب بيانات المستخدم من السيرفر بعد فتح التطبيق، عشان لو الاسم أو الدور اتغيّر يتحدّث من غير تسجيل دخول جديد
async function refreshSessionProfile() {
    if (!currentUserId) return;
    try {
        const res = await supabaseClient.rpc('get_personal_profile', { p_user_id: currentUserId });
        if (!res.data || res.data.success === false) return;
        const role = res.data.user_role || '';
        const name = res.data.user_name || '';
        const phone = res.data.phone_number || '';
        if (role === currentUserRole && name === currentUserName && phone === currentUserPhone) return;
        currentUserRole = role;
        currentUserName = name;
        currentUserPhone = phone;
        saveSession(true);
        if (document.getElementById('partitionsContainer')) renderMainDashboard();   // لسه على الرئيسية: نحدّث الهيدر
    } catch (err) {
        console.error('Session profile refresh error:', err);
    }
}
