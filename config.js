// ================= 1. المتغيرات وإعدادات الاتصال =================
const SUPABASE_URL = 'https://glwwvrgvbfygqbmqlnfn.supabase.co';
const SUPABASE_KEY = 'sb_publishable_bCXPU0JSPeF-tG4OkHSXsQ_wyyRyC0w';
const supabaseClient = supabase.createClient(SUPABASE_URL, SUPABASE_KEY, { global: { fetch: sessionFetch } });

// تذكرة الدخول: بتتبعت مع كل طلب، وبتتحفظ من رد تسجيل الدخول
async function sessionFetch(url, opts = {}) {
    const headers = new Headers(opts.headers);
    let token = null;
    try { token = localStorage.getItem('app_token'); } catch (e) {}
    if (token) headers.set('x-session-token', token);
    const res = await fetch(url, { ...opts, headers });
    if (/\/rpc\/(staff_)?login$/.test(String(url)) && res.ok) {
        try { const d = await res.clone().json(); if (d && d.token) localStorage.setItem('app_token', d.token); } catch (e) {}
    }
    if (res.status === 401 && token) {
        try {
            if ((await res.clone().text()).includes('SESSION_REQUIRED')) {
                ['app_token', 'app_session'].forEach(k => localStorage.removeItem(k));
                sessionStorage.removeItem('app_session');
                location.reload();
            }
        } catch (e) {}
    }
    return res;
}

let currentUserId = null;
let currentUserRole = "";
let currentUserName = "";
let currentUserPhone = "";

let selectedBrand = "";
let selectedModel = "";
let selectedPart = "";
let selectedModelCode = "";
let currentScreenCompatibility = "";
let currentBatteryModel = "";
let heartbeatInterval = null;

// ================= الثوابت: المحافظات =================
const EGYPTIAN_GOVERNORATES = [
    "أسوان", "الأقصر", "قنا", "البحر الأحمر", "الوادي الجديد", "سوهاج", "أسيوط",
    "المنيا", "بني سويف", "الجيزة", "القاهرة", "سيناء", "بورسعيد", "كفر الشيخ",
    "دمياط", "الدقهلية", "الشرقية", "الغربية", "المنوفية", "الفيوم", "بحيرة",
    "الإسكندرية", "مطروح"
];
