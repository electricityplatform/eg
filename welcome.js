// ================= شاشات الافتتاح: Onboarding ← Welcome، وبطاقة التعريف في الرئيسية =================
// الملف ده لازم يتحمّل بعد auth.js وقبل main.js.
// الفكرة: أول ما التطبيق يطلب شاشة الدخول لأول مرة في الجلسة، بنعرض سلسلة الافتتاح بدلها.
// وبعد كده (مثلاً عند تسجيل الخروج) شاشة الدخول بتفتح مباشرة.

const _renderLoginScreenOriginal = renderLoginScreen;
let _introPlayed = false;

function introStorageGet(key) {
    try { return localStorage.getItem(key); } catch (e) { return null; }
}
function introStorageSet(key, value) {
    try { localStorage.setItem(key, value); } catch (e) { /* التخزين غير متاح، نكمل عادي */ }
}

// ---------- الهيدر الموحد (لوجو 3S) ----------
function a3Hero(small) {
    return `<div class="a3-hero${small ? ' small' : ''}"><img src="logo-3s.webp" alt="3S Spare Parts" draggable="false"></div>`;
}

// ---------- 2) الكروت التعريفية (أول مرة بس) ----------
const ONBOARDING_SLIDES = [
    { icon: 'bolt', title: 'أهلاً بك في 3S', text: 'كل ما يخص قطع غيار الهواتف في مكان واحد، للتاجر والفني.' },
    { icon: 'store', title: 'للتاجر: أدر متجرك باحتراف', list: ['اعرض منتجاتك أمام الفنيين', 'سجّل نواقصك بدقة وسهولة', 'اعرف توافقات كل قطعة', 'نظّم حسابات زبائنك'] },
    { icon: 'device', title: 'للفني: شغلك أسهل وأدق', list: ['نظّم حساباتك في مكان واحد', 'اعرف أحسن عروض التجار', 'حدّد جهازك والقطعة المناسبة له'] }
];
let _onbDone = null;
let _onbIndex = 0;

function renderOnboardingScreen(done, index = 0) {
    _onbDone = done;
    _onbIndex = index;
    const s = ONBOARDING_SLIDES[index];
    const isLast = index === ONBOARDING_SLIDES.length - 1;
    const dots = ONBOARDING_SLIDES.map((_, k) => `<span class="a3-dot${k === index ? ' on' : ''}"></span>`).join('');
    const body = s.list
        ? `<ul class="a3-list">${s.list.map(t => `<li>${t}</li>`).join('')}</ul>`
        : `<p class="a3-text">${s.text}</p>`;

    document.getElementById('appContainer').innerHTML = `
        <div class="auth-screen a3">
            <button type="button" class="a3-skip" onclick="finishOnboarding()">تخطي</button>
            ${a3Hero()}
            <div class="a3-side"><div class="a3-card">
                <div class="a3-badge">${uiIcon(s.icon, 'a3-ico')}</div>
                <h1>${s.title}</h1>
                ${body}
                <div class="a3-dots">${dots}</div>
                <button type="button" class="a3-btn" onclick="nextOnboarding()">${isLast ? 'ابدأ' : 'التالي'}</button>
            </div></div>
        </div>`;
}

function nextOnboarding() {
    if (_onbIndex >= ONBOARDING_SLIDES.length - 1) {
        finishOnboarding();
    } else {
        renderOnboardingScreen(_onbDone, _onbIndex + 1);
    }
}

function finishOnboarding() {
    introStorageSet('onboarding_done_3s', '1');
    if (typeof _onbDone === 'function') _onbDone();
}

// ---------- 3) شاشة الترحيب ----------
function showLoginFromWelcome() {
    _renderLoginScreenOriginal();
}

function renderWelcomeScreen() {
    document.getElementById('appContainer').innerHTML = `
        <div class="auth-screen a3">
            ${a3Hero()}
            <div class="a3-side"><div class="a3-card">
                <div class="a3-badge">${uiIcon('bolt', 'a3-ico')}</div>
                <h1>أهلاً بك في 3S</h1>
                <p class="a3-text">منصتك لقطع غيار الهواتف: أسعار التجار، التوافقات، وملاحظات التركيب.</p>
                <button type="button" class="a3-btn" onclick="showLoginFromWelcome()">دخول</button>
                <button type="button" class="a3-btn ghost" onclick="renderSignupScreen()">إنشاء حساب جديد</button>
            </div></div>
        </div>`;
}

// ---------- ربط السلسلة بشاشة الدخول ----------
// بعد فتح التطبيق من غير جلسة محفوظة: الشرائح التعريفية (أول مرة بس) ثم شاشة الترحيب.
function runIntroFlow() {
    if (introStorageGet('onboarding_done_3s') === '1') {
        renderWelcomeScreen();
    } else {
        renderOnboardingScreen(renderWelcomeScreen);
    }
}

// main.js بينادي عليها لما المستخدم يدخل مباشرة (جلسة محفوظة)، عشان تسجيل الخروج بعد كده يفتح شاشة الدخول مباشرة
function markIntroSeen() {
    _introPlayed = true;
}

window.renderLoginScreen = function () {
    if (!_introPlayed) {
        _introPlayed = true;
        runIntroFlow();
        return;
    }
    _renderLoginScreenOriginal();
};

// ---------- بطاقة التعريف في الشاشة الرئيسية (ثابتة دايماً) ----------
function homeIntroHtml() {
    return `
        <div id="homeIntro" class="home-intro">
            <h2 class="font-bold text-base text-primary">أهلاً بك في 3S</h2>
            <p class="text-sm text-base-content/70 mt-1">منصتك لقطع غيار الهواتف: قارن أسعار التجار، وتعرّف على التوافقات، وراجع ملاحظات التركيب.</p>
            <div class="home-steps">
                <span class="home-step"><b>١</b>اختر الماركة</span>
                <span class="home-step"><b>٢</b>اختر الموديل</span>
                <span class="home-step"><b>٣</b>اختر القطعة</span>
            </div>
        </div>
    `;
}
