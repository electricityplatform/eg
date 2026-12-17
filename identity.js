// ================= هوية المحل: لون + لوجو + سطر تعريف =================
(function () {
    const COLORS = ['#C8F000', '#FFD400', '#FFB800', '#FF9F7A', '#FF9FCB', '#C7A8FF', '#6CC8FF', '#6CF0B0'];
    const esc = x => escapeHtmlValue(String(x == null ? '' : x));
    const rpc = async (fn, args) => {
        const r = await supabaseClient.rpc(fn, args);
        if (r.error) throw r.error;
        return r.data;
    };
    const cache = new Map();
    const role = () => String(currentUserRole || '').trim();

    const st = document.createElement('style');
    st.textContent = `
.s3-idlogo{width:30px;height:30px;border-radius:50%;object-fit:cover;flex:none;display:grid;place-items:center;background:#0B0B0B;font:800 .9rem Cairo,sans-serif}
.s3-idline{display:block;font-size:.68rem;font-weight:700;opacity:.8}
.s3-idform{display:flex;flex-direction:column;gap:14px}
.s3-idform input[type=text]{width:100%;padding:11px;border-radius:12px;border:1px solid var(--s3-line);background:var(--s3-card);color:var(--s3-ink)}
.s3-dots{display:flex;flex-wrap:wrap;gap:10px}
.s3-dots button{width:40px;height:40px;border-radius:50%;border:3px solid transparent;cursor:pointer}
.s3-dots button[aria-pressed=true]{border-color:var(--s3-ink)}
.s3-idbtn{padding:12px;border-radius:14px;border:1px solid var(--s3-line);background:var(--s3-card);color:var(--s3-ink);font:800 .85rem Cairo,sans-serif;cursor:pointer;text-align:center}
.s3-idbtn.main{background:var(--s3-g);color:#0B0B0B}`;
    document.head.appendChild(st);

    const logoHtml = (d, name) => d.logo
        ? '<img class="s3-idlogo" alt="" src="' + esc(d.logo) + '">'
        : '<span class="s3-idlogo" style="color:' + esc(d.color) + '">' + esc(String(name || '؟').trim().charAt(0)) + '</span>';

    // ---------- تطبيق الهوية على كروت التجار ----------
    function paint(card, d) {
        const head = card.querySelector('.s3-seller-h');
        if (!d || !head) return;
        const b = head.querySelector('b'), icon = head.querySelector('i');
        card.setAttribute('data-sc', '1');
        card.style.setProperty('--sc', d.color);
        if (icon) icon.outerHTML = logoHtml(d, b.textContent);
        if (d.tagline) b.insertAdjacentHTML('beforeend', '<span class="s3-idline">' + esc(d.tagline) + '</span>');
    }
    async function decorate() {
        const cards = Array.from(document.querySelectorAll('#appContainer .s3-seller[data-seller]:not([data-id])'));
        if (!cards.length) return;
        cards.forEach(c => c.setAttribute('data-id', '1'));
        const need = [...new Set(cards.map(c => c.dataset.seller))].filter(id => !cache.has(id));
        if (need.length) {
            try {
                const rows = await rpc('get_merchant_identities', { p_ids: need }) || [];
                need.forEach(id => cache.set(id, rows.find(r => r.id === id) || null));
            } catch (e) { console.error('identity:', e); return; }
        }
        cards.forEach(c => paint(c, cache.get(c.dataset.seller)));
    }

    // ---------- شاشة "هوية المحل" للتاجر ----------
    function shell(title) {
        s3InjectStyles();
        document.getElementById('appContainer').innerHTML = getHeaderTemplate()
            + s3BarHtml('renderMainDashboard()', title)
            + '<div class="s3-scroll"><div id="s3IdBody" class="s3-idform"><div class="s3-empty">جاري التحميل...</div></div></div>';
        return document.getElementById('s3IdBody');
    }

    window.s3OpenIdentity = async function () {
        const box = shell('هوية المحل');
        let cur;
        try { cur = await rpc('get_my_identity', { p_user_id: currentUserId }); }
        catch (e) { box.innerHTML = '<div class="s3-errt">تعذر التحميل: ' + esc(e.message) + '</div>'; return; }
        cur = cur || {};
        let color = cur.color || COLORS[0], newLogo = null;

        box.innerHTML = '<div id="idPrev"></div><b>لون المحل</b><div class="s3-dots">'
            + COLORS.map((c, i) => '<button type="button" data-c="' + c + '" style="background:' + c + '" aria-label="لون ' + (i + 1) + '"></button>').join('')
            + '</div><label class="s3-idbtn">ارفع لوجو المحل<input type="file" accept="image/*" hidden></label>'
            + (cur.logo_pending ? '<small>اللوجو الأخير مستني موافقة الإدارة</small>' : '')
            + '<b>سطر التعريف</b><input type="text" maxlength="40" placeholder="مثلاً: متخصص شاشات أوبو" value="' + esc(cur.tagline || '') + '">'
            + '<button type="button" class="s3-idbtn main">حفظ</button>';
        const text = box.querySelector('input[type=text]'), file = box.querySelector('input[type=file]'), save = box.querySelector('.main');

        const preview = function () {
            const d = { color: color, logo: newLogo || cur.logo_pending || cur.logo };
            const name = currentUserName || 'محلك';
            box.querySelector('#idPrev').innerHTML = '<div style="display:flex;align-items:center;gap:10px;padding:12px;border-radius:16px;background:' + esc(color) + ';color:#0B0B0B">'
                + logoHtml(d, name) + '<div><b>' + esc(name) + '</b><span class="s3-idline">' + esc(text.value) + '</span></div></div>';
            box.querySelectorAll('[data-c]').forEach(x => x.setAttribute('aria-pressed', x.dataset.c === color));
        };
        box.querySelectorAll('[data-c]').forEach(x => x.onclick = () => { color = x.dataset.c; preview(); });
        text.oninput = preview;

        // الصورة بتتقص مربعة وتتصغر لـ 128×128 قبل الرفع
        file.onchange = function () {
            const f = file.files[0];
            if (!f) return;
            const img = new Image(), url = URL.createObjectURL(f);
            img.onload = function () {
                const cv = document.createElement('canvas'), s = Math.min(img.width, img.height);
                cv.width = cv.height = 128;
                const g = cv.getContext('2d');
                g.fillStyle = '#fff';
                g.fillRect(0, 0, 128, 128);
                g.drawImage(img, (img.width - s) / 2, (img.height - s) / 2, s, s, 0, 0, 128, 128);
                newLogo = cv.toDataURL('image/webp', .85);
                if (newLogo.indexOf('data:image/webp') !== 0) newLogo = cv.toDataURL('image/jpeg', .85);
                URL.revokeObjectURL(url);
                preview();
            };
            img.onerror = () => { URL.revokeObjectURL(url); alert('تعذر قراءة الصورة، جرّب صورة تانية'); };
            img.src = url;
        };

        save.onclick = async function () {
            save.disabled = true;
            try {
                await rpc('save_merchant_identity', { p_user_id: currentUserId, p_color: color, p_tagline: text.value, p_logo: newLogo });
                cache.delete(String(currentUserId));
                alert(newLogo ? 'تم الحفظ. اللوجو هيظهر بعد موافقة الإدارة' : 'تم الحفظ');
                window.s3OpenIdentity();
            } catch (e) { alert('تعذر الحفظ: ' + e.message); save.disabled = false; }
        };
        preview();
    };

    // ---------- مراجعة اللوجوهات (أدمن / مدير) ----------
    window.s3ReviewLogos = async function (seller, ok) {
        const box = shell('مراجعة اللوجوهات');
        try {
            const list = await rpc('review_merchant_logos', { p_user_id: currentUserId, p_seller: seller || null, p_approve: seller ? ok : null }) || [];
            if (seller) cache.delete(seller);
            box.innerHTML = list.length ? list.map(r => '<div class="s3-sec"><div style="display:flex;align-items:center;gap:10px"><img alt="" src="' + esc(r.logo)
                + '" style="width:72px;height:72px;border-radius:50%"><b>' + esc(r.name) + '</b></div><div style="display:flex;gap:8px;margin-top:10px">'
                + '<button type="button" class="s3-idbtn main" onclick="s3ReviewLogos(\'' + esc(r.id) + '\',true)">موافقة</button>'
                + '<button type="button" class="s3-idbtn" onclick="s3ReviewLogos(\'' + esc(r.id) + '\',false)">رفض</button></div></div>').join('')
                : '<div class="s3-empty">مفيش لوجوهات مستنية</div>';
        } catch (e) { box.innerHTML = '<div class="s3-errt">تعذر التحميل: ' + esc(e.message) + '</div>'; }
    };

    // ---------- زرار الدخول في صفحة الملف الشخصي ----------
    function addEntry() {
        const p = document.getElementById('personalProfileContainer');
        if (!p || !currentUserId || document.getElementById('s3IdEntry')) return;
        const merchant = role() === 'تاجر', boss = role() === 'أدمن' || role() === 'مدير';
        if (!merchant && !boss) return;
        const b = document.createElement('button');
        b.type = 'button'; b.id = 's3IdEntry'; b.className = 's3-idbtn main';
        b.style.cssText = 'display:block;width:100%;margin-bottom:12px';
        b.textContent = merchant ? '🎨 هوية المحل (اللون واللوجو)' : 'مراجعة لوجوهات التجار';
        b.onclick = () => merchant ? window.s3OpenIdentity() : window.s3ReviewLogos();
        p.before(b);
    }

    const host = document.getElementById('appContainer');
    if (host) {
        let idTimer = 0;
        new MutationObserver(muts => {
            if (idTimer) return;
            // التغييرات جوه جداول الإكسل مالهاش علاقة بالهوية
            if (muts.every(m => m.target.closest && m.target.closest('#editableUsersTable'))) return;
            idTimer = setTimeout(() => { idTimer = 0; addEntry(); decorate(); }, 200);
        }).observe(host, { childList: true, subtree: true });
    }
})();
