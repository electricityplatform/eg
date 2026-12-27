// ================= صور المجموعات =================
// مكان الصورة: group-img/{الماركة}/{القطعة}/{اسم-المجموعة}.webp  (جوه المشروع على GitHub)
// الاسم بيتحوّل لـ slug: المسافات والرموز بتبقى "-"، والعربي والأرقام زي ما هي.
// الرفع من المدير بس: الصورة بتتصغّر على الجهاز وتتبعت لدالة upload-group-images في Supabase،
// والدالة هي اللي بتعمل commit على GitHub (التوكن عندها، مش في الموقع).

const GI_DIR = 'group-img/';
const GI_MAX_SIDE = 400;          // أكبر بُعد للصورة بالبكسل
const GI_TARGET_BYTES = 40 * 1024; // نحاول نخلي الصورة أقل من كده
const GI_BATCH = 10;              // عدد الصور في commit واحد (commit = نشر واحد على المنصة)

function giSlug(name) {
    return String(name ?? '').normalize('NFC').trim().toLowerCase()
        .replace(/[^\p{L}\p{N}\p{M}]+/gu, '-').replace(/^-+|-+$/g, '').slice(0, 80);
}
function giUrl(brand, part, name) {
    const s = giSlug(name);
    return s ? GI_DIR + brand + '/' + part + '/' + encodeURIComponent(s) + '.webp' : '';
}
function giIsAdmin() {
    try { return typeof isDataCenterRowManager === 'function' && isDataCenterRowManager(); } catch (e) { return false; }
}

(function () {
    if (document.getElementById('gi-style')) return;
    const st = document.createElement('style');
    st.id = 'gi-style';
    st.textContent = '.gi-wrap{display:inline-flex;align-items:center;gap:4px}'
        + '.s3-chip-img{display:inline-flex;align-items:center;gap:8px;padding:4px}'
        + '.s3-chip-img img{width:44px;height:44px;border-radius:12px;object-fit:cover;background:#fff;flex:none;cursor:zoom-in}'
        + '.gi-gal[hidden],.gi-gal figure[hidden]{display:none!important}'
        + '.gi-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(110px,1fr));gap:10px}'
        + '.gi-grid figure{margin:0;text-align:center}'
        + '.gi-grid img{width:100%;aspect-ratio:1;object-fit:contain;background:#fff;border-radius:14px;cursor:zoom-in}'
        + '.gi-grid figcaption{font-size:11px;margin-top:4px;opacity:.85;word-break:break-word}'
        + 'html body #appContainer .s3-head2 .gi-head{position:relative;width:112px;height:112px;padding:6px 6px 5px;justify-content:flex-start;gap:4px}'
        + 'html body #appContainer .s3-head2 .gi-head[hidden]{display:none}'
        + 'html body #appContainer .s3-head2 .gi-head img{flex:1;min-height:0;width:100%;object-fit:contain;border-radius:14px;background:#fff;cursor:zoom-in}'
        + 'html body #appContainer .s3-head2 .gi-head img[hidden]{display:none}'
        + 'html body #appContainer .s3-head2 .gi-head small{margin-top:0;font-size:.6rem;line-height:1.2}'
        + 'html body #appContainer .s3-head2 .gi-head .gi-next{position:absolute;top:-6px;inset-inline-start:-6px;border:0;border-radius:999px;min-width:26px;height:22px;padding:0 7px;background:var(--s3-g,#C8F000);color:#0B0B0B;font-size:.62rem;font-weight:800;cursor:pointer;box-shadow:0 4px 10px -4px rgba(0,0,0,.6)}'
        + 'html body #appContainer .s3-head2 .gi-head .gi-next[hidden]{display:none}'
        + '.gi-cam{border:0;background:rgba(127,127,127,.18);border-radius:999px;width:28px;height:28px;font-size:14px;cursor:pointer;flex:none}'
        + '.gi-bar{margin:8px 0 14px;display:flex;align-items:center;gap:8px;flex-wrap:wrap;font-size:12px}'
        + '.gi-toast{position:fixed;bottom:24px;left:50%;transform:translateX(-50%);z-index:100000;background:#111;color:#fff;padding:10px 16px;border-radius:12px;font-size:13px;max-width:90vw}';
    document.head.appendChild(st);
})();

// ---------- الـ chip ----------
function mprGroupChipHtml(brand, part, name) {
    const url = giUrl(brand, part, name);
    const img = url
        ? `<img src="${url}" alt="" hidden decoding="async" onload="this.hidden=false;this.parentNode.classList.add('s3-chip-img')" onerror="this.remove()" onclick="openGroupImage(this.src, ${jsArg(name)})">`
        : '';
    const chip = `<span class="s3-chip" dir="auto">${img}<span>${escapeHtmlValue(name)}</span></span>`;
    if (!giIsAdmin() || !url) return chip;
    return `<span class="gi-wrap">${chip}<button type="button" class="gi-cam" title="رفع/تغيير صورة المجموعة" onclick="giPickOne(${jsArg(brand)}, ${jsArg(part)}, ${jsArg(name)}, this)">📷</button></span>`;
}

// ---------- معرض صور المجموعات: كارت واضح في صفحة القطعة لكل الناس ----------
// بيظهر بس لو في صورة واحدة على الأقل اتحمّلت، وبيخفي أي مجموعة ملهاش صورة.
function giGalleryHtml(brand, part, items) {
    const seen = new Set();
    const figs = (items || []).map(name => {
        const url = giUrl(brand, part, name);
        if (!url || seen.has(url)) return '';
        seen.add(url);
        return `<figure hidden><img src="${url}" alt="" decoding="async" onload="this.closest('figure').hidden=false;this.closest('.gi-gal').hidden=false" onerror="this.closest('figure').remove()" onclick="openGroupImage(this.src, ${jsArg(name)})"><figcaption dir="auto">${escapeHtmlValue(name)}</figcaption></figure>`;
    }).join('');
    if (!figs) return '';
    return `<div class="s3-sec gi-gal" hidden><div class="s3-sec-h"><b>صور القطعة</b></div><div class="gi-grid">${figs}</div></div>`;
}

// ---------- صورة المجموعة جوه مربع هيدر صفحة القطعة ----------
// المربع مخفي لحد ما أول صورة تتحمّل. لو في أكتر من صورة بيظهر زرار صغير بيبدّل بينهم. الصورة اللي مالهاش ملف بتتشال لوحدها.
function giHeadImgHtml(brand, part, items) {
    const seen = new Set();
    const imgs = (items || []).map(name => {
        const url = giUrl(brand, part, name);
        if (!url || seen.has(url)) return '';
        seen.add(url);
        return `<img src="${url}" alt="" hidden decoding="async" data-n="${escapeHtmlValue(name)}" onload="giHeadLoaded(this)" onerror="giHeadDrop(this)" onclick="openGroupImage(this.src, this.dataset.n)">`;
    }).join('');
    if (!imgs) return '';
    return `<div class="s3-head-img gi-head" hidden>${imgs}<small dir="auto"></small><button type="button" class="gi-next" hidden onclick="giHeadNext(this.closest('.gi-head'))"></button></div>`;
}
function giHeadOk(box) { return Array.from(box.querySelectorAll('img.ok')); }
function giHeadShow(box, img) {
    box.querySelectorAll('img').forEach(i => { i.hidden = i !== img; i.classList.toggle('on', i === img); });
    const cap = box.querySelector('small');
    if (cap) cap.textContent = img ? (img.dataset.n || '') : '';
    const ok = giHeadOk(box), btn = box.querySelector('.gi-next');
    if (btn) { btn.hidden = ok.length < 2; btn.textContent = (ok.indexOf(img) + 1) + '/' + ok.length; }
    box.hidden = !img;
}
function giHeadLoaded(img) {
    const box = img.closest('.gi-head');
    if (!box) return;
    img.classList.add('ok');
    giHeadShow(box, box.querySelector('img.on') || img);
}
function giHeadDrop(img) {
    const box = img.closest('.gi-head');
    if (!box) return;
    const wasOn = img.classList.contains('on');
    img.remove();
    const ok = giHeadOk(box);
    if (!ok.length) { giHeadShow(box, null); return; }
    giHeadShow(box, wasOn ? ok[0] : box.querySelector('img.on'));
}
function giHeadNext(box) {
    const ok = giHeadOk(box);
    if (ok.length < 2) return;
    giHeadShow(box, ok[(ok.indexOf(box.querySelector('img.on')) + 1) % ok.length]);
}

function openGroupImage(url, name) {
    const ov = document.createElement('div');
    ov.className = 's3-imgv';
    ov.style.cssText = 'position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.85);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:12px;padding:16px';
    const img = document.createElement('img');
    img.src = url;
    img.style.cssText = 'max-width:100%;max-height:80vh;border-radius:16px;background:#fff';
    const cap = document.createElement('div');
    cap.style.cssText = 'color:#fff;font-weight:800';
    cap.dir = 'auto';
    cap.textContent = name;
    ov.append(img, cap);
    ov.onclick = () => ov.remove();
    document.body.appendChild(ov);
}

function giToast(msg, ms) {
    document.querySelectorAll('.gi-toast').forEach(e => e.remove());
    const t = document.createElement('div');
    t.className = 'gi-toast';
    t.dir = 'auto';
    t.textContent = msg;
    document.body.appendChild(t);
    if (ms) setTimeout(() => t.remove(), ms);
    return t;
}

// ---------- شريط المدير تحت قسم المجموعات: رفع بالجملة ----------
function giAdminBarHtml(brand, part) {
    if (!giIsAdmin()) return '';
    return `<div class="gi-bar">
        <button type="button" class="btn btn-xs btn-outline" onclick="giPickMany(${jsArg(brand)}, ${jsArg(part)})">📷 رفع صور بالجملة</button>
        <span style="opacity:.7">اسم الملف لازم يكون هو اسم المجموعة (مثال: OPPO A1K.jpg)</span>
    </div>`;
}

// ---------- تصغير الصورة على الجهاز → WebP ----------
async function giResize(file) {
    const bmp = await createImageBitmap(file);
    const k = Math.min(1, GI_MAX_SIDE / Math.max(bmp.width, bmp.height));
    const c = document.createElement('canvas');
    c.width = Math.max(1, Math.round(bmp.width * k));
    c.height = Math.max(1, Math.round(bmp.height * k));
    const ctx = c.getContext('2d');
    ctx.fillStyle = '#fff';
    ctx.fillRect(0, 0, c.width, c.height);
    ctx.drawImage(bmp, 0, 0, c.width, c.height);
    let blob = null;
    for (const q of [0.82, 0.7, 0.58, 0.45]) {
        blob = await new Promise(r => c.toBlob(r, 'image/webp', q));
        if (!blob || blob.type !== 'image/webp') throw new Error('المتصفح ده مبيدعمش تحويل WebP');
        if (blob.size <= GI_TARGET_BYTES) break;
    }
    return blob;
}
function giToBase64(blob) {
    return new Promise((res, rej) => {
        const r = new FileReader();
        r.onload = () => res(String(r.result).split(',')[1]);
        r.onerror = () => rej(new Error('تعذر قراءة الصورة'));
        r.readAsDataURL(blob);
    });
}

// ---------- الرفع (commit واحد لكل دفعة) ----------
async function giUpload(items) {
    const files = [];
    for (const it of items) files.push({ brand: it.brand, part: it.part, name: it.name, data: await giToBase64(it.blob) });
    const { data, error } = await supabaseClient.functions.invoke('quick-worker', {
        body: { user_id: currentUserId, files }
    });
    if (error) {
        // supabase-js بيدّي رسالة عامة؛ نقرا رد الدالة الفعلي لو موجود
        let why = error.message || 'فشل الرفع';
        try {
            if (error.context && typeof error.context.json === 'function') {
                const j = await error.context.json();
                if (j && (j.error || j.message)) why = (j.error || j.message) + ' [' + (error.context.status || '') + ']';
            }
        } catch (e) { /* نسيب الرسالة العامة */ }
        throw new Error(why);
    }
    if (!data || data.ok !== true) throw new Error((data && data.error) || 'فشل الرفع');
    return data;
}

function giChoose(multiple, cb) {
    const inp = document.createElement('input');
    inp.type = 'file';
    inp.accept = 'image/*';
    inp.multiple = !!multiple;
    inp.style.display = 'none';
    inp.onchange = () => { const f = Array.from(inp.files || []); inp.remove(); if (f.length) cb(f); };
    document.body.appendChild(inp);
    inp.click();
}

// صورة واحدة لمجموعة واحدة
function giPickOne(brand, part, name, btn) {
    giChoose(false, async (files) => {
        const t = giToast('جاري رفع الصورة...');
        try {
            const blob = await giResize(files[0]);
            await giUpload([{ brand, part, name, blob }]);
            // نعرضها فوراً عندك (الباقي هيشوفوها بعد ما المنصة تنشر)
            const chip = btn.parentNode.querySelector('.s3-chip');
            let img = chip.querySelector('img');
            const u = URL.createObjectURL(blob);
            if (!img) {
                img = document.createElement('img');
                img.onclick = () => openGroupImage(img.src, name);
                chip.prepend(img);
            }
            img.hidden = false;
            img.src = u;
            chip.classList.add('s3-chip-img');
            t.remove();
            giToast('تم الرفع. هتظهر للباقي بعد ما الموقع يتنشر (دقيقة أو اتنين).', 5000);
        } catch (e) {
            t.remove();
            giToast('فشل الرفع: ' + (e.message || e), 6000);
        }
    });
}

// صور كتير: اسم الملف = اسم المجموعة
function giPickMany(brand, part) {
    giChoose(true, async (files) => {
        let done = 0, failed = [], lastErr = '';
        const t = giToast(`جاري التجهيز (0/${files.length})...`);
        for (let i = 0; i < files.length; i += GI_BATCH) {
            const chunk = files.slice(i, i + GI_BATCH);
            const items = [];
            for (const f of chunk) {
                try {
                    const noImgExt = f.name.replace(/(\.(jpe?g|png|webp|gif|heic|heif|avif|bmp))+$/i, '');
                    const name = (noImgExt !== f.name ? noImgExt : f.name.replace(/\.[^.]+$/, '')).trim();
                    if (!giSlug(name)) throw new Error('اسم غير صالح');
                    items.push({ brand, part, name, blob: await giResize(f) });
                } catch (e) { failed.push(f.name); lastErr = (e && e.message) || String(e); }
            }
            if (!items.length) continue;
            try {
                await giUpload(items);
                done += items.length;
            } catch (e) {
                items.forEach(it => failed.push(it.name));
                lastErr = (e && e.message) || String(e);
                console.error('group image upload failed:', e);
            }
            t.textContent = `جاري الرفع (${Math.min(i + GI_BATCH, files.length)}/${files.length})...`;
        }
        t.remove();
        giToast(`تم رفع ${done} صورة` + (failed.length ? `، وفشل ${failed.length}: ${failed.slice(0, 5).join('، ')}${failed.length > 5 ? '...' : ''}` : '') + (failed.length && lastErr ? `\nالسبب: ${lastErr}` : '') + (done ? '. هتظهر بعد نشر الموقع.' : ''), 15000);
    });
}
