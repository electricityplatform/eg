// ================= نقطة بداية التطبيق =================
window.onload = function() {
    // التطبيق بيفتح على طول من غير شاشة افتتاحية (Splash): الرئيسية لو مسجّل دخول، أو شاشة الدخول
    if (typeof restoreSession === 'function' && restoreSession()) {
        if (typeof markIntroSeen === 'function') markIntroSeen();
        if (typeof s3NavRestore === 'function') s3NavRestore();   // نفس المكان قبل الرفرش
        return;
    }
    renderLoginScreen();
    if (typeof s3NavRestore === 'function') s3NavRestore();
};
