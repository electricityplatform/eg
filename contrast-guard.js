// ================= حارس وضوح الكتابة =================
// أي نص لونه قريب من لون خلفيته (أسود على غامق / أبيض على فاتح) بيتغيّر تلقائياً لأبيض أو أسود حسب الخلفية.
// شغّال على كل شاشات الموقع (حتى اللي بتتبني بعد التحميل) وبيتابع تبديل الوضع الداكن/الفاتح.
(function () {
    'use strict';
    var MIN = 4.5;                       // أقل نسبة تباين مقبولة (كل ما زادت = الشرط أشد)
    var DARK = '#0B0B0B', LIGHT = '#FFFFFF';
    var SKIP = { SCRIPT: 1, STYLE: 1, NOSCRIPT: 1, SVG: 1, PATH: 1, IMG: 1, CANVAS: 1, VIDEO: 1, INPUT: 0, BR: 1 };

    function parse(c) {
        var m = c && c.match(/rgba?\(([^)]+)\)/);
        if (!m) return null;
        var p = m[1].split(/[ ,\/]+/).filter(Boolean).map(parseFloat);
        return { r: p[0], g: p[1], b: p[2], a: p.length > 3 && !isNaN(p[3]) ? p[3] : 1 };
    }
    function lum(c) {
        var f = function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); };
        return 0.2126 * f(c.r) + 0.7152 * f(c.g) + 0.0722 * f(c.b);
    }
    function ratio(a, b) {
        var l1 = lum(a), l2 = lum(b);
        return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    }
    function over(top, bottom) {          // دمج لون نصف شفاف فوق لون تاني
        var a = top.a;
        return { r: top.r * a + bottom.r * (1 - a), g: top.g * a + bottom.g * (1 - a), b: top.b * a + bottom.b * (1 - a), a: 1 };
    }

    // الخلفية الفعلية اللي واقف عليها العنصر. لو فيه صورة بنرجّع null (مش هنلمس اللون).
    // بنخزّن النتيجة لكل عنصر أثناء الفحص عشان الصفحات الكبيرة (الجداول) متتقلش.
    var memo = new Map();
    function bgOf(el) {
        if (memo.has(el)) return memo.get(el);
        var cs = getComputedStyle(el), res;
        var bi = cs.backgroundImage;
        if (bi && bi !== 'none') {
            res = /gradient/.test(bi) ? gradFallback(bi) : null;
        } else {
            var c = parse(cs.backgroundColor);
            if (c && c.a >= 0.99) res = c;
            else {
                var parent = el.parentElement;
                var below = parent ? bgOf(parent) : pageBase();
                if (below === null) res = null;
                else res = (c && c.a > 0) ? over(c, below) : below;
            }
        }
        memo.set(el, res);
        return res;
    }
    function pageBase() {
        var base = { r: 255, g: 255, b: 255, a: 1 };
        var rb = parse(getComputedStyle(document.documentElement).backgroundColor);
        if (rb && rb.a > 0) base = over(rb, base);
        return base;
    }
    // التدرّج: بنحسب متوسط ألوانه (لو مش واضح بنسيبه)
    function gradFallback(g) {
        var cols = g.match(/#[0-9a-f]{3,8}\b|rgba?\([^)]+\)/gi);
        if (!cols || !cols.length) return null;
        var tot = { r: 0, g: 0, b: 0 }, k = 0;
        cols.forEach(function (c) {
            var p = c[0] === '#' ? hex(c) : parse(c);
            if (p && p.a > 0.5) { tot.r += p.r; tot.g += p.g; tot.b += p.b; k++; }
        });
        return k ? { r: tot.r / k, g: tot.g / k, b: tot.b / k, a: 1 } : null;
    }
    function hex(h) {
        h = h.slice(1);
        if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
        return { r: parseInt(h.slice(0, 2), 16), g: parseInt(h.slice(2, 4), 16), b: parseInt(h.slice(4, 6), 16), a: 1 };
    }

    function hasOwnText(el) {
        for (var n = el.firstChild; n; n = n.nextSibling) {
            if (n.nodeType === 3 && n.nodeValue.trim()) return true;
        }
        return false;
    }

    var saved = new WeakMap();
    function restore(el) {
        var o = saved.get(el);
        el.style.removeProperty('color'); el.style.removeProperty('-webkit-text-fill-color');
        if (o) {
            if (o.c) el.style.setProperty('color', o.c, o.cp);
            if (o.f) el.style.setProperty('-webkit-text-fill-color', o.f, o.fp);
            saved.delete(el);
        }
    }

    function fix(el) {
        if (SKIP[el.tagName.toUpperCase()] === 1) return;
        var isField = el.tagName === 'INPUT' || el.tagName === 'TEXTAREA' || el.tagName === 'SELECT';
        if (!isField && !hasOwnText(el)) return;
        if (el.hasAttribute('data-cg-skip')) return;
        // جداول الإكسل ألوانها من الثيم، ومفيهاش آلاف الخلايا نفحصها (كانت بتبطّئ التمرير والكتابة)
        if (el.closest && el.closest('#editableUsersTable')) return;

        // نشيل تصحيحنا القديم الأول عشان الحساب يبقى على اللون الأصلي (مهم لما الوضع يتبدّل)
        if (el.hasAttribute('data-cg')) { restore(el); el.removeAttribute('data-cg'); }

        var cs = getComputedStyle(el);
        if (cs.visibility === 'hidden' || cs.display === 'none') return;
        if (cs.webkitTextFillColor && cs.webkitTextFillColor === 'rgba(0, 0, 0, 0)') return;   // نص متدرّج (background-clip:text)
        var fg = parse(cs.color);
        if (!fg || fg.a === 0) return;
        var bg = bgOf(el);
        if (!bg) return;
        var fgSolid = fg.a < 1 ? over(fg, bg) : fg;
        if (ratio(fgSolid, bg) >= MIN) return;

        var useLight = ratio({ r: 255, g: 255, b: 255 }, bg) >= ratio({ r: 11, g: 11, b: 11 }, bg);
        // نحفظ اللون اللي كان مكتوب على العنصر نفسه (inline) عشان نرجّعه لو الخلفية اتغيّرت
        saved.set(el, {
            c: el.style.getPropertyValue('color'), cp: el.style.getPropertyPriority('color'),
            f: el.style.getPropertyValue('-webkit-text-fill-color'), fp: el.style.getPropertyPriority('-webkit-text-fill-color')
        });
        el.style.setProperty('color', useLight ? LIGHT : DARK, 'important');
        if (isField) el.style.setProperty('-webkit-text-fill-color', useLight ? LIGHT : DARK, 'important');
        el.setAttribute('data-cg', useLight ? 'l' : 'd');
    }

    var queue = [], running = false;
    function scan(root) {
        if (!root || root.nodeType !== 1) return;
        queue.push({ root: root });
        if (!running) { running = true; memo = new Map(); setTimeout(pump, 0); }
    }
    // بنشتغل على دفعات صغيرة (حوالي 12 ملي ثانية) عشان الصفحة متهنجش حتى لو فيها جداول كبيرة
    function pump() {
        var t0 = performance.now();
        while (queue.length && performance.now() - t0 < 12) {
            var job = queue[0];
            if (!job.list) {
                if (!job.root.isConnected) { queue.shift(); continue; }
                job.list = [job.root].concat(Array.prototype.slice.call(job.root.getElementsByTagName('*')));
                job.i = 0;
            }
            while (job.i < job.list.length && performance.now() - t0 < 12) fix(job.list[job.i++]);
            if (job.i >= job.list.length) queue.shift();
        }
        if (queue.length) setTimeout(pump, 0);
        else { running = false; memo = new Map(); }
    }

    var timer = 0, pending = new Set(), full = false;
    function schedule() {
        if (timer) return;
        timer = setTimeout(function () {
            timer = 0;
            var list = Array.from(pending), doFull = full;
            pending.clear(); full = false;
            if (doFull || !list.length) { scan(document.body); return; }
            list.forEach(function (n) { if (n.isConnected) scan(n); });
        }, 120);
    }

    function start() {
        scan(document.body);
        new MutationObserver(function (muts) {
            for (var i = 0; i < muts.length; i++) {
                var m = muts[i];
                var tg = m.target && (m.target.nodeType === 1 ? m.target : m.target.parentElement);
                if (tg && tg.closest && tg.closest('#editableUsersTable')) continue;   // جداول الإكسل: ألوانها من الثيم
                if (m.type === 'childList') {
                    m.addedNodes.forEach(function (n) { if (n.nodeType === 1) pending.add(n); else if (n.nodeType === 3 && n.parentElement) pending.add(n.parentElement); });
                } else if (m.type === 'characterData' && m.target.parentElement) {
                    pending.add(m.target.parentElement);
                } else if (m.type === 'attributes') {
                    // تبديل الوضع أو كلاس بيغيّر الألوان: نفحص كله (بس تغييرنا إحنا مش بيعمل لفة)
                    if (m.attributeName === 'style' && m.target.hasAttribute('data-cg')) continue;
                    if (m.target === document.documentElement || m.target === document.body) full = true;
                    else pending.add(m.target);
                }
            }
            schedule();
        }).observe(document.documentElement, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['class', 'data-theme'] });
        window.addEventListener('load', function () { full = true; schedule(); });
    }

    window.contrastGuardScan = function () { full = true; schedule(); };
    if (document.body) start(); else document.addEventListener('DOMContentLoaded', start);
})();
