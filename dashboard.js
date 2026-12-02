<!DOCTYPE html>
<html lang="ar" dir="rtl" class="dk">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="theme-color" content="#0A0A0A"><meta name="apple-mobile-web-app-capable" content="yes"><meta name="mobile-web-app-capable" content="yes"><meta name="apple-mobile-web-app-status-bar-style" content="default"><meta name="apple-mobile-web-app-title" content="3S">
<title>3S</title>
<link href="https://fonts.googleapis.com/css2?family=Cairo:wght@500;700;800&display=swap" rel="stylesheet">
<style>
:root{--g:#C8F000;--y:#FFD400;--t:#6F8A00;--on:#0B0B0B;--grad:linear-gradient(135deg,var(--g),var(--y));--ink:#111111;--sub:#6B6B60;--line:#E8E8E0;--card:#F7F7F2}
*{box-sizing:border-box;margin:0;-webkit-tap-highlight-color:transparent}
body{font-family:Cairo,Tahoma,sans-serif;background:#fff;color:var(--ink);padding-bottom:calc(96px + env(safe-area-inset-bottom,0px))}
.app{max-width:520px;margin:auto}
.ic{width:21px;height:21px;fill:none;stroke:currentColor;stroke-width:1.8;stroke-linecap:round;stroke-linejoin:round}
button{font-family:inherit;cursor:pointer}
.mk{direction:ltr;position:relative;display:inline-block;font:800 italic 1em/1 Cairo,"Arial Black",sans-serif;padding:.34em .12em .3em}
.mk b{background:var(--grad);-webkit-background-clip:text;background-clip:text;color:transparent}
.mk u{text-decoration:none;-webkit-text-stroke:.045em var(--g);color:transparent;margin-left:.05em}
.mk:before{content:"";position:absolute;top:0;left:50%;width:.9em;height:.16em;margin-left:-.45em;background:radial-gradient(circle,var(--g) 38%,transparent 42%) 0 0/.3em .16em repeat-x}
.mk:after{content:"";position:absolute;bottom:0;left:50%;width:1.2em;height:.1em;margin-left:-.6em;border-radius:1em;background:var(--grad)}
.pad{padding:0 14px}
.search{display:flex;gap:10px;margin:6px 0 18px}
.sbox{flex:1;display:flex;align-items:center;gap:10px;height:46px;border-radius:17px;border:1.5px solid var(--line);background:#fff;padding:0 16px;color:var(--sub);box-shadow:0 10px 24px -16px rgba(0,0,0,.4)}
.sbox input{flex:1;min-width:0;border:0;outline:0;font:600 .95rem Cairo,sans-serif;color:var(--ink);background:none}
.mic{width:54px;height:46px;border-radius:17px;border:0;background:var(--grad);color:var(--on);display:grid;place-items:center;box-shadow:0 12px 22px -10px rgba(255,212,0,.7)}
.rail{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;padding:0 14px}.rail::-webkit-scrollbar{display:none}
.promo{flex:0 0 84%;scroll-snap-align:center;border-radius:30px;padding:18px;min-height:150px;color:var(--on);position:relative;overflow:hidden;display:flex;flex-direction:column;align-items:flex-start;gap:6px}
.promo:before{content:"";position:absolute;width:220px;height:220px;left:-60px;bottom:-90px;border-radius:50%;background:rgba(255,255,255,.14)}
.promo:after{content:"";position:absolute;width:120px;height:120px;left:60px;top:-50px;border-radius:50%;background:rgba(255,255,255,.1)}
.promo>*{position:relative;z-index:1}
.p1{background:radial-gradient(circle at 15% 10%,#6CF0B0,transparent 45%),var(--grad)}
.p2{background:linear-gradient(135deg,#E8B400,#FFD400)}
.p3{background:linear-gradient(135deg,#9BBF00,#C8F000)}
.tag{font-size:.68rem;font-weight:800;background:rgba(0,0,0,.14);padding:3px 11px;border-radius:20px;}
.promo h2{font-size:1.2rem;line-height:1.35;max-width:75%}.promo p{font-size:.8rem;opacity:.9;max-width:70%}
.cta{margin-top:auto;border:0;background:#fff;color:var(--ink);font-weight:800;font-size:.85rem;padding:9px 18px;border-radius:16px}
.dots{display:flex;gap:6px;justify-content:center;margin:12px 0 0}.dots i{width:7px;height:7px;border-radius:9px;background:#CFE3E3;transition:.3s}.dots i.on{width:22px;background:var(--t)}
.qa{display:flex;gap:14px;overflow-x:auto;scrollbar-width:none;padding:14px 14px 4px}.qa::-webkit-scrollbar{display:none}
.qa a{flex:0 0 60px;text-align:center;font-size:.72rem;font-weight:700;color:var(--ink);text-decoration:none}
.qa span{display:grid;place-items:center;width:54px;height:54px;border-radius:19px;margin:0 auto 6px;background:var(--card);border:1px solid var(--line);color:var(--t)}
.qa a:first-child span{background:var(--grad);color:var(--on);border:0;box-shadow:0 12px 20px -10px rgba(255,212,0,.7)}
.top{display:flex;justify-content:center;align-items:center;padding:calc(8px + env(safe-area-inset-top,0px)) 14px 10px}
.lg{min-width:58px;height:34px;padding:0 8px;border-radius:11px;background:#0B0B0B;display:grid;place-items:center;font-size:18px}
.sk{position:sticky;top:env(safe-area-inset-top,0px);z-index:20;background:#fff;padding:10px 14px 6px}.sk .search{margin:0}
.rail{margin-top:18px}.promo{min-height:206px}
.wel{align-items:center;text-align:center;justify-content:center;gap:4px}.wel p{max-width:none;font-weight:800;font-size:.9rem}
.bigl{width:80px;height:80px;border-radius:20px;background:#fff;display:grid;place-items:center;margin:8px 0;font-size:36px}
.wel h1{font:800 italic 1.9rem/1.1 Cairo,sans-serif;letter-spacing:.14em;direction:ltr}.wel h1 u{text-decoration:none;color:transparent;-webkit-text-stroke:1.6px #fff}
.art{height:76px;border-radius:20px;background:linear-gradient(135deg,#F6FADB,#FFF8CC);display:grid;place-items:center;margin-bottom:8px}.art svg{height:58px;width:auto;max-width:90%}
.big .art{flex:1;background:rgba(0,0,0,.1);position:relative;z-index:1;margin-bottom:10px}.big .art svg{height:80px}
.bt{min-height:120px}
.ov{position:fixed;inset:0;background:#fff;z-index:25;opacity:0;pointer-events:none;transform:translateY(24px);transition:.35s;overflow-y:auto}
.ov.on{opacity:1;pointer-events:auto;transform:none}
.ovh{background:var(--grad);color:var(--on);display:flex;align-items:center;justify-content:space-between;padding:calc(12px + env(safe-area-inset-top,0px)) 16px 16px;font-size:1.1rem}
.ovh button{width:40px;height:40px;border-radius:14px;border:0;background:rgba(0,0,0,.14);color:var(--on);font-size:1.6rem;line-height:1}.ovh span{width:40px}
.ovc{max-width:520px;margin:auto;padding:16px 18px 150px}
.steps{display:flex;gap:8px;margin-bottom:18px}.steps i{flex:1;text-align:center;font-style:normal;font-size:.75rem;font-weight:800;padding:8px 4px;border-radius:14px;background:var(--card);border:1px solid var(--line);color:var(--sub)}
.steps i.on{background:var(--grad);color:var(--on);border:0}.steps i.ok{background:#F6FADB;color:var(--t)}
.ovc h4{font-size:1.2rem;margin-bottom:12px}
.opts{display:grid;grid-template-columns:repeat(auto-fill,minmax(104px,1fr));gap:10px}
.opts button{border:1.5px solid var(--line);background:var(--card);border-radius:18px;padding:16px 6px;font:700 .85rem Cairo,sans-serif;color:var(--ink);transition:.2s}
.opts button:active,.opts button.sel{background:var(--grad);color:var(--on);border-color:transparent}
.res{display:none;margin-top:18px;border-radius:26px;padding:20px;background:linear-gradient(135deg,#F6FADB,#FFF8CC);border:1px solid var(--line)}.res.on{display:block}
.res b{font-size:1.05rem}.res p{color:var(--sub);font-size:.82rem;margin:6px 0 14px;line-height:1.7}
.res button{width:100%;height:50px;border-radius:17px;border:0;font:800 .95rem Cairo,sans-serif;background:var(--grad);color:var(--on);box-shadow:0 12px 22px -10px rgba(255,212,0,.7)}
.res .gh{background:#fff;color:var(--ink);border:1.5px solid var(--line);box-shadow:none;margin-top:8px}
.top{position:relative}.tg{position:absolute;left:14px;bottom:9px;width:34px;height:34px;border-radius:11px;border:0;background:rgba(0,0,0,.14);color:var(--on);display:grid;place-items:center}.tg .sn{display:none}
html.dk .tg .mn{display:none}html.dk .tg .sn{display:block}
html.dk{--t:#C8F000;--ink:#F5F5F5;--sub:#9A9A9A;--line:#2A2A2A;--card:#161616}
html.dk body,html.dk .sk,html.dk .ov,html.dk .sheet{background:#0A0A0A}
html.dk .sbox,html.dk .chips u,html.dk .seg button.on,html.dk .opts button{background:#1E1E1E}
html.dk .art{background:linear-gradient(135deg,#1A1A12,#14140C)}
html.dk nav{background:rgba(18,18,18,.97)}html.dk nav a.on{background:#26260F}html.dk nav .mid{border-color:#0A0A0A}
html.dk .res{background:linear-gradient(135deg,#181810,#14140C)}html.dk .res .gh{background:#161616;color:var(--ink)}
html.dk .badge{background:#3A1A1A;color:#FF8A82}html.dk .dots i,html.dk .sheet .gr{background:#333333}html.dk .dots i.on{background:var(--t)}
html.dk .steps i.ok{background:#26260F}html.dk .opts button.sel,html.dk .opts button:active{background:var(--grad)}
html.dk .qa a:first-child span,html.dk .steps i.on{color:var(--on)}
html.dk .promo .cta{color:#111111}
.mdl{font-size:.72rem;font-weight:700;color:var(--sub);background:var(--card);border:1px solid var(--line);border-radius:20px;padding:3px 11px}
.v3d{position:relative;height:340px;border-radius:26px;overflow:hidden;background:radial-gradient(circle at 50% 42%,#fff 0,transparent 62%),linear-gradient(160deg,#F6FBD8,#FFF4BF);border:1px solid var(--line);contain:layout paint}
html.dk .v3d{background:radial-gradient(circle at 50% 42%,#2B2B14 0,transparent 62%),linear-gradient(160deg,#101010,#0D0D0D)}
#pc{position:absolute;inset:0;width:100%;height:100%;touch-action:pan-y;cursor:grab;display:block}#pc:active{cursor:grabbing}
.zm{position:absolute;inset-inline-start:8px;top:50%;transform:translateY(-50%);display:flex;flex-direction:column;gap:6px;z-index:5}
.zm button{width:32px;height:32px;padding:0;border-radius:50%;font-size:17px;line-height:1}
.v3d button,.v3r button,#chips button{font-family:inherit;color:var(--ink);background:var(--card);border:1px solid var(--line);border-radius:12px;padding:6px 11px;font-size:.74rem;font-weight:700;cursor:pointer}
#lab{position:absolute;left:50%;bottom:8px;transform:translateX(-50%);max-width:92%;text-align:center;font-weight:700;font-size:.7rem;padding:4px 13px;border-radius:999px;background:var(--card);border:1px solid var(--line);color:var(--ink);z-index:5;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;pointer-events:none}
.ld{position:absolute;inset:0;display:grid;place-items:center;font-weight:700;color:var(--sub);font-size:.82rem;z-index:6}
.v3r{display:flex;flex-wrap:wrap;gap:4px;justify-content:center;margin-top:8px;padding:4px;border-radius:16px;background:var(--card);border:1px solid var(--line)}
.v3r button{background:transparent;border-color:transparent}.v3r button[aria-pressed="true"]{border-color:var(--t);color:var(--t)}
.v3r .main{background:var(--grad);color:var(--on)}
#chips{margin-top:8px;display:flex;gap:6px;overflow-x:auto;white-space:nowrap;padding:2px 2px 4px;scrollbar-width:none}#chips::-webkit-scrollbar{display:none}
#chips[hidden],button[hidden]{display:none!important}#chips button{flex:none;border-radius:999px;padding:5px 11px;font-size:.7rem}
#chips button.on{background:var(--grad);color:var(--on);border-color:transparent}
.vtg{position:absolute;pointer-events:auto;cursor:pointer;background:var(--card);color:var(--ink);border:1px solid var(--line);border-radius:999px;padding:1px 8px;font:700 10px/16px Cairo,sans-serif;white-space:nowrap}
.vln{stroke:var(--t);opacity:.8}.vdt{fill:var(--t)}
.bento{content-visibility:auto;contain-intrinsic-size:auto 520px}
.hd{display:flex;align-items:center;justify-content:space-between;margin:18px 0 9px}.hd h3{font-size:1.02rem}
.bento{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.bt{border-radius:24px;padding:12px;background:var(--card);border:1px solid var(--line);display:flex;flex-direction:column;gap:5px;min-height:122px;position:relative;text-decoration:none;color:inherit;box-shadow:0 12px 26px -18px rgba(0,0,0,.4);overflow:hidden}
.bt.big{grid-row:span 2;background:var(--grad);color:var(--on);border:0;justify-content:flex-end}
.bt.big:after{content:"";position:absolute;width:190px;height:190px;left:-70px;top:-60px;border-radius:50%;background:rgba(255,255,255,.16)}
.ci{width:44px;height:44px;border-radius:15px;background:#fff;display:grid;place-items:center;color:var(--t);box-shadow:0 6px 14px -8px rgba(0,0,0,.4)}
.big .ci{background:rgba(0,0,0,.14);color:var(--on);margin-bottom:auto;position:relative;z-index:1;box-shadow:none}
.bt b{font-size:.9rem}.bt small{color:var(--sub);font-size:.68rem;font-weight:500;line-height:1.5}.big small{color:rgba(255,255,255,.9)}
.badge{position:absolute;top:14px;left:14px;background:#FFE9E7;color:#D93025;font-size:.65rem;font-weight:800;padding:3px 10px;border-radius:20px}
.chips{display:flex;gap:5px;flex-wrap:wrap;margin-top:2px}.chips u{text-decoration:none;font-size:.64rem;font-weight:700;padding:2px 9px;border-radius:12px;background:#fff;border:1px solid var(--line);color:var(--sub)}
nav{position:fixed;left:50%;transform:translateX(-50%);bottom:calc(12px + env(safe-area-inset-bottom,0px));width:min(calc(100% - 28px),492px);z-index:30;display:flex;align-items:center;justify-content:space-around;padding:5px 4px;border-radius:26px;background:rgba(255,255,255,.97);border:1px solid var(--line);box-shadow:0 18px 40px -12px rgba(0,0,0,.4)}
nav a{display:grid;justify-items:center;gap:1px;font-size:.62rem;font-weight:700;color:var(--sub);padding:5px 10px;border-radius:18px;text-decoration:none}
nav a.on{color:var(--t);background:#F6FADB}
nav .mid{width:48px;height:48px;border-radius:18px;margin-top:-24px;border:4px solid #fff;background:var(--grad);color:var(--on);display:grid;place-items:center;box-shadow:0 14px 24px -8px rgba(255,212,0,.7)}
.sx{padding:0 14px;margin-top:20px}#rail{margin-top:0}.hd2{display:flex;align-items:center;justify-content:space-between;margin-bottom:10px}.hd2 h3{font-size:1.02rem}.hd2 a{font-size:.76rem;font-weight:700;color:var(--t);text-decoration:none}
.adl{border:0;background:var(--grad);color:var(--on);font:800 .74rem Cairo,sans-serif;padding:6px 14px;border-radius:14px}
.ads,.cats{display:flex;gap:12px;overflow-x:auto;scroll-snap-type:x mandatory;scrollbar-width:none;margin:0 -14px;padding:0 14px 6px}.ads::-webkit-scrollbar,.cats::-webkit-scrollbar{display:none}
.adc{flex:0 0 80%;scroll-snap-align:center;border-radius:24px;background:var(--card);border:1px solid var(--line);overflow:hidden;display:flex;flex-direction:column;box-shadow:0 14px 28px -20px rgba(0,0,0,.5)}
.adc .am{height:128px;display:grid;place-items:center;background:linear-gradient(135deg,#F6FADB,#FFF8CC);position:relative;overflow:hidden}.adc .am svg{height:112px;width:auto}.adc .am img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover}
.adb{position:absolute;top:10px;right:10px;background:#fff;color:var(--t);font-size:.62rem;font-weight:800;padding:2px 9px;border-radius:20px;border:1px solid var(--line);z-index:1}
.ex{position:absolute;top:10px;left:10px;background:rgba(0,0,0,.6);color:#fff;font-style:normal;font-size:.6rem;font-weight:700;padding:2px 8px;border-radius:20px;z-index:1}
.adt{padding:12px 13px 13px}.ast{display:flex;align-items:center;gap:8px;font-size:.72rem;font-weight:700;color:var(--sub)}.ast i{width:24px;height:24px;border-radius:8px;background:var(--grad);color:var(--on);display:grid;place-items:center;font-style:normal;font-size:.72rem}
.adt h4{font-size:.95rem;margin:8px 0 2px}.adt p{font-size:.74rem;color:var(--sub);line-height:1.5}
.acts{display:flex;gap:8px;margin-top:10px}.acts button{flex:1;height:38px;border-radius:12px;border:0;background:var(--grad);color:var(--on);font:800 .8rem Cairo,sans-serif}.acts .wa{flex:0 0 42px;background:#25D366}
.adn{flex:0 0 80%;scroll-snap-align:center;border-radius:24px;border:2px dashed var(--t);display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;padding:20px;text-align:center;min-height:250px;cursor:pointer}
.adn .pl{width:52px;height:52px;border-radius:18px;background:var(--grad);color:var(--on);display:grid;place-items:center;font-size:1.8rem}.adn b{font-size:1rem}.adn small{color:var(--sub);font-size:.74rem;line-height:1.6}
.adn .go{margin-top:4px;background:var(--grad);color:var(--on);font-weight:800;font-size:.8rem;padding:8px 20px;border-radius:13px}
.cat{flex:0 0 112px;scroll-snap-align:start;text-decoration:none;color:var(--ink);text-align:center;font-weight:800;font-size:.76rem}
.cat div{height:112px;border-radius:24px;background:linear-gradient(145deg,#F2FBF8,#E3F4F8);border:1px solid var(--line);display:grid;place-items:center;margin-bottom:7px;transition:transform .2s}.cat svg{width:92px;height:92px}.cat:hover div{transform:translateY(-3px)}
html.dk .adc .am,html.dk .cat div{background:linear-gradient(135deg,#1A1A12,#14140C)}html.dk .adb{background:#1E1E1E}
.fl{display:block;font-size:.78rem;font-weight:800;margin:14px 0 6px}.fi{width:100%;height:46px;border-radius:15px;border:1.5px solid var(--line);background:var(--card);color:var(--ink);padding:0 14px;font:600 .9rem Cairo,sans-serif;outline:0}.fi:focus{border-color:var(--t)}.fi.err{border-color:#E5484D}
.cs{display:flex;flex-wrap:wrap;gap:8px}.cs button{border:1.5px solid var(--line);background:var(--card);color:var(--ink);border-radius:14px;padding:8px 14px;font:700 .8rem Cairo,sans-serif}.cs button.on{background:var(--grad);color:var(--on);border-color:transparent}
.up{display:flex;align-items:center;justify-content:center;gap:8px;height:46px;margin-top:16px;border-radius:15px;border:1.5px dashed var(--t);color:var(--t);font-weight:800;font-size:.85rem;cursor:pointer}
.pvh{margin:22px 0 10px}.pvc .adc{flex:auto}.sb{width:100%;height:50px;margin-top:18px;border:0;border-radius:17px;background:var(--grad);color:var(--on);font:800 .95rem Cairo,sans-serif;box-shadow:0 12px 22px -10px rgba(255,212,0,.7)}
.done{display:none;text-align:center;padding-top:50px}.done.on{display:block}.pl2{width:72px;height:72px;border-radius:50%;background:var(--grad);color:var(--on);display:grid;place-items:center;font-size:2rem;margin:0 auto 14px}.done p{color:var(--sub);font-size:.85rem;margin:6px 0}
.live{display:flex;align-items:center;gap:6px;background:#111;color:var(--g);font-weight:800;font-size:.66rem;padding:3px 11px;border-radius:20px;letter-spacing:.06em}.live i{width:7px;height:7px;border-radius:50%;background:#FF3B30;animation:bp 1.2s infinite}
.alr{display:grid;grid-template-columns:minmax(0,1fr);gap:14px}.alr>*{min-width:0}
.radar{position:relative;width:min(100%,270px);aspect-ratio:1;margin:0 auto;border-radius:50%;overflow:hidden;border:1px solid #2c2c20;background:repeating-radial-gradient(circle at 50% 50%,transparent 0 16.4%,rgba(200,240,0,.3) 16.6% 17.2%),linear-gradient(rgba(200,240,0,.18),rgba(200,240,0,.18)) 50% 0/1px 100% no-repeat,linear-gradient(rgba(200,240,0,.18),rgba(200,240,0,.18)) 0 50%/100% 1px no-repeat,radial-gradient(circle,#1c1c10 0,#0a0a0a 72%);box-shadow:0 0 40px -10px rgba(200,240,0,.45)}
.sweep{position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 0deg,transparent 0 72%,rgba(200,240,0,.6) 100%);animation:sw 3.4s linear infinite;will-change:transform}
@keyframes sw{to{transform:rotate(360deg)}}@keyframes bp{50%{transform:scale(1.35);opacity:.65}}
.ctr{position:absolute;left:50%;top:50%;width:56px;height:56px;margin:-28px;border-radius:50%;background:var(--grad);color:var(--on);display:grid;place-items:center;box-shadow:0 0 0 8px rgba(200,240,0,.15)}
.blip{position:absolute;width:16px;height:16px;margin:-8px;border:0;border-radius:50%;background:var(--g);box-shadow:0 0 14px var(--g);animation:bp 2s infinite;cursor:pointer}.blip.y{background:var(--y);box-shadow:0 0 14px var(--y);animation-delay:.6s}.blip.r{background:#FF5A52;box-shadow:0 0 14px #FF5A52;animation-delay:1.1s}.blip.on{outline:2px solid #fff;outline-offset:3px}
.alc{display:flex;flex-direction:column;gap:10px}
.tick{overflow:hidden;background:var(--grad);color:var(--on);border-radius:14px;font-weight:800;font-size:.74rem;padding:8px 0;white-space:nowrap}
.tr{display:inline-flex;direction:ltr;animation:mq 26s linear infinite}.tr span{direction:rtl;padding:0 20px;position:relative}.tr span:after{content:"●";position:absolute;right:-5px;font-size:.5rem;top:4px}
@keyframes mq{to{transform:translateX(-50%)}}
.fd{display:flex;flex-direction:column;gap:8px}
.al{display:flex;gap:11px;align-items:center;padding:11px 12px;border-radius:18px;background:var(--card);border:1px solid var(--line);cursor:pointer;transition:.2s}
.al.on{border-color:var(--g);box-shadow:0 0 0 1px var(--g),0 10px 24px -14px var(--g)}
.al i{width:38px;height:38px;border-radius:13px;display:grid;place-items:center;flex:none;font-style:normal;font-weight:800}
.t1{background:var(--g);color:#0B0B0B}.t2{background:var(--y);color:#0B0B0B}.t3{background:#FF5A52;color:#fff}
.al b{font-size:.86rem}.al small{display:block;font-size:.68rem;color:var(--sub);margin-top:1px}.al time{margin-inline-start:auto;font-size:.64rem;color:var(--sub);font-weight:700}
.pf{border-radius:20px;background:var(--card);border:1px solid var(--line);padding:13px}.pf b{font-size:.88rem;display:block;margin-bottom:9px}
.swr{display:flex;align-items:center;justify-content:space-between;margin-top:13px;font-weight:700;font-size:.84rem}
.sw{width:48px;height:28px;border-radius:20px;border:0;background:#444;padding:3px;transition:.25s;position:relative}.sw i{display:block;width:22px;height:22px;border-radius:50%;background:#fff;transition:.25s;position:absolute;right:3px;top:3px}
.sw[aria-checked="true"]{background:var(--grad)}.sw[aria-checked="true"] i{right:23px;background:#0B0B0B}
.toast{position:fixed;left:50%;bottom:calc(96px + env(safe-area-inset-bottom,0px));transform:translate(-50%,20px);background:#111;color:var(--g);border:1px solid #333;border-radius:14px;padding:9px 18px;font-weight:800;font-size:.8rem;opacity:0;pointer-events:none;transition:.3s;z-index:60;white-space:nowrap}.toast.on{opacity:1;transform:translate(-50%,0)}
.pkh{display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;font-size:.76rem;color:var(--sub);font-weight:700}.pka{border:0;background:none;color:var(--t);font:800 .76rem Cairo,sans-serif;white-space:nowrap}
.pks{display:grid;grid-template-columns:repeat(3,1fr);gap:10px}
.pk{position:relative;border-radius:22px;border:1.5px solid var(--line);background:var(--card);padding:12px 4px 10px;text-align:center;color:var(--ink);font:800 .74rem Cairo,sans-serif;cursor:pointer;transition:.2s}
.pk svg{width:62px;height:62px;display:block;margin:0 auto 4px}
.pk .ck{position:absolute;top:7px;left:7px;width:20px;height:20px;border-radius:50%;background:var(--grad);color:#0B0B0B;display:grid;place-items:center;font-size:.7rem;font-weight:800;opacity:0;transform:scale(.5);transition:.2s}
.pk.on{border-color:var(--g);box-shadow:0 0 0 1px var(--g),0 12px 24px -16px var(--g)}.pk.on .ck{opacity:1;transform:none}
.nbtn{width:100%;height:52px;margin-top:14px;border:0;border-radius:18px;background:var(--grad);color:var(--on);font:800 .95rem Cairo,sans-serif;box-shadow:0 12px 22px -10px rgba(255,212,0,.6);transition:.2s}
.nbtn:disabled{background:var(--card);color:var(--sub);box-shadow:none;border:1.5px solid var(--line)}.nbtn.live{background:#111;color:var(--g);border:1.5px solid var(--g);box-shadow:none}
.sq{position:relative;width:min(100%,380px);aspect-ratio:1;margin:0 auto;border-radius:36px;overflow:hidden;background:radial-gradient(circle at 50% 38%,var(--acs),transparent 62%),#0B0B0B;border:1px solid #2c2c20;display:flex;flex-direction:column;align-items:center;padding:16px 14px;touch-action:pan-y;user-select:none;-webkit-user-select:none;--ac:#C8F000;--acs:rgba(200,240,0,.28);color:#fff;transition:background .4s}
.ring{position:absolute;left:50%;top:36%;width:74%;aspect-ratio:1;margin:-37% 0 0 -37%;border:1.5px dashed var(--ac);border-radius:50%;opacity:.35;animation:rot 24s linear infinite}.ring.r2{width:52%;margin:-26% 0 0 -26%;animation-direction:reverse;opacity:.25}
@keyframes rot{to{transform:rotate(360deg)}}@keyframes flt{50%{transform:translateY(-6px)}}@keyframes pop{from{transform:translateX(var(--dx,30px)) scale(.8);opacity:0}to{transform:none;opacity:1}}
.cnt{position:absolute;top:14px;right:16px;font-size:.7rem;font-weight:800;color:#C9C9C0;background:rgba(255,255,255,.08);border-radius:20px;padding:3px 11px;z-index:2}
.bdg{position:absolute;top:14px;left:16px;font-size:.68rem;font-weight:800;background:var(--grad);color:#0B0B0B;border-radius:20px;padding:3px 11px;z-index:2;opacity:0;transform:scale(.7);transition:.25s}.bdg.on{opacity:1;transform:none}
.stg{flex:1;min-height:0;display:grid;place-items:center;width:100%;position:relative;z-index:1}.stg svg{height:100%;max-height:200px;width:auto;filter:drop-shadow(0 18px 18px rgba(0,0,0,.55));animation:flt 3.2s ease-in-out infinite}
.nm{font-weight:800;font-size:1.45rem;z-index:1;margin-top:2px}.sb2{font-size:.7rem;color:#9A9A9A;margin:2px 0 8px;z-index:1;text-align:center}
.pdots{display:flex;gap:6px;margin-bottom:10px;z-index:1}.pdots i{width:7px;height:7px;border-radius:7px;background:#3a3a3a;transition:.3s}.pdots i.on{width:22px;background:var(--ac)}.pdots i.ch{box-shadow:0 0 0 2px #0B0B0B,0 0 0 3.5px var(--ac)}
.go2{width:100%;height:48px;border:0;border-radius:16px;background:var(--grad);color:#0B0B0B;font:800 .92rem Cairo,sans-serif;z-index:1;transition:.2s}.go2.live{background:#111;color:var(--g);border:1.5px solid var(--g)}
.nv{position:absolute;top:34%;width:42px;height:42px;border-radius:50%;border:1px solid #3a3a3a;background:rgba(255,255,255,.06);color:#fff;font-size:1.5rem;line-height:1;z-index:2;cursor:pointer}.nv.pv{right:12px}.nv.nx{left:12px}
.sq2{position:relative;width:min(100%,380px);aspect-ratio:1;margin:0 auto;border-radius:34px;overflow:hidden;background:#0B0B0B;border:1px solid #2c2c20;display:flex;flex-direction:column;padding:16px 14px 12px;color:#fff;isolation:isolate}
.sq2:before{content:"";position:absolute;inset:-20%;z-index:-1;background:repeating-radial-gradient(circle at 50% 46%,transparent 0 11%,rgba(200,240,0,.16) 11.3% 11.8%),radial-gradient(circle at 50% 46%,rgba(200,240,0,.14),transparent 60%)}
.sq2.act:before{background:repeating-radial-gradient(circle at 50% 46%,transparent 0 11%,rgba(255,212,0,.22) 11.3% 11.8%),radial-gradient(circle at 50% 46%,rgba(255,212,0,.18),transparent 60%)}
.s2h{display:flex;align-items:center;gap:9px;margin-bottom:10px}.s2d{width:9px;height:9px;border-radius:50%;background:#555;flex:none}.sq2.act .s2d{background:var(--g);box-shadow:0 0 12px var(--g);animation:bp 1.6s infinite}
.s2t{font-weight:800;font-size:1rem}
.s2g{flex:1;min-height:0;display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:repeat(2,1fr);gap:8px}
.s2c{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:2px;border-radius:22px;border:1px solid #2c2c20;background:rgba(255,255,255,.05);color:#fff;font:800 .7rem Cairo,sans-serif;cursor:pointer;padding:6px 2px;transition:.18s}
.s2c svg{width:68%;max-height:72%;height:auto}.s2c:active{transform:scale(.96)}
.s2k{position:absolute;top:6px;left:6px;width:18px;height:18px;border-radius:50%;background:var(--grad);color:#0B0B0B;display:grid;place-items:center;font-size:.62rem;font-weight:800;opacity:0;transform:scale(.4);transition:.18s}
.s2c.on{background:rgba(200,240,0,.12);border-color:#C8F000;box-shadow:0 0 0 1px #C8F000,0 0 26px -6px #C8F000}.s2c.on .s2k{opacity:1;transform:none}
.s2f{font-size:.68rem;color:#9A9A9A;text-align:center;margin-top:9px}
.pfe{display:flex;flex-wrap:wrap;gap:6px;margin-bottom:10px;min-height:54px;align-content:flex-start}.pfe span{font-size:.7rem;font-weight:700;color:#E8E8DC;background:rgba(255,255,255,.07);border:1px solid #2c2c20;border-radius:20px;padding:4px 11px}.pfe span:before{content:"✓ ";color:var(--g)}
.ppl{flex:1;min-height:0;display:flex;align-items:flex-end;gap:9px;margin-bottom:12px}
.pp{flex:1;height:var(--h);border-radius:20px 20px 12px 12px;border:1px solid #2c2c20;background:rgba(255,255,255,.05);color:#fff;display:flex;flex-direction:column;align-items:center;gap:2px;padding-top:10px;font:800 .78rem Cairo,sans-serif;cursor:pointer;transition:.25s}
.pp b{font:800 italic 1.7rem/1 Cairo,sans-serif;opacity:.9}.pp:active{transform:scale(.97)}
.pp.on{background:var(--grad);color:#0B0B0B;border-color:transparent;box-shadow:0 0 30px -6px var(--g)}
.pk2{z-index:45;background:#0A0A0A;color:#fff;--ink:#F5F5F5;--sub:#9A9A9A;--line:#2A2A2A;--card:#161616}
.pkc{position:relative;max-width:560px;margin:auto;padding:16px 14px 130px;isolation:isolate}
.ovh{position:relative;z-index:3}.p2glow{pointer-events:none;position:absolute;inset:-60px -40px auto;height:340px;z-index:-1;background:radial-gradient(circle at 25% 30%,rgba(200,240,0,.22),transparent 55%),radial-gradient(circle at 80% 20%,rgba(255,212,0,.18),transparent 50%)}
.p2h{font-size:1.5rem;margin:6px 0 16px;line-height:1.3}
.p2g{display:grid;grid-template-columns:1fr 1fr;gap:10px}
.p2t{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:4px;height:136px;border-radius:26px;border:1px solid rgba(255,255,255,.1);background:linear-gradient(145deg,rgba(255,255,255,.08),rgba(255,255,255,.02));color:#fff;font:800 .88rem Cairo,sans-serif;cursor:pointer;transition:.2s;opacity:0}
.pk2.on .p2t{animation:tin .5s cubic-bezier(.2,.8,.2,1) both;animation-delay:calc(var(--i)*60ms)}@keyframes tin{from{opacity:0;transform:translateY(18px) scale(.94)}to{opacity:1;transform:none}}
.p2t svg{width:78px;height:78px}.p2t:active{transform:scale(.96)}
.p2k{position:absolute;top:10px;left:10px;width:22px;height:22px;border-radius:50%;background:var(--grad);color:#0B0B0B;display:grid;place-items:center;font-style:normal;font-size:.72rem;font-weight:800;opacity:0;transform:scale(.4);transition:.2s}
.p2t.on{border-color:var(--g);background:linear-gradient(145deg,rgba(200,240,0,.2),rgba(255,212,0,.06));box-shadow:0 0 0 1px var(--g),0 0 34px -6px var(--g)}.p2t.on .p2k{opacity:1;transform:none}.p2t.on svg{animation:flt 3s ease-in-out infinite}
.p2s{margin-top:18px;display:none}.p2s.show{display:block;animation:tin .4s both}
.p2l{font-weight:800;font-size:.84rem;margin:12px 0 8px}.p2l small{color:#9A9A9A;font-weight:600}.p2r{display:flex;gap:8px;flex-wrap:wrap}
.p2r button{border:1.5px solid #2c2c20;background:rgba(255,255,255,.05);color:#fff;border-radius:14px;padding:8px 14px;font:700 .8rem Cairo,sans-serif;cursor:pointer}.p2r button.on{background:var(--grad);color:#0B0B0B;border-color:transparent}
.p2bar{position:fixed;left:0;right:0;bottom:0;padding:26px 14px calc(14px + env(safe-area-inset-bottom,0px));background:linear-gradient(transparent,#0A0A0A 38%);display:flex;justify-content:center}
.p2go{width:100%;max-width:532px;height:54px;border:0;border-radius:18px;background:var(--grad);color:#0B0B0B;font:800 .98rem Cairo,sans-serif;box-shadow:0 14px 28px -12px rgba(255,212,0,.7);transition:.2s}.p2go:disabled{background:#1c1c1c;color:#777;box-shadow:none}
.cta2{display:block;width:100%;margin-top:6px;padding:0;border:0;background:none;font-family:inherit;cursor:pointer;-webkit-tap-highlight-color:transparent}
.bench{position:relative;display:block;height:300px;border-radius:30px;overflow:hidden;color:#fff;background:repeating-linear-gradient(90deg,rgba(255,255,255,.025) 0 1px,transparent 1px 3px),radial-gradient(circle at 50% 46%,#2b2b22 0,#14140f 55%,#0a0a08 100%);border:1px solid #2c2c20;box-shadow:inset 0 0 50px rgba(0,0,0,.75),0 16px 34px -20px rgba(0,0,0,.8)}
.led{position:absolute;left:50%;top:calc(50% - 8px);width:230px;height:230px;margin:-115px;border-radius:50%;background:radial-gradient(circle,rgba(200,240,0,.3),transparent 66%);animation:pls 3s ease-in-out infinite}@keyframes pls{50%{transform:scale(1.14);opacity:.65}}
.pt{position:absolute;left:50%;top:calc(50% - 8px);width:72px;height:72px;margin:-36px;transform:translate(var(--x),var(--y)) rotate(var(--r));filter:drop-shadow(0 10px 6px rgba(0,0,0,.7))}.pt svg{width:100%;height:100%;display:block}
.bz{position:absolute;left:50%;top:calc(50% - 8px);width:150px;height:150px;margin:-75px;border-radius:50%;display:grid;place-items:center;background:conic-gradient(from 210deg,#f4f6f7,#8f9aa1,#e9edef,#6b757c,#d5dbde,#7e8990,#f4f6f7);box-shadow:0 24px 30px -10px rgba(0,0,0,.85),0 0 0 2px rgba(0,0,0,.55),inset 0 2px 3px rgba(255,255,255,.85)}
.well{display:grid;place-items:center;width:124px;height:124px;border-radius:50%;background:#0c0c0a;box-shadow:inset 0 7px 12px rgba(0,0,0,.95),inset 0 -2px 3px rgba(255,255,255,.18)}
.cap{position:relative;display:flex;flex-direction:column;align-items:center;justify-content:center;width:108px;height:108px;border-radius:50%;color:#0B0B0B;font-weight:800;font-size:.84rem;line-height:1.2;overflow:hidden;background:radial-gradient(circle at 35% 26%,#f6ff86,#C8F000 38%,#FFD400 80%,#cf9f00);box-shadow:0 8px 0 #7d9300,0 14px 18px rgba(0,0,0,.65),inset 0 -6px 10px rgba(0,0,0,.18),inset 0 3px 6px rgba(255,255,255,.7);transform:translateY(-6px);transition:transform .1s,box-shadow .1s}
.cta2:active .cap{transform:translateY(2px);box-shadow:0 2px 0 #7d9300,0 5px 8px rgba(0,0,0,.6),inset 0 -4px 8px rgba(0,0,0,.22),inset 0 3px 6px rgba(255,255,255,.55)}
.cap .ic{width:26px;height:26px;margin-bottom:2px}.spec{position:absolute;top:7px;left:16px;width:48px;height:22px;border-radius:50%;background:linear-gradient(rgba(255,255,255,.85),rgba(255,255,255,0));transform:rotate(-24deg);opacity:.75}
.cta2 .hn{position:absolute;bottom:8px;left:0;right:0;text-align:center;font-size:.72rem;color:#9A9A9A;font-weight:700}
@media(prefers-reduced-motion:reduce){.led{animation:none}}
.dnav{display:none}
@media(min-width:900px){
body{padding-bottom:40px}.app{max-width:1240px}nav{display:none}
.top{justify-content:space-between;padding:12px 40px;gap:24px}.top .lg{min-width:76px;height:42px;font-size:22px}

.dnav{display:flex;gap:6px}.dnav a{color:var(--on);text-decoration:none;font-weight:700;font-size:.9rem;padding:8px 20px;border-radius:14px;opacity:.92}.dnav a:hover{background:rgba(0,0,0,.1)}.dnav a.on{background:rgba(0,0,0,.16);opacity:1}
.tg{position:static;width:40px;height:40px;border-radius:13px}
.rail{padding:0 40px;display:grid;grid-template-columns:1.25fr 1fr 1fr;gap:16px;overflow:visible;margin-top:28px}
.promo{flex:auto;min-height:260px;padding:26px}.promo h2{font-size:1.5rem}.promo p{font-size:.9rem}.wel h1{font-size:2.3rem}.bigl{width:96px;height:96px;font-size:44px}.dots{display:none}
.sk{max-width:880px;margin:0 auto;padding:22px 40px 10px}.search{margin:0}
.qa{justify-content:center;gap:34px;padding:22px 40px 4px}.qa a{flex:0 0 84px;font-size:.82rem}.qa span{width:68px;height:68px;border-radius:24px}
.pad{padding:0 40px}.hd{margin:36px 0 14px}.hd h3{font-size:1.35rem}
.v3d{height:560px;border-radius:30px}.v3r{max-width:780px;margin:12px auto 0}
.bento{grid-template-columns:repeat(4,1fr);gap:16px}.bt{min-height:190px;padding:16px;border-radius:26px}.bt.big{grid-column:span 2;grid-row:span 2}
.art{height:110px}.art svg{height:84px}.big .art svg{height:150px}.bt b{font-size:1.05rem}.bt small{font-size:.78rem}
.ovc{max-width:780px}.p2g{grid-template-columns:repeat(3,1fr);gap:14px}.p2t{height:190px;font-size:1rem}.p2t svg{width:110px;height:110px}.pkc{max-width:900px}.p2h{font-size:2rem}.cta2{max-width:560px;margin:8px auto 0}.sq2{width:min(100%,460px)}.s2t{font-size:1.15rem}.s2c{font-size:.82rem}.sq{width:min(100%,440px)}.stg svg{max-height:240px}.nm{font-size:1.7rem}.pks{grid-template-columns:repeat(6,1fr);gap:14px}.pk svg{width:92px;height:92px}.pk{font-size:.84rem;padding:16px 6px 12px}.nbtn{max-width:420px;display:block;margin:16px auto 0}.alr{grid-template-columns:340px minmax(0,1fr);align-items:center;gap:32px}.radar{width:340px}.toast{bottom:30px}.sx{padding:0 40px;margin-top:34px}.hd2 h3{font-size:1.3rem}.ads,.cats{display:grid;overflow:visible;margin:0;padding:0}.ads{grid-template-columns:repeat(3,1fr)}.cats{grid-template-columns:repeat(6,1fr)}.adc,.adn,.cat{flex:auto}.cat div{height:150px}.cat svg{width:120px;height:120px}.adc .am{height:150px}.adc .am svg{height:130px}
.ovc .pvc{max-width:420px}.opts{grid-template-columns:repeat(auto-fill,minmax(130px,1fr))}
}
body{overflow-x:hidden}.hero{position:relative;isolation:isolate;padding-bottom:16px}
.hero:before{content:"";position:absolute;inset:0 calc(50% - 50vw);background:var(--grad);z-index:-1;border-radius:0 0 30px 30px}
.hero .hd2 h3{color:var(--on)}.hero .adl{background:#111;color:var(--g)}
.hero .dots{margin-top:10px}.hero .dots i{background:rgba(0,0,0,.3)}.hero .dots i.on{background:#111}
.hero .adn{border-color:rgba(0,0,0,.55);color:var(--on)}.hero .adn small{color:rgba(0,0,0,.75)}.hero .adn .pl,.hero .adn .go{background:#111;color:var(--g)}
.hero .ads{padding-bottom:2px}
.top+.sx{margin-top:6px}
</style>
</head>
<body>
<svg width="0" height="0" style="position:absolute"><defs><radialGradient id="sh"><stop offset="0" stop-color="#111111" stop-opacity=".35"/><stop offset="1" stop-color="#111111" stop-opacity="0"/></radialGradient>
<linearGradient id="gm" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f3f6f8"/><stop offset=".45" stop-color="#aeb8bf"/><stop offset=".7" stop-color="#e4e9ec"/><stop offset="1" stop-color="#8a959c"/></linearGradient>
<linearGradient id="gt" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#C8F000"/><stop offset="1" stop-color="#FFD400"/></linearGradient>
<linearGradient id="gb" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#f9fbfc"/><stop offset="1" stop-color="#c9d1d6"/></linearGradient>
<linearGradient id="gp" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#4d5f00"/><stop offset="1" stop-color="#232b00"/></linearGradient>
<linearGradient id="gd" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#3a4d54"/><stop offset="1" stop-color="#0b1316"/></linearGradient>
<radialGradient id="gl" cx=".35" cy=".3" r=".8"><stop offset="0" stop-color="#5b86ad"/><stop offset=".6" stop-color="#0a1118"/></radialGradient><symbol id="a-screen" viewBox="0 0 120 120"><ellipse cx="60" cy="110" rx="34" ry="5" fill="url(#sh)"/><rect x="30" y="8" width="60" height="98" rx="12" fill="url(#gm)"/><rect x="33.500" y="11.500" width="53" height="91" rx="9" fill="#05080a"/><rect x="35.500" y="13.500" width="49" height="87" rx="7.500" fill="url(#gt)"/><path d="M40 13.500H68L44 100.500h-8.500z" fill="#fff" opacity=".2"/><rect x="52" y="17" width="16" height="4.500" rx="2.250" fill="#05080a"/><rect x="41" y="34" width="38" height="16" rx="6" fill="#fff" opacity=".28"/><g fill="#fff" opacity=".35"><rect x="41" y="58" width="16" height="16" rx="5"/><rect x="63" y="58" width="16" height="16" rx="5"/><rect x="41" y="80" width="16" height="12" rx="5"/><rect x="63" y="80" width="16" height="12" rx="5"/></g></symbol><symbol id="a-battery" viewBox="0 0 120 120"><ellipse cx="60" cy="110" rx="34" ry="5" fill="url(#sh)"/><rect x="28" y="14" width="64" height="92" rx="10" fill="url(#gb)" stroke="#a9b4ba" stroke-width="1.500"/><rect x="49" y="8" width="22" height="9" rx="3" fill="url(#gm)"/><rect x="35" y="24" width="50" height="56" rx="7" fill="url(#gt)"/><path d="M63 30 46 58h12l-4 18 20-30H62z" fill="#fff"/><rect x="35" y="88" width="34" height="3.500" rx="1.750" fill="#8f9ba2"/><rect x="35" y="95" width="22" height="3.500" rx="1.750" fill="#b4bdc3"/><path d="M33 18h6L31 104h-3z" fill="#fff" opacity=".5"/></symbol><symbol id="a-board" viewBox="0 0 120 120"><ellipse cx="60" cy="110" rx="34" ry="5" fill="url(#sh)"/><rect x="20" y="10" width="80" height="96" rx="13" fill="url(#gp)" stroke="#1a2000" stroke-width="1.500"/><g stroke="#C8F000" stroke-width="1.500" fill="none" opacity=".5" stroke-linecap="round"><path d="M32 28h24M32 36h16M72 22v22M90 34H72M32 98h30M80 70v24"/></g><rect x="32" y="46" width="30" height="30" rx="4" fill="url(#gm)"/><rect x="38" y="52" width="18" height="18" rx="2.500" fill="#111111" opacity=".55"/><rect x="68" y="50" width="22" height="14" rx="3" fill="url(#gm)"/><rect x="68" y="70" width="22" height="24" rx="3" fill="#111111"/><rect x="72" y="74" width="14" height="16" rx="2" fill="url(#gt)"/><rect x="30" y="84" width="30" height="9" rx="2" fill="#f2c14e"/><g fill="#cfd8dc"><circle cx="28" cy="18" r="3"/><circle cx="92" cy="18" r="3"/><circle cx="28" cy="98" r="3"/><circle cx="92" cy="98" r="3"/></g></symbol><symbol id="a-cam" viewBox="0 0 120 120"><ellipse cx="60" cy="110" rx="34" ry="5" fill="url(#sh)"/><rect x="18" y="14" width="84" height="84" rx="24" fill="url(#gd)" stroke="#7d8a91" stroke-width="1.500"/><circle cx="45" cy="42" r="15" fill="#1b2227" stroke="#8a979e" stroke-width="2"/><circle cx="45" cy="42" r="10.500" fill="url(#gl)"/><circle cx="41" cy="38" r="3" fill="#fff" opacity=".75"/><circle cx="45" cy="72" r="15" fill="#1b2227" stroke="#8a979e" stroke-width="2"/><circle cx="45" cy="72" r="10.500" fill="url(#gl)"/><circle cx="41" cy="68" r="3" fill="#fff" opacity=".75"/><circle cx="76" cy="57" r="15" fill="#1b2227" stroke="#8a979e" stroke-width="2"/><circle cx="76" cy="57" r="10.500" fill="url(#gl)"/><circle cx="72" cy="53" r="3" fill="#fff" opacity=".75"/><circle cx="84" cy="28" r="7" fill="#ffe9a8" opacity=".25"/><circle cx="84" cy="28" r="4" fill="#ffe9a8"/></symbol><symbol id="a-port" viewBox="0 0 120 120"><ellipse cx="60" cy="100" rx="46" ry="5" fill="url(#sh)"/><rect x="10" y="36" width="100" height="46" rx="12" fill="url(#gp)" stroke="#1a2000" stroke-width="1.500"/><rect x="38" y="46" width="44" height="26" rx="13" fill="url(#gm)"/><rect x="44" y="53" width="32" height="12" rx="6" fill="#0b1316"/><rect x="50" y="57" width="20" height="4" rx="2" fill="#f2c14e"/><g fill="#111111"><circle cx="22" cy="50" r="2.500"/><circle cx="22" cy="60" r="2.500"/><circle cx="22" cy="70" r="2.500"/></g><g fill="#f2c14e"><rect x="92" y="46" width="10" height="5" rx="1.500"/><rect x="92" y="56" width="10" height="5" rx="1.500"/><rect x="92" y="66" width="10" height="5" rx="1.500"/></g></symbol><symbol id="a-back" viewBox="0 0 120 120"><ellipse cx="60" cy="110" rx="34" ry="5" fill="url(#sh)"/><rect x="30" y="8" width="60" height="98" rx="12" fill="url(#gd)" stroke="#8a959c" stroke-width="1.500"/><rect x="36" y="14" width="26" height="34" rx="8" fill="#0b1316" stroke="#5a656b"/><circle cx="45" cy="24" r="5" fill="url(#gl)" stroke="#7d8a91"/><circle cx="45" cy="38" r="5" fill="url(#gl)" stroke="#7d8a91"/><circle cx="55" cy="31" r="5" fill="url(#gl)" stroke="#7d8a91"/><path d="M34 10H62L40 104h-8z" fill="#fff" opacity=".1"/><text x="60" y="84" text-anchor="middle" font-family="Cairo,sans-serif" font-weight="800" font-style="italic" font-size="16" fill="#fff" opacity=".28">3S</text></symbol>
<symbol id="cart" viewBox="0 0 24 24"><path d="M3 4h2l2.2 10.2a2 2 0 0 0 2 1.6h7.6a2 2 0 0 0 2-1.5L20 8H6.2"/><circle cx="10" cy="20" r="1.3"/><circle cx="17" cy="20" r="1.3"/></symbol>
<symbol id="cmp" viewBox="0 0 24 24"><path d="M6 8h12l-3-3M18 16H6l3 3"/></symbol>
<symbol id="wrn" viewBox="0 0 24 24"><path d="M12 3 2.500 20h19z"/><path d="M12 10v5M12 18v.1"/></symbol>
<symbol id="pin" viewBox="0 0 24 24"><path d="M12 21s7-6.200 7-11.500A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/></symbol>
<symbol id="shp" viewBox="0 0 24 24"><path d="m4 9 1.500-5h13L20 9M4 9v11h16V9M4 9h16M10 20v-6h4v6"/></symbol>
<symbol id="hom" viewBox="0 0 24 24"><path d="M3 11 12 3l9 8v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/></symbol>
<symbol id="grd" viewBox="0 0 24 24"><rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/></symbol>
<symbol id="usr" viewBox="0 0 24 24"><circle cx="12" cy="8" r="4"/><path d="M4 21c1-4.500 4-6 8-6s7 1.500 8 6"/></symbol>
<symbol id="srch" viewBox="0 0 24 24"><circle cx="11" cy="11" r="6.500"/><path d="m16 16 4.500 4.500"/></symbol>
<symbol id="bel" viewBox="0 0 24 24"><path d="M6 16v-5a6 6 0 0 1 12 0v5l1.500 2h-15zM10 21h4"/></symbol>
<symbol id="mc" viewBox="0 0 24 24"><rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/></symbol>
<symbol id="mn" viewBox="0 0 24 24"><path d="M20 14.500A8 8 0 0 1 9.500 4 8 8 0 1 0 20 14.500z"/></symbol><symbol id="sn" viewBox="0 0 24 24"><circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.500 1.500M17.500 17.500 19 19M5 19l1.500-1.500M17.500 6.500 19 5"/></symbol></defs></svg>
<div class="app">
<div class="hero"><div class="top"><div class="lg"><span class="mk"><b>3</b><u>S</u></span></div><div class="dnav"><a href="#" class="on">الرئيسية</a><a href="#">القطع</a><a href="#" id="dc">التوافقات</a><a href="#">حسابي</a></div><button class="tg" id="tg" aria-label="الوضع المظلم"><svg class="ic mn"><use href="#mn"/></svg><svg class="ic sn"><use href="#sn"/></svg></button></div>
<section class="sx"><div class="hd2"><h3>إعلانات التجار</h3><button class="adl" id="openAd">+ أعلن هنا</button></div>
<div class="ads" id="rail"><div class="adc"><div class="am"><svg viewBox="0 0 120 120"><use href="#a-screen"/></svg><span class="adb">إعلان</span><i class="ex">مثال</i></div><div class="adt"><div class="ast"><i>ا</i>اسم المتجر</div><h4>شاشات أصلية بضمان</h4><p>مساحة لعرض التاجر: وصف قصير للعرض.</p><div class="acts"><button>اطلب الآن</button><button class="wa" aria-label="واتساب">💬</button></div></div></div><div class="adc"><div class="am"><svg viewBox="0 0 120 120"><use href="#a-battery"/></svg><span class="adb">إعلان</span><i class="ex">مثال</i></div><div class="adt"><div class="ast"><i>ا</i>اسم المتجر</div><h4>بطاريات بجودة عالية</h4><p>مساحة لعرض التاجر: وصف قصير للعرض.</p><div class="acts"><button>اطلب الآن</button><button class="wa" aria-label="واتساب">💬</button></div></div></div><div class="adn" id="adNew"><span class="pl">+</span><b>أعلن هنا</b><small>اعرض قطعك قدام الفنيين وأصحاب المحلات</small><span class="go">ابدأ إعلانك</span></div></div></section>
<div class="dots" id="dots"><i class="on"></i><i></i><i></i></div></div>
<div class="sk"><div class="search"><label class="sbox"><svg class="ic"><use href="#srch"/></svg><input placeholder="ابحث عن قطعة أو موديل"></label><button class="mic" aria-label="بحث صوتي"><svg class="ic"><use href="#mc"/></svg></button></div></div>
<div class="qa"><a href="#"><span><svg class="ic"><use href="#cart"/></svg></span>شراء</a><a href="#"><span><svg class="ic"><use href="#cmp"/></svg></span>التوافقات</a><a href="#"><span><svg class="ic"><use href="#wrn"/></svg></span>الصيانة</a><a href="#"><span><svg class="ic"><use href="#pin"/></svg></span>المتاجر</a><a href="#"><span><svg class="ic"><use href="#shp"/></svg></span>متجرك</a></div>
<div class="pad">
<div class="hd"><h3>افحص هاتفك</h3><span class="mdl">Galaxy S24 Ultra</span></div>
<div class="v3d" id="v3d"><canvas id="pc"></canvas><div class="zm"><button id="zi" aria-label="تكبير">+</button><button id="zo" aria-label="تصغير">−</button></div><div class="ld" id="ld">جاري تحميل المجسم…</div><div id="lab"></div></div>
<div class="v3r"><button class="main" id="bz">فك سينمائي</button><button id="bx">فكّ الكل</button><button id="bs">فك جانبي</button><button id="ba">ركّب</button><button id="br" hidden>رجّع القطعة</button><button id="bf">اقلب الجهاز</button><button id="bl" aria-pressed="false">المسميات</button><button id="bc" aria-pressed="false">القطع</button></div>
<div id="chips" hidden></div>
<button class="cta2" id="cta2" aria-label="اختار قطع الغيار"><span class="bench"><span class="led"></span><span class="pt" style="--x:-122px;--y:-84px;--r:-14deg"><svg viewBox="0 0 120 120"><use href="#a-screen"/></svg></span><span class="pt" style="--x:122px;--y:-84px;--r:12deg"><svg viewBox="0 0 120 120"><use href="#a-battery"/></svg></span><span class="pt" style="--x:-142px;--y:22px;--r:7deg"><svg viewBox="0 0 120 120"><use href="#a-board"/></svg></span><span class="pt" style="--x:142px;--y:22px;--r:-9deg"><svg viewBox="0 0 120 120"><use href="#a-cam"/></svg></span><span class="pt" style="--x:-92px;--y:98px;--r:-6deg"><svg viewBox="0 0 120 120"><use href="#a-port"/></svg></span><span class="pt" style="--x:96px;--y:98px;--r:10deg"><svg viewBox="0 0 120 120"><use href="#a-back"/></svg></span><span class="bz"><span class="well"><span class="cap"><svg class="ic"><use href="#grd"/></svg><b>اختار</b><b>قطع الغيار</b><span class="spec"></span></span></span></span><span class="hn">اضغط عشان تختار قطعتك</span></span></button>
<div class="toast" id="toast"></div></div></div>
<div class="ov" id="ov"><div class="ovh"><button id="ovb" aria-label="رجوع">›</button><b>التوافقات</b><span></span></div><div class="ovc"><div class="steps" id="steps"><i>1 الماركة</i><i>2 الموديل</i><i>3 القطعة</i></div><h4 id="q"></h4><div class="opts" id="opts"></div><div class="res" id="res"><b id="rt"></b><p>اختار "عرض القطع المتوافقة" وهتظهرلك القطع اللي بتركب على الموديل ده.</p><button>عرض القطع المتوافقة</button><button class="gh" id="rs">ابدأ من جديد</button></div></div></div>
<div class="ov" id="ova"><div class="ovh"><button id="avb" aria-label="رجوع">›</button><b>إعلان جديد</b><span></span></div><div class="ovc"><div id="aform"><h4>جهّز إعلانك</h4>
<label class="fl">اسم المتجر</label><input class="fi" id="f-name" placeholder="اسم متجرك">
<label class="fl">عنوان الإعلان</label><input class="fi" id="f-head" placeholder="مثال: شاشات أصلية بضمان">
<label class="fl">وصف قصير</label><input class="fi" id="f-sub" placeholder="سطر واحد يوضح العرض">
<label class="fl">رقم الواتساب</label><input class="fi" id="f-wa" type="tel" dir="ltr" placeholder="01xxxxxxxxx">
<label class="fl">القسم</label><div class="cs" id="f-cat"><button data-a="screen" class="on">الشاشات</button><button data-a="battery">البطاريات</button><button data-a="board">البوردات</button><button data-a="cam">الكاميرات</button><button data-a="port">منافذ الشحن</button><button data-a="back">الأغطية الخلفية</button></div>
<label class="fl">مكان الظهور</label><div class="cs" id="f-pl"><button class="on">الواجهة الرئيسية</button><button>داخل القسم</button><button>الاتنين</button></div>
<label class="fl">مدة الإعلان</label><div class="cs" id="f-du"><button class="on">3 أيام</button><button>أسبوع</button><button>شهر</button></div>
<label class="up" for="f-img">📷 ارفع صورة الإعلان</label><input type="file" id="f-img" accept="image/*" hidden>
<h4 class="pvh">معاينة إعلانك</h4><div class="pvc"><div class="adc"><div class="am"><svg viewBox="0 0 120 120" id="pv-svg"><use id="pv-use" href="#a-screen"/></svg><img id="pv-img" alt="" hidden><span class="adb">إعلان</span></div><div class="adt"><div class="ast"><i id="pv-ini">م</i><span id="pv-name">اسم متجرك</span></div><h4 id="pv-head">عنوان إعلانك</h4><p id="pv-sub">وصف قصير يظهر هنا</p><div class="acts"><button>اطلب الآن</button><button class="wa" aria-label="واتساب">💬</button></div></div></div></div>
<button class="sb" id="f-go">أرسل الإعلان للمراجعة</button></div>
<div class="done" id="adone"><div class="pl2">✓</div><h4>اكتمل تجهيز إعلانك</h4><p>ده شكل إعلانك في الواجهة. هيظهر بعد المراجعة.</p><button class="sb" id="f-again">إعلان تاني</button></div></div></div>
<div class="ov pk2" id="pk2"><div class="ovh"><button id="p2x" aria-label="رجوع">›</button><b>اختار قطع الغيار</b><span></span></div>
<div class="pkc"><div class="p2glow"></div><h4 class="p2h">إيه القطعة اللي محتاجها؟</h4><div class="p2g" id="p2g"><button class="p2t" style="--i:0"><svg viewBox="0 0 120 120"><use href="#a-screen"/></svg><span>الشاشات</span><i class="p2k">✓</i></button><button class="p2t" style="--i:1"><svg viewBox="0 0 120 120"><use href="#a-battery"/></svg><span>البطاريات</span><i class="p2k">✓</i></button><button class="p2t" style="--i:2"><svg viewBox="0 0 120 120"><use href="#a-board"/></svg><span>البوردات</span><i class="p2k">✓</i></button><button class="p2t" style="--i:3"><svg viewBox="0 0 120 120"><use href="#a-cam"/></svg><span>الكاميرات</span><i class="p2k">✓</i></button><button class="p2t" style="--i:4"><svg viewBox="0 0 120 120"><use href="#a-port"/></svg><span>منافذ الشحن</span><i class="p2k">✓</i></button><button class="p2t" style="--i:5"><svg viewBox="0 0 120 120"><use href="#a-back"/></svg><span>الأغطية الخلفية</span><i class="p2k">✓</i></button></div>
<div class="p2s" id="p2s"><div class="p2l">الماركة <small>(اختياري)</small></div><div class="p2r" id="p2br"></div><div class="p2l" id="p2l2">الموديل <small>(اختياري)</small></div><div class="p2r" id="p2md"></div></div></div>
<div class="p2bar"><button class="p2go" id="p2go" disabled>اختار القطعة</button></div></div>
<nav><a class="on" href="#"><svg class="ic"><use href="#hom"/></svg>الرئيسية</a><a href="#"><svg class="ic"><use href="#grd"/></svg>القطع</a><button class="mid" aria-label="بحث"><svg class="ic"><use href="#srch"/></svg></button><a href="#"><svg class="ic"><use href="#cmp"/></svg>التوافقات</a><a href="#"><svg class="ic"><use href="#usr"/></svg>حسابي</a></nav>
<script>
addEventListener('scroll',function(){document.documentElement.classList.toggle('sc',scrollY>40)});
var D={'Apple':['iPhone 11','iPhone 12','iPhone 13','iPhone 14','iPhone 15'],'Samsung':['Galaxy A14','Galaxy A54','Galaxy S23','Galaxy S24'],'Xiaomi':['Redmi Note 12','Redmi 12','Poco X5'],'Oppo':['A57','Reno 8'],'Realme':['C55','11 Pro'],'Infinix':['Hot 30','Note 30'],'Vivo':['Y22','V27']},PT=['الشاشة','البطارية','الكاميرا الخلفية','كاميرا السيلفي','منفذ الشحن','الغطاء الخلفي'],ov=document.getElementById('ov'),st=0,br='',md='',pt='';
var QT=['اختار ماركة الهاتف','اختار الموديل','اختار القطعة المطلوبة'];
function rn(){var o=document.getElementById('opts'),L=st===0?Object.keys(D):st===1?D[br]:PT;
document.querySelectorAll('#steps i').forEach(function(e,k){e.className=k===st?'on':k<st?'ok':''});
document.getElementById('q').textContent=QT[Math.min(st,2)];o.innerHTML='';
var res=document.getElementById('res');res.classList.toggle('on',st===3);if(st===3){o.style.display='none';document.getElementById('q').textContent='تمام، ده اختيارك';document.getElementById('rt').textContent=br+' '+md+' · '+pt;return}
o.style.display='';L.forEach(function(x){var b=document.createElement('button');b.textContent=x;b.onclick=function(){if(st===0){br=x}else if(st===1){md=x}else{pt=x}st++;rn()};o.appendChild(b)})}
function openC(e){if(e)e.preventDefault();st=0;rn();ov.classList.add('on');ov.scrollTop=0;setNav(3)}
function setNav(i){document.querySelectorAll('nav a').forEach(function(a,k){a.classList.toggle('on',k===i-1)})}
document.getElementById('ovb').onclick=function(){if(st>0&&st<4){st--;rn()}else{ov.classList.remove('on');setNav(1)}};
document.getElementById('rs').onclick=function(){st=0;rn()};
document.querySelectorAll('#steps i').forEach(function(e,k){e.onclick=function(){if(k<st){st=k;rn()}}});
['.qa a:nth-child(2)','.bento .bt:nth-child(2)','nav a:nth-of-type(3)','.p2 .cta'].forEach(function(q){var e=document.querySelector(q);if(e)e.addEventListener('click',openC)});
(function(){var d=document.getElementById('dc');if(d)d.addEventListener('click',openC);document.querySelectorAll('.dnav a').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();if(a!==d){ov.classList.remove('on');ova.classList.remove('on')}})})})();
document.querySelector('nav a:nth-of-type(1)').addEventListener('click',function(){ov.classList.remove('on')});
ov.addEventListener('transitionend',function(){});
var root=document.documentElement;try{if(localStorage.getItem('dk')==='0')root.classList.remove('dk')}catch(e){}
document.getElementById('tg').onclick=function(){var d=!root.classList.contains('dk');root.classList.toggle('dk',d);try{localStorage.setItem('dk',d?'1':'0')}catch(e){}};
var ova=document.getElementById('ova'),pvU=document.getElementById('pv-use');
function openA(e){if(e)e.preventDefault();ova.classList.add('on');ova.scrollTop=0;document.getElementById('aform').style.display='';document.getElementById('adone').classList.remove('on')}
['openAd','adNew'].forEach(function(i){document.getElementById(i).addEventListener('click',openA)});
document.getElementById('avb').onclick=function(){ova.classList.remove('on')};
[['f-name','pv-name'],['f-head','pv-head'],['f-sub','pv-sub']].forEach(function(a){var i=document.getElementById(a[0]),o=document.getElementById(a[1]),d=o.textContent;i.addEventListener('input',function(){i.classList.remove('err');o.textContent=i.value.trim()||d;if(a[0]==='f-name')document.getElementById('pv-ini').textContent=(i.value.trim()[0]||'م')})});
document.querySelectorAll('.cs').forEach(function(g){g.querySelectorAll('button').forEach(function(b){b.onclick=function(){g.querySelectorAll('button').forEach(function(x){x.classList.toggle('on',x===b)});if(g.id==='f-cat')pvU.setAttribute('href','#a-'+b.dataset.a)}})});
document.getElementById('f-img').addEventListener('change',function(e){var f=e.target.files[0];if(!f)return;var r=new FileReader();r.onload=function(){var m=document.getElementById('pv-img');m.src=r.result;m.hidden=false;document.getElementById('pv-svg').style.display='none'};r.readAsDataURL(f)});
document.getElementById('f-go').onclick=function(){var n=document.getElementById('f-name'),h=document.getElementById('f-head'),bad=0;[n,h].forEach(function(x){if(!x.value.trim()){x.classList.add('err');bad=1}});if(bad){(n.value.trim()?h:n).focus();return}document.getElementById('aform').style.display='none';document.getElementById('adone').classList.add('on');ova.scrollTop=0};
document.getElementById('f-again').onclick=openA;
var tt,tst=document.getElementById('toast');
function toast(m){tst.textContent=m;tst.classList.add('on');clearTimeout(tt);tt=setTimeout(function(){tst.classList.remove('on')},2400)}
var pk2=document.getElementById('pk2'),p2t=document.querySelectorAll('.p2t'),sP=-1,sB='',sM='',PN=['الشاشات','البطاريات','البوردات','الكاميرات','منافذ الشحن','الأغطية الخلفية'];
function chips(el,list,cur,fn){el.innerHTML='';list.forEach(function(x){var b=document.createElement('button');b.textContent=x;b.className=x===cur?'on':'';b.onclick=function(){fn(x===cur?'':x)};el.appendChild(b)})}
function p2r(){p2t.forEach(function(t,k){t.classList.toggle('on',k===sP)});var go=document.getElementById('p2go'),sh=document.getElementById('p2s');sh.classList.toggle('show',sP>=0);
chips(document.getElementById('p2br'),Object.keys(D),sB,function(v){sB=v;sM='';p2r()});
var m=document.getElementById('p2md'),l=document.getElementById('p2l2');m.style.display=l.style.display=sB?'':'none';if(sB)chips(m,D[sB],sM,function(v){sM=v;p2r()});
go.disabled=sP<0;go.textContent=sP<0?'اختار القطعة':'عرض '+PN[sP]+(sB?' · '+sB:'')+(sM?' · '+sM:'')}
p2t.forEach(function(t,k){t.onclick=function(){sP=(sP===k?-1:k);p2r()}});
function openP(e){if(e)e.preventDefault();pk2.classList.add('on');pk2.scrollTop=0;p2r()}
document.getElementById('p2x').onclick=function(){pk2.classList.remove('on')};
document.getElementById('p2go').onclick=function(){toast('تم اختيار: '+document.getElementById('p2go').textContent.replace('عرض ',''));pk2.classList.remove('on')};
['cta2','p2cta'].forEach(function(i){var e=document.getElementById(i);if(e)e.addEventListener('click',openP)});
['nav .mid','.qa a:first-child','nav a:nth-of-type(2)','.dnav a:nth-child(2)'].forEach(function(q){var e=document.querySelector(q);if(e)e.addEventListener('click',openP)});
var rail=document.getElementById('rail'),dd=document.querySelectorAll('#dots i');
rail.onscroll=function(){var m=rail.scrollWidth-rail.clientWidth,i=m?Math.round(Math.abs(rail.scrollLeft)/m*2):0;dd.forEach(function(e,k){e.classList.toggle('on',k===i)})};
document.querySelectorAll('nav a').forEach(function(a){a.onclick=function(e){e.preventDefault();document.querySelectorAll('nav a').forEach(function(x){x.classList.toggle('on',x===a)})}});
</script>
<script>
function initPhone(){
const T=THREE,box=document.getElementById('v3d');let vis=true;
const cv=document.getElementById('pc');
const R=new T.WebGLRenderer({canvas:cv,antialias:true,alpha:true});
R.setPixelRatio(Math.min(devicePixelRatio,innerWidth<700?1.2:1.5));
R.toneMapping=T.ACESFilmicToneMapping;R.toneMappingExposure=0.9;R.shadowMap.enabled=true;R.shadowMap.type=T.PCFSoftShadowMap;R.shadowMap.autoUpdate=false;
const S=new T.Scene(),cam=new T.PerspectiveCamera(35,1,.1,300);
// إضاءة هادئة تحافظ على تفاصيل الخامات والظلال
S.add(new T.HemisphereLight(0xfff8ea,0x514b45,.74));
[[0xfff4d6,.95,8,12,16],[0xb4c8ff,.3,-10,-4,-12],[0xffeab8,.42,0,6,-18],[0xffffff,.22,-8,10,14],[0xffffff,.5,0,2,30]].forEach(a=>{const l=new T.DirectionalLight(a[0],a[1]);l.position.set(a[2],a[3],a[4]);if(a[1]>.7){l.name='key';l.castShadow=true;l.shadow.mapSize.set(1024,1024);const c=l.shadow.camera;c.left=c.bottom=-20;c.right=c.top=20;c.near=1;c.far=80;l.shadow.bias=-.0002;l.shadow.normalBias=.02}S.add(l)});
{const pm=new T.PMREMGenerator(R),es=new T.Scene();es.add(new T.Mesh(new T.BoxGeometry(60,60,60),new T.MeshBasicMaterial({side:T.BackSide,color:0x23232b})));
[[0,26,0,34,2,34,3],[-26,0,6,2,30,22,2.2],[26,6,-6,2,22,30,1.6],[0,0,-28,44,34,2,1.4],[0,-26,0,30,2,30,.5]].forEach(a=>{const m=new T.Mesh(new T.BoxGeometry(a[3],a[4],a[5]),new T.MeshBasicMaterial({color:new T.Color(1,.96,.88).multiplyScalar(a[6])}));m.position.set(a[0],a[1],a[2]);es.add(m)});
S.environment=pm.fromScene(es,.03).texture}
const pivot=new T.Group(),world=new T.Group();S.add(pivot);pivot.add(world);pivot.add(S.getObjectByName('key'));

const M=(c,m=.3,r=.5,o={})=>new T.MeshStandardMaterial(Object.assign({color:c,metalness:m,roughness:r},o));
const GL=new T.MeshPhysicalMaterial({color:0x101418,roughness:.04,clearcoat:1,transparent:true,opacity:.22});
const COVER=new T.MeshPhysicalMaterial({color:0x1f6f6a,metalness:.4,roughness:.25,clearcoat:.8});
const GOLD=M(0xd9b44a,1,.25),BLK=M(0x0e0f12,.3,.6),PCB=M(0x0d4a36,.3,.55),SIL=M(0xb4b8bf,1,.28),DK=M(0x15171b,.5,.4);

function tex(w,h,fn){const c=document.createElement('canvas');c.width=w;c.height=h;fn(c.getContext('2d'),w,h);const t=new T.CanvasTexture(c);t.anisotropy=8;return t}
const wall=tex(1024,2240,(g,W,H)=>{const w=512,h=1120;g.scale(2,2);
  // خلفية شاشة بلون البيج المتناسق مع هوية ELECTRICITY
  {const q=g.createLinearGradient(0,0,w,h);q.addColorStop(0,'#101010');q.addColorStop(1,'#2a2a08');g.fillStyle=q}g.fillRect(0,0,w,h);
  const a=g.createLinearGradient(0,0,w,h);a.addColorStop(0,'rgba(255,255,255,.22)');a.addColorStop(1,'rgba(92,61,39,.05)');g.fillStyle=a;g.fillRect(0,0,w,h);
  // عناصر الواجهة الأساسية فوق الخلفية
  g.fillStyle='#ffffff';g.textAlign='left';g.font='600 25px sans-serif';g.fillText('9:41',34,55);
  g.textAlign='right';g.font='600 22px sans-serif';g.fillText('87%',w-86,55);g.strokeStyle='#ffffff';g.lineWidth=2.5;g.beginPath();g.roundRect?g.roundRect(w-76,38,38,19,5):g.rect(w-76,38,38,19);g.stroke();g.beginPath();g.roundRect?g.roundRect(w-73,41,28,13,3):g.rect(w-73,41,28,13);g.fill();g.fillRect(w-36,44,3,7);for(let i=0;i<4;i++)g.fillRect(w-186+i*9,49-i*4,6,6+i*4);
  // الساعة والتاريخ
  g.textAlign='center';g.font='300 112px sans-serif';g.fillText('9:41',w/2,245);
  g.font='500 25px sans-serif';g.fillStyle='rgba(255,255,255,.82)';g.fillText('Tuesday, November 17',w/2,292);g.fillStyle='rgba(255,255,255,.10)';g.beginPath();g.roundRect?g.roundRect(w/2-64,304,128,34,17):g.rect(w/2-64,304,128,34);g.fill();g.fillStyle='#d99a2b';g.beginPath();g.arc(w/2-38,321,7,0,7);g.fill();g.strokeStyle='#d99a2b';g.lineWidth=2.5;for(let i=0;i<8;i++){const a=i*Math.PI/4;g.beginPath();g.moveTo(w/2-38+Math.cos(a)*11,321+Math.sin(a)*11);g.lineTo(w/2-38+Math.cos(a)*15,321+Math.sin(a)*15);g.stroke()}g.fillStyle='rgba(255,255,255,.9)';g.textAlign='left';g.font='600 20px sans-serif';g.fillText('24°C',w/2-16,328);g.textAlign='center';
  // مساحة مخصصة لصورة الخلفية، وتُحمّل الصورة الأصلية دون تشويه
  // أيقونات سفلية واقعية فوق الخلفية
  g.fillStyle='rgba(255,255,255,.12)';g.beginPath();g.roundRect?g.roundRect(28,944,w-56,112,34):g.rect(28,944,w-56,112);g.fill();
  const cols=['#C8F000','#FFD400','#9BBF00','#E8B400'],cx=[94,202,310,418];
  cx.forEach((x,i)=>{g.fillStyle=cols[i];g.beginPath();g.roundRect?g.roundRect(x-31,960,62,62,18):g.rect(x-31,960,62,62);g.fill();});
  // رموز مبسطة للهاتف والرسائل والكاميرا والمعرض
  g.strokeStyle='#fff';g.lineWidth=4;g.lineCap='round';g.lineJoin='round';
  g.beginPath();g.roundRect?g.roundRect(82,970,24,40,6):g.rect(82,970,24,40);g.stroke();g.beginPath();g.moveTo(89,1004);g.lineTo(99,1004);g.stroke();
  g.beginPath();g.roundRect?g.roundRect(188,976,28,23,6):g.rect(188,976,28,23);g.stroke();g.beginPath();g.moveTo(194,1000);g.lineTo(190,1008);g.lineTo(204,1000);g.stroke();
  g.beginPath();g.arc(310,991,15,0,Math.PI*2);g.stroke();g.beginPath();g.arc(310,991,6,0,Math.PI*2);g.stroke();
  g.strokeRect(294,975,32,32);g.beginPath();g.arc(318,982,3,0,Math.PI*2);g.stroke();
  cx.forEach(x=>{const gg=g.createLinearGradient(0,960,0,1022);gg.addColorStop(0,'rgba(255,255,255,.32)');gg.addColorStop(.5,'rgba(255,255,255,0)');gg.addColorStop(1,'rgba(0,0,0,.14)');g.fillStyle=gg;g.beginPath();g.roundRect?g.roundRect(x-31,960,62,62,18):g.rect(x-31,960,62,62);g.fill()});
  g.fillStyle='rgba(255,255,255,.82)';g.textAlign='center';g.font='600 14px sans-serif';['Phone','Messages','Camera','Gallery'].forEach((t,i)=>g.fillText(t,cx[i],1044));
  [0,1,2,3].forEach(i=>{g.fillStyle=i?'rgba(255,255,255,.3)':'rgba(255,255,255,.85)';g.beginPath();g.arc(w/2-27+i*18,906,i?3.5:4.5,0,7);g.fill()});
  g.save();g.textAlign='center';g.fillStyle='#fff';g.font='italic 800 118px sans-serif';g.fillText('3',w/2-52,640);g.strokeStyle='#fff';g.lineWidth=4;g.strokeText('S',w/2+58,640);g.fillStyle='rgba(255,255,255,.9)';g.fillRect(w/2-70,664,140,6);g.restore();
  // شريط التنقل السفلي
  g.fillStyle='rgba(255,255,255,.75)';g.beginPath();g.roundRect?g.roundRect(w/2-54,1090,108,6,3):g.rect(w/2-54,1090,108,6);g.fill();
});
const logo=tex(256,64,(g)=>{g.fillStyle='#FFD400';g.textAlign='center';g.font='italic 800 40px sans-serif';g.fillText('3S',128,46)});
const batT=tex(256,330,(g,w,h)=>{g.fillStyle='#e9ecef';g.fillRect(0,0,w,h);g.fillStyle='#223';g.textAlign='center';g.font='700 26px sans-serif';g.fillText('Li-ion',w/2,80);g.font='700 46px sans-serif';g.fillText('5000 mAh',w/2,150);g.font='22px sans-serif';g.fillText('45W FastCharge',w/2,200);g.fillStyle='#FFD400';g.fillRect(20,250,w-40,8);g.fillStyle='#223';g.font='700 20px sans-serif';g.fillText('ELECTRICITY',w/2,300)});

function rr(w,h,r,cx=0,cy=0){const s=new T.Shape(),x=-w/2+cx,y=-h/2+cy,P=Math.PI;s.moveTo(x+r,y);s.lineTo(x+w-r,y);s.absarc(x+w-r,y+r,r,-P/2,0);s.lineTo(x+w,y+h-r);s.absarc(x+w-r,y+h-r,r,0,P/2);s.lineTo(x+r,y+h);s.absarc(x+r,y+h-r,r,P/2,P);s.lineTo(x,y+r);s.absarc(x+r,y+r,r,P,1.5*P);return s}
function shp(w,h,r,mt){const g=new T.ShapeGeometry(rr(w,h,r),14),p=g.attributes.position,u=g.attributes.uv;for(let i=0;i<p.count;i++)u.setXY(i,p.getX(i)/w+.5,p.getY(i)/h+.5);return new T.Mesh(g,mt)}
const covT=tex(512,1024,(g,w,h)=>{let a=g.createLinearGradient(w,0,0,h);a.addColorStop(0,'#9a9892');a.addColorStop(.45,'#7b7a76');a.addColorStop(1,'#4b4a48');g.fillStyle=a;g.fillRect(0,0,w,h);a=g.createLinearGradient(0,h*.1,w,h*.55);['rgba(255,255,255,0)','rgba(255,255,255,.2)','rgba(255,255,255,0)'].forEach((c,i)=>a.addColorStop(i/2,c));g.fillStyle=a;g.fillRect(0,0,w,h);for(let i=0;i<5000;i++){g.fillStyle='rgba(255,255,255,'+Math.random()*.05+')';g.fillRect(Math.random()*w,Math.random()*h,2,2)}});
const pcbT=tex(512,340,(g,w,h)=>{g.fillStyle='#0b5a40';g.fillRect(0,0,w,h);let q=7;const r=()=>(q=(q*16807)%2147483647)/2147483647;g.strokeStyle='rgba(120,220,170,.3)';g.lineWidth=1.5;for(let i=0;i<90;i++){let x=r()*w,y=r()*h;g.beginPath();g.moveTo(x,y);for(let k=0;k<3;k++){x+=(r()-.5)*90;g.lineTo(x,y);y+=(r()-.5)*60;g.lineTo(x,y)}g.stroke()}g.fillStyle='#d4b25a';for(let i=0;i<140;i++)g.fillRect(r()*w,r()*h,5,5);g.fillStyle='rgba(255,255,255,.75)';g.font='700 13px monospace';g.fillText('MB_S928_REV1',24,320);g.fillText('TP101',w-90,26)});
/* سطح مسطح تحت الجهاز بظل ناعم، وشدته قابلة للتحكم من الشريط */
const sc=tex(256,256,(g,w)=>{const c=w/2,a=g.createRadialGradient(c,c,0,c,c,c);a.addColorStop(0,'rgba(0,0,0,1)');a.addColorStop(.6,'rgba(0,0,0,.45)');a.addColorStop(1,'rgba(0,0,0,0)');g.fillStyle=a;g.fillRect(0,0,w,w)});
const floorM=new T.MeshBasicMaterial({map:sc,transparent:true,opacity:.35,depthWrite:false});
const floor=new T.Mesh(new T.PlaneGeometry(22,22).rotateX(-Math.PI/2),floorM);floor.position.y=-9.2;S.add(floor);

let glareT;const parts=[],meshes=[];
function part(name,ex,x=0,y=0,z=0){const g=new T.Group();g.position.set(x,y,z);world.add(g);const p={name,g,p0:g.position.clone(),ex:new T.Vector3(...ex),a:0,at:0,op:1,lo:1,fade:1,ms:[],size:1};parts.push(p);return p}
function add(p,m,x=0,y=0,z=0){m.position.set(x,y,z);m.material=m.material.clone();const u=m.userData;u.p=p;u.bo=m.material.opacity;u.bt=m.material.transparent;u.be=m.material.emissive?m.material.emissive.getHex():0;m.geometry.computeBoundingSphere();m.castShadow=m.geometry.boundingSphere.radius>.4&&!(m.material.transparent&&m.material.opacity<.9);m.receiveShadow=true;p.g.add(m);p.ms.push(m);meshes.push(m);return m}
const bx=(p,w,h,d,mt,x,y,z)=>add(p,new T.Mesh(new T.BoxGeometry(w,h,d),mt),x,y,z);
const cy=(p,r,h,mt,x,y,z,s=24)=>add(p,new T.Mesh(new T.CylinderGeometry(r,r,h,s).rotateX(Math.PI/2),mt),x,y,z);
function sl(p,w,h,r,d,mt,x,y,z){const b=Math.min(.06,d*.42);const g=new T.ExtrudeGeometry(rr(w-2*b,h-2*b,Math.max(r-b,.01)),{depth:d-2*b,bevelEnabled:true,bevelThickness:b,bevelSize:b,bevelSegments:4,curveSegments:16});g.translate(0,0,-(d-2*b)/2);return add(p,new T.Mesh(g,mt),x,y,z)}
function flex(p,pts,w=.6,col=0xe08a1e){const v=pts.map(q=>new T.Vector3(...q)),m=M(col,.2,.55);for(let i=0;i<5;i++){const o=(i-2)*w/4;add(p,new T.Mesh(new T.TubeGeometry(new T.CatmullRomCurve3(v.map(q=>new T.Vector3(q.x+o,q.y,q.z))),24,.07,6,false),m))}}

/* ===== Galaxy S24 Ultra v5: أشكال واقعية (إطار تيتانيوم مسطح، عدسات بارزة، ديسكات حقيقية) ===== */
const brush=tex(256,256,(g,w,h)=>{g.fillStyle='#8f8d89';g.fillRect(0,0,w,h);let q=5;const r=()=>(q=(q*16807)%2147483647)/2147483647;for(let i=0;i<1100;i++){g.fillStyle=r()>.5?`rgba(255,255,255,${r()*.09})`:`rgba(0,0,0,${r()*.12})`;g.fillRect(0,r()*h,w,.6+r()*1.4)}});
brush.wrapS=brush.wrapT=T.RepeatWrapping;
const TIM=new T.MeshPhysicalMaterial({color:0xe6e8ec,metalness:1,roughness:.12,clearcoat:1,clearcoatRoughness:.03,envMapIntensity:2.4}),TD=M(0x9b9893,1,.3,{side:T.DoubleSide});const LS=new T.MeshPhysicalMaterial({color:0xf6f7f9,metalness:1,roughness:.03,clearcoat:1,clearcoatRoughness:.02,side:T.DoubleSide,envMapIntensity:2.6});
const GL2=new T.MeshPhysicalMaterial({color:0x101418,roughness:.03,clearcoat:1,clearcoatRoughness:.02,envMapIntensity:3,transparent:true,opacity:.24});
const BK=M(0x08090b,.4,.5),DK2=M(0x23262b,.6,.4),TG=new T.MeshPhysicalMaterial({color:0x1a1a14,metalness:.15,roughness:.22,clearcoat:1,clearcoatRoughness:.01,envMapIntensity:1.1}),rnd=(()=>{let s=11;return()=>(s=(s*16807)%2147483647)/2147483647})(),CU=M(0xc07a38,1,.3),GD=M(0xd9b44a,1,.25),FP=0xd98a2b;
const lnT2=tex(256,256,(g,w)=>{const c=w/2;let a=g.createRadialGradient(c,c,0,c,c,c);[[0,'#04050a'],[.45,'#0b0d2a'],[.7,'#120e24'],[.88,'#1d2740'],[1,'#05060a']].forEach(s=>a.addColorStop(s[0],s[1]));g.fillStyle=a;g.fillRect(0,0,w,w);g.strokeStyle='rgba(170,150,255,.25)';g.lineWidth=2;for(let r=22;r<c*.9;r+=16){g.beginPath();g.arc(c,c,r,0,7);g.stroke()}g.fillStyle='rgba(255,255,255,.6)';g.beginPath();g.arc(c*.72,c*.7,9,0,7);g.fill()});
const LM2=new T.MeshPhysicalMaterial({map:lnT2,metalness:.5,roughness:.12,clearcoat:1}),DM=new T.MeshPhysicalMaterial({color:0x0a0c14,roughness:.04,clearcoat:1,envMapIntensity:2,transparent:true,opacity:.35});
const covV=tex(512,1024,(g,w,h)=>{let a=g.createLinearGradient(w*.3,0,w*.7,h);a.addColorStop(0,'#2b2b18');a.addColorStop(.5,'#1a1a10');a.addColorStop(1,'#0d0d08');g.fillStyle=a;g.fillRect(0,0,w,h);for(let i=0;i<4000;i++){g.fillStyle='rgba(255,255,255,'+Math.random()*.035+')';g.fillRect(Math.random()*w,Math.random()*h,1.5,1.5)}});
const sgT=tex(256,48,g=>{g.fillStyle='rgba(40,38,34,.5)';g.textAlign='center';g.font='700 26px sans-serif';g.fillText('SAMSUNG',128,34)});
const socT=tex(128,128,(g,w)=>{g.fillStyle='#15171b';g.fillRect(0,0,w,w);g.fillStyle='#ddd';g.font='700 14px sans-serif';g.textAlign='center';g.fillText('Snapdragon',64,52);g.font='700 22px sans-serif';g.fillText('8 Gen 3',64,78)});
const batT2=tex(512,700,(g,w,h)=>{let a=g.createLinearGradient(0,0,w,h);a.addColorStop(0,'#f2f4f6');a.addColorStop(1,'#cfd4da');g.fillStyle=a;g.fillRect(0,0,w,h);g.fillStyle='#111';g.fillRect(0,0,w,34);g.fillStyle='#fff';g.textAlign='center';g.font='700 22px sans-serif';g.fillText('SAMSUNG  Li-ion Polymer Battery',w/2,24);g.fillStyle='#1b1d22';g.font='700 40px sans-serif';g.fillText('EB-BS928ABY',w/2,110);g.font='600 28px sans-serif';g.fillText('3.88V  5000mAh  19.4Wh',w/2,160);g.font='20px sans-serif';g.textAlign='left';['Charging Voltage 4.45V','Please use approved chargers','Do not disassemble, puncture or burn','Made in Vietnam'].forEach((t,i)=>g.fillText(t,40,215+i*30));g.fillStyle='#FFD400';g.fillRect(30,360,w-60,10);g.fillStyle='#222';g.font='700 38px sans-serif';g.fillText('CE',50,470);g.beginPath();g.arc(w-110,450,38,0,7);g.lineWidth=5;g.strokeStyle='#222';g.stroke();g.fillRect(w-190,425,60,50);g.font='18px monospace';g.fillText('R-41-SEC-EB-BS928ABY',40,620);g.fillText('GH82-33xxx  S/N R5CX00000000',40,650)});
function fx(P,pts,w,col=FP){const m=M(col,.2,.6);for(let i=0;i<pts.length-1;i++){const a=pts[i],b=pts[i+1],L=Math.hypot(b[0]-a[0],b[1]-a[1])+w*.3,o=new T.Mesh(new T.BoxGeometry(w,L,.03),m);o.rotation.z=Math.atan2(b[1]-a[1],b[0]-a[0])-Math.PI/2;add(P,o,(a[0]+b[0])/2,(a[1]+b[1])/2,0)}}
const grille=(P,x,y,n,dx,z)=>{for(let i=0;i<n;i++)cy(P,.07,.06,BK,x+i*dx,y,z,10)};
let P=part('زجاج الشاشة',[0,0,10.5],0,0,.43);sl(P,7.5,15.85,.6,.08,GL2);
{const AD=t=>new T.MeshBasicMaterial({map:t,transparent:true,blending:T.AdditiveBlending,depthWrite:false,toneMapped:false}),
rimT=tex(512,1024,(g,w,h)=>{let a=g.createLinearGradient(0,0,0,h*.3);a.addColorStop(0,'rgba(255,255,255,.16)');a.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=a;g.fillRect(0,0,w,h*.3);
 g.beginPath();g.roundRect?g.roundRect(5,5,w-10,h-10,40):g.rect(5,5,w-10,h-10);g.strokeStyle='rgba(255,255,255,.3)';g.lineWidth=5;g.stroke();
 a=g.createLinearGradient(0,0,w*.08,0);a.addColorStop(0,'rgba(255,255,255,.2)');a.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=a;g.fillRect(0,0,w*.08,h);
 a=g.createLinearGradient(w,0,w*.93,0);a.addColorStop(0,'rgba(255,255,255,.12)');a.addColorStop(1,'rgba(255,255,255,0)');g.fillStyle=a;g.fillRect(w*.93,0,w*.07,h)});
glareT=tex(1024,2048,(g,w,h)=>{g.translate(w/2,h/2);g.rotate(-.42);const a=g.createLinearGradient(-900,0,900,0);[[0,0],[.28,0],[.36,.10],[.43,.20],[.5,.05],[.54,0],[.60,.09],[.64,0],[1,0]].forEach(q=>a.addColorStop(q[0],'rgba(255,255,255,'+q[1]+')'));g.fillStyle=a;g.fillRect(-w*1.5,-h,w*3,h*2)});
glareT.repeat.set(.5,.6);
add(P,shp(7.44,15.8,.58,AD(rimT)),0,0,.048).castShadow=false;
add(P,shp(7.44,15.8,.58,AD(glareT)),0,0,.052).castShadow=false}
P=part('شاشة (Dynamic AMOLED)',[0,0,6.5],0,0,.31);sl(P,7.44,15.8,.58,.07,M(0x050608,.5,.4));add(P,shp(7.1,15.45,.5,new T.MeshBasicMaterial({map:wall,toneMapped:false})),0,0,.04);
{const pxT=tex(8,8,(g)=>{g.clearRect(0,0,8,8);['rgba(255,60,60,.09)','rgba(60,255,60,.09)','rgba(70,90,255,.09)'].forEach((c,i)=>{g.fillStyle=c;g.fillRect(i*2,0,2,7)});g.fillStyle='rgba(0,0,0,.12)';g.fillRect(0,7,8,1);g.fillRect(6,0,2,8)});pxT.wrapS=pxT.wrapT=T.RepeatWrapping;pxT.repeat.set(89,193);add(P,shp(7.1,15.45,.5,new T.MeshBasicMaterial({map:pxT,transparent:true,depthWrite:false,toneMapped:false})),0,0,.046).castShadow=false}
cy(P,.13,.02,BK,0,7.35,.045,20);add(P,new T.Mesh(new T.RingGeometry(.125,.17,32),M(0x2a2e36,1,.2)),0,7.35,.052);bx(P,3.2,.9,.03,M(FP,.2,.6),0,-7.2,-.06);bx(P,1.1,.28,.08,BK,0,-7.65,-.06);bx(P,.5,.4,.06,DK2,1,-7.1,-.07);
P=part('بصمة تحت الشاشة',[0,0,4.6],0,-4.6,.26);sl(P,1.2,1.2,.3,.05,M(0x2c3646,.5,.4),0,0,0);
P=part('كاميرا أمامية 12MP (سيلفي)',[0,0,2.2],0,7.35,.2);cy(P,.2,.12,BK,0,0,0,24);cy(P,.1,.03,M(0x1a2a5c,.9,.05),0,0,.07,16);
P=part('فريم (الإطار التيتانيوم)',[0,0,0]);{const s=rr(7.9,16.23,.62);s.holes.push(rr(7.5,15.83,.5));add(P,new T.Mesh(new T.ExtrudeGeometry(s,{depth:.5,bevelEnabled:true,bevelThickness:.07,bevelSize:.05,bevelSegments:6,curveSegments:28}).translate(0,0,-.25),TIM));const q=rr(7.6,15.9,.55);q.holes.push(rr(6.7,3.5,.25,0,5.8));q.holes.push(rr(6.35,8.9,.35,-.1,-1.5));add(P,new T.Mesh(new T.ExtrudeGeometry(q,{depth:.07,bevelEnabled:false,curveSegments:20}).translate(0,0,-.1),DK2))}
[[3.97,-5.9],[-3.97,-5.9],[3.97,5.9],[-3.97,5.9]].forEach(a=>bx(P,.05,.14,.46,BK,a[0],a[1],0));[[-2.6,8.12],[2.6,8.12],[-2.6,-8.12],[1.3,-8.12]].forEach(a=>bx(P,.14,.05,.46,BK,a[0],a[1],0));
sl(P,1.05,.22,.1,.1,BK,.1,-8.12,0);grille(P,1.7,-8.12,8,.2,0);cy(P,.07,.1,BK,-1.15,-8.12,0,10);

P=part('زر التشغيل',[1.8,0,0],3.98,1.5,0);sl(P,.3,1.3,.12,.1,TIM,0,0,0);
P=part('أزرار الصوت',[1.8,0,0],3.98,3.6,0);sl(P,.3,2.4,.12,.1,TIM,0,0,0);bx(P,.04,.05,.12,BK,.14,0,0);
P=part('قلم S Pen',[0,-9,0],3.4,-3.45,-.04);add(P,new T.Mesh(new T.CylinderGeometry(.15,.15,8,20),M(0x2a2c30,.8,.28)),0,0,0);add(P,new T.Mesh(new T.CylinderGeometry(.15,.045,.6,20),M(0x2a2c30,.8,.28)),0,-4.3,0);add(P,new T.Mesh(new T.CylinderGeometry(.08,.08,.3,12),SIL),0,4.15,0);[3.2,-3.4].forEach(y=>add(P,new T.Mesh(new T.CylinderGeometry(.155,.155,.1,20),SIL),0,y,0));
P=part('درج خط (SIM)',[0,-2.8,0],-2.75,-7.7,0);sl(P,1.35,.4,.1,.38,TIM,0,0,0);bx(P,.7,.05,.1,BK,.1,0,-.2);
P=part('ظهر (غطاء زجاج خلفي)',[0,0,-9.5],0,0,-.395);sl(P,7.62,15.95,.55,.15,TG);add(P,shp(7.58,15.93,.52,new T.MeshPhysicalMaterial({map:covV,color:0x7a7a7a,metalness:.1,roughness:.05,clearcoat:1,clearcoatRoughness:.01,envMapIntensity:1.1})).rotateY(Math.PI),0,0,-.081);add(P,new T.Mesh(new T.PlaneGeometry(2.4,.45),new T.MeshBasicMaterial({map:sgT,transparent:true})).rotateY(Math.PI),0,-5.1,-.091);
function lens(n,x,y,r,k){const P=part(n,[0,0,-5.5-k],x,y,-.32),h=.33,z=-h*.55;add(P,new T.Mesh(new T.LatheGeometry([[r*1.1,0],[r*1.13,h*.4],[r*1.1,h],[r*1.03,h+.05],[r*.9,h+.05],[r*.86,h*.55],[r*.8,.02]].map(a=>new T.Vector2(a[0],a[1])),64).rotateX(-Math.PI/2),TIM),0,0,0);cy(P,r*.86,.05,BK,0,0,z,48);add(P,new T.Mesh(new T.CircleGeometry(r*.78,56).rotateY(Math.PI),LM2),0,0,z-.03);add(P,new T.Mesh(new T.RingGeometry(r*.5,r*.58,48).rotateY(Math.PI),M(0x0b0b0d,.8,.3)),0,0,z-.035);add(P,new T.Mesh(new T.CircleGeometry(r*.8,48).rotateY(Math.PI),DM),0,0,z-.06);bx(P,r*2,r*2,.5,BK,0,0,.35)}
lens('كاميرا خلفية 12MP (وايد)',2.55,6.8,.7,0);lens('كاميرا خلفية 200MP (رئيسية)',2.55,4.94,.7,.3);lens('كاميرا خلفية 10MP (تيليفوتو 3x)',2.55,3.08,.7,.6);lens('كاميرا خلفية 50MP (بيريسكوب 5x)',.75,6.8,.45,.9);lens('مستشعر إضافي (ToF)',.75,4.6,.42,1.2);
P=part('فلاش LED + حساس الليزر + ميكروفون',[0,0,-5.5],.75,5.8,-.32);cy(P,.16,.04,M(0xffffff,.05,.12,{emissive:0xffffff,emissiveIntensity:.6}),0,0,-.2,24);
P=part('بورد (اللوحة الأم)',[0,0,-3.2],0,5.85,-.02);sl(P,7.2,3.8,.35,.12,PCB);add(P,shp(7.1,3.7,.32,new T.MeshStandardMaterial({map:pcbT,metalness:.25,roughness:.5})).rotateY(Math.PI),0,0,-.07);
[[-1.7,.2,1.9,1.7,.14],[.7,.5,1.5,1.2,.1],[-2.8,-1,1.1,1,.1],[2.6,-.7,1.3,1.2,.1],[-.5,-1.2,1.3,.8,.1]].forEach(c=>sl(P,c[2],c[3],.07,c[4],SIL,c[0],c[1],-(.06+c[4]/2)));add(P,new T.Mesh(new T.PlaneGeometry(1.5,1.5).rotateY(Math.PI),new T.MeshBasicMaterial({map:socT})),-1.7,.2,-.215);
for(let i=0;i<5;i++)bx(P,.5,.18,.08,BK,-2.9+i*1.45,-1.72,-.13);[[-3.3,1.55],[3.3,1.55],[-3.3,-1.6],[3.3,-1.6],[0,1.55]].forEach(a=>cy(P,.16,.04,GD,a[0],a[1],-.09,16));
for(let i=0,n=0;i<220&&n<24;i++){const x=rnd()*6.4-3.2,y=rnd()*3.2-1.6;if(Math.abs(x+1.7)<1.1&&Math.abs(y-.2)<1)continue;n++;bx(P,.16,.09,.07,i%3?M(0xc9a66b,.5,.4):BK,x,y,-.105)}
P=part('بطارية 5000mAh',[0,0,-2.8],-.1,-1.5,-.07);sl(P,6.25,8.8,.4,.3,M(0xdfe3e8,.6,.4));add(P,new T.Mesh(new T.PlaneGeometry(5.9,8.4).rotateY(Math.PI),new T.MeshBasicMaterial({map:batT2})),0,0,-.165);sl(P,1.5,.5,.1,.04,M(0x2fb6c8,0,.6),-1.2,4.65,-.02);bx(P,.9,.3,.05,GD,1.5,4.55,-.02);bx(P,1.8,.12,.04,M(0xf4f4f4,0,.8),0,-3.3,-.17);
P=part('فلاتة شحن (بوردة الشحن)',[0,0,-3.1],-.4,-6.9,-.05);sl(P,5.8,1.3,.2,.1,PCB);bx(P,1.2,.5,.08,SIL,.2,-.15,-.11);bx(P,.6,.5,.07,DK2,2.2,.2,-.1);bx(P,.5,.3,.08,DK2,-1.6,.2,-.1);for(let i=0;i<9;i++)bx(P,.09,.06,.05,GD,-.35+i*.14,-.45,-.13);for(let i=0;i<12;i++)bx(P,.14,.08,.05,i%3?M(0xc9a66b,.5,.4):BK,-2.7+i*.35,.45,-.1);[[-2.6,-.3],[2.6,-.3]].forEach(a=>cy(P,.14,.04,GD,a[0],a[1],-.08,16));fx(P,[[2.8,.1],[3.5,.1],[3.7,.8],[3.7,1.6]],.5);bx(P,.9,.28,.08,BK,3.7,1.7,-.02);
P=part('سوكيت شحن (USB-C)',[0,0,-4.4],.1,-7.7,-.05);sl(P,1,.38,.1,.3,SIL,0,0,0);bx(P,.8,.04,.2,BK,0,0,-.04);bx(P,.6,.02,.24,GD,0,0,-.04);
P=part('الميكروفون السفلي',[0,0,-4.4],-1.15,-7.8,-.05);cy(P,.12,.1,SIL,0,0,0,12);cy(P,.06,.11,BK,0,0,0,10);
P=part('علبة جرس (سماعة الرنين)',[0,0,-3.2],2.1,-7.1,-.05);sl(P,2,1.2,.2,.4,BK,0,0,0);cy(P,.42,.03,M(0x888c92,.9,.4),0,0,-.23,24);grille(P,-.6,.3,4,.4,-.22);
P=part('سماعة مكالمات',[0,0,-3.2],-.2,7.65,-.05);sl(P,2.4,.5,.2,.28,BK,0,0,0);grille(P,-.8,0,5,.4,-.16);
P=part('هزاز',[0,0,-3],-3,-6.5,-.05);sl(P,1.2,.9,.15,.35,SIL,0,0,0);cy(P,.2,.1,M(0x333,1,.3),0,0,-.2,14);
P=part('فلاتة ربط شحن (بورد ↔ شحن)',[0,0,-4.6],-.1,-1.4,-.2);fx(P,[[-3.5,5],[-3.55,1],[-3.55,-4],[-3.2,-5.4]],.5);bx(P,.9,.35,.1,SIL,-3.5,5.3,0);bx(P,.9,.35,.1,SIL,-3.2,-5.5,0);
P=part('غرفة التبريد Vapor Chamber',[0,0,-4.2],-.2,2.2,-.27);sl(P,5.8,6.6,.5,.05,M(0xc8ccd2,1,.25));sl(P,5,5.8,.4,.01,M(0xa9aeb5,1,.4),0,0,-.04);
P=part('ملف الشحن اللاسلكي + NFC',[0,0,-5.6],0,-1.2,-.33);cy(P,2.5,.03,M(0x3a2e24,.4,.5),0,0,.03,48);for(let r=.9;r<2.4;r+=.1)add(P,new T.Mesh(new T.TorusGeometry(r,.03,6,48),CU),0,0,0);
P=part('فلاتة ربط شاشة',[0,0,-3.9],2.3,-1.4,-.3);fx(P,[[0,3.8],[0,-3],[-.8,-4.8]],.6);bx(P,1.1,.3,.1,BK,0,4,0);bx(P,.9,.35,.24,BK,-.8,-4.85,.1);
P=part('فلاتة بور (تشغيل وصوت)',[2.2,0,-2.6],3.3,2.6,-.2);fx(P,[[0,2.2],[0,-.5],[-.5,-1.2],[-1.6,-2]],.35);bx(P,.4,.5,.06,GD,0,2,0);bx(P,.3,.4,.06,SIL,.02,.3,0);bx(P,.3,.4,.06,SIL,.02,1.1,0);
P=part('هوائي (انتينا)',[0,2.5,-2.2],2.2,7.5,-.36);sl(P,2.8,.4,.1,.05,DK2,0,0,0);for(let i=0;i<7;i++)bx(P,.22,.05,.02,CU,-1+i*.33,i%2?.08:-.08,-.04);[-1.2,1.2].forEach(x=>cy(P,.07,.03,GD,x,0,-.05,10));
P=part('لوحة الكاميرات (Camera plate)',[0,0,-5.5],0,0,-.36);{const h=rr(4.4,6.4,.45,1.8,4.9);[[2.55,6.8,.8],[2.55,4.94,.8],[2.55,3.08,.8],[.75,6.8,.55],[.75,4.6,.5]].forEach(c=>{const o=new T.Path();o.absarc(c[0],c[1],c[2],0,Math.PI*2,true);h.holes.push(o)});add(P,new T.Mesh(new T.ExtrudeGeometry(h,{depth:.06,bevelEnabled:false,curveSegments:32}).translate(0,0,-.03),M(0x1b2547,.85,.32)),0,0,0)}
P=part('وسادة نحاس (ناقل حرارة)',[0,0,-5],-2.1,-1.5,.2);sl(P,1.4,6.6,.2,.05,M(0xb8733a,1,.3));
P=part('مسامير (براغي التثبيت)',[0,0,-5],0,0,-.05);[[-3.4,7.4],[3.4,7.4],[-3.4,-7.4],[3.4,-7.4],[-3.5,2],[3.5,2],[-3.5,-2],[3.5,-2],[0,-7.5],[-2,7.5],[1.4,7.5],[-3.4,-5],[3.4,-5],[3.4,5],[-3.4,5]].forEach(a=>{cy(P,.11,.12,SIL,a[0],a[1],0,12);cy(P,.05,.13,BK,a[0],a[1],0,6)});
const mg=l=>{let n=0;const gs=l.map(m=>{m.updateMatrix();const g=m.geometry.index?m.geometry.toNonIndexed():m.geometry.clone();g.applyMatrix4(m.matrix);n+=g.attributes.position.count;return g}),o=new T.BufferGeometry();['position','normal','uv'].forEach((k,i)=>{const z=i<2?3:2,a=new Float32Array(n*z);let q=0;gs.forEach(g=>{const s=g.attributes[k];if(s)a.set(s.array,q);q+=g.attributes.position.count*z});o.setAttribute(k,new T.BufferAttribute(a,z))});return o};
parts.forEach(p=>{const G={};p.ms.forEach(m=>{const t=m.material;if(t.map)return;const k=[t.type,t.color.getHex(),t.metalness,t.roughness,t.opacity,t.transparent,t.emissive?t.emissive.getHex():0,t.side,t.clearcoat||0,t.envMapIntensity].join();(G[k]=G[k]||[]).push(m)});
 Object.values(G).forEach(l=>{if(l.length<2)return;const f=l[0],nm=new T.Mesh(mg(l),f.material);nm.userData=f.userData;nm.castShadow=true;nm.receiveShadow=true;p.g.add(nm);l.forEach(m=>{p.g.remove(m);m.geometry.dispose();meshes.splice(meshes.indexOf(m),1);p.ms.splice(p.ms.indexOf(m),1)});p.ms.push(nm);meshes.push(nm)})});
world.updateMatrixWorld(true);
parts.forEach(p=>{const bb=new T.Box3().setFromObject(p.g),s=new T.Vector3(),c=new T.Vector3();bb.getSize(s);bb.getCenter(c);p.size=Math.max(s.x,s.y);p.bbS=s;p.bbC=c});

/* مستطيلات الأسماء: عمودين على الجانبين، متباعدة، وخط من كل قطعة لمستطيلها */
const ftr={offsetHeight:0};const OV=document.createElement('div');OV.style.cssText='position:absolute;inset:0;pointer-events:none;z-index:4';
OV.innerHTML='<svg style="position:absolute;inset:0;width:100%;height:100%;overflow:visible"></svg>';box.appendChild(OV);
const VB=new T.Vector3(),SLA=[0,180,90,270,45,225,135,315,22,202,112,292,68,248,158,338];let gx=false;
const RQ={'كاميرا خلفية':['ظهر ('],'فلاش':['ظهر ('],'مستشعر':['ظهر ('],'ملف الشحن':['ظهر ('],'هوائي':['ظهر ('],'غرفة التبريد':['ظهر ('],'فلاتة ربط شحن':['ظهر ('],'فلاتة ربط شاشة':['ظهر ('],'فلاتة بور':['ظهر (','فلاتة ربط شاشة'],'علبة جرس':['ظهر ('],'جرس':['ظهر ('],'سماعة مكالمات':['ظهر ('],'هزاز':['ظهر ('],'الميكروفون':['ظهر ('],'سوكيت':['ظهر ('],
'بطارية':['ظهر (','ملف الشحن','فلاتة ربط شحن','فلاتة ربط شاشة','غرفة التبريد'],
'بورد':['ظهر (','كاميرا خلفية','فلاش','هوائي','غرفة التبريد','فلاتة ربط شحن','فلاتة ربط شاشة','جرس'],
'فلاتة شحن':['ظهر (','فلاتة ربط شحن','علبة جرس'],
'زر التشغيل':['ظهر (','فلاتة بور'],'أزرار الصوت':['ظهر (','فلاتة بور'],
'شاشة (':['زجاج الشاشة','فلاتة ربط شاشة'],'بصمة':['شاشة ('],'كاميرا أمامية':['شاشة ('],'لوحة الكاميرات':['ظهر ('],'وسادة نحاس':['شاشة ('],'مسامير':['ظهر ('],'فريم':'*'};
parts.forEach(p=>{p.out=false});
parts.forEach(p=>{const k=Object.keys(RQ).find(k=>p.name.startsWith(k)),r=k?RQ[k]:[];p.rq=r==='*'?parts.filter(q=>q!==p):r.map(s=>parts.filter(q=>q.name.startsWith(s))).flat()});

const nm=l=>l.slice(0,3).map(q=>q.name.split(' (')[0]).join('، ')+(l.length>3?'…':'');
function upd(){parts.forEach(p=>{if(!p.btn)return;p.btn.style.opacity=!gx&&!p.out&&p.rq.some(q=>!q.out)?.4:1;p.btn.style.borderColor=p.out?'var(--t)':''})}
function toggle(p){if(gx){p.at=1;select(p);return}if(p.out){select(p);return}
 const ch=[];(function w(q){q.rq.forEach(r=>{if(!r.out&&!ch.includes(r)){w(r);ch.push(r)}})})(p);if(ch.length){lab.textContent='لفك '+p.name.split(' (')[0]+' فك بالترتيب: '+ch.map(q=>q.name.split(' (')[0]).join(' ← ');return}
 const u=new Set(parts.filter(q=>q.out).map(q=>q.slot));let i=0;while(u.has(i))i++;p.slot=i;p.out=true;p.at=1;select(null)}
let showL=false;const bl=document.getElementById('bl');bl.onclick=()=>{showL=!showL;bl.setAttribute('aria-pressed',showL)};
const SV=OV.firstChild,NS='http://www.w3.org/2000/svg',VP=new T.Vector3();
parts.forEach(p=>{const e=document.createElement('div');e.textContent=p.name.split(' (')[0];e.className='vtg';e.style.display='none';e.onclick=()=>toggle(p);OV.appendChild(e);
 const l=document.createElementNS(NS,'line'),d=document.createElementNS(NS,'circle');l.setAttribute('class','vln');l.setAttribute('stroke-width','1.2');d.setAttribute('r','3');d.setAttribute('class','vdt');SV.append(l,d);p.el=e;p.ln=l;p.dt=d});
function ovl(){if(!showL){if(ovl.on){parts.forEach(p=>{p.el.style.display=p.ln.style.display=p.dt.style.display='none'});ovl.on=0}return}ovl.on=1;const W=box.clientWidth,H=box.clientHeight,G=24,top=30,bot=H-44,col=[[],[]];
 for(const p of parts){const av=!gx&&!p.out&&!p.rq.some(q=>!q.out),on=showL&&(av||(p.out?sel===p:p.a>.4&&p.op>.5));p.ln.setAttribute('stroke-dasharray',av?'3 3':'0');p.ln.setAttribute('stroke-width','1');p.el.style.display=p.ln.style.display=p.dt.style.display=on?'':'none';if(!on)continue;
  VP.copy(p.bbC).sub(p.p0);p.g.localToWorld(VP);VP.project(cam);p.sx=(VP.x+1)/2*W;p.sy=(1-VP.y)/2*H;col[p.sx<W/2?0:1].push(p)}
 col.forEach((c,i)=>{c.sort((a,b)=>a.sy-b.sy);c.forEach((p,j)=>{p.ly=Math.max(p.sy,j?c[j-1].ly+G:top)});
  for(let j=c.length-1;j>=0;j--){const mx=j<c.length-1?c[j+1].ly-G:bot;if(c[j].ly>mx)c[j].ly=mx}
  c.forEach((p,j)=>{if(j&&p.ly<c[j-1].ly+G)p.ly=c[j-1].ly+G;const e=p.el,w=e.offsetWidth,x=i?W-52-w:6;e.style.left=x+'px';e.style.top=(p.ly-11)+'px';
   p.ln.setAttribute('x1',p.sx);p.ln.setAttribute('y1',p.sy);p.ln.setAttribute('x2',i?x:x+w);p.ln.setAttribute('y2',p.ly);p.dt.setAttribute('cx',p.sx);p.dt.setAttribute('cy',p.sy)})})}
/* ===== فك جانبي: الظهر يسار، الشاشة يمين، والباقي في النص ===== */
const DX=10.5,SIDE_BACK=-1,SIDE_SCREEN=1; /* غيّر الإشارتين لو عايز تبدّل الجهتين */
const SCR=['زجاج الشاشة','شاشة (','بصمة','كاميرا أمامية'],BCK=['ظهر (','كاميرا خلفية','فلاش LED','مستشعر إضافي'];
parts.forEach(p=>{p.exN=p.ex.clone();const dir=SCR.some(k=>p.name.includes(k))?SIDE_SCREEN:BCK.some(k=>p.name.includes(k))?SIDE_BACK:0;
 p.exN.z*=1.6;p.ex.copy(p.exN);p.exS=new T.Vector3(dir?dir*DX:p.ex.x,p.ex.y,p.exN.z*.4);p.exT=p.exN;p.pull=new T.Vector3();p.pullT=new T.Vector3()});
/* مكان القطعة الأصلي (إطار ذهبي) + خط متقطع يوريك القطعة طالعة منين */
const PULL=7,V0=new T.Vector3(),Q0=new T.Quaternion(),ghost=new T.LineSegments(new T.EdgesGeometry(new T.BoxGeometry(1,1,1)),new T.LineBasicMaterial({color:0xC8F000,transparent:true,opacity:.85})),trail=new T.Line(new T.BufferGeometry().setFromPoints([new T.Vector3(),new T.Vector3(0,0,1)]),new T.LineDashedMaterial({color:0xC8F000,dashSize:.55,gapSize:.35}));
ghost.visible=trail.visible=false;trail.frustumCulled=false;world.add(ghost,trail);
/* الواجهة */
const lab=document.getElementById('lab'),chipsEl=document.getElementById('chips'),HINT='اسحب للتدوير، واضغط على أي قطعة لفكّها (ابدأ بالظهر)';
lab.textContent=HINT;chipsEl.hidden=true;
parts.forEach(p=>{const b=document.createElement('button');b.textContent=p.name;b.onclick=()=>toggle(p);p.btn=b;chipsEl.appendChild(b)});
let tr={x:.2,y:-.7},cr={x:.2,y:-.7},base=40,zm=1,dist=40,tdist=40,toff=new T.Vector3(),sel=null,side=false;
function retarget(){tdist=base*zm*(side&&!sel?(cam.aspect<.8?2:1.5):1)*(parts.some(p=>p.out)?1.5:1)}
function select(p){sel=p;parts.forEach(q=>{q.fade=1;q.btn.classList.toggle('on',q===p);const e=q===p?0x3a4400:null;q.ms.forEach(m=>{if(m.material.emissive)m.material.emissive.setHex(e===null?m.userData.be:e)})});
 lab.textContent=p?p.name:HINT;br.hidden=!p;ghost.visible=trail.visible=!!p;if(p){const s=p.bbS;ghost.scale.set(Math.max(s.x,.2),Math.max(s.y,.2),Math.max(s.z,.2));ghost.position.copy(p.bbC)}parts.forEach(q=>{if(q!==p)q.pullT.set(0,0,0)});
 toff.set(0,0,0);upd();retarget()}

const setMode=sd=>{clearCine();gx=true;parts.forEach(q=>q.out=false);side=sd;parts.forEach(p=>{p.exT=sd?p.exS:p.exN;p.at=1});if(sd)tr.y=-.45;select(null);retarget()};
document.getElementById('bx').onclick=()=>setMode(false);
document.getElementById('bs').onclick=()=>setMode(true);
document.getElementById('ba').onclick=()=>{clearCine();gx=false;parts.forEach(q=>q.out=false);side=false;parts.forEach(p=>{p.exT=p.exN;p.at=0});select(null);retarget()};
document.getElementById('bf').onclick=()=>{fa={t:0,y:tr.y}};
/* ===== العرض السينمائي: طبقات متوازية بزاوية جانبية زي الصورة المرجعية ===== */
const CZ=[['ظهر (',-27],['لوحة الكاميرات',-22],['كاميرا خلفية',-20.5],['فلاش',-20.5],['مستشعر',-20.5],['ملف الشحن',-17],['هوائي',-17],['غرفة التبريد',-14],['وسادة نحاس',-11.5],['بطارية',-11],['فلاتة',-5],['بصمة',9],['كاميرا أمامية',9],['شاشة (',13],['زجاج',20],['فريم',0]];
function clearCine(){parts.forEach(p=>p.rz=0)}
document.getElementById('bz').onclick=()=>{gx=true;parts.forEach(q=>q.out=false);side=false;let j=0;
 parts.forEach(p=>{const n=p.name,c=CZ.find(a=>n.startsWith(a[0])),z=c?c[1]:-8,ln=n.startsWith('كاميرا خلفية'),sd=['زر التشغيل','أزرار','قلم','درج'].some(k=>n.startsWith(k));
  p.exT=new T.Vector3(sd?-13:ln?-9:0,0,sd?-12:z-(ln?j++*.7:0));p.at=1;p.rz=sd||ln?0:z*.004});
 tr.x=.18;tr.y=-.85;zm=1.6;select(null);retarget()};
const br=document.getElementById('br');br.onclick=()=>{if(!sel)return;if(!sel.out){sel.at=0;select(null);return}const bl=parts.filter(q=>q.out&&q.rq.includes(sel));if(bl.length){lab.textContent='رجّع الأول: '+nm(bl);return}sel.out=false;sel.at=0;select(null)};

const bc=document.getElementById('bc');bc.onclick=()=>{chipsEl.hidden=!chipsEl.hidden;bc.setAttribute('aria-pressed',!chipsEl.hidden);size();fr=30};
const pts=new Map();let pd=0;const pdist=()=>{const a=[...pts.values()];return a.length<2?0:Math.hypot(a[0].x-a[1].x,a[0].y-a[1].y)};
document.getElementById('zi').onclick=()=>{zm=Math.max(.3,zm/1.25);retarget()};document.getElementById('zo').onclick=()=>{zm=Math.min(2.5,zm*1.25);retarget()};
const ray=new T.Raycaster(),v2=new T.Vector2();let dn=null,moved=0,vy=0,fa=null;
cv.addEventListener('pointerdown',e=>{pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pts.size>1){dn=null;pd=pdist();cv.setPointerCapture(e.pointerId);return}dn={x:e.clientX,y:e.clientY};moved=0;vy=0;fa=null;cv.setPointerCapture(e.pointerId)});
cv.addEventListener('pointermove',e=>{if(pts.has(e.pointerId))pts.set(e.pointerId,{x:e.clientX,y:e.clientY});if(pts.size>1){const d=pdist();if(pd>0&&d>0){zm=Math.max(.3,Math.min(2.5,zm*pd/d));retarget()}pd=d;return}if(!dn)return;const dx=e.clientX-dn.x,dy=e.clientY-dn.y;dn.x=e.clientX;dn.y=e.clientY;moved+=Math.abs(dx)+Math.abs(dy);tr.y+=dx*.008;tr.x=Math.max(-1.3,Math.min(1.3,tr.x+dy*.006))});
cv.addEventListener('pointerup',e=>{pts.delete(e.pointerId);if(dn&&moved<6){const r=cv.getBoundingClientRect();v2.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(v2,cam);const h=ray.intersectObjects(meshes,false).filter(x=>x.object.userData.p.op>.5)[0];if(h)toggle(h.object.userData.p);else select(null)}dn=null});
cv.addEventListener('pointercancel',e=>{pts.delete(e.pointerId);dn=null});
cv.addEventListener('wheel',e=>{if(!(e.ctrlKey||e.metaKey))return;e.preventDefault();zm=Math.max(.3,Math.min(2.5,zm*(1+e.deltaY*.001)));retarget()},{passive:false});
function size(){const w=cv.clientWidth,h=cv.clientHeight;if(!w||!h)return;R.setSize(w,h,false);cam.aspect=w/h;cam.updateProjectionMatrix();base=(cam.aspect<.8?46:cam.aspect<1.3?38:32);retarget()}
addEventListener('resize',size);size();dist=tdist;new ResizeObserver(()=>{size();fr=30}).observe(box);

const bcI=new T.Matrix4(),bcR=new T.Ray(),bcH=new T.Vector3();
function bxcast(rc,out){const g=this.geometry;if(!g.boundingBox)g.computeBoundingBox();bcI.copy(this.matrixWorld).invert();bcR.copy(rc.ray).applyMatrix4(bcI);if(!bcR.intersectBox(g.boundingBox,bcH))return;if(this.userData.p.name==='فريم (الإطار التيتانيوم)'&&Math.abs(bcH.x)<3.5&&Math.abs(bcH.y)<7.7)return;bcH.applyMatrix4(this.matrixWorld);out.push({distance:rc.ray.origin.distanceTo(bcH),point:bcH.clone(),object:this})}

{const al=[...new Set(meshes.map(m=>m.material))];al.forEach(t=>{t.transparent=true;t.needsUpdate=true});R.compile(S,cam);meshes.forEach(m=>{m.material.transparent=m.userData.bt;m.material.needsUpdate=true})}
let fr=4,sh=3,fc=0,last=performance.now();addEventListener('resize',()=>{fr=30});
function loop(t){if(!vis){last=t;requestAnimationFrame(loop);return}const dt=Math.min(.05,(t-last)/1000);last=t;const k=1-Math.exp(-dt*5.5),kr=1-Math.exp(-dt*14),kd=1-Math.exp(-dt*7);
 if(fa){fa.t+=dt/.9;const e=fa.t>=1?1:fa.t*fa.t*(3-2*fa.t);tr.y=fa.y+Math.PI*e;if(fa.t>=1)fa=null}
 if(!dn&&Math.abs(vy)>1e-4){tr.y+=vy*dt*60;vy*=Math.pow(.93,dt*60)}
 cr.x+=(tr.x-cr.x)*kr;cr.y+=(tr.y-cr.y)*kr;pivot.rotation.set(cr.x,cr.y,0);if(glareT)glareT.offset.set(.25+Math.sin(cr.y)*.2,Math.max(0,Math.min(.4,.2-cr.x*.15)));
 for(const p of parts)if(p.out){const i=p.slot,A=SLA[i%SLA.length]*Math.PI/180,rg=Math.floor(i/SLA.length),sc=p.size>12?.42:p.size>6?.7:1;p.sc=sc;V0.set(Math.sin(A)*(9+3*rg),Math.cos(A)*(13.5+3*rg),5).applyQuaternion(Q0.copy(pivot.quaternion).invert());p.pullT.copy(V0).sub(p.p0).sub(VB.copy(p.bbC).sub(p.p0).multiplyScalar(sc)).sub(p.exT)}
 toff.set(0,0,0);
 world.position.lerp(toff,k);dist+=(tdist-dist)*kd;cam.position.set(0,0,dist);
 for(const p of parts){p.ex.lerp(p.exT,k);p.a+=(p.at-p.a)*k;if(p.name.startsWith('لوحة الكاميرات')){const open=p.a>.05;p.g.visible=open;p.fade=open?1:0}p.pull.lerp(p.pullT,k);{const ts=p.out?(p.sc||1):1,s2=p.a*p.a*(3-2*p.a);p.g.scale.setScalar(1+(ts-1)*s2)}p.g.position.copy(p.ex).add(p.pull).multiplyScalar(p.a*p.a*(3-2*p.a)).add(p.p0);
  p.g.rotation.z=(p.rz||0)*(p.a*p.a*(3-2*p.a));p.op+=(p.fade-p.op)*k;if(p.ar){const v=p.ex;if(p.a>.4&&p.op>.5&&v.lengthSq()>.04){p.ar.visible=true;p.ar.quaternion.setFromUnitVectors(UP,V1.copy(v).normalize())}else p.ar.visible=false}if(Math.abs(p.fade-p.op)<.005)p.op=p.fade;
  if(p.op!==p.lo){p.lo=p.op;for(const m of p.ms){const u=m.userData,mt=m.material,tp=u.bt||p.op<.999;mt.opacity=u.bo*p.op;if(mt.transparent!==tp){mt.transparent=tp;mt.needsUpdate=true}}}}
 if(sel&&ghost.visible){const a=trail.geometry.attributes.position,o=sel.bbC.clone().sub(sel.p0).add(sel.g.position);a.setXYZ(0,sel.bbC.x,sel.bbC.y,sel.bbC.z);a.setXYZ(1,o.x,o.y,o.z);a.needsUpdate=true;trail.computeLineDistances();ghost.material.opacity=.85*Math.min(1,sel.a*3);trail.visible=sel.a>.02;fr=Math.max(fr,1)}
 let mv=Math.abs(tr.x-cr.x)+Math.abs(tr.y-cr.y)+Math.abs(tdist-dist)+world.position.distanceTo(toff)+Math.abs(vy);let pm2=world.position.distanceTo(toff);for(const p of parts)pm2+=p.pull.distanceTo(p.pullT)+p.ex.distanceTo(p.exT)+Math.abs(p.at-p.a)+Math.abs(p.fade-p.op);mv+=pm2;if(pm2>1e-4||sh>0){if(pm2<=1e-4||(fc++&1))R.shadowMap.needsUpdate=true;sh=pm2>1e-4?3:sh-1}if(mv>3e-4||dn)fr=4;if(fr>0){fr--;R.render(S,cam)}ovl();requestAnimationFrame(loop)}
addEventListener('load',()=>{size();fr=30});
new IntersectionObserver(es=>{vis=es[0].isIntersecting;if(vis)fr=30}).observe(box);requestAnimationFrame(loop);
}
(function(){var go=function(){var d=document.getElementById('ld'),f=function(){if(d)d.textContent='تعذر تحميل المجسم، جرّب تحديث الصفحة'},e=document.createElement('script');e.src='https://cdnjs.cloudflare.com/ajax/libs/three.js/r128/three.min.js';e.onload=function(){try{initPhone();if(d)d.remove()}catch(x){f();console.error(x)}};e.onerror=f;document.head.appendChild(e)};
var later=function(){if(window.requestIdleCallback)requestIdleCallback(go,{timeout:1800});else setTimeout(go,700)};
if(document.readyState==='complete')later();else addEventListener('load',later)})();
</script>
</body>
</html>
