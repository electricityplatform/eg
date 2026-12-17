// شاشة التوافقات المبسطة (15) - بتتحمّل بعد dashboard.js
// المرحلة 1: إضافة ماركة أو قطعة من شاشة "جداول مجموعات التوافقات" بدل الدخول لمركز البيانات.
// للتراجع عن الملف كله: امسح سطر <script> بتاعه من index.html.
// مفيش تعديل في dashboard.js: بنلفّ renderCompatAdminScreen ونزوّد قسم في آخرها.
(function () {
    'use strict';
    if (typeof renderCompatAdminScreen !== 'function' || typeof cadmEl !== 'function') return;

    // ---------- منطق نقي (بيتجرب لوحده) ----------
    const norm = s => String(s || '').trim().toLowerCase().replace(/\s+/g, ' ');

    // بيرجّع { ok, slug|key, error } قبل ما نكتب أي حاجة في الداتابيز
    function cwcCheckBrand(name, existing) {
        const n = String(name || '').trim();
        if (!n) return { ok: false, error: 'اكتب اسم الماركة' };
        const slug = sdcBrandSlug(n);
        if (!slug) return { ok: false, error: 'الاسم ده مش متعرّف عليه. لازم يحتوي على اسم الماركة بالإنجليزي، مثال: شاومي - Xiaomi' };
        if (existing.some(b => b.slug === slug || norm(b.name) === norm(n))) return { ok: false, error: 'الماركة دي موجودة بالفعل' };
        return { ok: true, slug };
    }
    function cwcCheckPart(name, existing) {
        const n = String(name || '').trim();
        if (!n) return { ok: false, error: 'اكتب اسم القطعة' };
        const key = sdcPartSuffix(n);
        if (!key) return { ok: false, error: 'الاسم ده مش متعرّف عليه كقطعة. استخدم اسم شبه الموجودين (مثال: شاشة - Screen)' };
        if (existing.some(p => p.key === key || norm(p.name) === norm(n))) return { ok: false, error: 'القطعة دي موجودة بالفعل' };
        return { ok: true, key };
    }
    window.cwcCheckBrand = cwcCheckBrand;
    window.cwcCheckPart = cwcCheckPart;

    // ---------- الكتابة (نفس دوال شاشات الماركات والقطع، والصلاحية بيتأكد منها الداتابيز) ----------
    async function cwcInsert(fn, col, value) {
        const { data, error } = await supabaseClient.rpc(fn, { p_user_id: currentUserId, p_payload: [{ [col]: value }] });
        if (error) throw new Error(error.message);
        if (!data || !data.success) throw new Error((data && data.message) || 'فشلت الإضافة');
        return data.message || 'تمت الإضافة';
    }

    function cwcSection() {
        const msg = cadmEl('div', { className: 'cadm-hint' });
        const say = (t, err) => { msg.textContent = t; msg.className = err ? 'cadm-msg err' : 'cadm-msg'; };

        async function add(kind, name) {
            const brand = kind === 'brand';
            const chk = brand ? cwcCheckBrand(name, cadm.brands) : cwcCheckPart(name, cadm.parts);
            if (!chk.ok) return say(chk.error, true);
            say('جاري الإضافة...');
            try {
                const res = brand
                    ? await cwcInsert('insert_brands_for_data_center', 'brand_names', name.trim())
                    : await cwcInsert('insert_spare_parts_for_data_center', 'spare_part_items', name.trim());
                await renderCompatAdminScreen();
                const box = document.getElementById('cadmBox');
                if (box) box.prepend(cadmEl('div', { className: 's3-note', textContent: res + ': ' + name.trim() }));
            } catch (e) {
                say('ما اتضافتش: ' + (e.message || e), true);
            }
        }

        // ماركات معروفة للنظام لسه مش مضافة: زرار واحد لكل ماركة
        const missingBrands = (typeof DATA_CENTER_BRANDS !== 'undefined' ? DATA_CENTER_BRANDS : [])
            .filter(b => !cadm.brands.some(x => x.slug === b.key));
        const quick = cadmEl('div', { className: 's3-chips' });
        missingBrands.forEach(b => quick.append(cadmEl('button', {
            type: 'button', className: 'cadm-btn pri', textContent: '+ ' + b.label, onclick: () => add('brand', b.label)
        })));

        const brandIn = cadmEl('input', { className: 'cadm-in', placeholder: 'ماركة تانية: شاومي - Xiaomi' });
        const partIn = cadmEl('input', { className: 'cadm-in', placeholder: 'قطعة جديدة: شاشة - Screen' });
        const row = (inp, label, kind) => cadmEl('div', { className: 'cadm-row' }, [inp,
            cadmEl('button', { type: 'button', className: 'cadm-btn', textContent: label, onclick: () => add(kind, inp.value) })]);

        const kids = [cadmEl('div', { className: 's3-sec-h' }, [cadmEl('b', { textContent: 'إضافة ماركة أو قطعة' })])];
        if (missingBrands.length) {
            kids.push(cadmEl('div', { className: 'cadm-hint', textContent: 'ماركات النظام يعرفها بس لسه مش مضافة (اضغط تضيفها):' }), quick);
        } else {
            kids.push(cadmEl('div', { className: 'cadm-hint', textContent: 'كل ماركات النظام المعروفة مضافة.' }));
        }
        kids.push(row(brandIn, 'ضيف ماركة', 'brand'), row(partIn, 'ضيف قطعة', 'part'), msg,
            cadmEl('div', { className: 'cadm-hint', textContent: 'الصلاحية بيتأكد منها الداتابيز. لو حسابك مش مسموحله هتظهر رسالة. ماركة أو قطعة جديدة بالكامل ممكن تحتاج جداول في الداتابيز (كلّمني قبلها).' }));
        const sec = cadmEl('div', { className: 's3-sec' }, kids);
        sec.style.marginTop = '12px';
        return sec;
    }

    const original = renderCompatAdminScreen;
    renderCompatAdminScreen = async function () {
        await original.apply(this, arguments);
        const extra = document.getElementById('cadmExtra');
        if (!extra || document.getElementById('cwcAdd')) return;
        const s = cwcSection();
        s.id = 'cwcAdd';
        extra.append(s);
    };
})();
