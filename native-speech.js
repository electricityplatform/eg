// ================= تطبيق 3S (Capacitor): الميك + إخفاء زرار التحميل =================
// الملف ده بيشتغل بس جوه تطبيق الأندرويد. في المتصفح العادي ما بيعملش أي حاجة.
// لازم يتحمّل قبل layout.js في index.html.
(function () {
    'use strict';
    var cap = window.Capacitor;
    var isNative = false;
    try { isNative = !!(cap && typeof cap.isNativePlatform === 'function' && cap.isNativePlatform()); } catch (e) {}
    if (!isNative) return;

    // 1) زرار "حمّل التطبيق" ملوش لازمة جوه التطبيق نفسه
    try {
        var st = document.createElement('style');
        st.textContent = '.s3-dl{display:none!important}';
        (document.head || document.documentElement).appendChild(st);
        document.documentElement.classList.add('s3-native');
    } catch (e) {}

    // 2) البحث الصوتي: WebView مبيدعمش SpeechRecognition، فبنقلّده بإضافة الميك بتاعة التطبيق
    //    نفس الواجهة اللي layout.js بيستخدمها: start / stop / abort + onresult / onerror / onend
    var plugin = null;
    function P() {
        if (!plugin) plugin = (cap.Plugins && cap.Plugins.SpeechRecognition) || cap.registerPlugin('SpeechRecognition');
        return plugin;
    }
    function call(fn) { try { return fn(); } catch (e) { return undefined; } }

    function Rec() {
        this.lang = 'ar-EG';
        this.interimResults = true;
        this.continuous = false;
        this.maxAlternatives = 1;
        this.onstart = this.onresult = this.onerror = this.onend = null;
        this._on = false;       // شغّال دلوقتي؟
        this._ending = false;   // الكلام خلص وبنستنى النتيجة النهائية
        this._finalSent = false;
        this._last = '';
        this._handles = [];
        this._poll = null;
        this._endT = null;
        this._sid = 0;
    }

    Rec.prototype._emit = function (text, isFinal) {
        var alt = { transcript: text, confidence: 1 };
        var res = [alt];
        res.isFinal = isFinal;
        res.item = function (i) { return this[i]; };
        var list = [res];
        list.item = function (i) { return this[i]; };
        if (typeof this.onresult === 'function') call(function () { this.onresult({ resultIndex: 0, results: list }); }.bind(this));
    };

    Rec.prototype._error = function (code) {
        if (typeof this.onerror === 'function') call(function () { this.onerror({ error: code, message: code }); }.bind(this));
    };

    Rec.prototype._finish = function (sendFinal) {
        if (!this._on) return;
        this._on = false;
        clearInterval(this._poll); clearTimeout(this._endT);
        this._poll = this._endT = null;
        if (sendFinal && this._last && !this._finalSent) { this._finalSent = true; this._emit(this._last, true); }
        var hs = this._handles; this._handles = [];
        hs.forEach(function (h) { Promise.resolve(h).then(function (x) { if (x && x.remove) x.remove(); }, function () {}); });
        if (typeof this.onend === 'function') call(function () { this.onend(); }.bind(this));
    };

    Rec.prototype._beginEnding = function (ms) {
        var self = this, sid = this._sid;
        this._ending = true;
        clearTimeout(this._endT);
        // لو النتيجة النهائية ماوصلتش في المهلة دي، بنعتمد آخر كلام اتسمع
        this._endT = setTimeout(function () { if (self._sid === sid) self._finish(true); }, ms);
    };

    Rec.prototype.start = function () {
        var self = this;
        if (this._on) throw new Error('InvalidStateError: already started');
        this._on = true; this._ending = false; this._finalSent = false; this._last = '';
        var sid = ++this._sid;
        var alive = function () { return self._on && self._sid === sid; };

        Promise.resolve()
            .then(function () { return P().checkPermissions(); })
            .then(function (s) { return (s && s.speechRecognition === 'granted') ? s : P().requestPermissions(); })
            .then(function (s) {
                if (!alive()) return;
                if (!s || s.speechRecognition !== 'granted') { self._error('not-allowed'); self._finish(false); return; }
                return P().available().then(function (a) {
                    if (!alive()) return;
                    if (a && a.available === false) { self._error('service-not-allowed'); self._finish(false); return; }
                    self._handles.push(P().addListener('partialResults', function (d) {
                        if (!alive()) return;
                        var t = d && d.matches && d.matches[0] ? String(d.matches[0]) : '';
                        if (!t) return;
                        self._last = t;
                        if (self._ending) {                      // دي النتيجة النهائية
                            self._finalSent = true;
                            self._emit(t, true);
                            setTimeout(function () { if (self._sid === sid) self._finish(false); }, 30);
                        } else if (self.interimResults !== false) {
                            self._emit(t, false);
                        }
                    }));
                    self._handles.push(P().addListener('listeningState', function (d) {
                        if (!alive()) return;
                        if (d && d.status === 'started' && typeof self.onstart === 'function') call(function () { self.onstart(); });
                        if (d && d.status === 'stopped' && !self._ending) self._beginEnding(1200);
                    }));
                    return P().start({ language: self.lang || 'ar-EG', maxResults: 1, partialResults: true, popup: false });
                }).then(function () {
                    if (!alive()) { call(function () { P().stop(); }); return; }
                    // الإضافة مبتبلغش لو حصل خطأ (مفيش كلام / نت): بنراقب حالة الميك بنفسنا
                    self._poll = setInterval(function () {
                        if (!alive() || self._ending) return;
                        P().isListening().then(function (r) {
                            if (alive() && !self._ending && r && r.listening === false) self._beginEnding(900);
                        }, function () {});
                    }, 600);
                });
            })
            .catch(function (e) {
                if (!alive()) return;
                var msg = String((e && (e.message || e.code)) || e || '').toLowerCase();
                window.__s3LastMsg = msg; self._error(/permission|denied/.test(msg) ? 'not-allowed' : 'aborted');
                self._finish(false);
            });
    };

    Rec.prototype.stop = function () {
        if (!this._on) return;
        call(function () { P().stop(); });
        this._beginEnding(1500);
    };

    Rec.prototype.abort = function () {
        if (!this._on) return;
        call(function () { P().stop(); });
        this._finish(false);
    };

    window.SpeechRecognition = Rec;
    window.webkitSpeechRecognition = Rec;
})();
(function () {
  var R = window.SpeechRecognition;
  if (!R || !R.prototype || !R.prototype.start) return;
  var orig = R.prototype.start, lastStart = 0, lastFail = 0;

  // لو خدمة الصوت الافتراضية في التليفون مش بتسمح (زي ChatGPT كمساعد افتراضي)،
  // بنفتح نافذة التعرف على الصوت بتاعة Google بدلها
  function popupFallback(self) {
    var cap = window.Capacitor;
    var P = (cap.Plugins && cap.Plugins.SpeechRecognition) || cap.registerPlugin('SpeechRecognition');
    P.start({ language: self.lang || 'ar-EG', maxResults: 1, prompt: 'اتكلم دلوقتي', popup: true, partialResults: false })
      .then(function (r) {
        var t = r && r.matches && r.matches[0];
        if (t) self._emit(String(t), true);
      })
      .catch(function (e) {
        if (!window.__s3ErrShown) { window.__s3ErrShown = true; alert('البحث الصوتي مش شغال على الجهاز ده: ' + ((e && e.message) || e)); }
      });
  }

  R.prototype.start = function () {
    var now = Date.now();
    if (now - lastStart < 800 || now - lastFail < 3000) throw new Error('InvalidStateError: too soon');
    lastStart = now;
    var self = this, oe = this.onerror;
    this.onerror = function (e) {
      lastFail = Date.now();
      if (e && e.error === 'aborted' && !self._popupTried) {
        self._popupTried = true;
        popupFallback(self);
        return;
      }
      if (typeof oe === 'function') oe.apply(this, arguments);
    };
    return orig.apply(this, arguments);
  };
})();
