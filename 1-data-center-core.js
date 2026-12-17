// مركز البيانات (1/6) - الأساس المشترك
// لازم يتحمّل الأول: الدوال المشتركة بين كل الشيتات (خلايا، لصق، تثبيت أعمدة، صف جديد)،
// قائمة الماركات، أسماء قطع التوافق بالعربي، وصلاحيات الأدمن/المدير.

// المفتاح (key) هو اسم الماركة اللي بتتبعت للدالة الواحدة get_models_for_data_center
const DATA_CENTER_BRANDS = [
    { key: 'apple',   label: 'أبل - Apple' },
    { key: 'samsung', label: 'سامسونج - Samsung' },
    { key: 'xiaomi',  label: 'شاومي - Xiaomi' },
    { key: 'redmi',   label: 'ريدمي - Redmi' },
    { key: 'infinix', label: 'انفينكس - Infinix' },
    { key: 'oppo',    label: 'أوبو - Oppo' },
    { key: 'realme',  label: 'ريلمي - Realme' },
    { key: 'huawei',  label: 'هواوي - Huawei' },
    { key: 'vivo',    label: 'فيفو - Vivo' },
    { key: 'honor',   label: 'هونر - Honor' },
    { key: 'htc',     label: 'إتش تي سي - HTC' },
    { key: 'nokia',   label: 'نوكيا - Nokia' },
    { key: 'techno',  label: 'تكنو - Techno' },
    { key: 'itel',    label: 'أيتل - Itel' }
];
// الصلاحية الفعلية بتتأكد منها دوال الداتابيز كمان، ده بس لإظهار/إخفاء الأزرار.
const DATA_CENTER_ROW_MANAGER_ROLES = ['أدمن', 'admin', 'مدير', 'head', 'manager'];
function isDataCenterRowManager() {
    return DATA_CENTER_ROW_MANAGER_ROLES.includes(String(currentUserRole || '').trim());
}

// الصف مخفي بالفلترة؟ (الفلترة بتخفي الصفوف بس، فالتصدير بيستخدم الدالة دي عشان يصدّر الظاهر بس)
function sheetRowIsHidden(row) {
    return row.style.display === 'none' || row.hidden === true || row.classList.contains('hidden');
}

function escapeHtmlValue(val) {
    return String(val === null || val === undefined ? '' : val)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;');
}
// الاسم العربي لكل قطعة (بعد شيل {brand}_model_ من الأول و _compatibility_groups من الآخر)
const CG_PART_LABELS = {
    screen: 'شاشة',
    battery: 'بطارية',
    back_cover: 'ضهرية',
    charging_flex_cable: 'فلاتة شحن',
    charging_linking_flex_cable: 'فلاتة ربط شحن',
    screen_linking_flex_cable: 'فلاتة ربط شاشة',
    power_flex_cable: 'فلاتة باور',
    frame: 'فريم',
    middle_frame: 'ميدل',
    internal_speaker: 'سماعة داخلية',
    external_speaker: 'سماعة خارجية',
    loud_speaker: 'علبة جرس',
    socket: 'سوكيت'
};
// ================= خلية الشيت (textarea بشكل سطر واحد) =================
// نستخدم textarea بدل input لأن input يمسح الأسطر الجديدة عند اللصق (خصوصاً من كيبورد الموبايل)،
// وبالتالي كانت كل القيم تتجمع في خلية واحدة. مع textarea نقدر نقسّم النص على الخلايا.
function sheetCellInputHtml(col, val) {
    const v = escapeHtmlValue(val);
    return `<div class="sheet-cell" data-value="${v}"><textarea rows="1" wrap="off" spellcheck="false" data-field="${escapeHtmlValue(col)}" class="excel-input" dir="auto">${v}</textarea></div>`;
}

// تحديث مقاس الخلية بعد أي تغيير في قيمتها (كتابة / لصق / سحب للتعبئة)
function sheetFitCell(input) {
    const wrap = input && input.closest ? input.closest('.sheet-cell') : null;
    if (wrap) wrap.setAttribute('data-value', input.value);
}
function sheetFitAll(root) {
    (root || document).querySelectorAll('.sheet-cell > .excel-input').forEach(sheetFitCell);
}

// خلية القراءة فقط (id / created_at ...) بنفس مقاس المحتوى
function sheetReadonlyCellHtml(val, center = false, muted = false) {
    return `<td class="relative"><span class="block px-2.5 py-2 font-mono ${muted ? 'text-base-content/50' : 'text-base-content/60'} text-xs whitespace-nowrap ${center ? 'text-center' : ''}" dir="ltr">${escapeHtmlValue(val)}</span></td>`;
}

// عمود id مكرر دايماً آخر عمود في الجدول (بعد عمود الإجراءات كمان) (للموديلات والتوافقات والمجموعات فقط، مش المستخدمين).
// بيتحط عليه كلاس sheet-id-dup عشان ما يتصدّرش لإكسل ولا يتحفظ.
function sheetIdDupThHtml() {
    return '<th class="sheet-id-dup"><div>id</div></th>';
}
function sheetIdDupCellHtml(val, center = false) {
    return `<td class="relative sheet-id-dup"><span class="block px-2.5 py-2 font-mono text-base-content/60 text-xs whitespace-nowrap ${center ? 'text-center' : ''}" dir="ltr">${escapeHtmlValue(val)}</span></td>`;
}

// ================= توزيع نص منسوخ (صفوف وأعمدة) على خلايا الشيت =================
// كل سطر = صف جديد، وكل Tab = عمود جديد، بدءاً من الخلية الواقف عليها.
function distributePastedText(table, startInput, pastedData) {
    const rowsData = pastedData.split(/\r\n|\n|\r/);
    // إكسل يضيف سطراً فارغاً في النهاية
    while (rowsData.length > 1 && rowsData[rowsData.length - 1] === '') rowsData.pop();
    if (rowsData.length === 0) return;

    const currentRow = startInput.closest('tr');
    const currentCell = startInput.closest('td');
    const allRows = Array.from(table.querySelectorAll('tbody tr'));
    const startRowIndex = allRows.indexOf(currentRow);
    const startCellIndex = Array.from(currentRow.querySelectorAll('td')).indexOf(currentCell);

    rowsData.forEach((rowText, rIdx) => {
        let targetRow = allRows[startRowIndex + rIdx];
        if (!targetRow && typeof table.addRowFn === 'function') {
            targetRow = table.addRowFn(false);
            allRows.push(targetRow);
        }
        if (!targetRow) return;

        const targetCells = Array.from(targetRow.querySelectorAll('td'));
        rowText.split('\t').forEach((cellText, cIdx) => {
            const targetCell = targetCells[startCellIndex + cIdx];
            if (!targetCell) return;

            const targetInput = targetCell.querySelector('.excel-input');
            if (targetInput) {
                targetInput.value = cellText.trim();
                sheetFitCell(targetInput);
            }
        });
    });
}

// ================= عناوين الأعمدة (إنجليزي فوق وعربي تحت) =================
function sheetThHtml(col, ar, extra = '') {
    return `<th data-col="${escapeHtmlValue(col)}"${extra}>
        <div>${escapeHtmlValue(col)}</div>
        ${ar ? `<div class="text-[11px] font-semibold text-base-content/60 mt-0.5">${escapeHtmlValue(ar)}</div>` : ''}
    </th>`;
}

// ================= تثبيت أعمدة على الجنب =================
// أسماء الأعمدة المطلوب تثبيتها في table.dataset.pinCols مفصولة بفاصلة (بالترتيب من الجنب).
// الإزاحة بتتحسب من عرض الأعمدة المثبتة قبلها. الـ style بيتحط inline لأن كلاس relative على الـ td كان هيلغي sticky.
// لون الخلفية بيتجاب من الثيم الحالي (فاتح أو غامق) عشان الأعمدة اللي بتمر تحتها ما تظهرش من ورا.
function sheetResolveBg(el) {
    while (el) {
        const c = getComputedStyle(el).backgroundColor;
        if (c && c !== 'transparent' && !/^rgba\(.*,\s*0\)$/.test(c)) return c;
        el = el.parentElement;
    }
    return '#ffffff';
}

// لو حجم الشاشة اتغيّر (لف الموبايل مثلاً) نعيد حساب عرض العمود المميز
window.addEventListener('resize', function () {
    const table = document.getElementById('editableUsersTable');
    if (table && table.dataset.pinCols) refreshPinnedColumns(table);
});

// تطبيق التثبيت على خلية واحدة (مشترك بين التحديث الكامل وإضافة صفوف جديدة)
function sheetApplyPin(el, z, bg, wpx, rpx) {
    const st = el.style;
    if (!el.classList.contains('pin-cell')) el.classList.add('pin-cell');
    if (st.width !== wpx) { st.width = wpx; st.minWidth = wpx; st.maxWidth = wpx; }
    if (st.position !== 'sticky') st.position = 'sticky';
    if (st.right !== rpx) st.right = rpx;
    st.zIndex = z;
    st.background = bg;
}

// onlyRows: صفوف جديدة اتضافت لسه (تمرير/تحميل دفعة): بنطبّق عليها نفس التثبيت المحسوب من غير قياس ولا مسح من الأول
function refreshPinnedColumns(table, onlyRows) {
    const pins = (table.dataset.pinCols || '').split(',').filter(Boolean);
    if (!pins.length) return;

    if (onlyRows && table._pinCache && table._pinCache.key === pins.join(',')) {
        table._pinCache.cols.forEach(c => {
            onlyRows.forEach(tr => { const td = tr.children[c.idx]; if (td) sheetApplyPin(td, 5, c.tdBg, c.wpx, c.rpx); });
        });
        return;
    }

    const ths = Array.from(table.querySelectorAll('thead th'));
    const rows = Array.from(table.querySelectorAll('tbody tr'));

    // نمسح الألوان المثبتة قبل كده عشان نقرا لون الثيم الحقيقي
    pins.forEach(col => {
        const idx = ths.findIndex(th => th.getAttribute('data-col') === col);
        if (idx < 0) return;
        ths[idx].style.background = '';
        rows.forEach(tr => { if (tr.children[idx]) tr.children[idx].style.background = ''; });
    });

    // عرض العمود المميز = على قد أطول كلام جواه بس (من غير مساحة زيادة)، وبحد أقصى حوالي 36% من عرض الجدول عشان يبان جنبه عمودين على الأقل
    const holder = table.parentElement;
    const viewW = (holder && holder.clientWidth) || window.innerWidth || 360;
    const maxW = Math.floor(viewW * 0.36 / pins.length);
    const canvas = refreshPinnedColumns._cv || (refreshPinnedColumns._cv = document.createElement('canvas'));
    const ctx = canvas.getContext('2d');
    ctx.font = '13px ' + (getComputedStyle(table).fontFamily || 'sans-serif');
    const widthOf = idx => {
        let best = 0;
        const limit = Math.min(rows.length, 600);
        for (let r = 0; r < limit; r++) {
            const td = rows[r].children[idx];
            if (!td) continue;
            const cell = td.querySelector('.sheet-cell');
            const field = td.querySelector('[data-field]');
            const txt = String((cell && cell.getAttribute('data-value')) || (field && field.value) || td.textContent || '');
            txt.split('\n').forEach(line => { best = Math.max(best, ctx.measureText(line).width); });
        }
        return Math.ceil(best) + 24;   // + الحشو الداخلي للخلية
    };

    let offset = 0;
    const pinCols = [];
    pins.forEach(col => {
        const idx = ths.findIndex(th => th.getAttribute('data-col') === col);
        if (idx < 0) return;
        const pinW = Math.max(48, Math.min(maxW, widthOf(idx)));

        // لون الخلفية بيتحسب مرة للعنوان ومرة للخلايا (مش لكل خلية لوحدها: ده كان تقيل مع الجداول الكبيرة)
        const firstTd = rows.length ? rows[0].children[idx] : null;
        const thBg = sheetResolveBg(ths[idx]);
        const tdBg = firstTd ? sheetResolveBg(firstTd) : thBg;
        const wpx = pinW + 'px', rpx = offset + 'px';
        const apply = (el, z, bg) => sheetApplyPin(el, z, bg, wpx, rpx);
        pinCols.push({ idx, tdBg, wpx, rpx });

        apply(ths[idx], 6, thBg);
        rows.forEach(tr => {
            const td = tr.children[idx];
            if (td) apply(td, 5, tdBg);
        });

        offset += ths[idx].offsetWidth;
    });
    table._pinCache = { key: pins.join(','), cols: pinCols };
}

// إلغاء التثبيت: بنشيل الـ style الـ inline من عناوين وخلايا الأعمدة المثبتة
function clearPinnedColumns(table, colsCsv) {
    const cols = String(colsCsv || '').split(',').filter(Boolean);
    const ths = Array.from(table.querySelectorAll('thead th'));
    const rows = Array.from(table.querySelectorAll('tbody tr'));
    const reset = el => {
        el.classList.remove('pin-cell');
        el.style.width = '';
        el.style.minWidth = '';
        el.style.maxWidth = '';
        el.style.position = '';
        el.style.right = '';
        el.style.zIndex = '';
        el.style.background = '';
    };
    cols.forEach(col => {
        const idx = ths.findIndex(th => th.getAttribute('data-col') === col);
        if (idx < 0) return;
        reset(ths[idx]);
        rows.forEach(tr => { if (tr.children[idx]) reset(tr.children[idx]); });
    });
}

// ================= زرار تثبيت / إلغاء تثبيت العمود المميز =================
// العمود المميز: الرتبة والاسم في المستخدمين، واسم الموديل في الموديلات.
// الوضع الطبيعي: من غير تثبيت، والتثبيت بيتفعّل بالزرار وقت ما تحتاجه.
function applyKeyPinState(table, keyCols) {
    table.dataset.pinKeys = keyCols;
    table.dataset.pinCols = '';
    updateKeyPinButton();
}

function updateKeyPinButton() {
    const table = document.getElementById('editableUsersTable');
    const label = document.getElementById('keyPinLabel');
    const btn = document.getElementById('keyPinBtn');
    if (!table || !label || !btn) return;
    const on = !!table.dataset.pinCols;
    label.textContent = on ? 'إلغاء تثبيت العمود المميز' : 'تثبيت العمود المميز';
    btn.classList.toggle('ring-2', on);
    btn.classList.toggle('ring-accent', on);
}

function toggleKeyColumnPin() {
    const table = document.getElementById('editableUsersTable');
    if (!table || !table.dataset.pinKeys) return;

    const keys = table.dataset.pinKeys;
    const wasOn = !!table.dataset.pinCols;

    if (wasOn) {
        clearPinnedColumns(table, keys);
        table.dataset.pinCols = '';
    } else {
        table.dataset.pinCols = keys;
        refreshPinnedColumns(table);
    }

    updateKeyPinButton();
}

// ================= ميزات الإكسل (اللصق المتعدد والسحب للتعبئة) =================
// ================= عمود الترقيم (num / الترقيم) =================
// عمود عرض فقط (مش في الداتابيز) لشيت المستخدمين فقط: بيتحط بعد عمود id وكمان في آخر آخر الجدول.
// بيتضاف أوتوماتيك لأي شيت (وللصفوف الجديدة) وبيتعاد ترقيمه من 1 بترتيب الصفوف.
function sheetNumThHtml() {
    return '<th class="sheet-num"><div>num</div><div class="text-[11px] font-semibold text-base-content/60 mt-0.5">الترقيم</div></th>';
}
function sheetNumCellHtml() {
    return '<td class="relative sheet-num"><span class="block px-2.5 py-2 font-mono text-base-content/60 text-xs whitespace-nowrap text-center" dir="ltr"></span></td>';
}
function sheetEnsureNumColumns(table) {
    // العمود ده لشيت المستخدمين بس: بيتفعّل بـ table.dataset.showNum = '1'
    if (table.dataset.showNum !== '1') return;
    const headRow = table.querySelector('thead tr');
    if (!headRow) return;
    const ths = Array.from(headRow.children);
    const idIdx = ths.findIndex(th => th.getAttribute('data-col') === 'id');

    const mk = html => { const t = document.createElement('template'); t.innerHTML = html.trim(); return t.content.firstElementChild; };

    table.querySelectorAll('tbody tr').forEach(tr => {
        if (tr.querySelector('td.sheet-num')) return;
        if (!tr.querySelector('td')) return;
        if (idIdx >= 0 && tr.children[idIdx]) tr.insertBefore(mk(sheetNumCellHtml()), tr.children[idIdx].nextSibling);
        tr.appendChild(mk(sheetNumCellHtml()));
    });

    if (!headRow.querySelector('th.sheet-num')) {
        if (idIdx >= 0) headRow.insertBefore(mk(sheetNumThHtml()), ths[idIdx].nextSibling);
        headRow.appendChild(mk(sheetNumThHtml()));
    }

    let n = 0;
    table.querySelectorAll('tbody tr').forEach(tr => {
        const cells = tr.querySelectorAll('td.sheet-num > span');
        if (!cells.length) return;
        n++;
        cells.forEach(sp => { sp.textContent = n; });
    });
}

function enableExcelPasteAndDragFill() {
    const table = document.getElementById('editableUsersTable');
    if (!table) return;

    // مستمعين الأحداث: مرة واحدة على الجدول كله (تفويض)، بدل 3 مستمعين لكل خلية.
    // ده فرق كبير في السرعة على الموبايل مع الجداول الكبيرة.
    if (!table.dataset.xlBound) {
        table.dataset.xlBound = '1';

        // تحديث مقاس الخلية أثناء الكتابة + احتياطي لكيبوردات الموبايل اللي بتلصق من غير حدث paste
        table.addEventListener('input', e => {
            const el = e.target;
            if (!el.classList || !el.classList.contains('excel-input')) return;
            if (/[\r\n\t]/.test(el.value)) {
                distributePastedText(table, el, el.value);
            }
            sheetFitCell(el);
            // نعيد حساب التثبيت بس لو الخلية المتعدّلة في العمود المثبّت (ومرة واحدة لكل فريم)
            const td = el.closest('td');
            if (td && td.classList.contains('pin-cell') && !table._pinQueued) {
                table._pinQueued = true;
                requestAnimationFrame(() => { table._pinQueued = false; refreshPinnedColumns(table); });
            }
        });

        // اللصق الجماعي: كل قيمة في خلية لوحدها
        table.addEventListener('paste', e => {
            const el = e.target;
            if (!el.classList || !el.classList.contains('excel-input')) return;
            const clipboardData = e.clipboardData || window.clipboardData;
            const pastedData = clipboardData ? clipboardData.getData('Text') : '';
            // نص عادي بدون أسطر أو Tab: نترك اللصق الافتراضي
            if (!pastedData || !/[\r\n\t]/.test(pastedData)) return;
            e.preventDefault();
            distributePastedText(table, el, pastedData);
            requestAnimationFrame(() => refreshPinnedColumns(table));
        });

        // Enter ينقل للخلية اللي تحت (زي إكسل) بدل ما يضيف سطر داخل الخلية
        table.addEventListener('keydown', e => {
            const el = e.target;
            if (e.key !== 'Enter' || !el.classList || !el.classList.contains('excel-input')) return;
            e.preventDefault();
            const row = el.closest('tr');
            const idx = Array.from(row.querySelectorAll('td')).indexOf(el.closest('td'));
            const nextRow = row.nextElementSibling;
            const next = nextRow ? nextRow.querySelectorAll('td')[idx]?.querySelector('.excel-input') : null;
            if (next) next.focus();
        });

        // السحب للتعبئة (Drag Fill Handle)
        table.addEventListener('mousedown', function (e) {
            const handle = e.target.closest ? e.target.closest('.drag-handle') : null;
            if (!handle) return;
            e.preventDefault();
            const sourceCell = handle.closest('td');
            const sourceInput = sourceCell.querySelector('.excel-input');
            const sourceRow = sourceCell.closest('tr');
            const allRows = Array.from(table.querySelectorAll('tbody tr'));
            const sourceRowIndex = allRows.indexOf(sourceRow);
            const sourceCellIndex = Array.from(sourceRow.querySelectorAll('td')).indexOf(sourceCell);
            const sourceVal = sourceInput ? sourceInput.value : sourceCell.innerText;

            function onMouseMove(moveEvent) {
                const elemBelow = document.elementFromPoint(moveEvent.clientX, moveEvent.clientY);
                const targetCellBelow = elemBelow?.closest('td');
                if (targetCellBelow) {
                    const targetRow = targetCellBelow.closest('tr');
                    const targetRowIndex = allRows.indexOf(targetRow);
                    const targetCellIndex = Array.from(targetRow.querySelectorAll('td')).indexOf(targetCellBelow);

                    if (targetCellIndex === sourceCellIndex && targetRowIndex >= sourceRowIndex) {
                        for (let i = sourceRowIndex; i <= targetRowIndex; i++) {
                            const rowCells = Array.from(allRows[i].querySelectorAll('td'));
                            const inputToFill = rowCells[sourceCellIndex]?.querySelector('.excel-input');
                            if (inputToFill) {
                                inputToFill.value = sourceVal;
                                sheetFitCell(inputToFill);
                            }
                        }
                    }
                }
            }

            function onMouseUp() {
                document.removeEventListener('mousemove', onMouseMove);
                document.removeEventListener('mouseup', onMouseUp);
            }

            document.addEventListener('mousemove', onMouseMove);
            document.addEventListener('mouseup', onMouseUp);
        });
    }

    // الخلايا الجديدة بس هي اللي بنظبط مقاسها (مش الجدول كله في كل مرة)
    table.querySelectorAll('.excel-input:not([data-bound])').forEach(input => {
        input.dataset.bound = '1';
        sheetFitCell(input);
    });
    sheetEnsureNumColumns(table);
    refreshPinnedColumns(table);
}
// خفيفة: بعد إضافة دفعة صفوف في آخر الجدول (تحميل مع التمرير). بتظبط الخلايا الجديدة بس من غير ما تلمس الباقي.
function sheetAfterAppend(table, newRows) {
    if (!table) return;
    newRows.forEach(tr => {
        tr.querySelectorAll('.excel-input:not([data-bound])').forEach(input => { input.dataset.bound = '1'; sheetFitCell(input); });
    });
    if (table.dataset.pinCols) refreshPinnedColumns(table, newRows);
}

// ---------- إضافة صف جديد فارغ للشيت (مشترك بين شيت الموديلات وشيت المستخدمين) ----------
// extraCellsHtml: خلايا إضافية في آخر الصف (مثلاً خلية الإجراءات في شيت الموديلات)
function appendBlankSheetRow(columns, readOnlyCols, focus = true, extraCellsHtml = '', withIdDup = false) {
    const table = document.getElementById('editableUsersTable');
    if (!table) return null;
    const tbody = table.querySelector('tbody');

    const tr = document.createElement('tr');
    tr.setAttribute('data-new', '1');
    tr.innerHTML = columns.map(col => {
        if (readOnlyCols.includes(col)) {
            return sheetReadonlyCellHtml('جديد', true, true);
        }
        return `
            <td class="relative">
                ${sheetCellInputHtml(col, '')}
                <div class="drag-handle" title="اسحب للتعبئة التلقائية"></div>
            </td>
        `;
    }).join('') + extraCellsHtml + (withIdDup ? sheetIdDupCellHtml('جديد', true) : '');
    tbody.appendChild(tr);

    enableExcelPasteAndDragFill();

    if (focus) {
        const firstInput = tr.querySelector('.excel-input');
        if (firstInput) {
            firstInput.focus();
            tr.scrollIntoView({ block: 'nearest' });
        }
    }
    return tr;
}
