// ================= مسار الطلبات: شحن/تحصيل + إلغاء + مندوب + مدير (3S) =================
// ملف مستقل. بيتحط في index.html بعد notifications.js. مفيش تعديل في layout.js.
// بيستبدل window.s3OpenOrders بشاشة طلبات جديدة (طلبات الشراء)، وبيضيف شاشة المندوب وشاشة المدير في القائمة.
(function () {
    'use strict';
    var parse = function (d) { if (typeof d === 'string') { try { return JSON.parse(d); } catch (e) { return null; } } return d; };
    var esc = function (x) {
        return String(x == null ? '' : x).replace(/[&<>"']/g, function (c) {
            return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
        });
    };
    var uid = function () { try { return (typeof currentUserId !== 'undefined' && currentUserId) ? currentUserId : null; } catch (e) { return null; } };
    var role = function () { try { return typeof currentUserRole !== 'undefined' ? String(currentUserRole || '') : ''; } catch (e) { return ''; } };
    var isRep = function () { return role() === 'مندوب'; };
    var isAdmin = function () {
        if (role() === 'مدير' || role() === 'أدمن') return true;
        try { return typeof isDataCenterRowManager === 'function' && !!isDataCenterRowManager(); } catch (e) { return false; }
    };
    var ar = function (x) { return String(x || '').split(/\s+[-–—]\s+/)[0].trim(); };
    var when = function (t) { try { return t ? new Date(t).toLocaleString('ar-EG', { dateStyle: 'medium', timeStyle: 'short' }) : ''; } catch (e) { return ''; } };
    var rpc = async function (fn, args) {
        var r = await supabaseClient.rpc(fn, args);
        if (r.error) throw r.error;
        return parse(r.data);
    };
    var ROLE_LABEL = { 'فنى': 'فني', 'فني': 'فني', 'تاجر': 'تاجر', 'مندوب': 'مندوب', 'مدير': 'مدير', 'أدمن': 'أدمن' };
    var roleLabel = function (r) { return ROLE_LABEL[r] || r || ''; };
    var fmtMoney = function (n) { return Number(n || 0).toLocaleString('en-US', { maximumFractionDigits: 2 }); };
    var amtMap = {}, prefMap = {};

    var st = document.createElement('style');
    st.textContent =
        '.ofx-sel{height:38px;padding:0 10px;border-radius:12px;border:1px solid var(--s3-line);background:var(--s3-card);color:var(--s3-ink);font:700 .8rem Cairo,sans-serif;min-width:0;flex:1}'
        + '.ofx-sel[disabled]{opacity:.55}'
        + '.ofx-box{margin-top:8px;padding:10px 12px;border-radius:14px;background:var(--s3-card);border:1px solid var(--s3-line)}'
        + '.ofx-box label{display:block;font-size:.74rem;font-weight:800;color:var(--s3-sub);margin:6px 0 4px}'
        + '.ofx-loc{margin-top:8px;padding:8px 12px;border-radius:14px;background:var(--s3-soft);color:var(--s3-t);font-weight:800;font-size:.82rem}'
        + '.ofx-rs{margin-top:10px;padding:10px;border-radius:16px;border:1px dashed var(--s3-line)}.ofx-rsh{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:4px;font-size:.88rem;color:var(--s3-ink)}'
        + '.ofx-det{margin:8px 0}.ofx-det>summary{cursor:pointer;font-size:.78rem;font-weight:800;color:var(--s3-sub);padding:4px 2px}.ofx-li{display:flex;justify-content:space-between;gap:10px;align-items:flex-start;padding:8px 10px;margin-top:6px;border-radius:12px;background:var(--s3-card);border:1px solid var(--s3-line);font-size:.78rem}.ofx-li.bad{opacity:.6}.ofx-lt{display:flex;flex-direction:column;gap:2px;min-width:0;font-weight:700;color:var(--s3-ink)}.ofx-lt small{font-weight:600;color:var(--s3-sub)}.ofx-ls{text-align:left;font-size:.72rem;font-weight:700;color:var(--s3-sub);flex:none;max-width:48%}.ofx-mini{display:block;margin-top:4px;padding:3px 9px;border-radius:9px;border:1px solid var(--s3-line);background:transparent;color:var(--s3-ink);font:700 .7rem Cairo,sans-serif;cursor:pointer}'
        + '.ofx-gl{margin:8px 0}.ofx-gi{display:flex;align-items:center;gap:10px;padding:9px 12px;margin-bottom:6px;border-radius:14px;background:var(--s3-card);border:1px solid var(--s3-line);font-size:.82rem;font-weight:700;color:var(--s3-ink);cursor:pointer}.ofx-gi input{width:18px;height:18px;flex:none;accent-color:var(--s3-t)}'
        + '.ofx-p{margin-top:8px;padding:9px 12px;border-radius:14px;background:var(--s3-card);border:1px solid var(--s3-line);font-size:.8rem;line-height:1.8;color:var(--s3-ink)}'
        + '.ofx-p b{display:block;color:var(--s3-sub);font-size:.7rem;margin-bottom:2px}'
        + '.ofx-p a{color:var(--s3-t);font-weight:800}'
        + '.ofx-ov{position:fixed;inset:0;z-index:99999;background:rgba(0,0,0,.55);display:flex;align-items:flex-end;justify-content:center}'
        + '.ofx-sheet{width:100%;max-width:560px;max-height:75vh;overflow:auto;background:var(--s3-card,#161616);color:var(--s3-ink,#f2f2f2);border-radius:20px 20px 0 0;padding:14px 14px calc(14px + env(safe-area-inset-bottom,0px));direction:rtl}'
        + '.ofx-sheet h4{font-size:1rem;font-weight:800;margin-bottom:10px}'
        + '.ofx-sheet button.s3-buy{display:block;width:100%;margin-bottom:8px;padding:11px}'
        + '.ofx-toast{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(90px + env(safe-area-inset-bottom,0px));z-index:100000;background:#0B0B0B;color:#C8F000;padding:10px 18px;border-radius:16px;font-weight:800;font-size:.85rem;max-width:88vw;text-align:center}'
        + 'html body #appContainer .s3-sec.s3-req[data-cat]{border-inline-start:6px solid var(--oc);background:color-mix(in srgb,var(--oc) 11%,var(--s3-card))}'
        + 'html body #appContainer .s3-sec.s3-req[data-cat] .s3-sec-h .s3-count,html body #appContainer .s3-sec.s3-req[data-cat] .s3-sec-h .s3-chip{background:var(--oc);color:#fff;border-color:transparent}'
        + '.ofx-c-pending{--oc:#F59E0B}.ofx-c-confirmed{--oc:#3B82F6}.ofx-c-transit{--oc:#8B5CF6}.ofx-c-done{--oc:#22C55E}.ofx-c-cancel{--oc:#EF4444}'
        + '.ofx-fl{display:flex;gap:6px;overflow-x:auto;padding:2px 0 8px;-webkit-overflow-scrolling:touch}'
        + '.ofx-fc{flex:none;display:flex;align-items:center;gap:6px;padding:7px 12px;border-radius:20px;border:1px solid var(--s3-line);background:var(--s3-card);color:var(--s3-ink);font:800 .74rem Cairo,sans-serif;cursor:pointer;white-space:nowrap}'
        + '.ofx-fc:before{content:"";width:9px;height:9px;border-radius:50%;background:var(--oc,var(--s3-g))}'
        + '.ofx-fc b{font-size:.68rem;opacity:.85}'
        + '.ofx-fc.on{background:var(--oc,var(--s3-g));color:#fff;border-color:transparent}.ofx-fc.on:before{background:#fff}'
        + '.ofx-fc.all.on{color:#0B0B0B}.ofx-fc.all.on:before{background:#0B0B0B}'
        + '.ofx-dr{display:flex;gap:8px;flex-wrap:wrap;margin-bottom:10px}.ofx-dr label{display:flex;align-items:center;gap:6px;flex:1;min-width:130px;font-size:.72rem;font-weight:800;color:var(--s3-sub)}.ofx-dr input.ofx-sel{width:100%}';
    document.head.appendChild(st);

    function toast(msg) {
        var t = document.createElement('div');
        t.className = 'ofx-toast'; t.textContent = msg;
        document.body.appendChild(t);
        setTimeout(function () { t.remove(); }, 3500);
    }
    function waLink(n, text) {
        var d = String(n || '').replace(/\D/g, '');
        if (d.indexOf('00') === 0) d = d.slice(2);
        else if (d.charAt(0) === '0') d = '20' + d.slice(1);
        return d ? 'https://wa.me/' + d + '?text=' + encodeURIComponent(text) : '';
    }
    function contactBtns(phone, wa, text) {
        var w = waLink(wa || phone, text);
        return (phone ? '<a class="s3-buy" href="tel:' + esc(phone) + '">اتصال</a>' : '')
            + (w ? '<a class="s3-buy alt" href="' + esc(w) + '" target="_blank" rel="noopener">واتساب</a>' : '');
    }
    function chip(s) {
        if (s === 'confirmed') return '<span class="s3-count">مؤكد ✓</span>';
        if (s === 'rejected') return '<span class="s3-chip">مرفوض</span>';
        if (s === 'cancelled') return '<span class="s3-chip">ملغي</span>';
        return '<span class="s3-chip">معلق ⏳</span>';
    }
    function shell(title, back) {
        var h = typeof getHeaderTemplate === 'function' ? getHeaderTemplate() : '';
        var b = typeof s3BarHtml === 'function' ? s3BarHtml(back, title)
            : '<div class="s3-hd"><h2 class="s3-title">' + esc(title) + '</h2></div>';
        return h + b + '<div class="s3-scroll"><div id="ofxTabs" class="s3-tabs"></div><div id="ofxBody"><div class="s3-empty">جاري التحميل...</div></div></div>';
    }
    function setTabs(list, active, fn) {
        var el = document.getElementById('ofxTabs');
        if (!el) return;
        el.innerHTML = list.map(function (t) {
            return '<button type="button" class="s3-tab' + (t[0] === active ? ' on' : '') + '" onclick="' + fn + '(\'' + t[0] + '\')">' + esc(t[1])
                + (t[2] ? '<i>' + t[2] + '</i>' : '') + '</button>';
        }).join('');
    }
    function needLogin() {
        if (typeof renderLoginScreen === 'function') renderLoginScreen();
    }
    var cur = null;
    async function act(fn, args, okMsg) {
        try {
            var r = await rpc(fn, Object.assign({ p_user_id: uid() }, args));
            if (r && r.success === false) { alert(r.message || 'تعذر تنفيذ الإجراء'); }
            else toast(okMsg);
        } catch (e) { console.error(e); alert('حدث خطأ: ' + (e && e.message ? e.message : e)); }
        if (typeof cur === 'function') cur(true);
        if (typeof window.s3RefreshNotifications === 'function') window.s3RefreshNotifications();
    }

    // ================= شاشة طلباتي / واردة =================
    var tab = 'out', tok = 0;

    function locationText(r, f) {
        if (r.status === 'cancelled') return 'ملغي';
        if (r.status === 'rejected') return 'مرفوض';
        if (r.status === 'pending') return 'عند البائع (بانتظار الرد)';
        if (!f) return 'عند البائع (بانتظار تحديد الشحن)';
        return f.location || '';
    }
    function repLine(f) {
        if (!f || !f.rep_name) return '';
        return '<div class="ofx-p"><b>المندوب</b>' + esc(f.rep_name)
            + (f.rep_phone ? ' • <a href="tel:' + esc(f.rep_phone) + '" dir="ltr">' + esc(f.rep_phone) + '</a>' : '') + '</div>';
    }
    function collectLine(f) {
        if (!f) return '';
        var how = f.collect_mode === 'rep' ? 'على المندوب' : 'آجل';
        var money = '';
        if (f.amount != null) money = '<br>💵 المبلغ: ' + fmtMoney(f.amount) + ' ج';
        else if (f.collect_mode === 'rep') money = '<br>💵 المبلغ: غير محدد';
        return '<div class="ofx-p"><b>التحصيل</b>' + how + (f.collected ? ' — تم التحصيل ✓' : ' — لم يتم بعد') + money + '</div>';
    }
    function shipChooser(id) {
        return '<div class="ofx-box"><b style="font-size:.85rem">اختار طريقة الشحن والتحصيل</b>'
            + '<label>طريقة الشحن</label>'
            + '<select class="ofx-sel" id="ofx-sm-' + id + '" onchange="s3OfxShipChange(' + id + ')">'
            + '<option value="app">شحن عن طريق التطبيق (مندوب)</option><option value="seller">أنا هشحنه بطريقتي</option></select>'
            + '<label>التحصيل</label>'
            + '<select class="ofx-sel" id="ofx-cm-' + id + '"><option value="rep">على المندوب</option><option value="deferred">آجل</option></select>'
            + '<div class="s3-req-a"><button type="button" class="s3-buy" onclick="s3OfxSaveShip(' + id + ',this)">تأكيد</button></div></div>';
    }
    window.s3OfxShipChange = function (id) {
        var sm = document.getElementById('ofx-sm-' + id), cm = document.getElementById('ofx-cm-' + id);
        if (!sm || !cm) return;
        if (sm.value === 'seller') { cm.value = 'deferred'; cm.disabled = true; } else { cm.disabled = false; }
    };
    window.s3OfxSaveShip = function (id, btn) {
        var sm = document.getElementById('ofx-sm-' + id), cm = document.getElementById('ofx-cm-' + id);
        if (!sm || !cm) return;
        var msg = sm.value === 'app'
            ? 'الشحن عن طريق التطبيق، والتحصيل ' + (cm.value === 'rep' ? 'على المندوب' : 'آجل') + '. الطلب هيوصل للمناديب. تأكيد؟'
            : 'هتشحن الطلب بطريقتك والمشتري هيتطلب منه تأكيد الاستلام. تأكيد؟';
        if (!confirm(msg)) return;
        if (btn) btn.disabled = true;
        act('set_order_shipping', { p_type: 'purchase', p_id: id, p_ship_mode: sm.value, p_collect_mode: cm.value }, 'تم حفظ الشحن والتحصيل ✓');
    };

    function prefLines(r) {
        if (!r) return '';
        var out = '';
        if (r.ship_pref) out += '<div class="ofx-p"><b>الشحن المطلوب</b>' + (r.ship_pref === 'app' ? '🛵 مندوب' : '🏪 عن طريق التاجر') + '</div>';
        if (r.note) out += '<div class="ofx-p"><b>ملاحظة العميل</b><span dir="auto">' + esc(r.note) + '</span></div>';
        return out;
    }
    // ================= المرتجعات =================
    var retMap = {};   // order_id -> [مرتجعات]
    function retQtyLeft(r) {
        var used = 0;
        (retMap[r.id] || []).forEach(function (x) { if (x.status === 'confirmed' || x.status === 'pending') used += Number(x.qty) || 0; });
        return Math.max((Number(r.qty) || 1) - used, 0);
    }
    function returnControls(r, f, mode) {
        if (r.status !== 'confirmed') return '';
        var list = retMap[r.id] || [], out = '', hasPending = false;
        list.forEach(function (x) {
            if (x.status === 'confirmed') {
                out += '<div class="s3-ok">↩️ مرتجع ' + x.qty + ' قطعة — ' + fmtMoney(x.refund) + ' ج ✓</div>';
            } else if (x.status === 'pending') {
                hasPending = true;
                var why = x.reason ? ' — ' + esc(x.reason) : '';
                if (mode === 'in') {
                    out += '<div class="s3-wait">↩️ المشتري طلب مرتجع ' + x.qty + ' قطعة (' + fmtMoney(x.refund) + ' ج)' + why + '</div>'
                        + '<div class="s3-req-a"><button type="button" class="s3-buy" onclick="s3OfxReturnRespond(' + x.id + ',true,this)">تأكيد المرتجع</button>'
                        + '<button type="button" class="s3-buy no" onclick="s3OfxReturnRespond(' + x.id + ',false,this)">رفض</button></div>';
                } else {
                    out += '<div class="s3-wait">↩️ طلب المرتجع (' + x.qty + ' قطعة — ' + fmtMoney(x.refund) + ' ج) معلّق على تأكيد التاجر ⏳</div>'
                        + '<div class="s3-req-a"><button type="button" class="s3-buy no" onclick="s3OfxReturnCancel(' + x.id + ',this)">إلغاء طلب المرتجع</button></div>';
                }
            }
        });
        var delivered = f ? (f.stage === 'delivered' || f.stage === 'received') : (!r.ship_pref && !r.held);
        var left = retQtyLeft(r);
        if (delivered && !hasPending && left > 0) {
            out += '<div class="s3-req-a"><button type="button" class="s3-buy alt" onclick="s3OfxReturn(' + r.id + ',\'' + mode + '\',' + left + ')">'
                + (mode === 'in' ? 'عمل مرتجع' : 'طلب مرتجع') + '</button></div>';
        }
        return out;
    }

    function mineCard(r, mode, f) {
        prefMap[r.id] = r.ship_pref || null;
        var what = ar(r.part) + ' لموديل ' + (r.model_name || '');
        var other = mode === 'in' ? (r.buyer_name || 'مشتري') : (r.seller_name || 'تاجر');
        var foot = '';
        var seen = mode === 'in' ? r.seller_seen : r.buyer_seen;
        var det = [];
        if (r.price_type) det.push(esc(r.price_type));
        if (r.price_info) det.push('السعر: ' + esc(r.price_info));

        if (r.status === 'pending') {
            if (mode === 'in') {
                foot = '<div class="s3-req-a"><button type="button" class="s3-buy" onclick="s3Respond(' + r.id + ',\'confirm\',this)">تأكيد الطلب</button>'
                    + '<button type="button" class="s3-buy no" onclick="s3Respond(' + r.id + ',\'reject\',this)">رفض</button></div>';
            } else {
                foot = '<div class="s3-wait">طلبك معلق في انتظار تأكيد التاجر ⏳</div>'
                    + '<div class="s3-req-a"><button type="button" class="s3-buy no" onclick="s3OfxCancel(' + r.id + ',this)">إلغاء الطلب</button></div>';
            }
        } else if (r.status === 'rejected') {
            foot = mode === 'in' ? '<div class="s3-bad">رفضت هذا الطلب</div>' : '<div class="s3-bad">عذراً، التاجر لم يتمكن من تنفيذ هذا الطلب</div>';
        } else if (r.status === 'cancelled') {
            foot = '<div class="s3-bad">' + (mode === 'in' ? 'المشتري ألغى هذا الطلب' : 'تم إلغاء الطلب') + '</div>';
        } else {
            // confirmed
            var ph = mode === 'in' ? r.buyer_phone : r.seller_phone, wa = mode === 'in' ? r.buyer_whatsapp : r.seller_whatsapp;
            var contact = '<div class="s3-req-a">' + contactBtns(ph, wa, 'أهلاً، بخصوص طلب: ' + what) + '</div>';
            if (!f) {
                if (r.held) {
                    foot = mode === 'in'
                        ? '<div class="s3-wait">أكّدت الطلب ✓ هيتشحن لما باقي التجار يردوا أو العميل يقرر</div>' + contact
                        : '<div class="s3-ok">التاجر جهّز طلبك ✓ — بانتظار باقي التجار أو قرارك</div>' + contact;
                } else if (r.ship_pref) {
                    foot = '<div class="s3-wait">جاري تحديد الشحن...</div>' + contact;
                } else {
                    foot = mode === 'in' ? shipChooser(r.id) + contact
                        : '<div class="s3-ok">تم تأكيد طلبك ✓ التاجر بيجهز الشحن</div>' + contact;
                }
            } else if (f.stage === 'cancelled') {
                foot = '<div class="s3-bad">تم إلغاء الطلب</div>';
            } else {
                foot = repLine(f) + collectLine(f);
                if (mode === 'out' && f.stage === 'shipped_by_seller') {
                    foot += '<div class="s3-wait">التاجر شحن طلبك. أكّد الاستلام لما يوصلك</div>'
                        + '<div class="s3-req-a"><button type="button" class="s3-buy" onclick="s3OfxReceived(' + r.id + ',this)">تم الاستلام</button></div>';
                }
                if (mode === 'in' && f.collect_mode === 'rep' && !f.collected) {
                    amtMap[r.id] = f.amount;
                    foot += '<div class="s3-req-a"><button type="button" class="s3-buy alt" onclick="s3OfxSetAmount(' + r.id + ')">تعديل المبلغ</button></div>';
                }
                if (mode === 'in' && f.ship_mode !== 'seller' && f.rep_name && !f.collected
                    && (f.stage === 'picked_up' || (f.stage === 'delivered' && f.collect_mode === 'rep'))) {
                    var toM = f.collect_mode === 'rep' ? 'credit' : 'courier';
                    if (toM === 'credit' || f.stage === 'picked_up')
                        foot += '<div class="s3-req-a"><button type="button" class="s3-buy alt" onclick="s3OfxPayChangeReq(' + r.id + ',\'' + toM + '\',this)">'
                            + (toM === 'credit' ? 'تحويل التحصيل لآجل' : 'تحويل التحصيل على المندوب') + '</button></div>';
                }
                if (mode === 'in' && f.ship_mode === 'seller' && !f.collected) {
                    foot += '<div class="s3-req-a"><button type="button" class="s3-buy" onclick="s3OfxSellerCollect(' + r.id + ',this)">تم التحصيل</button></div>';
                }
                foot += contact;
            }
        }
        foot += returnControls(r, f, mode);
        var loc = r.status === 'pending' || r.status === 'confirmed' || r.status === 'cancelled' || r.status === 'rejected'
            ? '<div class="ofx-loc">📍 ' + esc(locationText(r, f)) + '</div>' : '';
        return '<div class="s3-sec s3-req' + (!seen ? ' new' : '') + '" data-oid="purchase:' + r.id + '">'
            + '<div class="s3-sec-h"><b dir="auto">' + esc(other) + '</b>' + chip(r.status) + '</div>'
            + '<div class="s3-req-t" dir="auto">' + esc(mode === 'in' ? (r.buyer_name || 'مشتري') + ' طلب منك ' + what : what) + '</div>'
            + (det.length ? '<div class="s3-req-d" dir="auto">' + det.join(' • ') + '</div>' : '')
            + '<div class="s3-req-m">' + esc(when(r.created_at)) + '</div>' + prefLines(r) + loc + foot + '</div>';
    }

    // ================= طلب مجمّع (كل أصناف نفس الشخص في كارت واحد طول الدورة) =================
    function itemLine(r, mode, f) {
        var what = ar(r.part) + ' لموديل ' + (r.model_name || '');
        var q = r.qty && r.qty > 1 ? ' × ' + r.qty : '';
        var price = r.price_info ? String(r.price_info).replace(/ • العدد: \d+$/, '') : '';
        var st = r.status === 'pending' ? 'بانتظار الرد'
               : r.status === 'rejected' ? 'مرفوض'
               : r.status === 'cancelled' ? 'ملغي'
               : (r.held ? 'جاهز — بانتظار باقي التجار' : locationText(r, f));
        var extra = '';
        if (f && f.stage !== 'cancelled' && r.status === 'confirmed') {
            if (f.amount != null) extra += ' • ' + fmtMoney(f.amount) + ' ج';
            extra += f.collect_mode === 'rep' ? ' • تحصيل على المندوب' + (f.collected ? ' ✓' : '') : (f.ship_mode === 'seller' ? (f.collected ? ' • تم التحصيل ✓' : '') : ' • آجل');
        }
        var btn = '';
        if (mode === 'in' && f && f.collect_mode === 'rep' && !f.collected && f.stage !== 'cancelled' && r.status === 'confirmed') {
            amtMap[r.id] = f.amount;
            btn = '<button type="button" class="ofx-mini" onclick="s3OfxSetAmount(' + r.id + ')">تعديل المبلغ</button>';
        }
        var bad = r.status === 'rejected' || r.status === 'cancelled';
        return '<div class="ofx-li' + (bad ? ' bad' : '') + '" data-oid="purchase:' + r.id + '"><div class="ofx-lt"><b dir="auto">' + esc(what + q) + '</b>'
            + (price ? '<small dir="auto">' + esc(price) + '</small>' : '') + '</div>'
            + '<div class="ofx-ls">' + esc(st) + esc(extra) + btn + '</div>' + returnControls(r, f, mode) + '</div>';
    }
    function orderGroupCard(rows, mode, flow) {
        var f0 = rows[0];
        rows.forEach(function (r) { prefMap[r.id] = r.ship_pref || null; });
        var other = mode === 'in' ? (f0.buyer_name || 'مشتري') : (f0.seller_name || 'تاجر');
        var seen = rows.every(function (r) { return mode === 'in' ? r.seller_seen : r.buyer_seen; });
        var c = { pending: 0, confirmed: 0, rejected: 0, cancelled: 0 };
        rows.forEach(function (r) { c[r.status] = (c[r.status] || 0) + 1; });
        var parts = [];
        if (c.pending) parts.push('⏳ ' + c.pending + ' معلق');
        if (c.confirmed) parts.push('✓ ' + c.confirmed + ' مؤكد');
        if (c.rejected) parts.push('✕ ' + c.rejected + ' مرفوض');
        if (c.cancelled) parts.push(c.cancelled + ' ملغي');
        var pendIds = [], recvIds = [], collIds = [], fl = null, conf = null, held = 0;
        rows.forEach(function (r) {
            var f = flow[r.id];
            if (r.status === 'pending') pendIds.push(r.id);
            if (r.status === 'confirmed') { conf = conf || r; if (r.held) held++; }
            if (f && f.stage !== 'cancelled') {
                fl = fl || f;
                if (mode === 'out' && f.stage === 'shipped_by_seller') recvIds.push(r.id);
                if (mode === 'in' && f.ship_mode === 'seller' && !f.collected) collIds.push(r.id);
            }
        });
        var what0 = rows.length === 1 ? ar(f0.part) + ' لموديل ' + (f0.model_name || '') : rows.length + ' صنف';
        var foot = '';
        if (mode === 'out' && pendIds.length) {
            foot += '<div class="s3-wait">' + (pendIds.length === rows.length ? 'طلبك معلق في انتظار تأكيد التاجر ⏳' : pendIds.length + ' صنف لسه في انتظار التاجر ⏳') + '</div>'
                + '<div class="s3-req-a"><button type="button" class="s3-buy no" onclick="s3OfxCancelGroup(\'' + pendIds.join(',') + '\',this)">إلغاء ' + (pendIds.length === rows.length ? 'الطلب' : 'المعلق') + '</button></div>';
        }
        if (held) foot += mode === 'in'
            ? '<div class="s3-wait">أكّدت الطلب ✓ هيتشحن لما باقي التجار يردوا أو العميل يقرر</div>'
            : '<div class="s3-ok">التاجر جهّز طلبك ✓ — بانتظار باقي التجار أو قرارك</div>';
        if (fl) foot += repLine(fl);
        if (recvIds.length) foot += '<div class="s3-wait">التاجر شحن ' + (recvIds.length === rows.length ? 'طلبك' : recvIds.length + ' صنف') + '. أكّد الاستلام لما يوصلك</div>'
            + '<div class="s3-req-a"><button type="button" class="s3-buy" onclick="s3OfxReceivedGroup(\'' + recvIds.join(',') + '\',this)">تم الاستلام' + (recvIds.length > 1 ? ' (' + recvIds.length + ')' : '') + '</button></div>';
        if (collIds.length) foot += '<div class="s3-req-a"><button type="button" class="s3-buy" onclick="s3OfxCollectGroup(\'' + collIds.join(',') + '\',this)">تم التحصيل' + (collIds.length > 1 ? ' (' + collIds.length + ')' : '') + '</button></div>';
        if (conf) {
            var ph = mode === 'in' ? conf.buyer_phone : conf.seller_phone, wa = mode === 'in' ? conf.buyer_whatsapp : conf.seller_whatsapp;
            foot += '<div class="s3-req-a">' + contactBtns(ph, wa, 'أهلاً، بخصوص طلبك (' + what0 + ')') + '</div>';
        }
        return '<div class="s3-sec s3-req' + (!seen ? ' new' : '') + '">'
            + '<div class="s3-sec-h"><b dir="auto">' + esc(other) + '</b><span class="s3-count">' + rows.length + ' صنف</span></div>'
            + '<div class="s3-req-t" dir="auto">' + esc(mode === 'in' ? other + ' طلب منك ' + what0 : what0) + '</div>'
            + '<div class="s3-req-d">' + esc(parts.join(' • ')) + '</div>'
            + '<div class="s3-req-m">' + esc(when(f0.created_at)) + '</div>' + prefLines(f0)
            + '<details class="ofx-det"' + (rows.length <= 6 ? ' open' : '') + '><summary>الأصناف (' + rows.length + ')</summary>'
            + rows.map(function (r) { return itemLine(r, mode, flow[r.id]); }).join('') + '</details>'
            + foot + '</div>';
    }
    // تنفيذ نفس الإجراء على كذا صنف بالترتيب، وإشعار واحد في الآخر
    async function actMany(fn, ids, extra, okMsg) {
        var bad = 0, msg = '';
        for (var i = 0; i < ids.length; i++) {
            try {
                var r = await rpc(fn, Object.assign({ p_user_id: uid() }, extra, { p_id: ids[i] }));
                if (r && r.success === false) { bad++; msg = r.message || msg; }
            } catch (e) { bad++; msg = e && e.message ? e.message : msg; }
        }
        if (bad) alert('تم تنفيذ ' + (ids.length - bad) + ' من ' + ids.length + (msg ? ' — ' + msg : ''));
        else toast(okMsg);
        if (typeof cur === 'function') cur(true);
        if (typeof window.s3RefreshNotifications === 'function') window.s3RefreshNotifications();
    }
    function idList(str) { return String(str).split(',').map(Number).filter(Boolean); }
    window.s3OfxCancelGroup = function (ids, btn) {
        if (!confirm('إلغاء الأصناف المعلقة؟')) return;
        if (btn) btn.disabled = true;
        actMany('cancel_pending_order', idList(ids), { p_type: 'purchase' }, 'تم الإلغاء');
    };
    window.s3OfxReceivedGroup = function (ids, btn) {
        if (!confirm('تأكيد إنك استلمت الطلب؟')) return;
        if (btn) btn.disabled = true;
        actMany('buyer_confirm_received', idList(ids), { p_type: 'purchase' }, 'تم تأكيد الاستلام ✓');
    };
    window.s3OfxCollectGroup = function (ids, btn) {
        if (!confirm('تأكيد إنك حصّلت المبلغ؟')) return;
        if (btn) btn.disabled = true;
        actMany('seller_mark_collected', idList(ids), { p_type: 'purchase' }, 'تم تسجيل التحصيل ✓');
    };
    // مسح السجل: بيخفي الطلبات المنتهية (مسلّمة / مرفوضة / ملغية) من شاشتك بس. الحسابات مش بتتأثر.
    window.s3OfxClear = async function () {
        if (!confirm('مسح الطلبات المنتهية (المسلّمة والمرفوضة والملغية) من الشاشة دي؟\nالطلبات الجارية والحسابات مش هتتأثر.')) return;
        try {
            var r = await rpc('clear_order_history', { p_user_id: uid(), p_box: tab });
            if (r && r.success === false) alert(r.message || 'تعذر المسح');
            else toast('تم مسح ' + ((r && r.cleared) || 0) + ' صنف من السجل');
        } catch (e) { alert('حدث خطأ: ' + (e && e.message ? e.message : e)); }
        renderMine();
    };

    function batchBanner(b) {
        var nm = function (a) { return (a || []).map(esc).join('، '); };
        var rows = '<div class="ofx-p"><b>✅ جاهز عند</b>' + nm(b.ready) + '</div>';
        if ((b.pending || []).length) rows += '<div class="ofx-p"><b>⏳ لسه مردّوش</b>' + nm(b.pending) + '</div>';
        if ((b.missing || []).length) rows += '<div class="ofx-p"><b>❌ ناقص / مرفوض</b>' + nm(b.missing) + '</div>';
        var id = esc(b.batch_id);
        return '<div class="s3-sec s3-req new"><div class="s3-sec-h"><b>جزء من طلبك جاهز للشحن</b></div>' + rows
            + '<div class="s3-req-a">'
            + '<button type="button" class="s3-buy" onclick="s3OfxBatch(\'' + id + '\',\'send\',this)">ابعت المندوب بالجاهز</button>'
            + '<button type="button" class="s3-buy alt" onclick="s3OfxBatch(\'' + id + '\',\'wait\',this)">استنى</button>'
            + '<button type="button" class="s3-buy no" onclick="s3OfxBatch(\'' + id + '\',\'cancel\',this)">ألغي الكل</button></div></div>';
    }
    window.s3OfxBatch = function (id, action, btn) {
        if (action === 'wait') { toast('تمام، هنستنى باقي التجار'); return; }
        var q = action === 'send'
            ? 'الجاهز هيتشحن دلوقتي. الناقص هيرجع لسلتك، واللي لسه معلق هيتشحن لوحده لما يتأكد. تمام؟'
            : 'إلغاء كل الطلب (الجاهز والمعلق)؟';
        if (!confirm(q)) return;
        if (btn) btn.disabled = true;
        tab = 'out';
        act('batch_decide', { p_batch_id: id, p_action: action }, action === 'send' ? 'تم إرسال الجاهز للمندوب ✓' : 'تم إلغاء الطلب');
    };

    // ================= ألوان + فلتر متابعة الطلبات =================
    var flt = { cat: 'all', rng: 'all', from: '', to: '' };
    var CATS = [['pending', 'معلق', '#F59E0B'], ['confirmed', 'مؤكد', '#3B82F6'], ['transit', 'في الطريق', '#8B5CF6'], ['done', 'منتهي', '#22C55E'], ['cancel', 'ملغي / مرفوض', '#EF4444']];
    var TRANSIT = ['rep_accepted', 'picked_up', 'shipped_by_seller'];
    function rowCat(r, f) {
        if (r.status === 'cancelled' || r.status === 'rejected') return 'cancel';
        if (r.status === 'pending') return 'pending';
        if (f) {
            if (f.stage === 'cancelled') return 'cancel';
            if (f.stage === 'delivered' || f.stage === 'received') return 'done';
            if (TRANSIT.indexOf(f.stage) >= 0) return 'transit';
        }
        return 'confirmed';
    }
    function groupCat(rows, flow) {
        var cs = rows.map(function (r) { return rowCat(r, flow[r.id]); });
        var order = ['pending', 'transit', 'confirmed', 'done', 'cancel'];
        for (var i = 0; i < order.length; i++) if (cs.indexOf(order[i]) >= 0) return order[i];
        return 'confirmed';
    }
    function tagCard(html, cat, ts) {
        var t = ts ? new Date(ts).getTime() : 0;
        return html.replace('<div class="s3-sec s3-req', '<div data-cat="' + cat + '" data-ts="' + (t || 0) + '" class="ofx-c-' + cat + ' s3-sec s3-req');
    }
    function inRange(ts) {
        if (flt.rng === 'all') return true;
        var n = new Date(), d0 = new Date(n.getFullYear(), n.getMonth(), n.getDate()).getTime(), DAY = 86400000;
        if (flt.rng === 'today') return ts >= d0;
        if (flt.rng === '7') return ts >= d0 - 6 * DAY;
        if (flt.rng === '30') return ts >= d0 - 29 * DAY;
        if (flt.rng === 'custom') {
            if (flt.from && ts < new Date(flt.from + 'T00:00:00').getTime()) return false;
            if (flt.to && ts > new Date(flt.to + 'T23:59:59').getTime()) return false;
        }
        return true;
    }
    function drawFilter(cnt) {
        var el = document.getElementById('ofxFlt');
        if (!el) return;
        var h = '<div class="ofx-fl"><button type="button" class="ofx-fc all' + (flt.cat === 'all' ? ' on' : '') + '" onclick="s3OfxFlt(\'cat\',\'all\')">الكل <b>' + (cnt.all || 0) + '</b></button>'
            + CATS.map(function (c) {
                return '<button type="button" class="ofx-fc' + (flt.cat === c[0] ? ' on' : '') + '" style="--oc:' + c[2] + '" onclick="s3OfxFlt(\'cat\',\'' + c[0] + '\')">' + c[1] + ' <b>' + (cnt[c[0]] || 0) + '</b></button>';
            }).join('') + '</div>'
            + '<div class="ofx-dr"><select class="ofx-sel" onchange="s3OfxFlt(\'rng\',this.value)">'
            + [['all', 'كل التواريخ'], ['today', 'النهاردة'], ['7', 'آخر 7 أيام'], ['30', 'آخر 30 يوم'], ['custom', 'تاريخ محدد...']].map(function (o) {
                return '<option value="' + o[0] + '"' + (flt.rng === o[0] ? ' selected' : '') + '>' + o[1] + '</option>';
            }).join('') + '</select>'
            + (flt.rng === 'custom'
                ? '<label>من <input type="date" class="ofx-sel" value="' + esc(flt.from) + '" onchange="s3OfxFlt(\'from\',this.value)"></label>'
                + '<label>إلى <input type="date" class="ofx-sel" value="' + esc(flt.to) + '" onchange="s3OfxFlt(\'to\',this.value)"></label>' : '')
            + '</div>';
        el.innerHTML = h;
    }
    function applyFilter() {
        var box = document.getElementById('ofxBody');
        if (!box) return;
        var cnt = { all: 0 }, shown = 0, total = 0;
        box.querySelectorAll('[data-cat]').forEach(function (el) {
            total++;
            var c = el.getAttribute('data-cat'), ts = Number(el.getAttribute('data-ts')) || 0;
            var okD = inRange(ts);
            if (okD) { cnt.all++; cnt[c] = (cnt[c] || 0) + 1; }
            var vis = okD && (flt.cat === 'all' || flt.cat === c);
            el.style.display = vis ? '' : 'none';
            if (vis) shown++;
        });
        drawFilter(cnt);
        var em = document.getElementById('ofxNone');
        if (em) em.style.display = (total && !shown) ? '' : 'none';
    }
    window.s3OfxFlt = function (k, v) {
        flt[k] = v;
        if (k === 'rng' && v !== 'custom') { flt.from = ''; flt.to = ''; }
        applyFilter();
    };

    async function renderMine(silent) {
        if (!uid()) { needLogin(); return; }
        cur = renderMine;
        var my = ++tok;
        var b = window.__s3Badge || { seller: 0, buyer: 0 };
        // تحديث صامت: نسيب الهيدر والكروت القديمة في مكانها ونحدّث البيانات بس (من غير وميض ولا رجوع لفوق)
        var keepY = window.pageYOffset || document.documentElement.scrollTop || 0;
        var soft = silent === true && !!document.getElementById('ofxBody') && !!document.getElementById('ofxTabs');
        if (!soft) document.getElementById('appContainer').innerHTML = shell('الطلبات', 'renderMainDashboard()');
        setTabs([['out', 'متابعة طلباتي', b.buyer], ['in', 'طلبات واردة', b.seller]], tab, 's3OfxTab');
        var role2 = tab === 'in' ? 'seller' : 'buyer', list = [], flow = {}, err = '';
        try {
            var res = await Promise.all([
                rpc(tab === 'in' ? 'get_my_purchase_requests' : 'get_my_orders', { p_user_id: uid() }),
                rpc('get_order_flow_map', { p_user_id: uid() }).catch(function () { return []; }),
                rpc('my_returns', { p_user_id: uid() }).catch(function () { return []; })
            ]);
            retMap = {};
            (Array.isArray(res[2]) ? res[2] : []).forEach(function (x) { if (x.order_type === 'purchase') (retMap[x.order_id] = retMap[x.order_id] || []).push(x); });
            list = Array.isArray(res[0]) ? res[0] : [];
            (Array.isArray(res[1]) ? res[1] : []).forEach(function (f) { if (f.order_type === 'purchase') flow[f.order_id] = f; });
        } catch (e) { err = e && e.message ? e.message : String(e); }
        var box = document.getElementById('ofxBody');
        if (!box || my !== tok) return;
        if (err) { box.innerHTML = '<div class="s3-errt">تعذر تحميل الطلبات: ' + esc(err) + '</div>'; return; }
        var cards = [], doneG = {}, finished = 0;
        list.forEach(function (r) {
            var fl = flow[r.id];
            if (r.status === 'rejected' || r.status === 'cancelled' || (r.status === 'confirmed' && fl && ['delivered', 'received', 'cancelled'].indexOf(fl.stage) >= 0)) finished++;
            if (!r.group_id) { cards.push(tagCard(mineCard(r, tab, fl), rowCat(r, fl), r.created_at)); return; }
            if (doneG[r.group_id]) return;
            doneG[r.group_id] = 1;
            var rows = list.filter(function (x) { return x.group_id === r.group_id; });
            var pend = rows.filter(function (x) { return x.status === 'pending'; });
            var rest = rows.filter(function (x) { return x.status !== 'pending'; });
            if (tab === 'in' && pend.length) {
                cards.push(tagCard(groupCard(pend), 'pending', pend[0].created_at));
                if (rest.length) cards.push(tagCard(orderGroupCard(rest, tab, flow), groupCat(rest, flow), rest[0].created_at));
            } else cards.push(tagCard(orderGroupCard(rows, tab, flow), groupCat(rows, flow), rows[0].created_at));
        });
        box.innerHTML = (finished ? '<div class="s3-req-a" style="margin:0 0 10px"><button type="button" class="s3-buy no" onclick="s3OfxClear()">🗑️ مسح ' + (tab === 'in' ? 'سجل الطلبات الواردة' : 'سجل طلباتي') + '</button></div>' : '')
            + (cards.length ? '<div id="ofxFlt"></div>' + cards.join('') + '<div id="ofxNone" class="s3-empty" style="display:none">مفيش طلبات بالفلتر ده</div>'
            : '<div class="s3-empty">' + (tab === 'in' ? 'لا توجد طلبات واردة حتى الآن' : 'لم تطلب أي قطعة حتى الآن') + '</div>');
        if (cards.length) applyFilter();
        if (soft) window.scrollTo(0, keepY);
        if (tab === 'out') {
            try {
                var bt = await rpc('get_my_batches', { p_user_id: uid() });
                var b3 = document.getElementById('ofxBody');
                if (Array.isArray(bt) && bt.length && b3 && my === tok) b3.insertAdjacentHTML('afterbegin', bt.map(batchBanner).join(''));
            } catch (e) {}
        }
        if (tab === 'in') {
            try {
                var lg = await rpc('get_seller_ledger', { p_user_id: uid() });
                var np = (Array.isArray(lg) ? lg : []).filter(function (x) { return Number(x.pending) > 0; }).length;
                var b2 = document.getElementById('ofxBody');
                if (np && b2 && my === tok) b2.insertAdjacentHTML('afterbegin', '<div class="s3-wait" style="cursor:pointer" onclick="s3OfxLedger(\'seller\')">💰 فيه ' + np + ' تسليم مبلغ من مندوب بانتظار تأكيدك. اضغط هنا</div>');
            } catch (e) {}
        }
        try { await supabaseClient.rpc('mark_orders_seen', { p_user_id: uid(), p_role: role2 }); } catch (e) {}
        if (window.__s3Badge) window.__s3Badge[role2 === 'seller' ? 'seller' : 'buyer'] = 0;
        if (typeof window.s3RefreshBadge === 'function') window.s3RefreshBadge();
        var i = document.querySelector('#ofxTabs .s3-tab.on i');
        if (i) i.remove();
    }
    window.s3OfxTab = function (t) { tab = t; renderMine(); };
    window.s3GoOrder = async function (id, pref) {
        var t = pref === 'in' ? 'in' : 'out';
        try {
            var res = await Promise.all([
                rpc('get_my_purchase_requests', { p_user_id: uid() }).catch(function () { return []; }),
                rpc('get_my_orders', { p_user_id: uid() }).catch(function () { return []; })
            ]);
            var has = function (l) { return (Array.isArray(l) ? l : []).some(function (r) { return Number(r.id) === Number(id); }); };
            if (has(res[0])) t = 'in'; else if (has(res[1])) t = 'out';
        } catch (e) {}
        tab = t; flt.cat = 'all'; flt.rng = 'all'; flt.from = ''; flt.to = '';
        await renderMine();
        var el = document.querySelector('#ofxBody [data-oid="purchase:' + id + '"]');
        if (el && window.s3Flash) window.s3Flash(el);
    };

    window.s3OpenOrders = function (which) {
        if (isRep()) { renderRep(); return; }
        if (which === 'in' || which === 'out') tab = which;
        else if (window.__s3Badge && window.__s3Badge.seller > 0) tab = 'in';
        else if (window.__s3Badge && window.__s3Badge.buyer > 0) tab = 'out';
        renderMine();
    };
    function collectSheetCb(btn, cb) {
        var ov = document.createElement('div');
        ov.className = 'ofx-ov';
        ov.innerHTML = '<div class="ofx-sheet"><h4>التحصيل على مين؟</h4>'
            + '<div class="ofx-p" style="margin:0 0 10px">العميل طلب الشحن بالمندوب. بعد التأكيد الطلب يروح للمندوب (أو يستنى باقي التجار لو العميل طالب من أكتر من تاجر).</div>'
            + '<button type="button" class="s3-buy" data-cm="rep">على المندوب (يحصّل من العميل)</button>'
            + '<button type="button" class="s3-buy alt" data-cm="deferred">آجل (العميل يدفعلك بعدين)</button>'
            + '<button type="button" class="s3-buy no" data-cm="">رجوع</button></div>';
        document.body.appendChild(ov);
        ov.addEventListener('click', function (e) {
            if (e.target === ov) { ov.remove(); return; }
            var b = e.target.closest('button[data-cm]');
            if (!b) return;
            var cm = b.getAttribute('data-cm');
            ov.remove();
            if (!cm) return;
            if (btn) btn.disabled = true;
            cb(cm);
        });
    }
    function collectSheet(id, btn) {
        collectSheetCb(btn, function (cm) {
            tab = 'in';
            act('respond_to_purchase_request', { p_id: id, p_action: 'confirm', p_collect_mode: cm }, 'تم تأكيد الطلب ✓');
        });
    }
    // رد التاجر على المجموعة كلها برسالة واحدة
    var groupPref = {};
    window.s3RespondGroup = function (gid, mode, btn) {
        var card = btn && btn.closest('.s3-sec');
        var ids = [];
        if (card) card.querySelectorAll('input[data-gi]:checked').forEach(function (c) { ids.push(Number(c.getAttribute('data-gi'))); });
        if (mode === 'reject') ids = [];
        if (!ids.length) {
            if (!confirm('مفيش صنف متوفر. رفض الطلب كله؟')) return;
            btn && (btn.disabled = true); tab = 'in';
            act('respond_to_purchase_group', { p_group_id: gid, p_confirm_ids: [] }, 'تم رفض الطلب');
            return;
        }
        var pref = groupPref[gid] || null;
        var total = card ? card.querySelectorAll('input[data-gi]').length : ids.length;
        var go = function (cm) {
            btn && (btn.disabled = true); tab = 'in';
            var args = { p_group_id: gid, p_confirm_ids: ids };
            if (cm) args.p_collect_mode = cm;
            act('respond_to_purchase_group', args, ids.length < total ? 'تم الرد: ' + ids.length + ' متوفر والباقي ناقص ✓' : 'تم تأكيد الطلب كله ✓');
        };
        if (pref === 'app') { collectSheetCb(btn, go); return; }
        var msg = ids.length < total
            ? 'تأكيد ' + ids.length + ' من ' + total + ' صنف؟ الباقي هيتبلّغ للعميل إنه ناقص.'
            : 'تأكيد الطلب كله؟';
        if (!confirm(msg)) return;
        go(null);
    };
    function groupCard(rows) {
        var f0 = rows[0], gid = f0.group_id;
        groupPref[gid] = f0.ship_pref || null;
        rows.forEach(function (r) { prefMap[r.id] = r.ship_pref || null; });
        var seen = rows.every(function (r) { return r.seller_seen; });
        var lines = rows.map(function (r) {
            var what = ar(r.part) + ' لموديل ' + (r.model_name || '');
            var q = r.qty && r.qty > 1 ? ' × ' + r.qty : '';
            return '<label class="ofx-gi"><input type="checkbox" data-gi="' + r.id + '" checked><span dir="auto">' + esc(what + q)
                + (r.price_info ? ' — ' + esc(String(r.price_info).replace(/ • العدد: \d+$/, '')) : '') + '</span></label>';
        }).join('');
        return '<div class="s3-sec s3-req' + (!seen ? ' new' : '') + '">'
            + '<div class="s3-sec-h"><b dir="auto">' + esc(f0.buyer_name || 'مشتري') + '</b><span class="s3-count">' + rows.length + ' صنف</span></div>'
            + '<div class="s3-req-t">طلب جديد منك — علّم على المتوفر</div>'
            + '<div class="ofx-gl">' + lines + '</div>'
            + '<div class="s3-req-m">' + esc(when(f0.created_at)) + '</div>' + prefLines(f0)
            + (f0.batch_id ? '<div class="s3-wait">العميل طالب من أكتر من تاجر. هيتشحن لما الباقي يردوا أو العميل يقرر.</div>' : '')
            + '<div class="s3-req-a"><button type="button" class="s3-buy" onclick="s3RespondGroup(\'' + esc(gid) + '\',\'confirm\',this)">تأكيد المتوفر</button>'
            + '<button type="button" class="s3-buy no" onclick="s3RespondGroup(\'' + esc(gid) + '\',\'reject\',this)">رفض الكل</button></div></div>';
    }
    window.s3Respond = function (id, action, btn) {
        if (action === 'reject' && !confirm('تأكيد رفض الطلب؟')) return;
        var pref = prefMap[id] || null;
        if (action === 'confirm' && pref === 'app') { collectSheet(id, btn); return; }
        if (action === 'confirm') {
            var msg = pref === 'seller'
                ? 'تأكيد الطلب؟ العميل اختار الشحن عن طريقك، والمبلغ هيتسجل عليه في حسابه.'
                : 'تأكيد الطلب؟ بعدها هتختار طريقة الشحن والتحصيل.';
            if (!confirm(msg)) return;
        }
        if (btn) btn.disabled = true;
        tab = 'in';
        act('respond_to_purchase_request', { p_id: id, p_action: action },
            action === 'confirm' ? (pref === 'seller' ? 'تم تأكيد الطلب ✓ اشحنه للعميل' : 'تم تأكيد الطلب. اختار الشحن والتحصيل ✓') : 'تم رفض الطلب');
    };
    window.s3OfxCancel = function (id, btn) {
        if (!confirm('إلغاء الطلب؟')) return;
        if (btn) btn.disabled = true;
        act('cancel_pending_order', { p_type: 'purchase', p_id: id }, 'تم إلغاء طلبك');
    };
    window.s3OfxReceived = function (id, btn) {
        if (!confirm('تأكيد إنك استلمت الطلب؟')) return;
        if (btn) btn.disabled = true;
        act('buyer_confirm_received', { p_type: 'purchase', p_id: id }, 'تم تأكيد الاستلام ✓');
    };
    window.s3OfxReturn = function (id, mode, left) {
        var q = 1;
        if (left > 1) {
            var v = prompt('كام قطعة ترجّع؟ (المتاح: ' + left + ')', String(left));
            if (v === null) return;
            q = Math.floor(num(v));
            if (!isFinite(q) || q < 1 || q > left) { alert('اكتب عدد من 1 إلى ' + left); return; }
        }
        var why = prompt('سبب المرتجع (اختياري):', '');
        if (why === null) return;
        var msg = mode === 'in'
            ? 'هتسجّل مرتجع ' + q + ' قطعة، وقيمتها هتتخصم من حساب الفني فوراً. تكمل؟'
            : 'هتبعت طلب مرتجع ' + q + ' قطعة للتاجر، ومش هيتطبق غير لما يوافق. تكمل؟';
        if (!confirm(msg)) return;
        act(mode === 'in' ? 'seller_create_return' : 'buyer_request_return',
            { p_type: 'purchase', p_id: id, p_qty: q, p_reason: why ? why : null },
            mode === 'in' ? 'تم تسجيل المرتجع ✓' : 'اتبعت طلب المرتجع للتاجر، بانتظار موافقته ⏳');
    };
    window.s3OfxReturnRespond = function (id, ok, btn) {
        if (!confirm(ok ? 'تأكّد المرتجع؟ هيتخصم من حساب الفني.' : 'ترفض طلب المرتجع؟')) return;
        if (btn) btn.disabled = true;
        act('seller_respond_return', { p_id: id, p_accept: !!ok }, ok ? 'تم تأكيد المرتجع ✓' : 'تم رفض المرتجع');
    };
    window.s3OfxReturnCancel = function (id, btn) {
        if (!confirm('تلغي طلب المرتجع؟')) return;
        if (btn) btn.disabled = true;
        act('buyer_cancel_return', { p_id: id }, 'تم إلغاء طلب المرتجع');
    };
    window.s3OfxSellerCollect = function (id, btn) {
        if (!confirm('تأكيد إنك حصّلت المبلغ؟')) return;
        if (btn) btn.disabled = true;
        act('seller_mark_collected', { p_type: 'purchase', p_id: id }, 'تم تسجيل التحصيل ✓');
    };
    var num = function (v) {
        return Number(String(v).replace(/[٠-٩]/g, function (d) { return String(d.charCodeAt(0) - 1632); }).replace(/[^\d.]/g, ''));
    };
    window.s3OfxSetAmount = function (id) {
        var v = prompt('المبلغ الصحيح للطلب (ج):', amtMap[id] != null ? String(amtMap[id]) : '');
        if (v === null) return;
        var n = num(v);
        if (!isFinite(n) || n < 0 || String(v).trim() === '') { alert('اكتب مبلغ صحيح'); return; }
        act('set_order_amount', { p_type: 'purchase', p_id: id, p_amount: n }, 'تم تعديل المبلغ ✓');
    };

    // ================= شاشة المندوب =================
    function party(title, roleName, name, phone, addr) {
        return '<div class="ofx-p"><b>' + esc(title) + (roleName ? ' (' + esc(roleLabel(roleName)) + ')' : '') + '</b>'
            + esc(name || '—')
            + (phone ? '<br><a href="tel:' + esc(phone) + '" dir="ltr">' + esc(phone) + '</a>' : '')
            + (addr ? '<br>' + esc(addr) : '') + '</div>';
    }
    var STAGE_AR = {
        awaiting_rep: 'بانتظار مندوب', rep_accepted: 'قبلت التوصيل — روح استلم من البائع',
        picked_up: 'معاك الطلب — سلّمه للمشتري', delivered: 'تم التسليم'
    };
    function notDelBtn(t, id) {
        return '<button type="button" class="s3-buy no" onclick="s3OfxNotDel(\'' + t + '\',' + id + ',this)">لم يُسلَّم</button>';
    }
    window.s3OfxNotDel = function (t, id, btn) {
        if (!confirm('الطلب ده هيرجع للتاجر ومش هيتسجل على المشتري. متأكد إنك ما سلّمتوش؟')) return;
        if (btn) btn.disabled = true;
        act('rep_mark_not_delivered', { p_type: t, p_id: id }, 'تم تسجيل إن الطلب ما اتسلّمش');
    };
    function repCard(j) {
        var t = esc(j.order_type), id = Number(j.order_id);
        var btns = '';
        if (j.stage === 'awaiting_rep') btns = '<button type="button" class="s3-buy" onclick="s3OfxRep(\'rep_accept_order\',\'' + t + '\',' + id + ',this,\'تم قبول الطلب ✓\',\'هتوصّل الطلب ده؟\')">هوصّل الطلب ده</button>';
        else if (j.stage === 'rep_accepted') btns = '<button type="button" class="s3-buy" onclick="s3OfxRep(\'rep_mark_picked_up\',\'' + t + '\',' + id + ',this,\'تم تسجيل الاستلام من البائع ✓\',\'استلمت الطلب من البائع؟\')">تم الاستلام من البائع</button>';
        else if (j.stage === 'picked_up') btns = '<button type="button" class="s3-buy" onclick="s3OfxRep(\'rep_mark_delivered\',\'' + t + '\',' + id + ',this,\'تم تسجيل التسليم ✓\',\'سلّمت الطلب للمشتري؟\')">تم التسليم للمشتري</button>';
        if (j.collect_mode === 'rep' && !j.collected && (j.stage === 'picked_up' || j.stage === 'delivered')) {
            btns += '<button type="button" class="s3-buy alt" onclick="s3OfxRep(\'rep_mark_collected\',\'' + t + '\',' + id + ',this,\'تم تسجيل التحصيل ✓\',\'حصّلت المبلغ من المشتري؟\')">تم التحصيل</button>';
        }
        if (j.stage === 'picked_up' && !j.collected) btns += notDelBtn(t, id);
        return '<div class="s3-sec s3-req" data-oid="' + esc(j.order_type) + ':' + Number(j.order_id) + '"><div class="s3-sec-h"><b dir="auto">' + esc(j.summary || 'طلب') + '</b>'
            + '<span class="s3-chip">' + esc(j.order_type === 'shortage' ? 'نواقص' : 'قطعة') + '</span></div>'
            + '<div class="ofx-loc">' + esc(STAGE_AR[j.stage] || j.stage) + '</div>'
            + party('البائع', j.seller_role, j.seller_name, j.seller_phone, j.seller_address)
            + party('المشتري', j.buyer_role, j.buyer_name, j.buyer_phone, j.buyer_address)
            + '<div class="ofx-p"><b>التحصيل</b>' + (j.collect_mode === 'rep' && j.amount != null ? 'المبلغ ' + fmtMoney(j.amount) + ' ج — ' : '') + (j.collect_mode === 'rep' ? (j.collected ? 'على المندوب — تم التحصيل ✓' : 'على المندوب — لازم تحصّل') : 'آجل (مفيش تحصيل منك)') + '</div>'
            + (btns ? '<div class="s3-req-a">' + btns + '</div>' : '') + '</div>';
    }
    // كرت توصيلة واحد لكل فني، جواه قسم لكل تاجر وله «استلمت» بتاعه. التسليم والتحصيل مرة واحدة تحت.
    function repLineHtml(j) {
        var st = j.stage, id = Number(j.order_id);
        var collectable = j.collect_mode === 'rep' && !j.collected && (st === 'picked_up' || st === 'delivered');
        var tick = st === 'rep_accepted' || st === 'picked_up' || collectable;
        var q = j.qty && j.qty > 1 ? ' × ' + j.qty : '';
        var pay = j.collect_mode === 'rep'
            ? ' • تحصيل ' + (j.amount != null ? fmtMoney(j.amount) + ' ج' : 'غير محدد') + (j.collected ? ' ✓' : '')
            : ' • آجل';
        return '<label class="ofx-gi">' + (tick ? '<input type="checkbox" data-ji="' + id + '" data-st="' + esc(st) + '" data-cm="' + esc(j.collect_mode || '') + '" data-col="' + (j.collected ? 1 : 0) + '" checked>' : '')
            + '<span dir="auto"><b>' + esc((j.summary || 'قطعة') + q) + '</b><small style="display:block;font-weight:600;opacity:.75">' + esc(STAGE_AR[st] || st) + esc(pay) + '</small></span></label>';
    }
    function repSellerSection(rows) {
        var f0 = rows[0], hasPick = rows.some(function (j) { return j.stage === 'rep_accepted'; });
        return '<div class="ofx-rs"><div class="ofx-rsh"><b dir="auto">' + esc(f0.seller_name || 'تاجر') + '</b><span class="s3-count">' + rows.length + ' صنف</span></div>'
            + '<div class="ofx-gl">' + rows.map(repLineHtml).join('') + '</div>'
            + party('التاجر', f0.seller_role, f0.seller_name, f0.seller_phone, f0.seller_address)
            + (hasPick ? '<div class="s3-req-a"><button type="button" class="s3-buy" onclick="s3OfxRepAct(this,\'pick\')">استلمت من ' + esc(f0.seller_name || 'التاجر') + '</button></div>' : '')
            + '</div>';
    }
    function repTripCard(bid, b) {
        var all = [];
        b.so.forEach(function (sid) { all = all.concat(b.sellers[sid]); });
        var f0 = all[0];
        var awaiting = all.some(function (j) { return j.stage === 'awaiting_rep'; });
        var hold = all.some(function (j) { return j.stage === 'picked_up'; });
        var col = all.some(function (j) { return j.collect_mode === 'rep' && !j.collected && (j.stage === 'picked_up' || j.stage === 'delivered'); });
        var btns = '';
        if (awaiting) btns += '<button type="button" class="s3-buy" onclick="s3OfxRepBatch(\'' + esc(bid) + '\',this)">هوصّل التوصيلة كلها</button>';
        if (hold) btns += '<button type="button" class="s3-buy" onclick="s3OfxRepAct(this,\'deliver\')">تسليم للمشتري</button>';
        if (col) btns += '<button type="button" class="s3-buy alt" onclick="s3OfxRepAct(this,\'collect\')">تم التحصيل</button>';
        if (hold) btns += '<button type="button" class="s3-buy no" onclick="s3OfxRepAct(this,\'notdel\')">لم يُسلَّم</button>';
        return '<div class="s3-sec s3-req" data-oids="' + all.map(function (j) { return esc(j.order_type) + ':' + Number(j.order_id); }).join(' ') + '"><div class="s3-sec-h"><b dir="auto">توصيلة: ' + esc(f0.buyer_name || 'مشتري') + '</b>'
            + '<span class="s3-count">' + all.length + ' صنف • ' + b.so.length + ' تجار</span></div>'
            + (awaiting ? '' : '<div class="ofx-loc">استلم من كل تاجر على حدة، وبعدها سلّم للمشتري مرة واحدة</div>')
            + b.so.map(function (sid) { return repSellerSection(b.sellers[sid]); }).join('')
            + party('المشتري', f0.buyer_role, f0.buyer_name, f0.buyer_phone, f0.buyer_address)
            + (btns ? '<div class="s3-req-a">' + btns + '</div>' : '') + '</div>';
    }
    function repAvailCards(jobs) {
        var out = '', buyers = {}, order = [], other = [];
        jobs.forEach(function (j) {
            if (j.order_type !== 'purchase' || !j.buyer_id || !j.seller_id) { other.push(j); return; }
            if (!buyers[j.buyer_id]) { buyers[j.buyer_id] = { sellers: {}, so: [] }; order.push(j.buyer_id); }
            var b = buyers[j.buyer_id];
            if (!b.sellers[j.seller_id]) { b.sellers[j.seller_id] = []; b.so.push(j.seller_id); }
            b.sellers[j.seller_id].push(j);
        });
        order.forEach(function (bid) { out += repTripCard(bid, buyers[bid]); });
        return out + other.map(repCard).join('');
    }
    window.s3OfxRepAct = function (btn, kind) {
        // الاستلام على مستوى التاجر، والباقي على مستوى الكرت كله
        var scope = btn && (kind === 'pick' ? btn.closest('.ofx-rs') : btn.closest('.s3-sec')), ids = [];
        if (!scope) return;
        scope.querySelectorAll('input[data-ji]:checked').forEach(function (c) {
            var st = c.getAttribute('data-st'), cm = c.getAttribute('data-cm'), col = c.getAttribute('data-col') === '1';
            var ok = kind === 'pick' ? st === 'rep_accepted'
                : kind === 'deliver' ? st === 'picked_up'
                : kind === 'notdel' ? (st === 'picked_up' && !col)
                : (cm === 'rep' && !col && (st === 'picked_up' || st === 'delivered'));
            if (ok) ids.push(Number(c.getAttribute('data-ji')));
        });
        if (!ids.length) { alert('علّم على القطع الأول'); return; }
        var n = ids.length;
        var cfg = {
            pick: ['rep_pickup_items', 'استلمت ' + n + ' قطعة من التاجر؟', 'تم تسجيل الاستلام ✓'],
            deliver: ['rep_deliver_items', 'سلّمت ' + n + ' قطعة للمشتري؟', 'تم تسجيل التسليم ✓'],
            collect: ['rep_collect_items', 'حصّلت المبلغ عن ' + n + ' قطعة من المشتري؟', 'تم تسجيل التحصيل ✓'],
            notdel: ['rep_not_delivered_items', n + ' قطعة هترجع للتاجر ومش هتتسجل على المشتري. متأكد إنك ما سلّمتهاش؟', 'تم تسجيل إنها ما اتسلّمتش']
        }[kind];
        if (!confirm(cfg[1])) return;
        if (btn) btn.disabled = true;
        act(cfg[0], { p_ids: ids }, cfg[2]);
    };
    window.s3OfxDelAll = function (buyerId, btn) {
        if (!confirm('سلّمت كل الطلبات اللي معاك لهذا المشتري؟')) return;
        if (btn) btn.disabled = true;
        act('rep_mark_delivered_all', { p_buyer_id: buyerId }, 'تم تسجيل تسليم كل الطلبات ✓');
    };
    window.s3OfxRepBatch = function (buyerId, btn) {
        if (!confirm('هتوصّل التوصيلة كلها (هتستلم من كل التجار وتسلّم للعميل مرة واحدة)؟')) return;
        if (btn) btn.disabled = true;
        act('rep_accept_batch', { p_buyer_id: buyerId }, 'تم قبول التوصيلة ✓');
    };
    var repTab = 'new';
// الطلب المتاح بيتعرض بمهلة، وللمندوب النشط بس
async function repOffers(avail) {
var groups = {};
avail.forEach(function (j) {
var k = j.order_type === 'purchase' && j.buyer_id && j.seller_id ? 'b:' + j.buyer_id : j.order_type + ':' + j.order_id;
(groups[k] = groups[k] || []).push(j);
});
var keys = Object.keys(groups);
if (!keys.length) return '';
var left = await rpc('rep_offer_times', { p_user_id: uid(), p_keys: keys }) || {};
return keys.filter(function (k) { return left[k] > 0; }).map(function (k) {
return '<div data-until="' + (Date.now() + left[k] * 1000) + '"><div class="s3-wait" style="margin:0 0 6px">⏱ باقي <b>' + Number(left[k]) + '</b> ثانية</div>' + repAvailCards(groups[k]) + '</div>';
}).join('');
}
async function renderRep(quiet) {
if (!uid()) { needLogin(); return; }
cur = renderRep;
var my = ++tok;
if (quiet !== true) {
document.getElementById('appContainer').innerHTML = shell('طلبات التوصيل', 'renderMainDashboard()');
var tabsEl = document.getElementById('ofxTabs'); if (tabsEl) tabsEl.style.display = 'none';
}
var list = [], pcs = [], h = '', on = false;
try {
var d = await rpc('get_rep_jobs', { p_user_id: uid() }); list = Array.isArray(d) ? d : [];
on = !!(await rpc('rep_active', { p_user_id: uid() }));
try { var px = await rpc('my_pay_changes', { p_user_id: uid() }); pcs = (Array.isArray(px) ? px : []).filter(function (q) { return q.mine_as === 'rep'; }); } catch (e) {}
var avail = list.filter(function (j) { return j.stage === 'awaiting_rep'; });
var mine = list.filter(function (j) { return j.stage !== 'awaiting_rep'; });
if (repTab === 'new') {
h = on ? (await repOffers(avail) || '<div class="s3-empty">مفيش طلبات جديدة دلوقتي</div>')
: '<div class="s3-empty">إنت مش متاح للشغل. فعّل الحالة علشان تظهر لك الطلبات.</div>';
} else {
if (pcs.length) h += '<div class="s3-title" style="margin:4px 4px 8px">طلبات تغيير الدفع (' + pcs.length + ')</div>' + pcs.map(function (q) {
            return '<div class="s3-sec s3-req new" data-oid="' + esc(q.order_type) + ':' + Number(q.order_id) + '"><div class="s3-sec-h"><b dir="auto">' + esc(q.seller_name) + '</b><span class="s3-count" dir="ltr">' + fmtMoney(q.amount) + ' ج</span></div>'
                + '<div class="s3-req-d" dir="auto">' + esc(q.summary || '') + (q.buyer_name ? ' ← ' + esc(q.buyer_name) : '') + '</div>'
                + '<div class="s3-req-d">التاجر عايز يغيّر الدفع إلى <b>' + (q.to_method === 'courier' ? 'على المندوب (هتبقى مسؤول عن المبلغ)' : 'آجل (المبلغ يتشال من عليك)') + '</b></div>'
                + '<div class="s3-req-a"><button type="button" class="s3-buy" onclick="s3OfxPayChange(' + q.id + ',true,this)">موافق</button>'
                + '<button type="button" class="s3-buy no" onclick="s3OfxPayChange(' + q.id + ',false,this)">رفض</button></div></div>';
        }).join('');
        h += mine.length ? repAvailCards(mine) : '<div class="s3-empty">مفيش توصيلات معاك</div>';
}
} catch (e) { h = '<div class="s3-errt">تعذر التحميل: ' + esc(e && e.message ? e.message : e) + '</div>'; }
var box = document.getElementById('ofxBody');
if (!box || my !== tok) return;
var tab = function (k, label) { return '<button type="button" class="s3-tab' + (repTab === k ? ' on' : '') + '" onclick="s3RepTab(\'' + k + '\')">' + label + '</button>'; };
box.innerHTML = '<div id="ofxRep" class="s3-tabs">' + tab('new', 'طلبات جديدة') + tab('mine', 'توصيلاتي') + '</div>'
+ '<div class="s3-req-a" style="margin:0 0 10px"><button type="button" class="s3-buy' + (on ? '' : ' no') + '" onclick="s3RepActive(' + !on + ',this)">' + (on ? '🟢 متاح للشغل' : '⚪ غير متاح، دوس للتفعيل') + '</button></div>'
+ (repTab === 'mine' ? '<div class="s3-req-a" style="margin:0 0 10px"><button type="button" class="s3-buy alt" onclick="s3OfxLedger(\'rep\')">💰 حسابي مع التجار</button></div>' : '') + h;
}
window.s3RepTab = function (k) { repTab = k; renderRep(true); };
window.s3RepActive = async function (on, btn) {
btn.disabled = true;
try { await rpc('rep_active', { p_user_id: uid(), p_on: on }); }
catch (e) { alert('تعذر تغيير الحالة: ' + e.message); }
renderRep(true);
};
var repTick = 0;
setInterval(function () {
if (!document.getElementById('ofxRep') || document.hidden) return;
document.querySelectorAll('[data-until]').forEach(function (el) {
var sec = Math.ceil((Number(el.dataset.until) - Date.now()) / 1000);
if (sec <= 0) el.remove(); else el.querySelector('.s3-wait b').textContent = sec;
});
if (++repTick % 10 === 0 && repTab === 'new') renderRep(true);
}, 1000);
window.s3RepOpen = renderRep;
window.s3GoRep = async function (type, id) {
    try {
        var jd = await rpc('get_rep_jobs', { p_user_id: uid() });
        var jj = (Array.isArray(jd) ? jd : []).filter(function (x) { return x.order_type === type && Number(x.order_id) === Number(id); })[0];
        repTab = jj && jj.stage === 'awaiting_rep' ? 'new' : 'mine';
    } catch (e) { repTab = 'mine'; }
    await renderRep();
    if (typeof window.s3WaitFor !== 'function') return;
    var el = await window.s3WaitFor('#ofxBody [data-oid="' + type + ':' + id + '"], #ofxBody [data-oids~="' + type + ':' + id + '"]', 2500);
    if (el && window.s3Flash) window.s3Flash(el);
};
    window.s3OfxPayChangeReq = function (id, method, btn) {
        if (!confirm('هيتبعت طلب للمندوب، والتغيير مش هيتطبق غير لما يوافق. تكمل؟')) return;
        if (btn) btn.disabled = true;
        act('seller_request_pay_change', { p_type: 'purchase', p_id: id, p_method: method }, 'اتبعت الطلب للمندوب، بانتظار موافقته ⏳');
    };
    window.s3OfxPayChange = function (id, ok, btn) {
        if (!confirm(ok ? 'توافق على تغيير طريقة الدفع؟' : 'ترفض التغيير؟')) return;
        if (btn) btn.disabled = true;
        act('rep_respond_pay_change', { p_id: id, p_accept: !!ok }, ok ? 'تمت الموافقة ✓' : 'تم الرفض');
    };
    window.s3OfxRep = function (fn, type, id, btn, okMsg, q) {
        if (q && !confirm(q)) return;
        if (btn) btn.disabled = true;
        act(fn, { p_type: type, p_id: id }, okMsg);
    };

    // ================= شاشة المدير: كل العمليات =================
    var admTab = 'all';
    var DONE = ['delivered', 'received'];
    function admGroup(o) {
        if (o.status === 'cancelled' || o.status === 'rejected') return 'cancel';
        if (DONE.indexOf(o.stage) >= 0) return 'done';
        return 'active';
    }
    function admCard(o) {
        var t = esc(o.order_type), id = Number(o.order_id);
        var canCancel = (o.status === 'pending' || o.status === 'confirmed') && DONE.indexOf(o.stage) < 0;
        var canRep = o.ship_mode === 'app' && ['awaiting_rep', 'rep_accepted', 'picked_up'].indexOf(o.stage) >= 0;
        var who = '';
        if (o.cancelled_event === 'cancelled_by_buyer') who = 'ألغاه المشتري';
        else if (o.cancelled_event === 'cancelled_by_admin') who = 'ألغته الإدارة';
        else if (o.status === 'rejected') who = 'رفضه البائع';
        var ship = o.ship_mode === 'app' ? 'عن طريق التطبيق' : (o.ship_mode === 'seller' ? 'شحن البائع' : '—');
        var col = !o.collect_mode ? '—' : ((o.collect_mode === 'rep' ? 'على المندوب' : 'آجل') + (o.collected ? ' (تم ✓)' : ''));
        return '<div data-oid="' + t + ':' + id + '" class="s3-sec s3-req"><div class="s3-sec-h"><b dir="auto">' + esc(o.summary || '') + '</b>' + chip(o.status) + '</div>'
            + '<div class="s3-req-t" dir="auto">' + esc(o.seller_name || '؟') + ' (' + esc(roleLabel(o.seller_role)) + ') ← ' + esc(o.buyer_name || '؟') + ' (' + esc(roleLabel(o.buyer_role)) + ')</div>'
            + '<div class="ofx-loc">📍 ' + esc(o.location || '') + (who ? ' — ' + esc(who) : '') + '</div>'
            + '<div class="s3-req-d" dir="auto">الشحن: ' + esc(ship) + ' • التحصيل: ' + esc(col) + (o.rep_name ? ' • المندوب: ' + esc(o.rep_name) : '') + '</div>'
            + '<div class="s3-req-m">' + esc(o.order_type === 'shortage' ? 'نواقص' : 'قطعة') + ' #' + id + ' • ' + esc(when(o.created_at)) + '</div>'
            + ((canCancel || canRep) ? '<div class="s3-req-a">'
                + (canRep ? '<button type="button" class="s3-buy alt" onclick="s3OfxAdmReps(\'' + t + '\',' + id + ')">تغيير المندوب</button>' : '')
                + (canCancel ? '<button type="button" class="s3-buy no" onclick="s3OfxAdmCancel(\'' + t + '\',' + id + ')">إلغاء الطلب</button>' : '')
                + '</div>' : '') + '</div>';
    }
    var admList = [];
    function admDraw() {
        var box = document.getElementById('ofxBody');
        if (!box) return;
        var g = { all: admList, active: [], done: [], cancel: [] };
        admList.forEach(function (o) { g[admGroup(o)].push(o); });
        setTabs([['all', 'الكل (' + g.all.length + ')'], ['active', 'جارية (' + g.active.length + ')'], ['done', 'مكتملة (' + g.done.length + ')'], ['cancel', 'ملغية (' + g.cancel.length + ')']], admTab, 's3OfxAdmTab');
        var l = g[admTab] || [];
        box.innerHTML = l.length ? l.map(admCard).join('') : '<div class="s3-empty">لا توجد عمليات هنا</div>';
    }
    async function renderAdmin() {
        if (!uid()) { needLogin(); return; }
        if (!isAdmin()) { alert('غير مسموح'); return; }
        cur = renderAdmin;
        var my = ++tok;
        document.getElementById('appContainer').innerHTML = shell('العمليات', 'renderMenuScreen()');
        try {
            var d = await rpc('admin_list_operations', { p_user_id: uid(), p_limit: 300 });
            if (my !== tok) return;
            admList = Array.isArray(d) ? d : [];
            admDraw();
        } catch (e) {
            var box = document.getElementById('ofxBody');
            if (box) box.innerHTML = '<div class="s3-errt">تعذر التحميل: ' + esc(e && e.message ? e.message : e) + '</div>';
        }
    }
    window.s3OfxAdmOpen = renderAdmin;
    window.s3GoAdmin = async function (type, id) {
        admTab = 'all';
        await renderAdmin();
        var el = document.querySelector('#ofxBody [data-oid="' + type + ':' + id + '"]');
        if (el && window.s3Flash) window.s3Flash(el);
    };
    window.s3OfxAdmTab = function (t) { admTab = t; admDraw(); };
    window.s3OfxAdmCancel = function (type, id) {
        var note = prompt('سبب الإلغاء (اختياري):', '');
        if (note === null) return;
        act('admin_cancel_order', { p_type: type, p_id: id, p_note: note || null }, 'تم إلغاء الطلب ✓');
    };
    window.s3OfxAdmReps = async function (type, id) {
        var reps;
        try { reps = await rpc('admin_list_reps', { p_user_id: uid() }); }
        catch (e) { alert('محتاج تشغّل سكريبت admin_list_reps في Supabase الأول'); return; }
        reps = Array.isArray(reps) ? reps : [];
        if (!reps.length) { alert('لا يوجد مناديب'); return; }
        var ov = document.createElement('div');
        ov.className = 'ofx-ov';
        ov.innerHTML = '<div class="ofx-sheet"><h4>اختار المندوب</h4>'
            + reps.map(function (r) {
                return '<button type="button" class="s3-buy alt" data-rep="' + esc(r.id) + '">' + esc(r.name || 'مندوب') + (r.phone ? ' — ' + esc(r.phone) : '') + '</button>';
            }).join('')
            + '<button type="button" class="s3-buy no" data-x="1">إغلاق</button></div>';
        ov.addEventListener('click', function (e) {
            var t = e.target;
            if (t === ov || (t.getAttribute && t.getAttribute('data-x'))) { ov.remove(); return; }
            var rid = t.getAttribute && t.getAttribute('data-rep');
            if (rid) { ov.remove(); act('admin_reassign_rep', { p_type: type, p_id: id, p_rep_id: rid }, 'تم تغيير المندوب ✓'); }
        });
        document.body.appendChild(ov);
    };

    // ================= حساب المندوب مع التاجر (متجمّع) =================
    var ledKind = 'rep', ledMap = {};
    function pairCard(p, kind) {
        var due = Number(p.due) || 0, handed = Number(p.handed) || 0, pend = Number(p.pending) || 0, rest = due - handed;
        ledMap[p.seller_id] = p;
        var title = kind === 'rep' ? (p.seller_name || 'تاجر')
            : (kind === 'seller' ? (p.rep_name || 'مندوب') : 'المندوب: ' + (p.rep_name || '؟') + ' • التاجر: ' + (p.seller_name || '؟'));
        var nums = '<div class="ofx-p"><b>الحساب</b>المحصّل من الطلبات: ' + fmtMoney(due) + ' ج<br>اللي اتسلّم وأكّده التاجر: ' + fmtMoney(handed) + ' ج'
            + (pend > 0 ? '<br>بانتظار تأكيد التاجر: ' + fmtMoney(pend) + ' ج' : '') + '</div>'
            + '<div class="ofx-loc">' + (kind === 'rep' ? 'الباقي عليك للتاجر: ' : 'الباقي على المندوب: ') + fmtMoney(rest) + ' ج</div>';
        var orders = (p.orders || []).map(function (o) {
            return '<div class="s3-req-d" dir="auto">' + esc(o.summary || '') + ' • ' + esc(o.buyer_name || '') + ' • <b>'
                + (o.amount == null ? 'غير محدد' : fmtMoney(o.amount) + ' ج') + '</b> • ' + esc(when(o.collected_at)) + '</div>';
        }).join('');
        var ST = { pending: 'بانتظار التأكيد ⏳', confirmed: 'مؤكد ✓', rejected: 'مرفوض' };
        var sets = (p.settlements || []).map(function (s) {
            var b = (kind === 'seller' && s.status === 'pending')
                ? '<div class="s3-req-a"><button type="button" class="s3-buy" onclick="s3OfxSettleResp(' + s.id + ',\'confirm\')">استلمت</button>'
                + '<button type="button" class="s3-buy no" onclick="s3OfxSettleResp(' + s.id + ',\'reject\')">رفض</button></div>' : '';
            return '<div class="s3-req-d">' + fmtMoney(s.amount) + ' ج — ' + ST[s.status] + ' • ' + esc(when(s.created_at)) + b + '</div>';
        }).join('');
        var act2 = (kind === 'rep' && rest - pend > 0)
            ? '<div class="s3-req-a"><button type="button" class="s3-buy" onclick="s3OfxSettle(\'' + esc(p.seller_id) + '\')">سلّمت مبلغ للتاجر</button></div>' : '';
        return '<div class="s3-sec s3-req"><div class="s3-sec-h"><b dir="auto">' + esc(title) + '</b></div>' + nums
            + '<details style="margin-top:8px"><summary style="cursor:pointer;font-weight:800;font-size:.8rem">الطلبات (' + (p.orders || []).length + ')</summary>' + orders + '</details>'
            + (sets ? '<details style="margin-top:6px"' + (kind === 'seller' && pend > 0 ? ' open' : '') + '><summary style="cursor:pointer;font-weight:800;font-size:.8rem">التسليمات ('
                + (p.settlements || []).length + ')</summary>' + sets + '</details>' : '')
            + act2 + '</div>';
    }
    async function renderLedger(kind) {
        if (!uid()) { needLogin(); return; }
        ledKind = kind;
        cur = function () { return renderLedger(ledKind); };
        var my = ++tok;
        var titles = { rep: 'حسابي مع التجار', seller: 'حساب المناديب', admin: 'حسابات المناديب' };
        document.getElementById('appContainer').innerHTML = shell(titles[kind] || 'الحساب', kind === 'rep' ? 's3RepOpen()' : 'renderMenuScreen()');
        var tabsEl = document.getElementById('ofxTabs'); if (tabsEl) tabsEl.style.display = 'none';
        var fn = kind === 'rep' ? 'get_rep_ledger' : (kind === 'seller' ? 'get_seller_ledger' : 'admin_ledger');
        var list = [], err = '';
        try { var d = await rpc(fn, { p_user_id: uid() }); list = Array.isArray(d) ? d : []; }
        catch (e) { err = e && e.message ? e.message : String(e); }
        var box = document.getElementById('ofxBody');
        if (!box || my !== tok) return;
        if (err) { box.innerHTML = '<div class="s3-errt">تعذر التحميل: ' + esc(err) + '</div>'; return; }
        list.sort(function (a, b) { return ((Number(b.due) - Number(b.handed)) - (Number(a.due) - Number(a.handed))); });
        var total = list.reduce(function (s, p) { return s + (Number(p.due) || 0) - (Number(p.handed) || 0); }, 0);
        ledMap = {};
        box.innerHTML = list.length
            ? '<div class="ofx-loc" style="margin:0 0 10px">إجمالي الباقي: ' + fmtMoney(total) + ' ج</div>' + list.map(function (p) { return pairCard(p, kind); }).join('')
            : '<div class="s3-empty">لا توجد حسابات حتى الآن</div>';
    }
    window.s3OfxLedger = renderLedger;
    window.s3OfxSettle = function (sellerId) {
        var p = ledMap[sellerId];
        if (!p) return;
        var free = (Number(p.due) || 0) - (Number(p.handed) || 0) - (Number(p.pending) || 0);
        var v = prompt('المبلغ اللي سلّمته للتاجر (المتاح ' + fmtMoney(free) + ' ج):', free > 0 ? String(free) : '');
        if (v === null) return;
        var n = num(v);
        if (!(n > 0)) { alert('اكتب مبلغ صحيح'); return; }
        act('rep_submit_settlement', { p_seller_id: sellerId, p_amount: n }, 'تم إرسال التسليم، بانتظار تأكيد التاجر ✓');
    };
    window.s3OfxSettleResp = function (id, action) {
        if (!confirm(action === 'confirm' ? 'تأكيد إنك استلمت المبلغ من المندوب؟' : 'رفض هذا التسليم؟')) return;
        act('seller_respond_settlement', { p_id: id, p_action: action }, action === 'confirm' ? 'تم تأكيد استلام المبلغ ✓' : 'تم رفض التسليم');
    };

    // ================= كروت القائمة (مندوب / مدير) =================
    window.addEventListener('load', function () {
        var orig = window.renderMenuScreen;
        if (typeof orig !== 'function' || orig.__ofx) return;
        window.renderMenuScreen = async function () {
            await orig.apply(this, arguments);
            try {
                var box = document.getElementById('menuPageContent');
                if (!box || !uid() || box.querySelector('[data-ofx]') || typeof menuListCardHtml !== 'function') return;
                var cards = '';
                if (isRep()) cards += menuListCardHtml('طلبات التوصيل', 's3RepOpen()');
                if (role() === 'تاجر') cards += menuListCardHtml('حساب المناديب', "s3OfxLedger('seller')");
                if (isRep()) cards += menuListCardHtml('حسابي مع التجار', "s3OfxLedger('rep')");
                if (isAdmin()) cards += menuListCardHtml('العمليات', 's3OfxAdmOpen()') + menuListCardHtml('حسابات المناديب', "s3OfxLedger('admin')");
                if (!cards) return;
                var col = box.querySelector('.flex.flex-col');
                if (!col) { col = document.createElement('div'); col.className = 'flex flex-col gap-3 pb-4'; box.appendChild(col); }
                col.insertAdjacentHTML('beforeend', '<div data-ofx class="flex flex-col gap-3">' + cards + '</div>');
            } catch (e) { console.error(e); }
        };
        window.renderMenuScreen.__ofx = true;
    });
})();
