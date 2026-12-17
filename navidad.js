/* Pizzas Happy · Temática navideña automática
   Se activa sola del 1 de diciembre al 6 de enero.
   Para verla antes o fuera de fechas: agrega ?tema=navidad al link.
   Para apagarla: ?tema=normal */
(function () {
  var q = location.search.match(/tema=(\w+)/), force = q ? q[1] : null;
  var d = new Date(), m = d.getMonth(), day = d.getDate();
  var on = force ? force === 'navidad' : (m === 11 || (m === 0 && day <= 6));
  if (!on) return;
  window.PH_NAVIDAD = true;
  var de = document.documentElement;
  de.className += ' navidad';

  var CAPSVG = "<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 300 26' preserveAspectRatio='none'><path d='M0 15 Q4 7 14 9 Q20 0 36 5 Q46 -1 64 4 Q80 -2 100 5 Q118 -1 138 4 Q156 -2 176 5 Q196 -1 214 4 Q232 -2 250 5 Q268 0 282 7 Q296 7 300 15 L300 18 Q292 20 284 18 Q280 25 272 18 Q250 21 232 18 Q226 23 218 18 Q190 21 160 18 Q152 26 144 18 Q110 21 90 18 Q84 24 78 18 Q50 21 30 18 Q24 22 18 18 Q8 20 0 18 Z' fill='white' stroke='%23d5e8ff' stroke-width='.8'/></svg>";
  var CAP = 'url("data:image/svg+xml,' + encodeURIComponent(CAPSVG) + '")';
  var css = [
    'html.navidad:root{--bg:#0c1d16;--card:#183224;--yel:#ffd95a;--red:#d4202f;--mut:#d6ead9;--ink:#fffdf5}',
    'html.navidad body{padding-top:20px}',
    'html.navidad main{position:relative;z-index:1}',
    'html.navidad input,html.navidad textarea{background:#08150f;border-color:#3f6b4c}',
    'html.navidad .combo,html.navidad .fl,html.navidad .cart{background:rgba(24,50,36,.68)}',
    'html.navidad .slot{background:rgba(10,30,20,.68);border-color:#3f6b4c}',
    'html.navidad .fl{border-color:#3f6b4c}',
    'html.navidad .conf{background:#1e9e55;border-color:#fff;color:#fff}',
    'html.navidad .note,html.navidad .info{color:var(--mut)}',
    /* nieve sobre botones */
    'html.navidad .combo::before,html.navidad .add::before,html.navidad .conf::before,html.navidad .send a::before,html.navidad a.btn.menu::before{content:"";position:absolute;top:-14px;left:5%;right:5%;height:26px;pointer-events:none;z-index:2;filter:drop-shadow(0 1px 1px rgba(140,185,235,.85));background:' + CAP + ' no-repeat;background-size:100% 100%}',
    'html.navidad .add::before,html.navidad .conf::before,html.navidad .send a::before{left:14%;right:14%;top:-12px;height:22px}',
    'html.navidad .add,html.navidad .conf,html.navidad .send a,html.navidad a.btn.menu{position:relative}',
    '.nv-orn{position:absolute;left:10px;top:8px;font-size:1.3rem;pointer-events:none}',
    /* letras: gorro de Santa, astas y esferas */
    'html.navidad .top h1{position:relative;display:inline-block;padding:68px 22px 6px;font-weight:900;color:#fff7e6;-webkit-text-stroke:1.5px #8d1420;text-shadow:3px 3px 0 #d4202f}',
    'html.navidad .step.big h2{color:#fff7e6;-webkit-text-stroke:1px #8d1420;text-shadow:2px 2px 0 #d4202f}',
    '.nv-hat{position:absolute;left:0;top:0;width:38px;height:30px;transform-origin:50% 100%;background:url("data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2092%2072%22%3E%3Cdefs%3E%3ClinearGradient%20id=%22r%22%20x1=%220%22%20y1=%220%22%20x2=%221%22%20y2=%221%22%3E%3Cstop%20offset=%220%22%20stop-color=%22%23ff5a5f%22/%3E%3Cstop%20offset=%22.5%22%20stop-color=%22%23d4202f%22/%3E%3Cstop%20offset=%221%22%20stop-color=%22%238d1420%22/%3E%3C/linearGradient%3E%3ClinearGradient%20id=%22w%22%20x1=%220%22%20y1=%220%22%20x2=%220%22%20y2=%221%22%3E%3Cstop%20offset=%220%22%20stop-color=%22%23ffffff%22/%3E%3Cstop%20offset=%221%22%20stop-color=%22%23d3dbe8%22/%3E%3C/linearGradient%3E%3CradialGradient%20id=%22p%22%20cx=%22.4%22%20cy=%22.35%22%20r=%22.7%22%3E%3Cstop%20offset=%220%22%20stop-color=%22%23ffffff%22/%3E%3Cstop%20offset=%221%22%20stop-color=%22%23cdd6e5%22/%3E%3C/radialGradient%3E%3C/defs%3E%3Cpath%20d=%22M22%2052C20%2032%2032%2014%2052%208C44%202%2032%206%2024%2018C36%2014%2052%2016%2062%2024C72%2032%2082%2038%2090%2046L88%2054Z%22%20fill=%22url(%23r)%22%20stroke=%22%237a0f1b%22%20stroke-width=%221.4%22%20stroke-linejoin=%22round%22/%3E%3Cpath%20d=%22M40%2040C40%2030%2044%2022%2052%2016%22%20fill=%22none%22%20stroke=%22%23ff9a9e%22%20stroke-opacity=%22.65%22%20stroke-width=%222.4%22%20stroke-linecap=%22round%22/%3E%3Cpath%20d=%22M52%2030C58%2036%2062%2042%2063%2048M70%2038C74%2042%2077%2046%2078%2050%22%20fill=%22none%22%20stroke=%22%237a0f1b%22%20stroke-opacity=%22.35%22%20stroke-width=%221.3%22%20stroke-linecap=%22round%22/%3E%3Cpath%20d=%22M60%2048C70%2047%2080%2046%2087%2045L86%2052L64%2054Z%22%20fill=%22%237a0f1b%22%20opacity=%22.3%22/%3E%3Cpath%20d=%22M20%2050C19%2043%2026%2041%2029%2044C31%2038%2038%2038%2041%2042C44%2037%2052%2038%2054%2043C59%2040%2065%2041%2066%2046C71%2044%2076%2045%2076%2049C81%2047%2088%2044%2090%2040C91%2046%2090%2052%2084%2053C85%2058%2079%2060%2075%2057C72%2062%2065%2061%2063%2057C59%2061%2052%2060%2051%2056C46%2060%2039%2059%2038%2055C33%2059%2026%2058%2025%2054C21%2056%2015%2054%2020%2050Z%22%20fill=%22url(%23w)%22%20stroke=%22%239fb0c8%22%20stroke-width=%221%22%20stroke-linejoin=%22round%22/%3E%3Cpath%20d=%22M26%2049C34%2047%2044%2049%2052%2048C62%2047%2072%2045%2084%2042%22%20fill=%22none%22%20stroke=%22%23b9c6da%22%20stroke-width=%221.1%22%20stroke-linecap=%22round%22/%3E%3Cg%20fill=%22url(%23p)%22%20stroke=%22%239fb0c8%22%20stroke-width=%22.9%22%3E%3Ccircle%20cx=%2224%22%20cy=%2220%22%20r=%227.5%22/%3E%3Ccircle%20cx=%2218%22%20cy=%2217%22%20r=%224%22/%3E%3Ccircle%20cx=%2230%22%20cy=%2216%22%20r=%223.8%22/%3E%3Ccircle%20cx=%2219%22%20cy=%2225%22%20r=%223.8%22/%3E%3Ccircle%20cx=%2229%22%20cy=%2225%22%20r=%223.6%22/%3E%3C/g%3E%3Ccircle%20cx=%2224%22%20cy=%2220%22%20r=%226.6%22%20fill=%22url(%23p)%22/%3E%3C/svg%3E") no-repeat;background-size:contain;-webkit-text-stroke:0;pointer-events:none;z-index:2}',
    '.nv-ant{position:absolute;left:0;top:0;width:100%;height:62px;background:url("data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%20300%2062%22%20preserveAspectRatio=%22none%22%3E%3Cdefs%3E%3ClinearGradient%20id=%22a%22%20x1=%220%22%20y1=%221%22%20x2=%220%22%20y2=%220%22%3E%3Cstop%20offset=%220%22%20stop-color=%22%237a4f26%22/%3E%3Cstop%20offset=%221%22%20stop-color=%22%23c79b63%22/%3E%3C/linearGradient%3E%3C/defs%3E%3Cg%20fill=%22none%22%20stroke-linecap=%22round%22%20stroke-linejoin=%22round%22%3E%3Cg%20stroke=%22%233a2412%22%20stroke-width=%226.4%22%3E%3Cpath%20d=%22M54%2060C42%2052%2028%2040%2020%2026C15%2017%2014%2010%2016%203%22/%3E%3Cpath%20d=%22M38%2046C30%2042%2020%2040%208%2038%22/%3E%3Cpath%20d=%22M26%2033C20%2030%2012%2028%206%2021%22/%3E%3Cpath%20d=%22M60%2060C90%2056%20130%2048%20168%2031C182%2025%20192%2016%20197%204%22/%3E%3Cpath%20d=%22M92%2055C100%2046%20102%2038%20100%2028%22/%3E%3Cpath%20d=%22M122%2049C130%2040%20132%2030%20130%2020%22/%3E%3Cpath%20d=%22M152%2040C160%2032%20164%2024%20162%2014%22/%3E%3Cpath%20d=%22M168%2031C180%2031%20192%2033%20204%2029%22/%3E%3C/g%3E%3Cg%20stroke=%22url(%23a)%22%20stroke-width=%223.8%22%3E%3Cpath%20d=%22M54%2060C42%2052%2028%2040%2020%2026C15%2017%2014%2010%2016%203%22/%3E%3Cpath%20d=%22M38%2046C30%2042%2020%2040%208%2038%22/%3E%3Cpath%20d=%22M26%2033C20%2030%2012%2028%206%2021%22/%3E%3Cpath%20d=%22M60%2060C90%2056%20130%2048%20168%2031C182%2025%20192%2016%20197%204%22/%3E%3Cpath%20d=%22M92%2055C100%2046%20102%2038%20100%2028%22/%3E%3Cpath%20d=%22M122%2049C130%2040%20132%2030%20130%2020%22/%3E%3Cpath%20d=%22M152%2040C160%2032%20164%2024%20162%2014%22/%3E%3Cpath%20d=%22M168%2031C180%2031%20192%2033%20204%2029%22/%3E%3C/g%3E%3Cg%20stroke=%22%23ecd0a0%22%20stroke-width=%221%22%20opacity=%22.75%22%3E%3Cpath%20d=%22M58%2057C90%2053%20128%2045%20166%2028%22/%3E%3Cpath%20d=%22M52%2057C41%2049%2029%2038%2022%2025%22/%3E%3C/g%3E%3C/g%3E%3C/svg%3E") no-repeat;background-size:100% 100%;pointer-events:none;z-index:0}',
    '.nv-o1{position:absolute;left:calc(33% - 9px);top:28px;width:18px;height:34px;background:url("data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2034%22%3E%3Cdefs%3E%3CclipPath%20id=%22c%22%3E%3Ccircle%20cx=%2212%22%20cy=%2221%22%20r=%2211%22/%3E%3C/clipPath%3E%3CradialGradient%20id=%22g%22%20cx=%22.35%22%20cy=%22.3%22%20r=%22.8%22%3E%3Cstop%20offset=%220%22%20stop-color=%22%23fff%22%20stop-opacity=%22.55%22/%3E%3Cstop%20offset=%22.5%22%20stop-color=%22%23fff%22%20stop-opacity=%220%22/%3E%3C/radialGradient%3E%3C/defs%3E%3Cpath%20d=%22M12%200V6%22%20stroke=%22%23555%22%20stroke-width=%221%22/%3E%3Crect%20x=%229%22%20y=%225%22%20width=%226%22%20height=%224%22%20rx=%221%22%20fill=%22%23d9b24c%22%20stroke=%22%238a6a1c%22%20stroke-width=%22.6%22/%3E%3Ccircle%20cx=%2212%22%20cy=%2221%22%20r=%2211%22%20fill=%22%231e9e55%22/%3E%3Cg%20clip-path=%22url(%23c)%22%3E%3Cg%20fill=%22%23fff%22%3E%3Ccircle%20cx=%227%22%20cy=%2218%22%20r=%221.6%22/%3E%3Ccircle%20cx=%2217%22%20cy=%2218%22%20r=%221.6%22/%3E%3Ccircle%20cx=%2212%22%20cy=%2225%22%20r=%221.6%22/%3E%3C/g%3E%3Cpath%20d=%22M1%2021H23%22%20stroke=%22%23d4202f%22%20stroke-width=%222.4%22/%3E%3C/g%3E%3Ccircle%20cx=%2212%22%20cy=%2221%22%20r=%2211%22%20fill=%22url(%23g)%22%20stroke=%22%232a1410%22%20stroke-width=%221.2%22/%3E%3C/svg%3E") no-repeat;background-size:100% 100%;-webkit-text-stroke:0;pointer-events:none;z-index:1}',
    '.nv-o2{position:absolute;left:calc(43% - 9px);top:20px;width:18px;height:42px;background:url("data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2042%22%3E%3Cdefs%3E%3CclipPath%20id=%22c%22%3E%3Ccircle%20cx=%2212%22%20cy=%2229%22%20r=%2211%22/%3E%3C/clipPath%3E%3CradialGradient%20id=%22g%22%20cx=%22.35%22%20cy=%22.3%22%20r=%22.8%22%3E%3Cstop%20offset=%220%22%20stop-color=%22%23fff%22%20stop-opacity=%22.55%22/%3E%3Cstop%20offset=%22.5%22%20stop-color=%22%23fff%22%20stop-opacity=%220%22/%3E%3C/radialGradient%3E%3C/defs%3E%3Cpath%20d=%22M12%200V14%22%20stroke=%22%23555%22%20stroke-width=%221%22/%3E%3Crect%20x=%229%22%20y=%2213%22%20width=%226%22%20height=%224%22%20rx=%221%22%20fill=%22%23d9b24c%22%20stroke=%22%238a6a1c%22%20stroke-width=%22.6%22/%3E%3Ccircle%20cx=%2212%22%20cy=%2229%22%20r=%2211%22%20fill=%22%23d4202f%22/%3E%3Cg%20clip-path=%22url(%23c)%22%3E%3Cg%20stroke=%22%23fff%22%20stroke-width=%221.6%22%20stroke-linecap=%22round%22%3E%3Cpath%20d=%22M12%2021V37M5%2025L19%2033M19%2025L5%2033%22/%3E%3C/g%3E%3C/g%3E%3Ccircle%20cx=%2212%22%20cy=%2229%22%20r=%2211%22%20fill=%22url(%23g)%22%20stroke=%22%232a1410%22%20stroke-width=%221.2%22/%3E%3C/svg%3E") no-repeat;background-size:100% 100%;-webkit-text-stroke:0;pointer-events:none;z-index:1}',
    '.nv-o3{position:absolute;left:calc(54% - 10px);top:14px;width:20px;height:46px;background:url("data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20viewBox=%220%200%2024%2046%22%3E%3Cdefs%3E%3CclipPath%20id=%22c%22%3E%3Ccircle%20cx=%2212%22%20cy=%2233%22%20r=%2211%22/%3E%3C/clipPath%3E%3CradialGradient%20id=%22g%22%20cx=%22.35%22%20cy=%22.3%22%20r=%22.8%22%3E%3Cstop%20offset=%220%22%20stop-color=%22%23fff%22%20stop-opacity=%22.55%22/%3E%3Cstop%20offset=%22.5%22%20stop-color=%22%23fff%22%20stop-opacity=%220%22/%3E%3C/radialGradient%3E%3C/defs%3E%3Cpath%20d=%22M12%200V18%22%20stroke=%22%23555%22%20stroke-width=%221%22/%3E%3Crect%20x=%229%22%20y=%2217%22%20width=%226%22%20height=%224%22%20rx=%221%22%20fill=%22%23d9b24c%22%20stroke=%22%238a6a1c%22%20stroke-width=%22.6%22/%3E%3Ccircle%20cx=%2212%22%20cy=%2233%22%20r=%2211%22%20fill=%22%23d4202f%22/%3E%3Cg%20clip-path=%22url(%23c)%22%3E%3Cpath%20d=%22M1%2030Q6%2026%2012%2030T23%2030V36Q18%2040%2012%2036T1%2036Z%22%20fill=%22%231e9e55%22/%3E%3Cg%20fill=%22%23fff%22%3E%3Ccircle%20cx=%226%22%20cy=%2233%22%20r=%221.4%22/%3E%3Ccircle%20cx=%2212%22%20cy=%2233%22%20r=%221.4%22/%3E%3Ccircle%20cx=%2218%22%20cy=%2233%22%20r=%221.4%22/%3E%3C/g%3E%3C/g%3E%3Ccircle%20cx=%2212%22%20cy=%2233%22%20r=%2211%22%20fill=%22url(%23g)%22%20stroke=%22%232a1410%22%20stroke-width=%221.2%22/%3E%3C/svg%3E") no-repeat;background-size:100% 100%;-webkit-text-stroke:0;pointer-events:none;z-index:1}',
    /* fondo de cabaña (solo en el menú) */
    'html.nv-cabin:root{--bg:#2a1209;--card:#3a1c10;--mut:#f3dcc0}',
    'html.nv-cabin body{background:transparent}',
    'html.nv-forest body{background:transparent}',
    'html.nv-forest .top .tag{display:none}',
    'html.navidad{--x:0}',
    '.nv-mound{position:fixed;left:0;right:0;bottom:0;height:16px;z-index:-1;pointer-events:none}',
    '.nv-mound svg{display:block;width:100%;height:100%}',
    'html.nv-forest .fire{position:fixed;left:50%;right:auto;bottom:-28px;width:100vw;max-width:520px;margin:0;transform:translateX(-50%);z-index:-1}',
    'html.nv-forest .fire::after{content:"";position:absolute;z-index:-1;left:50%;bottom:18px;width:400px;height:30px;transform:translateX(-50%);background:radial-gradient(closest-side,rgba(255,140,50,.38),transparent) 70px 8px/260px 22px no-repeat,radial-gradient(closest-side,rgba(2,4,10,.6),transparent) 13px 4px/90px 17px no-repeat,radial-gradient(closest-side,rgba(2,4,10,.6),transparent) 297px 4px/90px 17px no-repeat,radial-gradient(closest-side,rgba(2,4,10,.55),transparent) 79px 10px/56px 11px no-repeat,radial-gradient(closest-side,rgba(2,4,10,.55),transparent) 265px 10px/56px 11px no-repeat,radial-gradient(closest-side,rgba(2,4,10,.5),transparent) 70px 6px/260px 18px no-repeat}',
    'html.nv-forest body{padding-top:0}',
    'html.nv-forest .work{background:rgba(10,20,44,.82);color:#e8eefc;border-color:#9db8e6;box-shadow:0 4px 14px rgba(0,0,0,.5)}',
    '#nv-forest{position:fixed;left:0;top:0;width:100%;height:100vh;height:100lvh;transform:translateZ(0);z-index:-1;overflow:hidden;pointer-events:none;background:#02040c}',
    '#nv-forest svg{position:absolute;left:0;top:0;width:100%;height:100%}',
    'html.nv-cabin .nv-snow{display:none}',
    'html.nv-cabin .combo,html.nv-cabin .fl,html.nv-cabin .cart{background:rgba(38,17,8,.86);box-shadow:0 4px 14px rgba(0,0,0,.55)}',
    'html.nv-cabin .fl{border:2px solid #e0a85a}',
    'html.nv-cabin #p-combos:has(.combo.on) .combo:not(.on),html.nv-cabin .flavors:has(.fl.sel~.fl.sel) .fl:not(.sel),html.nv-cabin .flavors:has(.badges u+u) .fl:not(.sel),html.nv-cabin .conf.done{opacity:.3;transition:opacity .35s}',
    'html.nv-cabin .conf.done{background:transparent;color:#8affb5;border-color:#25d366;box-shadow:none}',
    'html.nv-cabin .qrow{background:rgba(38,17,8,.86);box-shadow:0 4px 14px rgba(0,0,0,.55);border:2px solid #e0a85a}',
    'html.nv-cabin .soon>*:not(.soonmsg){opacity:.8}',
    'html.nv-cabin .soon .qrow{border-color:#9c9488}',
    'html.nv-cabin .soonmsg{background:rgba(52,40,32,.9);box-shadow:0 4px 14px rgba(0,0,0,.55)}',
    'html.nv-cabin .again,html.nv-cabin .locbtn,html.nv-cabin .sm,html.nv-cabin .dup,html.nv-cabin .line button.dup{background:rgba(38,17,8,.86);box-shadow:0 4px 14px rgba(0,0,0,.55)}',
    'html.nv-cabin .tab[data-soon],html.nv-cabin .tabs.glow .tab[data-soon]{background:rgba(52,40,32,.88);box-shadow:0 4px 14px rgba(0,0,0,.55)}',
    'html.nv-cabin .tab.on[data-soon]{background:rgba(70,58,48,.92)}',
    'html.nv-cabin .tab{box-shadow:0 3px 10px rgba(0,0,0,.5)}',
    'html.nv-cabin .slot{background:rgba(30,14,7,.7);border-color:#8a5a34}',
    '',
    'html.nv-cabin input,html.nv-cabin textarea{background:#1f0e06;border-color:#8a5a34}',
    '#nv-cabin{position:fixed;left:0;top:0;width:100%;height:100vh;height:100lvh;transform:translateZ(0);z-index:-1;overflow:hidden;pointer-events:none;background:#2a1209}',
    '#nv-cabin svg{position:absolute;left:0;top:0;width:100%;height:100%}',
    '#nv-cabin::after{content:"";position:absolute;inset:0;background:linear-gradient(rgba(18,7,2,.55),rgba(18,7,2,.34) 55%,rgba(18,7,2,.22))}',
    '.cb-fl{transform-box:fill-box;transform-origin:50% 100%;animation:cbfl 1.1s ease-in-out infinite}',
    '.cb-fl.b{animation-duration:.8s;animation-direction:reverse}',
    '.cb-fl.c{animation-duration:.6s}',
    '@keyframes cbfl{0%,100%{transform:scale(1,1) skewX(0)}30%{transform:scale(.93,1.08) skewX(3deg)}60%{transform:scale(1.06,.93) skewX(-3deg)}}',
    '.cb-glow{animation:cbgl 2.4s ease-in-out infinite}',
    '@keyframes cbgl{0%,100%{opacity:.8}40%{opacity:1}70%{opacity:.7}}',
    '.cb-sp{transform-box:fill-box;animation:cbsp 3.5s ease-out infinite;opacity:0}',
    '@keyframes cbsp{0%{transform:translate(0,0);opacity:0}10%{opacity:1}100%{transform:translate(var(--dx,0),-520px);opacity:0}}',
    '.cb-cf{transform-box:fill-box;transform-origin:50% 100%;animation:cbcf .7s ease-in-out infinite alternate}',
    '@keyframes cbcf{from{transform:scale(1,.85)}to{transform:scale(.92,1.12)}}',
    '.cb-sn{animation:cbsn 4s linear infinite;opacity:0}',
    '@keyframes cbsn{0%{transform:translateY(0);opacity:0}10%{opacity:.9}100%{transform:translateY(260px);opacity:0}}',
    '.nv-bel{transform-box:fill-box;transform-origin:50% 50%;animation:nvbel 3.2s ease-in-out infinite}',
    '@keyframes nvbel{0%,100%{transform:scale(.65);opacity:.7}50%{transform:scale(1.4);opacity:1}}',
    '#nvSleigh *{vector-effect:non-scaling-stroke;stroke-width:.45px}',
    '.nv-bob{animation:nvbob var(--sp,.8s) ease-in-out infinite}',
    '@keyframes nvbob{0%,100%{transform:translateY(0)}25%,75%{transform:translateY(-1.6px)}50%{transform:translateY(-.4px)}}',
    '.nv-leg{animation:nvleg var(--sp,.9s) ease-in-out infinite}',
    '.nv-leg.B{animation-direction:reverse}',
    '.nv-leg.p1{animation-delay:calc(var(--sp,.9s)*-.25)}',
    '.nv-leg.p2{animation-delay:calc(var(--sp,.9s)*-.5)}',
    '.nv-leg.p3{animation-delay:calc(var(--sp,.9s)*-.75)}',
    '@keyframes nvleg{0%,100%{transform:rotate(-26deg)}50%{transform:rotate(26deg)}}',
    '.nv-head{animation:nvhead var(--sp,2s) ease-in-out infinite}',
    '@keyframes nvhead{0%,100%{transform:rotate(-4deg)}35%{transform:rotate(9deg)}70%{transform:rotate(-1deg)}}',
    '.nv-ear{animation:nvear 2.6s ease-in-out infinite}',
    '@keyframes nvear{0%,80%,100%{transform:rotate(0)}86%{transform:rotate(-16deg)}92%{transform:rotate(7deg)}}',
    '.nv-tail{animation:nvtail .8s ease-in-out infinite alternate}',
    '@keyframes nvtail{from{transform:rotate(-12deg)}to{transform:rotate(15deg)}}',
    '.nv-hop{animation:nvhop .9s ease-out infinite}',
    '@keyframes nvhop{0%,58%,100%{transform:translateY(0) scale(1,1)}12%{transform:translateY(1px) scale(1.04,.93)}34%{transform:translateY(-13px) scale(.96,1.05)}}',
    '.nv-rb .nv-hop{animation:nvhop2 var(--hp,1.4s) ease-in-out infinite}',
    '@keyframes nvhop2{0%{transform:translateY(0) scale(1,1)}8%{transform:translateY(1px) scale(1.06,.9)}25%{transform:translateY(-14px) scale(.96,1.05)}45%{transform:translateY(0) scale(1.04,.94)}55%,100%{transform:translateY(0) scale(1,1)}}',
    '.nv-rb .nv-leg{animation:nvrbA var(--hp,1.4s) ease-in-out infinite}',
    '.nv-rb .nv-leg.B{animation:nvrbB var(--hp,1.4s) ease-in-out infinite}',
    '@keyframes nvrbA{0%{transform:rotate(-24deg)}22%{transform:rotate(30deg)}45%,100%{transform:rotate(-24deg)}}',
    '@keyframes nvrbB{0%{transform:rotate(10deg)}22%{transform:rotate(-24deg)}45%,100%{transform:rotate(10deg)}}',
    '.nv-face{opacity:0;transform:scaleX(.2)}',
    '.nv-neck{opacity:0;transition:opacity .2s}',
    '.nv-turn .nv-neck{opacity:1}',
    '.nv-turn .nv-head{animation:none!important;opacity:0;transform:scaleX(.2);transition:transform .25s ease-in,opacity .25s}',
    '.nv-turn .nv-face{opacity:1;transform:scaleX(1);transition:transform .3s ease-out .2s,opacity .01s .2s}',
    '.nv-stand .nv-leg,.nv-stand .nv-bob,.nv-stand .nv-hop{animation:none!important}',
    '.nv-sn{animation:nvsn 1.5s ease-in-out infinite}',
    '@keyframes nvsn{0%,100%{transform:translateY(0) rotate(0)}15%{transform:translateY(-1.6px) rotate(-5deg)}30%{transform:translateY(0) rotate(2deg)}45%{transform:translateY(-1.2px) rotate(-3deg)}60%{transform:translateY(.8px) rotate(0)}80%{transform:translateY(-.8px) rotate(3deg)}}',
    '.nv-nz{transform-box:fill-box;transform-origin:50% 50%;animation:nvnz .32s ease-in-out infinite alternate}',
    '@keyframes nvnz{from{transform:scale(1,1)}to{transform:scale(1.25,.8)}}',
    '.nv-fe{animation:nvfe 1.1s ease-in-out infinite}',
    '.nv-fe.R{animation-name:nvfeR;animation-delay:-.5s}',
    '@keyframes nvfe{0%,100%{transform:rotate(0)}20%{transform:rotate(-14deg)}40%{transform:rotate(6deg)}60%{transform:rotate(-9deg)}}',
    '@keyframes nvfeR{0%,100%{transform:rotate(0)}20%{transform:rotate(14deg)}40%{transform:rotate(-6deg)}60%{transform:rotate(9deg)}}',
    '.nv-front{position:fixed;left:0;top:0;width:100%;height:100%;z-index:-1;pointer-events:none;overflow:hidden}',
    '.nv-front svg{display:block;width:100%;height:100%}',
    '.nv-wing{animation:nvwing .42s ease-in-out infinite alternate}',
    '@keyframes nvwing{from{transform:rotate(22deg)}to{transform:rotate(-40deg)}}',
    '.cb-tw{animation:cbtw 1.8s ease-in-out infinite alternate}',
    '@keyframes cbtw{from{opacity:.25}to{opacity:1}}',
    '@media (prefers-reduced-motion: reduce){.cb-fl,.cb-glow,.cb-tw,.cb-sp,.cb-cf,.cb-sn{animation:none}}',
    /* adornos */
    '.nv-banner{display:inline-block;margin-top:8px;background:#d4202f;color:#fff;font-weight:900;font-size:.85rem;padding:4px 14px;border-radius:20px;box-shadow:0 0 10px rgba(212,32,47,.6)}',
    '.nv-cane{height:6px;width:60%;margin:10px auto 0;border-radius:4px;background:repeating-linear-gradient(45deg,#d4202f 0 8px,#fff 8px 16px)}',
    '.nv-lights{position:absolute;top:0;left:0;right:0;height:26px;display:flex;justify-content:space-around;pointer-events:none;z-index:3}',
    '.nv-lights:before{content:"";position:absolute;left:0;right:0;top:3px;height:2px;background:#0a2a1a}',
    '.nv-lights i{position:relative;width:9px;height:13px;border-radius:50% 50% 55% 55%;margin-top:4px;animation:nvtw 1.6s ease-in-out infinite}',
    '.nv-lights i:nth-child(even){margin-top:9px}',
    '@keyframes nvtw{0%,100%{opacity:1}50%{opacity:.25}}',
    '.nv-snow{position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:0}',
    '.top{position:relative}',
    '.nv-dog{position:absolute;right:14px;bottom:-4px;width:58px;height:58px;pointer-events:none;z-index:4}',
    '.nv-dog svg{width:100%;height:100%;overflow:visible}',
    '.nv-fl{transform-origin:32px 54px;animation:nvfl .5s ease-in-out infinite alternate}',
    '@keyframes nvfl{from{transform:scale(1,1) skewX(-2deg)}to{transform:scale(.93,1.08) skewX(3deg)}}',
    '.nv-sp{position:absolute;left:50%;top:14px;width:7px;height:11px;margin-left:-3px;border-radius:50% 50% 50% 50%/68% 68% 32% 32%;pointer-events:none;opacity:0}',
    '@media (prefers-reduced-motion: reduce){.nv-lights i,.nv-fl{animation:none}}'
  ].join('\n');
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function ready(fn) { if (document.body) fn(); else document.addEventListener('DOMContentLoaded', fn); }
  ready(function () {
    /* luces */
    var L = document.createElement('div'); L.className = 'nv-lights';
    var cols = [['#ff3040', '#ff3040'], ['#ffffff', '#cfe8ff'], ['#2ecc71', '#2ecc71']];
    for (var i = 0; i < 16; i++) {
      var b = document.createElement('i'), c = cols[i % 3];
      b.style.background = c[0]; b.style.boxShadow = '0 0 8px 2px ' + c[1];
      b.style.animationDelay = (-(i * 0.37) % 1.6).toFixed(2) + 's';
      L.appendChild(b);
    }
    /* sin foquitos arriba: ya no se agrega la hilera de luces */
    /* banner */
    var top = document.querySelector('.top');
    if (top) {
      var bn = document.createElement('div'); bn.className = 'nv-banner'; bn.textContent = '🎄 ¡Feliz Navidad!';
      top.appendChild(bn);
    }
    /* adornos del título */
    var h1 = document.querySelector('.top h1');
    if (h1) {
      [['nv-ant'],['nv-o1'],['nv-o2'],['nv-o3']].forEach(function (o) {
        var s = document.createElement('span'); s.className = o[0]; s.setAttribute('aria-hidden', 'true'); h1.appendChild(s);
      });
    }
    /* gorritos sobre letras del título */
    if (h1) {
      var HATS = [[0, -12], [8, 8], [11, -8]];
      var hatEls = HATS.map(function () { var s = document.createElement('span'); s.className = 'nv-hat'; s.setAttribute('aria-hidden', 'true'); h1.appendChild(s); return s; });
      var placeHats = function () {
        var node = null;
        for (var i = 0; i < h1.childNodes.length; i++) { if (h1.childNodes[i].nodeType === 3 && /\S/.test(h1.childNodes[i].nodeValue)) { node = h1.childNodes[i]; break; } }
        if (!node) return;
        var lead = node.nodeValue.search(/\S/), hb = h1.getBoundingClientRect();
        HATS.forEach(function (h, k) {
          var idx = lead + h[0]; if (idx >= node.nodeValue.length) return;
          var r = document.createRange(); r.setStart(node, idx); r.setEnd(node, idx + 1);
          var b = r.getBoundingClientRect(); if (!b.width) return;
          var el = hatEls[k], w = 38, hh = 30;
          el.style.left = (b.left - hb.left + b.width / 2 - w / 2 - 3) + 'px';
          el.style.top = (b.top - hb.top + (b.height * 0.27) - hh) + 'px';
          el.style.transform = 'rotate(' + h[1] + 'deg)';
        });
      };
      placeHats();
      window.addEventListener('load', placeHats);
      window.addEventListener('resize', placeHats);
      if (document.fonts && document.fonts.ready) document.fonts.ready.then(placeHats);
    }
    /* fondo de cabaña (foto 2), solo el menú */
/* Cabaña 2 (foto 2) — coordenadas de la foto 941x1672, se estira a la pantalla */
var buildCabin2 = function () {
  var seed = 7, rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  var S = [], i, j, x, y;
  var P = function () { for (var k = 0; k < arguments.length; k++) S.push(arguments[k]); };
  var C = function (x, y, r, f, ex) { return '<ellipse cx="' + x.toFixed(0) + '" cy="' + y.toFixed(0) + '" rx="' + (r * 1.218).toFixed(1) + '" ry="' + r + '" fill="' + f + '" ' + (ex || '') + '/>'; };
  P('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 941 1672" preserveAspectRatio="none">');
  P('<defs>',
    '<linearGradient id="a1" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6a3414"/><stop offset="1" stop-color="#a65e2a"/></linearGradient>',
    '<linearGradient id="a2" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8a4a1e"/><stop offset=".6" stop-color="#b06a30"/><stop offset="1" stop-color="#7a3e18"/></linearGradient>',
    '<pattern id="aLog" width="941" height="96" patternUnits="userSpaceOnUse"><rect width="941" height="96" fill="#a45a26"/><rect y="0" width="941" height="10" fill="#d58a46" opacity=".55"/><rect y="84" width="941" height="12" fill="#3a1a08"/><rect y="40" width="941" height="30" fill="#c27a3a" opacity=".25"/></pattern>',
    '<linearGradient id="aNight" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--w0)"/><stop offset=".6" style="stop-color:var(--w1)"/><stop offset="1" style="stop-color:var(--w2)"/></linearGradient><radialGradient id="aWinL" cx=".8" cy=".35" r=".6"><stop offset="0" stop-color="#e6f2ff" stop-opacity=".9"/><stop offset="1" stop-color="#e6f2ff" stop-opacity="0"/></radialGradient>',
    '<linearGradient id="aFloor" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c46a22"/><stop offset=".35" stop-color="#8a4418"/><stop offset="1" stop-color="#3a1a0a"/></linearGradient>',
    '<linearGradient id="aBr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a3a18"/><stop offset="1" stop-color="#f4902c"/></linearGradient>',
    '<linearGradient id="aGr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f8a3c"/><stop offset="1" stop-color="#0c3a1c"/></linearGradient>',
    '<linearGradient id="aLg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8a603c"/><stop offset=".5" stop-color="#4a2a18"/><stop offset="1" stop-color="#20100a"/></linearGradient>',
    '<linearGradient id="aF1" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ff7a00"/><stop offset=".6" stop-color="#ff4a00"/><stop offset="1" stop-color="#c81e00" stop-opacity="0"/></linearGradient>',
    '<linearGradient id="aF2" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#ffd21f"/><stop offset=".55" stop-color="#ff9a1a"/><stop offset="1" stop-color="#ff6a00" stop-opacity="0"/></linearGradient>',
    '<linearGradient id="aF3" x1="0" y1="1" x2="0" y2="0"><stop offset="0" stop-color="#fff6c8"/><stop offset=".6" stop-color="#ffdf5a"/><stop offset="1" stop-color="#ffb21f" stop-opacity="0"/></linearGradient>',
    '<radialGradient id="aGO"><stop offset="0" stop-color="#ff8a1f" stop-opacity=".7"/><stop offset=".5" stop-color="#ff6a10" stop-opacity=".25"/><stop offset="1" stop-color="#ff6a10" stop-opacity="0"/></radialGradient>',
    '<radialGradient id="aGY"><stop offset="0" stop-color="#ffe08a" stop-opacity=".65"/><stop offset="1" stop-color="#ffd95a" stop-opacity="0"/></radialGradient>',
    '<radialGradient id="aVig" cx=".5" cy=".5" r=".78"><stop offset=".5" stop-color="#1a0802" stop-opacity="0"/><stop offset="1" stop-color="#1a0802" stop-opacity=".65"/></radialGradient>',
    '<pattern id="aPl" width="44" height="44" patternUnits="userSpaceOnUse"><rect width="44" height="44" fill="#b01a22"/><rect y="6" width="44" height="10" fill="#2a0608" opacity=".55"/><rect x="6" width="10" height="44" fill="#2a0608" opacity=".55"/><rect y="28" width="44" height="3" fill="#f0c0a0" opacity=".5"/><rect x="28" width="3" height="44" fill="#f0c0a0" opacity=".5"/></pattern>',
    '<pattern id="aRug" width="64" height="40" patternUnits="userSpaceOnUse"><rect width="64" height="40" fill="#8f1d24"/><path d="M32 4L48 20L32 36L16 20Z" fill="none" stroke="#f0d9b8" stroke-width="3"/><circle cx="32" cy="20" r="4" fill="#f0d9b8"/></pattern>',
    '<clipPath id="aStc"><path d="M0 80L380 120L400 540H532V1190H0Z"/></clipPath>',
    '</defs>');

  /* techo */
  P('<rect width="941" height="340" fill="url(#a1)"/>');
  for (i = 0; i < 9; i++) P('<path d="M' + (i * 120 - 60) + ' 0L' + (i * 120 + 200) + ' 340" stroke="#4a2208" stroke-width="3" opacity=".35"/>');
  P('<path d="M40 0H150L110 160L20 150Z" fill="#7a3c16"/><path d="M40 0H60L30 150H20Z" fill="#c98040"/>',
    '<path d="M345 0H470L420 170L350 150Z" fill="#7a3c16"/><path d="M345 0H368L352 150H348Z" fill="#c98040"/>',
    '<path d="M690 0H790L560 300L500 300Z" fill="#7a3c16"/><path d="M690 0H710L520 300H500Z" fill="#c98040"/>');
  /* pared de troncos (derecha y fondo) */
  P('<rect y="330" width="941" height="870" fill="url(#aLog)"/>',
    '<path d="M500 300L941 120V340L500 360Z" fill="url(#aLog)" opacity=".9"/>');

  /* chimenea de piedra */
  P('<g clip-path="url(#aStc)"><rect width="560" height="1200" fill="#4a3626"/>');
  var cols = ['#8a6c4e', '#7a5e44', '#9a7a58', '#6a4e38', '#a2825e', '#74583e'];
  for (j = 0; j < 22; j++) {
    x = -50 - (j % 2) * 40; y = 80 + j * 52;
    while (x < 560) { var w = 70 + rnd() * 60; P('<rect x="' + x.toFixed(0) + '" y="' + y + '" width="' + (w - 6).toFixed(0) + '" height="46" rx="20" fill="' + cols[Math.floor(rnd() * 6)] + '"/>'); x += w; }
  }
  P('<rect width="560" height="1200" fill="url(#aGO)" opacity=".5"/></g>');

  /* guirnalda de la repisa */
  P('<path d="M0 500Q150 560 300 560T555 600" fill="none" stroke="#1a5a28" stroke-width="44" stroke-linecap="round"/>',
    '<path d="M0 500Q150 560 300 560T555 600" fill="none" stroke="#2f8a3c" stroke-width="22" stroke-linecap="round" stroke-dasharray="4 10"/>');
  /* repisa */
  P('<path d="M0 540H532V640H0Z" fill="url(#a2)"/><rect y="540" width="532" height="14" fill="#c98040"/><rect y="630" width="532" height="14" fill="#3a1a08" opacity=".6"/>',
    '<rect x="30" y="640" width="60" height="60" fill="#6a4a30"/><rect x="440" y="650" width="50" height="40" fill="#6a4a30"/>');
  P('<path d="M0 500Q150 560 300 560T555 600" fill="none" stroke="#2f8a3c" stroke-width="22" stroke-linecap="round" stroke-dasharray="4 10" opacity=".9"/>');
  for (i = 0; i < 30; i++) { x = 6 + i * 18.5; y = 505 + 48 * Math.sin(Math.min(1, x / 300) * Math.PI / 2) * (x < 300 ? 1 : 1) + (x > 300 ? (x - 300) * .3 - 0 : 0); P(C(x, y - 6 + (i % 3) * 6, 5, '#ffe29a', 'class="cb-tw" style="animation-delay:' + (i * .13).toFixed(2) + 's"')); }
  /* flores de pascua */
  [[185, 520], [358, 556]].forEach(function (p) { for (i = 0; i < 6; i++) { var a = i * 60 * Math.PI / 180; P('<ellipse cx="' + (p[0] + Math.cos(a) * 24).toFixed(0) + '" cy="' + (p[1] + Math.sin(a) * 24).toFixed(0) + '" rx="14" ry="26" transform="rotate(' + (i * 60 + 90) + ' ' + (p[0] + Math.cos(a) * 24).toFixed(0) + ' ' + (p[1] + Math.sin(a) * 24).toFixed(0) + ')" fill="#c01a24"/>'); } P(C(p[0], p[1], 9, '#e8b73a')); });

  /* corona navideña */
  P('<circle cx="250" cy="350" r="118" fill="none" stroke="#14501f" stroke-width="42"/><circle cx="250" cy="350" r="118" fill="none" stroke="#2f8a3c" stroke-width="22" stroke-dasharray="3 8"/>');
  for (i = 0; i < 60; i++) { var ang = rnd() * 6.283, rr = 102 + rnd() * 32; P(C(250 + Math.cos(ang) * rr * 1.05, 350 + Math.sin(ang) * rr, 5, i % 3 ? '#d4202f' : '#e8b73a')); }
  for (i = 0; i < 40; i++) { var an = i * 9 * Math.PI / 180; P(C(250 + Math.cos(an) * 118, 350 + Math.sin(an) * 118, 4, '#fff0a8', 'class="cb-tw" style="animation-delay:' + (i * .11).toFixed(2) + 's"')); }
  P('<path d="M250 250L196 222L184 290Z" fill="#b01a22"/><path d="M250 250L318 222L326 300Z" fill="#b01a22"/><path d="M250 250L214 370L240 330Z" fill="#8a0f16"/><path d="M250 250L316 390L290 340Z" fill="#8a0f16"/><circle cx="250" cy="250" r="22" fill="#c8202a"/>');

  /* linterna izquierda */
  P('<path d="M30 412H118V510H30Z" fill="#1a0f08"/><rect x="40" y="424" width="68" height="76" fill="#ffcf7a" opacity=".85"/><rect x="62" y="448" width="22" height="50" fill="#fff6dc"/><ellipse class="cb-cf" cx="73" cy="440" rx="8" ry="16" fill="#ffd24a"/><path d="M34 414Q74 340 114 414" fill="none" stroke="#1a0f08" stroke-width="8"/><circle cx="74" cy="340" r="9" fill="none" stroke="#1a0f08" stroke-width="5"/><circle class="cb-glow" cx="74" cy="460" r="110" fill="url(#aGY)"/>');
  /* linternas pequeñas */
  P('<rect x="340" y="466" width="40" height="64" fill="#1a0f08"/><rect x="346" y="476" width="28" height="48" fill="#ffcf7a" opacity=".85"/><ellipse class="cb-cf" cx="360" cy="486" rx="5" ry="10" fill="#ffd24a"/>',
    '<rect x="474" y="500" width="34" height="60" fill="#1a0f08"/><rect x="479" y="510" width="24" height="44" fill="#ffcf7a" opacity=".85"/><ellipse class="cb-cf" cx="491" cy="520" rx="4" ry="9" fill="#ffd24a"/>');
  /* muñeco de nieve */
  P(C(436, 520, 46, '#f6f6f8'), C(436, 458, 32, '#f6f6f8'),
    '<rect x="408" y="388" width="56" height="48" fill="#161616"/><rect x="392" y="428" width="88" height="14" rx="5" fill="#161616"/><rect x="408" y="420" width="56" height="9" fill="#c8202a"/>',
    '<path d="M438 460L488 466L438 474Z" fill="#f08a2a"/>', C(426, 450, 3, '#222'), C(448, 450, 3, '#222'),
    '<path d="M400 484Q436 508 472 484V506Q436 530 400 506Z" fill="#c8202a"/><path d="M458 500V545" stroke="#c8202a" stroke-width="14"/>', C(436, 520, 4, '#222'), C(436, 546, 4, '#222'));
  /* calcetines */
  [[160, 660, 0], [325, 672, 5], [448, 692, -4]].forEach(function (s) {
    var sx = s[0], sy = s[1];
    P('<g transform="rotate(' + s[2] + ' ' + sx + ' ' + sy + ')"><path d="M' + (sx - 48) + ' ' + (sy - 8) + 'H' + (sx + 48) + 'L' + (sx + 40) + ' ' + (sy + 80) + 'Q' + (sx + 36) + ' ' + (sy + 120) + ' ' + (sx - 10) + ' ' + (sy + 120) + 'Q' + (sx - 52) + ' ' + (sy + 116) + ' ' + (sx - 48) + ' ' + (sy + 70) + 'Z" fill="#b01a22"/>',
      '<rect x="' + (sx - 56) + '" y="' + (sy - 30) + '" width="112" height="40" rx="18" fill="#f4ecdc"/><g stroke="#fff" stroke-width="4" stroke-linecap="round"><path d="M' + sx + ' ' + (sy + 30) + 'V' + (sy + 90) + 'M' + (sx - 24) + ' ' + (sy + 45) + 'L' + (sx + 24) + ' ' + (sy + 75) + 'M' + (sx + 24) + ' ' + (sy + 45) + 'L' + (sx - 24) + ' ' + (sy + 75) + '"/></g></g>');
  });

  /* hogar */
  P('<path d="M125 1075V850Q125 765 270 765Q425 765 425 850V1075Z" fill="#1a0b05"/>',
    '<path d="M148 1060V862Q148 800 272 800Q402 800 402 862V1060Z" fill="url(#aBr)"/>',
    '<g stroke="#5a1e08" stroke-width="3" opacity=".7">');
  for (i = 0; i < 6; i++) P('<path d="M148 ' + (830 + i * 40) + 'H402"/>');
  for (i = 0; i < 7; i++) P('<path d="M' + (180 + i * 38) + ' 800V1060"/>');
  P('</g><ellipse class="cb-glow" cx="270" cy="960" rx="190" ry="170" fill="url(#aGO)"/>');
  P('<g transform="translate(272 1020) scale(1.15 1.5)">',
    '<g class="cb-fl"><path d="M0 0C-46-6-58-52-34-92-30-66-22-62-18-86-12-120 6-130 4-168 26-134 40-100 38-70 54-84 60-30 36-8 24 0Z" fill="url(#aF1)"/></g>',
    '<g class="cb-fl b"><path d="M0 0C-34-4-42-40-24-72-20-52-14-50-10-68-6-96 6-104 4-134 20-108 30-82 28-56 40-66 42-24 26-6 16 0Z" fill="url(#aF2)"/></g>',
    '<g class="cb-fl c"><path d="M0 0C-22-2-28-28-16-50-12-36-8-34-4-46-2-66 4-72 3-92 14-72 20-54 18-38 26-44 28-14 16-3 10 0Z" fill="url(#aF3)"/></g></g>');
  P('<g transform="rotate(-28 230 975)"><rect x="170" y="955" width="130" height="46" rx="20" fill="#d8c4a0"/><ellipse cx="170" cy="978" rx="12" ry="22" fill="#f0e0c0"/><g stroke="#8a7a60" stroke-width="2"><path d="M200 958V998M240 956V1000M275 958V998"/></g></g>',
    '<g transform="rotate(14 320 990)"><rect x="262" y="965" width="130" height="44" rx="20" fill="#d0bc98"/><ellipse cx="392" cy="987" rx="12" ry="22" fill="#f0e0c0"/></g>',
    '<path d="M150 1030H380M160 1010L172 1050M370 1010L358 1050" stroke="#0d0504" stroke-width="8"/><rect x="150" y="1040" width="230" height="22" fill="#2a0e04"/>');
  for (i = 0; i < 12; i++) P(C(165 + rnd() * 215, 1050 + rnd() * 10, 5, '#ff5a1a', 'opacity=".8"'));
  /* herramientas de chimenea */
  P('<g fill="#1a1a1c"><rect x="46" y="772" width="10" height="290"/><rect x="70" y="800" width="8" height="250"/><rect x="18" y="790" width="9" height="230"/><path d="M12 960H44L40 1010H16Z"/><path d="M60 970H100L96 1030H64Z"/></g>');
  /* base de piedra del hogar */
  P('<path d="M160 1065H532L520 1190H168Z" fill="#8a6c4e"/><rect x="160" y="1065" width="372" height="18" fill="#c0a078"/>');
  for (x = 170; x < 520; x += 80) P('<rect x="' + x + '" y="1110" width="' + (70 + rnd() * 6).toFixed(0) + '" height="60" rx="18" fill="' + cols[Math.floor(rnd() * 6)] + '"/>');

  /* piso */
  P('<path d="M0 1180H941V1672H0Z" fill="url(#aFloor)"/><g stroke="#2a1006" stroke-width="3" opacity=".7">');
  for (i = -3; i < 14; i++) P('<path d="M' + (470 + (i - 5) * 18) + ' 1180L' + (i * 100 - 150) + ' 1672"/>');
  P('</g><ellipse cx="300" cy="1230" rx="330" ry="60" fill="#ffa040" opacity=".35"/>');
  /* tapete */
  P('<path d="M10 1330L520 1262L600 1560L0 1640Z" fill="url(#aRug)"/><path d="M10 1330L520 1262L600 1560L0 1640Z" fill="none" stroke="#f0d9b8" stroke-width="6"/><path d="M10 1330L520 1262L600 1560L0 1640Z" fill="#000" opacity=".18"/>');
  /* cesta de leña */
  P('<path d="M-4 1090H170L150 1260Q80 1280 0 1270Z" fill="#9a6a3a"/><g stroke="#5a3a1a" stroke-width="3"><path d="M0 1120H165M0 1150H160M0 1180H156M0 1210H152M0 1240H148"/></g>');
  [[10, 1030, -20], [60, 1010, 10], [100, 1050, 30], [30, 1070, -5], [90, 1090, 15]].forEach(function (l) { P('<g transform="rotate(' + l[2] + ' ' + (l[0] + 40) + ' ' + l[1] + ')"><rect x="' + l[0] + '" y="' + l[1] + '" width="80" height="44" fill="#d9a868"/><rect x="' + l[0] + '" y="' + l[1] + '" width="80" height="8" fill="#f2cc90"/></g>'); });

  /* ventana derecha */
  P('<rect x="700" y="0" width="241" height="860" fill="#6a3414"/>');
  var panes = [[730, 20, 180, 180], [730, 220, 180, 250], [730, 500, 180, 140], [730, 660, 180, 170]];
  panes.forEach(function (p) { P('<rect x="' + p[0] + '" y="' + p[1] + '" width="' + (p[2] + 31) + '" height="' + p[3] + '" fill="url(#aNight)"/>'); });
  [[760, 360, 80], [830, 300, 100], [880, 540, 90], [790, 700, 100], [850, 50, 70]].forEach(function (t) {
    P('<path d="M' + t[0] + ' ' + t[1] + 'L' + (t[0] - t[2] * .5) + ' ' + (t[1] + t[2] * 1.7) + 'H' + (t[0] + t[2] * .5) + 'Z" style="fill:var(--wt)"/><path d="M' + t[0] + ' ' + t[1] + 'L' + (t[0] - t[2] * .3) + ' ' + (t[1] + t[2] * .8) + 'H' + (t[0] + t[2] * .3) + 'Z" fill="#e4ecf8" opacity=".75"/>');
  });
  for (i = 0; i < 60; i++) P(C(735 + rnd() * 200, 20 + rnd() * 800, 1.5 + rnd() * 2, '#fff', 'class="cb-sn" style="animation-delay:' + (rnd() * 5).toFixed(1) + 's;animation-duration:' + (4 + rnd() * 4).toFixed(1) + 's"'));
  P('<g fill="#7a3e18"><rect x="905" y="0" width="14" height="860"/><rect x="700" y="195" width="241" height="26"/><rect x="700" y="470" width="241" height="32"/><rect x="700" y="640" width="241" height="22"/><rect x="700" y="826" width="241" height="36"/><rect x="700" y="0" width="34" height="860"/></g>',
    '<path d="M730 830Q830 800 941 826V850H730Z" fill="#e4ecf8" opacity=".9"/>');
  /* guirnalda diagonal con luces */
  P('<path d="M520 372Q720 330 941 236" fill="none" stroke="#1a5a28" stroke-width="30" stroke-linecap="round"/><path d="M520 372Q720 330 941 236" fill="none" stroke="#3a9a48" stroke-width="14" stroke-dasharray="3 9"/>');
  for (i = 0; i < 24; i++) { x = 524 + i * 18; y = 372 - (x - 520) * .31 - Math.sin((x - 520) / 420 * Math.PI) * 24 * -1 * 0 + 2; P(C(x, y - 6 + (i % 2) * 5, 5, '#ffe29a', 'class="cb-tw" style="animation-delay:' + (i * .15).toFixed(2) + 's"')); }

  /* regalos */
  P('<circle class="cb-glow" cx="690" cy="760" r="420" fill="url(#aGY)"/>');
  /* árbol */
  var T = [[440, 610, 95], [540, 730, 150], [640, 845, 200], [740, 945, 245], [830, 1020, 265]];
  P('<rect x="665" y="990" width="50" height="40" fill="#3a2010"/>');
  for (i = 4; i >= 0; i--) {
    var t = T[i], cx = 690, d = 'M' + cx + ' ' + t[0] + 'L' + (cx + t[2]) + ' ' + t[1];
    for (j = 1; j <= 5; j++) d += 'Q' + (cx + t[2] - (j - .5) * t[2] * .4) + ' ' + (t[1] + 24) + ' ' + (cx + t[2] - j * t[2] * .4) + ' ' + t[1];
    d += 'Z';
    P('<path d="' + d + '" fill="url(#aGr)" stroke="#0a2a14" stroke-width="2"/>');
  }
  P('<path d="M660 360l12 30 32 4-24 22 6 32-26-16-26 16 6-32-24-22 32-4Z" fill="#ffe9a0"/><circle class="cb-glow" cx="660" cy="410" r="70" fill="url(#aGY)"/>');
  for (i = 0; i < 520; i++) {
    var k = [0,1,1,2,2,2,3,3,3,3,4,4,4,4,4][i % 15], tt = T[k], yy = tt[0] + rnd() * (tt[1] - tt[0]), half = tt[2] * ((yy - tt[0]) / (tt[1] - tt[0])), xx = 690 + (rnd() * 2 - 1) * half;
    if (i % 9 === 0) { var rc = ['#d4202f', '#e8b73a', '#c01a28'][i % 3], r0 = 11 + (i % 3) * 3; P(C(xx, yy, r0, rc, 'stroke="#4a2a08" stroke-width="1"'), C(xx - 3, yy - 4, 3, '#fff', 'opacity=".7"')); }
    else P(C(xx, yy, 3.2, '#fff0a8', 'class="cb-tw" style="animation-delay:' + (rnd() * 1.8).toFixed(2) + 's"'));
  }
  [[722, 570, .8], [755, 770, 1], [700, 912, 1]].forEach(function (b) { var bx = b[0], by = b[1], s = b[2]; P('<g transform="translate(' + bx + ' ' + by + ') scale(' + s + ')"><path d="M0 0L-46-22L-52 22Z" fill="#b01a22"/><path d="M0 0L46-22L52 22Z" fill="#b01a22"/><path d="M-6 6L-20 50L0 30Z" fill="#8a0f16"/><path d="M6 6L20 50L0 30Z" fill="#8a0f16"/>' + C(0, 0, 10, '#c8202a') + '</g>'); });
  /* regalos al pie */
  var gifts = [[470, 995, 120, 150, 'r'], [600, 1010, 80, 130, 'w'], [700, 1005, 80, 150, 'g'], [770, 1000, 90, 140, 'r'], [860, 1010, 80, 130, 'w'], [545, 1060, 100, 90, 'r'], [640, 1062, 100, 88, 'w'], [740, 1062, 90, 80, 'g'], [830, 1050, 100, 100, 'w'], [880, 1070, 61, 100, 'r']];
  gifts.forEach(function (g) {
    var f = g[4] === 'r' ? '#b01a22' : g[4] === 'w' ? '#f1e8d8' : '#9a1820';
    P('<rect x="' + g[0] + '" y="' + g[1] + '" width="' + g[2] + '" height="' + (g[3] - 40) + '" fill="' + f + '"/>', g[4] === 'g' ? '<rect x="' + g[0] + '" y="' + g[1] + '" width="' + g[2] + '" height="' + (g[3] - 40) + '" fill="url(#aPl)" opacity=".8"/>' : '',
      '<rect x="' + (g[0] + g[2] / 2 - 5) + '" y="' + g[1] + '" width="10" height="' + (g[3] - 40) + '" fill="' + (g[4] === 'w' ? '#c8202a' : '#f4e6d0') + '"/>',
      '<path d="M' + (g[0] + g[2] / 2) + ' ' + g[1] + 'q-26-30-14-20q14-4 14 20q26-30 14-20q-14-4-14 20z" fill="#c8202a"/>');
    if (g[4] === 'r') for (j = 0; j < 8; j++) P(C(g[0] + 8 + rnd() * (g[2] - 16), g[1] + 8 + rnd() * (g[3] - 56), 3, '#fff', 'opacity=".7"'));
  });
  /* linterna del suelo */
  P('<rect x="498" y="1150" width="100" height="160" fill="#1a0f08"/><rect x="508" y="1170" width="80" height="120" fill="#ffcf7a" opacity=".8"/><rect x="540" y="1230" width="20" height="60" fill="#fff6dc"/><ellipse class="cb-cf" cx="550" cy="1220" rx="9" ry="20" fill="#ffd24a"/><path d="M504 1152Q548 1100 592 1152" fill="none" stroke="#1a0f08" stroke-width="9"/><circle cx="548" cy="1110" r="10" fill="none" stroke="#1a0f08" stroke-width="5"/><circle class="cb-glow" cx="548" cy="1240" r="150" fill="url(#aGY)"/>');
  /* mesa */
  P('<ellipse cx="560" cy="1640" rx="380" ry="30" fill="#000" opacity=".35"/>',
    '<rect x="300" y="1520" width="46" height="152" fill="#3a1a0a"/><rect x="300" y="1520" width="10" height="152" fill="#6a3414"/><rect x="850" y="1480" width="46" height="192" fill="#2a1208"/>',
    '<path d="M270 1300L941 1232V1452L285 1505Z" fill="#a8602a"/>',
    '<path d="M270 1300L941 1232V1250L272 1318Z" fill="#d89a56"/>',
    '<path d="M285 1505L941 1452V1520L292 1578Z" fill="#4a2410"/><path d="M285 1505L941 1452V1462L286 1516Z" fill="#7a4220"/>',
    '<path d="M270 1300L285 1505V1578L270 1318Z" fill="#3a1a0a"/>',
    '<path d="M430 1326L941 1278V1418L470 1462Z" fill="url(#aPl)"/><path d="M430 1326L941 1278V1418L470 1462Z" fill="none" stroke="#6a0c12" stroke-width="4"/>');
  /* ramas con bayas y frasco */
  P('<g fill="#1f6a2c"><ellipse cx="760" cy="1300" rx="70" ry="20" transform="rotate(-12 760 1300)"/><ellipse cx="840" cy="1290" rx="60" ry="22" transform="rotate(10 840 1290)"/></g>');
  for (i = 0; i < 30; i++) P(C(715 + rnd() * 130, 1270 + rnd() * 50, 6, '#c8202a'));
  P('<rect x="840" y="1150" width="100" height="140" rx="14" fill="#ffe9b0" opacity=".28" stroke="#ffe9b0" stroke-opacity=".6" stroke-width="3"/><rect x="870" y="1190" width="40" height="90" fill="#fff6dc"/><ellipse class="cb-cf" cx="890" cy="1180" rx="10" ry="22" fill="#ffd24a"/><circle class="cb-glow" cx="890" cy="1220" r="130" fill="url(#aGY)"/>');
  /* taza */
  P('<ellipse cx="664" cy="1388" rx="68" ry="12" fill="#2a1208" opacity=".5"/><path d="M598 1240H730V1340Q730 1384 664 1384Q598 1384 598 1340Z" fill="#b01a22"/><path d="M728 1262Q790 1262 790 1310Q790 1350 722 1346" fill="none" stroke="#b01a22" stroke-width="20"/>',
    '<ellipse cx="664" cy="1242" rx="66" ry="18" fill="#f1e8d8"/>');
  for (i = 0; i < 14; i++) P(C(630 + rnd() * 70, 1222 + rnd() * 18, 11, '#fffaf0', 'stroke="#e8d8c0" stroke-width="1"'));
  P('<path d="M664 1296L644 1340H684Z" fill="#fff"/><path d="M664 1310L650 1340M664 1310L678 1340" stroke="#fff" stroke-width="3"/>');
  /* plato de galletas */
  P('<ellipse cx="780" cy="1410" rx="90" ry="22" fill="#cfd4dc"/><ellipse cx="780" cy="1404" rx="82" ry="16" fill="#e8ecf2"/>', C(752, 1392, 24, '#e6b878'), C(820, 1388, 22, '#6aa46a'));
  /* chispas */
  for (i = 0; i < 16; i++) P('<rect class="cb-sp" style="animation-delay:' + (rnd() * 4).toFixed(2) + 's;animation-duration:' + (2.4 + rnd() * 2.6).toFixed(1) + 's;--dx:' + ((rnd() * 2 - 1) * 60).toFixed(0) + 'px" x="' + (200 + rnd() * 140).toFixed(0) + '" y="960" width="4" height="18" rx="2" fill="' + ['#ffd21f', '#ff9a1a', '#ff6a1a', '#ff4a1a'][i % 4] + '"/>');
  P('<ellipse cx="800" cy="420" rx="520" ry="620" fill="url(#aWinL)" style="opacity:var(--wl)"/>');
  P('<ellipse class="cb-glow" cx="270" cy="1000" rx="700" ry="700" fill="url(#aGO)" opacity=".5"/>', '<rect width="941" height="1672" fill="url(#aVig)"/>', '</svg>');
  return S.join('');
};
    if (document.getElementById('tabs')) {
      de.className += ' nv-cabin';
      var cab = document.createElement('div'); cab.id = 'nv-cabin'; cab.setAttribute('aria-hidden', 'true'); cab.innerHTML = buildCabin2();
      document.body.insertBefore(cab, document.body.firstChild);
    }
    /* hora del día: el bosque va cambiando solo, de noche a día y de vuelta, poco a poco */
    var NV_PAL = {
      w0: ['#0a1535', '#3a2a5a', '#5f98e0'], w1: ['#1c3a72', '#c06a5a', '#a0c8f2'], w2: ['#3a5f9a', '#f0a060', '#e4f1ff'], wt: ['#0c3a2a', '#1a3a38', '#2a6a4a'],
      sk0: ['#02040c', '#2b2a5a', '#4c78bf'], sk1: ['#050c22', '#7a4a6a', '#7fa8dc'], sk2: ['#0d1a3a', '#f08a4a', '#bcd6f2'],
      h1: ['#101c36', '#3a3a66', '#8fa9cf'], h2: ['#16264a', '#4a4468', '#7993bf'],
      p1: ['#07122a', '#1a2448', '#2d5a58'], p2: ['#061226', '#14203a', '#234a4a'], p3: ['#04120c', '#0c1c1a', '#153a2e'], t1: ['#0c1a38', '#1a2040', '#1c3a3a'],
      c1: ['#34497a', '#8a86b0', '#f2f6ff'], c2: ['#4a6494', '#a09ab8', '#ffffff'], c3: ['#8296be', '#c4bcd0', '#ffffff'],
      g0: ['#34487a', '#6a6a98', '#eaf1fc'], g1: ['#1e2e56', '#4a4a78', '#c3d3ec'], g2: ['#5a6f9c', '#8a88aa', '#f4f8ff'], g3: ['#8fa3c8', '#b0aac8', '#ffffff'],
      m1: ['#3a5088', '#c07a7a', '#cfe0f6']
    };
    var NV_T0 = Date.now();
    var NV_NUM = { st: [1, .35, 0], vg1: [.72, .5, .12], vg2: [.9, .7, .35], fg: [1, .75, .3], dm: [0, .08, .2], su: [0, .7, 1], mo: [1, .5, 0], wl: [0, .18, .4] };
    function nvHex(h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }
    function nvMix(arr, f, isHex) {
      var u = f < .5 ? f * 2 : (f - .5) * 2, a = f < .5 ? 0 : 1;
      if (!isHex) return arr[a] + (arr[a + 1] - arr[a]) * u;
      var x = nvHex(arr[a]), y = nvHex(arr[a + 1]);
      return 'rgb(' + [0, 1, 2].map(function (k) { return Math.round(x[k] + (y[k] - x[k]) * u); }).join(',') + ')';
    }
    var NV_LAST = {};
    function nvVH() { var b = document.getElementById('nv-forest') || document.getElementById('nv-cabin'); return (b && b.offsetHeight) || innerHeight; }
    var NV_DEMO = /[?&]demo/.test(location.search) && !/[?&]hora=/.test(location.search); /* por defecto: hora real; con ?demo el día pasa en 2 minutos */
    var NV_REAL = { sleigh: 60000, bear: 50000, deer: 42000, fox: 28000, rabbit: 36000, birds: 30000 };
    var NV_DEMOD = { sleigh: 12000, bear: 10000, deer: 10000, fox: 9000, rabbit: 9000, birds: 8000 };
    var NV_ALIAS = { oso: 'bear', ciervo: 'deer', venado: 'deer', zorro: 'fox', conejo: 'rabbit', aves: 'birds', pajaros: 'birds' };
    function nvReduced() { return window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches; }
    function nvDur(k) { return (NV_DEMO ? NV_DEMOD : NV_REAL)[k]; }
    function nvSleigh(el, pass) {
      var g = el.querySelector('#nvSleigh');
      if (!g || g._fly || !g.animate || nvReduced()) return;
      g._fly = true;
      var bnr = document.querySelector('.nv-banner'), sc = Math.max(innerWidth / 390, nvVH() / 844), oy = (nvVH() - 844 * sc) / 2,
          ymax = bnr ? Math.max(135, Math.min(330, (bnr.getBoundingClientRect().bottom - oy) / sc)) : 205;
      pass = pass == null ? Math.floor(Math.random() * 3) : pass;
      var y = [120, 85, ymax - 16][pass], dir = pass === 1 ? -1 : 1, S = .068, dy = pass === 1 ? 0 : 14;
      var x0 = dir > 0 ? -30 : 420, x1 = dir > 0 ? 420 : -30, sx = dir * S;
      var a = g.animate([{ transform: 'translate(' + x0 + 'px,' + (y - dy) + 'px) scale(' + sx + ',' + S + ')', opacity: 0 }, { opacity: 1, offset: .04 }, { transform: 'translate(195px,' + y + 'px) scale(' + sx + ',' + S + ')', offset: .5 }, { opacity: 1, offset: .96 }, { transform: 'translate(' + x1 + 'px,' + (y + dy) + 'px) scale(' + sx + ',' + S + ')', opacity: 0 }], { duration: nvDur('sleigh'), easing: 'linear' });
      a.onfinish = a.oncancel = function () { g._fly = false; };
    }
    /* altura (en coordenadas del bosque) de la parte alta de las piedras: los animales cercanos caminan sobre la nieve, por encima de ellas */
    function nvRock() {
      var f = document.querySelector('#fire svg'); if (!f) return 797;
      var r = f.getBoundingClientRect(), sc = Math.max(innerWidth / 390, nvVH() / 844), oy = (nvVH() - 844 * sc) / 2;
      return (r.top + r.height * .82 - oy) / sc;
    }
    var NV_LASTDIR = {}, NV_KINDS = ['bear', 'deer', 'fox', 'rabbit', 'birds'];
    /* el animal sale, se detiene mirando de frente (olfatea y mueve las orejas) y regresa por donde llegó */
    function nvPeek(g, kind, dir, fb) {
      var hx = { bear: 31, deer: 29, fox: 19, rabbit: 14 }[kind], S = { bear: 1.25, deer: 1.2, fox: 1.5, rabbit: 1.8 }[kind] * 2.2;
      var tgt = dir > 0 ? 105 : 285, xs = dir > 0 ? tgt - hx * S : tgt + hx * S, mg = 75 * S, x0 = dir > 0 ? -mg : 390 + mg;
      var W = NV_DEMO ? 4500 : 8000, H = NV_DEMO ? 7500 : 11000, tot = W + H + W, f1 = W / tot, f2 = (W + H) / tot;
      var T = function (x, sg) { return 'translate(' + x.toFixed(1) + 'px,' + fb.toFixed(1) + 'px) scale(' + (sg * S).toFixed(3) + ',' + S.toFixed(3) + ')'; };
      var kf = [], i, N = 0;
      g._fly = true; g.style.opacity = 1; g.classList.remove('nv-stand', 'nv-turn');
      if (kind === 'rabbit') {
        N = Math.max(2, Math.round(W / 1000 / (NV_DEMO ? 1 : 1.5)));
        g.style.setProperty('--hp', (W / 1000 / N).toFixed(3) + 's');
      }
      var restart = function () { [].forEach.call(g.querySelectorAll('.nv-hop,.nv-leg,.nv-bob'), function (e) { e.style.animation = 'none'; void e.getBoundingClientRect(); e.style.animation = ''; }); };
      restart();
      var hop = function (xa, xb, fa, fz, sg) {
        for (i = 0; i < N; i++) kf.push({ offset: fa + (fz - fa) * i / N, transform: T(xa + (xb - xa) * i / N, sg), easing: 'ease-in-out' }, { offset: fa + (fz - fa) * (i + .45) / N, transform: T(xa + (xb - xa) * (i + 1) / N, sg) });
      };
      if (N) {
        hop(x0, xs, 0, f1, dir); kf.push({ offset: f1, transform: T(xs, dir) }, { offset: f2, transform: T(xs, dir) }, { offset: f2 + .0001, transform: T(xs, -dir) });
        hop(xs, x0, f2 + .0001, 1, -dir); kf.push({ offset: 1, transform: T(x0, -dir) });
      } else kf = [{ offset: 0, transform: T(x0, dir), easing: 'ease-out' }, { offset: f1, transform: T(xs, dir) }, { offset: f2, transform: T(xs, dir) }, { offset: f2 + .0001, transform: T(xs, -dir), easing: 'ease-in' }, { offset: 1, transform: T(x0, -dir) }];
      var a = g.animate(kf, { duration: tot, easing: 'linear' }), tm = [];
      var at = function (ms, fn) { tm.push(setTimeout(fn, ms)); };
      at(W, function () { g.classList.add('nv-stand'); });
      at(W + 400, function () { g.classList.add('nv-turn'); });
      at(W + H - 600, function () { g.classList.remove('nv-turn'); });
      at(W + H, function () { g.classList.remove('nv-stand'); restart(); });
      a.onfinish = a.oncancel = function () { tm.forEach(clearTimeout); g.classList.remove('nv-stand', 'nv-turn'); g._fly = false; g.style.opacity = 0; };
    }
    function nvAnimal(el, kind, mode) {
      var g = el.querySelector('#a-' + kind);
      if (window.NV_ANIMALES === false || !g || g._fly || !g.animate || nvReduced()) return;
      var qs = location.search, sky = kind === 'birds', y0 = nvRock(), fb = nvFireBase();
      /* dirección: casi siempre al revés de la vez anterior, para que vayan y vengan */
      var dir = /[?&]izq/.test(qs) ? -1 : /[?&]der/.test(qs) ? 1 : (NV_LASTDIR[kind] && Math.random() < .8) ? -NV_LASTDIR[kind] : (Math.random() < .5 ? 1 : -1);
      NV_LASTDIR[kind] = dir;
      var lane = 'near';
      if (!sky) {
        if (mode === 'peek' || /[?&]asomar/.test(qs)) lane = 'peek';
        else if (/[?&]frente/.test(qs)) lane = 'front';
        else if (/[?&]lejos/.test(qs)) lane = 'far';
        else if (!/[?&]cerca/.test(qs)) { var rl = Math.random(); lane = rl < .10 ? 'front' : rl < .20 ? 'peek' : rl < .55 ? 'far' : 'near'; }
      }
      if ((lane === 'peek' || lane === 'front') && [].some.call(document.querySelectorAll('.nv-front .nva'), function (e) { return e._fly; })) lane = 'near'; /* solo un animal de frente a la vez */
      if (lane === 'peek') {
        var gp = document.getElementById('n-' + kind);
        if (gp && !gp._fly) { nvPeek(gp, kind, dir, fb); return; }
        lane = 'near';
      }
      var base = { bear: 1.25, deer: 1.2, fox: 1.5, rabbit: 1.8 }[kind], y, S;
      if (sky) { y = 100 + Math.random() * 150; S = 1.7; }
      else if (lane === 'front') { y = fb; S = base * ({ bear: 2.7, deer: 2.6, fox: 2.5, rabbit: 2.4 }[kind]); g = document.getElementById('n-' + kind); if (!g || g._fly) { g = el.querySelector('#a-' + kind); lane = 'near'; } }
      if (lane === 'far') { y = 652 + Math.random() * 32; S = base * (.48 + (y - 652) / 32 * .14); var gf = el.querySelector('#f-' + kind); if (gf && !gf._fly) g = gf; }
      if (lane === 'near' && !sky) { y = y0 - 54 + Math.random() * 44; S = base * (1 + (y - (y0 - 54)) / 130); }
      g._fly = true;
      g.style.opacity = lane === 'far' ? .92 : 1;
      /* profundidad: si sus pies quedan más arriba de la base de un pino, va detrás de él; si quedan más abajo, lo tapa */
      if (lane === 'near') {
        var pns = el.querySelectorAll('.nv-pn'), ref = null, k;
        for (k = 0; k < pns.length; k++) { if (+pns[k].getAttribute('data-b') > y) { ref = pns[k]; break; } }
        if (ref) ref.parentNode.insertBefore(g, ref);
        else if (pns.length) { var lp = pns[pns.length - 1]; lp.parentNode.insertBefore(g, lp.nextSibling); }
      }
      var mg = 75 * S, x0 = dir > 0 ? -mg : 390 + mg, x1 = dir > 0 ? 390 + mg : -mg, sx = dir * S, ys = sky ? 30 * (Math.random() - .5) : 0;
      var dur = nvDur(kind) * (lane === 'front' ? 1.25 : 1);
      var T = function (x, yy) { return 'translate(' + x.toFixed(1) + 'px,' + yy.toFixed(1) + 'px) scale(' + sx + ',' + S + ')'; };
      var kf;
      if (kind === 'rabbit') {
        /* el conejo solo avanza mientras salta y se queda quieto entre saltos */
        var P = NV_DEMO ? 1 : 1.5, N = Math.max(2, Math.round(dur / 1000 / P)), i;
        P = dur / 1000 / N;
        g.style.setProperty('--hp', P.toFixed(3) + 's');
        [].forEach.call(g.querySelectorAll('.nv-hop,.nv-leg'), function (e) { e.style.animation = 'none'; void e.getBoundingClientRect(); e.style.animation = ''; });
        kf = [];
        for (i = 0; i < N; i++) {
          kf.push({ offset: i / N, transform: T(x0 + (x1 - x0) * i / N, y), easing: 'ease-in-out' }, { offset: (i + .45) / N, transform: T(x0 + (x1 - x0) * (i + 1) / N, y) });
        }
        kf.push({ offset: 1, transform: T(x1, y) });
      } else kf = [{ transform: T(x0, y) }, { transform: T(x1, y + ys) }];
      var a = g.animate(kf, { duration: dur, easing: 'linear' });
      a.onfinish = a.oncancel = function () { g._fly = false; g.style.opacity = 0; };
    }
    /* altura de la base de la fogata (para que el animal de frente pise ahí) */
    function nvFireBase() {
      var f = document.querySelector('#fire svg'); if (!f) return 840;
      var r = f.getBoundingClientRect(), sc = Math.max(innerWidth / 390, nvVH() / 844), oy = (nvVH() - 844 * sc) / 2;
      return (r.bottom - 4 - oy) / sc;
    }
    /* calendario del día: 3 pases de cada animal en el día y 3 del trineo en la noche (en la prueba, 1 de cada uno) */
    function nvPlan() {
      var plan = [], d = new Date(), seed = d.getFullYear() * 400 + d.getMonth() * 31 + d.getDate();
      var rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
      var kinds = ['bear', 'deer', 'fox', 'rabbit', 'birds'], perHour = NV_DEMO ? .2 : 1 / 3600;
      if (NV_DEMO) {
        kinds.forEach(function (k, i) { plan.push({ t: 8.6 + i * 1.9, k: k }); });
        plan.push({ t: 20.8, k: 'sleigh', p: 0 }, { t: (24 - nvDur('sleigh') / 2000 * perHour * 1), k: 'sleigh', p: 1 }, { t: 3, k: 'sleigh', p: 2 });
      } else {
        plan.push({ t: 20.4 + rnd() * 2, k: 'sleigh', p: 0 }, { t: 24 - nvDur('sleigh') / 2000 * perHour, k: 'sleigh', p: 1 }, { t: 2.4 + rnd() * 2, k: 'sleigh', p: 2 });
      }
      plan.forEach(function (e) { e.t = (e.t + 24) % 24; });
      return plan;
    }
    var NV_PLAN = nvPlan();
    function nvEvents(el, prev, h) {
      if (prev == null || prev === h) return;
      NV_PLAN.forEach(function (e) {
        var hit = h > prev ? (e.t > prev && e.t <= h) : (e.t > prev || e.t <= h);
        if (hit) { if (e.k === 'sleigh') nvSleigh(el, e.p); else nvAnimal(el, e.k); }
      });
    }
    function nvSmooth(a, b, x) { var t = Math.max(0, Math.min(1, (x - a) / (b - a))); return t * t * (3 - 2 * t); }
    function nvSky(el) {
      var m = /[?&]hora=(\d{1,2})(?::(\d{2}))?/.exec(location.search), d = new Date(), h = d.getHours() + d.getMinutes() / 60;
      if (m) h = (+m[1]) + (+(m[2] || 0)) / 60;
      else if (window.NV_FIXH != null) h = window.NV_FIXH;
      else if (NV_DEMO) h = ((window.NV_START != null ? window.NV_START : 19.5) + ((Date.now() - NV_T0) / 120000) * 24) % 24; /* PRUEBA: el día entero pasa en 2 minutos */
      var f = nvSmooth(5.75, 7.75, h) * (1 - nvSmooth(17.5, 19.5, h));
      Object.keys(NV_PAL).forEach(function (k) { el.style.setProperty('--' + k, nvMix(NV_PAL[k], f, true)); });
      Object.keys(NV_NUM).forEach(function (k) { el.style.setProperty('--' + k, nvMix(NV_NUM[k], f, false).toFixed(3)); });
      if (el.id === 'nv-forest') { var rt = document.documentElement.style; ['g2', 'g3'].forEach(function (k) { rt.setProperty('--' + k, nvMix(NV_PAL[k], f, true)); }); }
      var moon = el.querySelector('#nvMoon'), v = Math.max(0, Math.min(1, (h >= 12 ? h - 18 : h + 6) / 12));
      if (moon) moon.setAttribute('transform', 'translate(' + (40 + 310 * v).toFixed(0) + ' ' + (300 - 215 * Math.sin(Math.PI * v)).toFixed(0) + ')');
      if (el.id === 'nv-forest') {
        nvEvents(el, NV_LAST.h, h);
        NV_LAST.h = h;
        var q = /[?&]trineo=?(\d)?/.exec(location.search), an = /[?&]animal=(\w+)/.exec(location.search);
        if (q && !NV_LAST.t) { NV_LAST.t = 1; setTimeout(function () { nvSleigh(el, q[1] ? +q[1] - 1 : null); }, 1200); }
        if (!NV_LAST.o) {
          NV_LAST.o = 1;
          /* solo la PRIMERA vez que ese teléfono abre la página: a los segundos sale el animal que se asoma (de día) o el trineo (de noche) */
          var primera = /[?&]primera/.test(location.search);
          if (!primera) { try { if (!localStorage.getItem('ph_visto')) primera = true; } catch (e) { primera = true; } }
          try { localStorage.setItem('ph_visto', '1'); } catch (e) { }
          if (primera && !q && !an) setTimeout(function () {
            if (h >= 6.5 && h < 18.5) nvAnimal(el, ['bear', 'deer', 'fox', 'rabbit'][Math.floor(Math.random() * 4)], 'peek');
            else nvSleigh(el, Math.floor(Math.random() * 3));
          }, 2500);
          /* de día, un animal al azar más o menos cada 2 minutos (entre 1 y 3) */
          (function next() {
            setTimeout(function () {
              var hh = NV_LAST.h;
              if (!NV_DEMO && !document.hidden && hh != null && hh >= 7 && hh < 18) nvAnimal(el, NV_KINDS[Math.floor(Math.random() * NV_KINDS.length)]);
              next();
            }, window.NV_RAPIDO ? 12000 + Math.random() * 12000 : 60000 + Math.random() * 120000);
          })();
        }
        if (an && !NV_LAST.a) { NV_LAST.a = 1; setTimeout(function () { nvAnimal(el, NV_ALIAS[an[1]] || an[1]); }, 1200); }
      }
      var sun = el.querySelector('#nvSun'), u = (h - 6.5) / 12;
      if (sun) sun.setAttribute('transform', 'translate(' + (40 + 310 * Math.max(0, Math.min(1, u))).toFixed(0) + ' ' + (330 - 250 * Math.sin(Math.PI * Math.max(0, Math.min(1, u)))).toFixed(0) + ')');
    }
    var nvCab = document.getElementById('nv-cabin');
    if (nvCab) { nvSky(nvCab); setInterval(function () { nvSky(nvCab); }, NV_DEMO ? 300 : 2000); }
    /* fondo de bosque nevado (solo la página principal) */
var buildForest = function () {
  var seed = 21, rnd = function () { seed = (seed * 9301 + 49297) % 233280; return seed / 233280; };
  var S = [], i;
  var P = function () { for (var k = 0; k < arguments.length; k++) S.push(arguments[k]); };
  /* pino: x centro, y base, h alto, w ancho de la base, fill, nieve */
  var pine = function (x, y, h, w, fill, snow, trunk) {
    var n = 7, top = y - h, st = h * .8 / n, out = '<rect x="' + (x - w * .045).toFixed(1) + '" y="' + (y - h * .16).toFixed(1) + '" width="' + (w * .09).toFixed(1) + '" height="' + (h * .16).toFixed(1) + '" style="fill:' + trunk + '"/>';
    for (var t = 0; t < n; t++) {
      var ay = top + t * st, by = ay + st * 2.1, hw = w / 2 * (.3 + .7 * (t + 1) / n);
      var d = 'M' + x.toFixed(1) + ' ' + ay.toFixed(1) + 'L' + (x + hw).toFixed(1) + ' ' + by.toFixed(1) + 'Q' + (x + hw * .5).toFixed(1) + ' ' + (by - st * .35).toFixed(1) + ' ' + x.toFixed(1) + ' ' + (by - st * .1).toFixed(1) + 'Q' + (x - hw * .5).toFixed(1) + ' ' + (by - st * .35).toFixed(1) + ' ' + (x - hw).toFixed(1) + ' ' + by.toFixed(1) + 'Z';
      out += '<path d="' + d + '" style="fill:' + fill + '"/>';
      if (snow) { var sh = st * .7, sw = hw * .36; out += '<path d="M' + x.toFixed(1) + ' ' + ay.toFixed(1) + 'L' + (x + sw).toFixed(1) + ' ' + (ay + sh).toFixed(1) + 'Q' + (x + sw * .5).toFixed(1) + ' ' + (ay + sh * .7).toFixed(1) + ' ' + x.toFixed(1) + ' ' + (ay + sh * .95).toFixed(1) + 'Q' + (x - sw * .5).toFixed(1) + ' ' + (ay + sh * .7).toFixed(1) + ' ' + (x - sw).toFixed(1) + ' ' + (ay + sh).toFixed(1) + 'Z" style="fill:' + snow + '"/>'; }
    }
    return out;
  };
  P('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice">',
    '<defs>',
    '<linearGradient id="fSky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--sk0)"/><stop offset=".55" style="stop-color:var(--sk1)"/><stop offset="1" style="stop-color:var(--sk2)"/></linearGradient>',
    '<radialGradient id="fSun"><stop offset="0" stop-color="#fff6d0" stop-opacity=".9"/><stop offset=".25" stop-color="#ffe9a0" stop-opacity=".45"/><stop offset="1" stop-color="#ffd070" stop-opacity="0"/></radialGradient><radialGradient id="fMoon"><stop offset="0" stop-color="#f4f8ff" stop-opacity=".55"/><stop offset="1" stop-color="#bcd4ff" stop-opacity="0"/></radialGradient>',
    '<radialGradient id="fFire" cx=".5" cy=".5" r=".5"><stop offset="0" stop-color="#ff9a2a" stop-opacity=".85"/><stop offset=".5" stop-color="#ff7a10" stop-opacity=".2"/><stop offset="1" stop-color="#ff7a10" stop-opacity="0"/></radialGradient>',
    '<linearGradient id="fSnow" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--g0)"/><stop offset="1" style="stop-color:var(--g1)"/></linearGradient>',
    '<linearGradient id="fMist" x1="0" y1="0" x2="0" y2="1"><stop offset="0" style="stop-color:var(--m1)" stop-opacity="0"/><stop offset="1" style="stop-color:var(--m1)" stop-opacity=".3"/></linearGradient>',
    '<radialGradient id="fVig" cx=".5" cy=".97" r=".95"><stop offset=".12" stop-color="#010308" stop-opacity="0"/><stop offset=".7" stop-color="#010308" style="stop-opacity:var(--vg1)"/><stop offset="1" stop-color="#010308" style="stop-opacity:var(--vg2)"/></radialGradient>',
    '<filter id="nvFurF" x="-12%" y="-12%" width="124%" height="124%"><feTurbulence type="fractalNoise" baseFrequency="1.6" numOctaves="2" seed="4" result="n"/><feDisplacementMap in="SourceGraphic" in2="n" scale="1.1" xChannelSelector="R" yChannelSelector="G"/></filter>',
    '<linearGradient id="nvBr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7d5a46"/><stop offset=".5" stop-color="#4c3427"/><stop offset="1" stop-color="#241812"/></linearGradient>',
    '<linearGradient id="nvDe" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bf8450"/><stop offset=".55" stop-color="#8d5c37"/><stop offset="1" stop-color="#5a3a24"/></linearGradient>',
    '<linearGradient id="nvFx" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f69444"/><stop offset=".6" stop-color="#d9702a"/><stop offset="1" stop-color="#a24a18"/></linearGradient>',
    '<linearGradient id="nvRb" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffffff"/><stop offset=".6" stop-color="#e6eaf4"/><stop offset="1" stop-color="#b6bfd4"/></linearGradient>',
    '<pattern id="nvFP" width="5" height="5" patternUnits="userSpaceOnUse" patternTransform="rotate(24)"><path d="M0 .6L1.2 4.4M2.6 0L3.8 3.8M4.8 1.2L5.4 4" stroke="#000" stroke-opacity=".3" stroke-width=".6" stroke-linecap="round" fill="none"/><path d="M1.5 0L2.2 2.6M3.6 2.4L4.4 5" stroke="#fff" stroke-opacity=".2" stroke-width=".5" stroke-linecap="round" fill="none"/></pattern>',
    '</defs>',
    '<rect width="390" height="844" fill="url(#fSky)"/>');
  P('<g id="nvSun" style="opacity:var(--su)"><circle r="110" fill="url(#fSun)"/><circle r="22" fill="#fffbe6"/></g>');
  P('<g style="opacity:var(--st)">');
  for (i = 0; i < 150; i++) P('<circle class="cb-tw" style="animation-delay:' + (rnd() * 3).toFixed(1) + 's;animation-duration:' + (1.5 + rnd() * 2).toFixed(1) + 's" cx="' + (rnd() * 390).toFixed(0) + '" cy="' + (rnd() * 420).toFixed(0) + '" r="' + (0.4 + rnd() * 1.0).toFixed(1) + '" fill="#fff"/>');
  P('</g>');
  /* colinas y capas de pinos */
  P('<path d="M0 560Q90 520 200 548T390 530V844H0Z" style="fill:var(--h1)"/>');
  for (i = 0; i < 20; i++) P(pine(-10 + i * 21 + rnd() * 10, 585, 90 + rnd() * 40, 52, 'var(--p1)', 'var(--c1)', 'var(--t1)'));
  P('<path d="M0 600Q110 570 220 596T390 578V844H0Z" style="fill:var(--h2)"/>');
  for (i = 0; i < 13; i++) P(pine(10 + i * 32 + rnd() * 14, 650, 150 + rnd() * 60, 96, 'var(--p2)', 'var(--c2)', 'var(--t1)'));
  P('<rect y="500" width="390" height="200" fill="url(#fMist)"/>');
  /* animales del día: grandes, con pelaje y patas, cabeza y orejas que se mueven */
  var gA = function (id, inner) { return '<g id="a-' + id + '" class="nva" style="opacity:0">' + inner + '</g>'; };
  var E = function (cx, cy, rx, ry, gr, rot) { var t = rot ? ' transform="rotate(' + rot + ' ' + cx + ' ' + cy + ')"' : '', a = '<ellipse cx="' + cx + '" cy="' + cy + '" rx="' + rx + '" ry="' + ry + '"' + t; return a + ' fill="' + (gr.charAt(0) === '#' ? gr : 'url(#' + gr + ')') + '"/>' + (gr === 'nvRb' ? '' : a + ' fill="url(#nvFP)"/>'); };
  var LEG = function (x, cls, fill, hip, len, w, paw) { return '<g class="nv-leg ' + cls + '" style="transform-origin:' + x + 'px ' + hip + 'px"><rect x="' + (x - w / 2) + '" y="' + hip + '" width="' + w + '" height="' + len + '" rx="' + (w / 2) + '" fill="' + fill + '"/><rect x="' + (x - w / 2) + '" y="' + hip + '" width="' + w + '" height="' + len + '" rx="' + (w / 2) + '" fill="url(#nvFP)"/>' + (paw ? '<ellipse cx="' + (x + w * .2) + '" cy="' + (hip + len - 1) + '" rx="' + (w * .62) + '" ry="' + (w * .3) + '" fill="' + paw + '"/>' : '') + '</g>'; };
  var bear = '<g filter="url(#nvFurF)"><g class="nv-bob" style="--sp:.9s">' + LEG(-11, 'p2', '#241812', -18, 18, 9, '#150d0a') + LEG(10, 'p3', '#241812', -18, 18, 9, '#150d0a') +
    E(0, -27, 22, 13, 'nvBr') + E(11, -34, 13, 9, 'nvBr') + LEG(-16, 'p0', 'url(#nvBr)', -18, 18, 9.5, '#150d0a') + LEG(16, 'p1', 'url(#nvBr)', -18, 18, 9.5, '#150d0a') +
    '<g class="nv-head" style="transform-origin:19px -30px;--sp:2.4s">' + E(21, -30, 10, 8, 'nvBr') + E(31, -31, 10, 9.2, 'nvBr') + E(39.5, -28, 6.8, 4.8, '#8d6c58') + '<circle cx="45" cy="-28.6" r="1.9" fill="#120a08"/><circle cx="34" cy="-34" r="1.3" fill="#0c0706"/><circle cx="34.4" cy="-34.4" r=".4" fill="#fff"/>' + E(25, -39.5, 3.4, 3.4, 'nvBr') + E(33, -40, 3.2, 3.2, 'nvBr') + '</g></g></g>';
  var deer = '<g filter="url(#nvFurF)"><g class="nv-bob" style="--sp:.8s">' + LEG(-11, 'p2', '#5a3a24', -36, 36, 4.4, '#20120c') + LEG(11, 'p3', '#5a3a24', -36, 36, 4.4, '#20120c') +
    E(0, -41, 19, 9, 'nvDe') + E(0, -35.5, 14, 4, '#ecd9ba') + E(-19, -45, 3.4, 5, '#fff', -20) + LEG(-15, 'p0', 'url(#nvDe)', -36, 36, 5, '#20120c') + LEG(15, 'p1', 'url(#nvDe)', -36, 36, 5, '#20120c') +
    '<g class="nv-head" style="transform-origin:13px -46px;--sp:2.2s"><path d="M8 -46Q16 -60 24 -64L30 -59Q22 -53 19 -43Z" fill="url(#nvDe)"/><path d="M8 -46Q16 -60 24 -64L30 -59Q22 -53 19 -43Z" fill="url(#nvFP)"/>' + E(31, -62, 9, 4.6, 'nvDe', -18) + '<circle cx="39" cy="-59.4" r="1.8" fill="#1c100a"/><circle cx="32.6" cy="-63.6" r="1.1" fill="#0c0706"/><circle cx="32.9" cy="-63.9" r=".35" fill="#fff"/>' +
    '<g class="nv-ear" style="transform-origin:26px -66px">' + E(25, -69, 2.6, 5.4, 'nvDe', -14) + '</g><path d="M29 -67L27.5 -82M28 -75L22 -79M28.6 -80L32.4 -84M27.6 -82L24.5 -89" stroke="#6a4a30" stroke-width="1.7" fill="none" stroke-linecap="round"/></g></g></g>';
  var fox = '<g filter="url(#nvFurF)"><g class="nv-bob" style="--sp:.55s">' + LEG(-9, 'p2', '#2a1a14', -15, 15, 3.8, '#150c08') + LEG(9, 'p3', '#2a1a14', -15, 15, 3.8, '#150c08') +
    '<g class="nv-tail" style="transform-origin:-13px -20px"><path d="M-13 -21Q-30 -37 -42 -24Q-36 -11 -14 -16Z" fill="url(#nvFx)"/><path d="M-13 -21Q-30 -37 -42 -24Q-36 -11 -14 -16Z" fill="url(#nvFP)"/><ellipse cx="-39.5" cy="-23.6" rx="5.2" ry="4" fill="#fdf6ea" transform="rotate(-20 -39.5 -23.6)"/></g>' +
    E(0, -20, 15, 6.8, 'nvFx') + E(12, -17, 5, 4.2, '#fdf3e4') + LEG(-14, 'p0', 'url(#nvFx)', -15, 15, 4, '#150c08') + LEG(13, 'p1', 'url(#nvFx)', -15, 15, 4, '#150c08') +
    '<g class="nv-head" style="transform-origin:12px -21px;--sp:1.3s">' + E(19, -23, 7.4, 5.6, 'nvFx') + '<path d="M23 -26L35 -21.5L23 -18Z" fill="#f4a65e"/><path d="M23 -26L35 -21.5L23 -18Z" fill="url(#nvFP)"/><circle cx="35" cy="-21.5" r="1.6" fill="#0f0a08"/><circle cx="22" cy="-25" r="1.1" fill="#0c0706"/><g class="nv-ear" style="transform-origin:16px -28px"><path d="M13.5 -27L15.4 -37L20 -28Z" fill="#d9702a"/><path d="M14.6 -33L15.4 -37L17.6 -32Z" fill="#2a1a14"/></g></g></g></g>';
  var rabbit = '<g class="nv-rb" filter="url(#nvFurF)"><g class="nv-hop"><g class="nv-leg A" style="transform-origin:-5px -9px;--sp:.85s"><ellipse cx="-4" cy="-8" rx="6.4" ry="5.8" fill="url(#nvRb)"/><ellipse cx="0" cy="-1.6" rx="8" ry="2.4" fill="#d2d9e8"/></g>' +
    E(0, -12, 11.4, 8.2, 'nvRb') + '<circle cx="-11.5" cy="-13" r="3.8" fill="#fff"/><g class="nv-leg B" style="transform-origin:8px -7px;--sp:.85s"><rect x="6.4" y="-7" width="3.4" height="7" rx="1.7" fill="#e6eaf4"/></g>' +
    '<g class="nv-head" style="transform-origin:8px -15px;--sp:1.1s">' + E(14, -18, 6.2, 5.4, 'nvRb') + '<circle cx="17.2" cy="-19.4" r="1.2" fill="#1c1c28"/><circle cx="17.5" cy="-19.7" r=".4" fill="#fff"/><circle cx="19.8" cy="-17.4" r="1" fill="#e89aa8"/>' +
    '<g class="nv-ear" style="transform-origin:12px -22px">' + E(11.4, -30, 2.1, 8.4, 'nvRb', -9) + E(11.4, -30, 1, 6.4, '#f2b6c0', -9) + '</g><g class="nv-ear" style="transform-origin:16px -22px;animation-delay:-1.1s">' + E(16, -29.4, 2.1, 8, 'nvRb', 13) + '</g></g></g></g>';
  var wing = function (k) { return '<g transform="translate(' + (-k * 20) + ' ' + ((k % 2 ? 1 : -1) * k * 5) + ')"><path class="nv-wing" style="transform-origin:0px 0px;animation-delay:' + (k * .11).toFixed(2) + 's" d="M0 0Q-5 -13 -17 -9Q-9 -4 -2 2Z" fill="#35496b"/><ellipse cx="0" cy="0" rx="6" ry="3" fill="#1c2a44"/><circle cx="6.4" cy="-1.2" r="2.3" fill="#1c2a44"/><path d="M8.4 -1.2L12.6 -.4L8.4 .4Z" fill="#e8a23a"/><path class="nv-wing" style="transform-origin:0px 0px;animation-delay:' + (k * .11 + .05).toFixed(2) + 's" d="M0 0Q4 -12 13 -11Q8 -4 2 2Z" fill="#2a3c5c"/></g>'; };
  P('<g id="nvAnimalsFar">', gA('bear', bear).replace('id="a-', 'id="f-'), gA('deer', deer).replace('id="a-', 'id="f-'), gA('fox', fox).replace('id="a-', 'id="f-'), gA('rabbit', rabbit).replace('id="a-', 'id="f-'), '</g>');

  /* suelo nevado */
  P('<path d="M0 690Q100 656 210 684T390 668V844H0Z" fill="url(#fSnow)"/><path d="M0 760Q120 730 240 758T390 744V844H0Z" style="fill:var(--g2)"/><path d="M0 806Q140 786 260 806T390 796V844H0Z" style="fill:var(--g3)"/>');
  /* pinos grandes al frente, a los lados */
  /* cada pino va en su grupo (ordenados por la altura de su base) para que los animales se acomoden delante o detrás según donde pisan */
  [[100, 706, 250, 140], [296, 712, 230, 130], [14, 760, 470, 250], [380, 770, 500, 270]].forEach(function (t) { P('<g class="nv-pn" data-b="' + t[1] + '">', pine(t[0], t[1], t[2], t[3], 'var(--p3)', 'var(--c3)', '#1c0f08'), '</g>'); });
  var FE = function (ox, oy, inner, r) { return '<g class="nv-fe' + (r ? ' R' : '') + '" style="transform-origin:' + ox + 'px ' + oy + 'px">' + inner + '</g>'; };
  var FACE = {
    bear: '<g class="nv-face" style="transform-origin:31px -31px"><g class="nv-sn" style="transform-origin:31px -26px">' + FE(23.5, -38, E(23.5, -40, 4, 4, 'nvBr') + '<circle cx="23.5" cy="-40" r="2" fill="#8d6c58"/>') + FE(38.5, -38, E(38.5, -40, 4, 4, 'nvBr') + '<circle cx="38.5" cy="-40" r="2" fill="#8d6c58"/>', 1) +
      E(31, -31, 11.5, 10.5, 'nvBr') + E(31, -26.5, 6.2, 4.8, '#9a7862') + '<circle cx="26.2" cy="-34" r="1.5" fill="#0c0706"/><circle cx="35.8" cy="-34" r="1.5" fill="#0c0706"/><circle cx="26.6" cy="-34.5" r=".45" fill="#fff"/><circle cx="36.2" cy="-34.5" r=".45" fill="#fff"/>' +
      '<ellipse class="nv-nz" cx="31" cy="-28.6" rx="2.6" ry="1.8" fill="#120a08"/><path d="M31 -27L31 -24.5M28.5 -23.5Q31 -22 33.5 -23.5" stroke="#2a1a14" stroke-width=".8" fill="none" stroke-linecap="round"/></g></g>',
    deer: '<g class="nv-neck"><path d="M2 -47C10 -52 18 -60 22 -64L36 -64C37 -56 31 -45 24 -37L8 -34Z" fill="url(#nvDe)"/><path d="M2 -47C10 -52 18 -60 22 -64L36 -64C37 -56 31 -45 24 -37L8 -34Z" fill="url(#nvFP)"/></g><g class="nv-face" style="transform-origin:29px -58px"><g class="nv-sn" style="transform-origin:29px -48px">' +
      '<path d="M25 -66L22 -82M23.4 -74L18 -78M22.6 -80L25.6 -85M33 -66L36 -82M34.6 -74L40 -78M35.4 -80L32.4 -85" stroke="#6a4a30" stroke-width="1.7" fill="none" stroke-linecap="round"/>' +
      FE(23, -63, E(17, -64, 6, 2.6, 'nvDe', -25) + E(17.5, -64, 4.4, 1.5, '#d9a89a', -25)) + FE(35, -63, E(41, -64, 6, 2.6, 'nvDe', 25) + E(40.5, -64, 4.4, 1.5, '#d9a89a', 25), 1) +
      E(29, -58, 7, 9.6, 'nvDe') + E(29, -51, 4.4, 3.2, '#d6b896') + '<circle cx="24.6" cy="-61" r="1.5" fill="#0c0706"/><circle cx="33.4" cy="-61" r="1.5" fill="#0c0706"/><circle cx="25" cy="-61.5" r=".45" fill="#fff"/><circle cx="33.8" cy="-61.5" r=".45" fill="#fff"/><ellipse class="nv-nz" cx="29" cy="-49.8" rx="2.3" ry="1.6" fill="#1c100a"/></g></g>',
    fox: '<g class="nv-face" style="transform-origin:19px -23px"><g class="nv-sn" style="transform-origin:19px -17px">' + FE(13, -28, '<path d="M10 -27L12.4 -38L17.6 -29Z" fill="#d9702a"/><path d="M11.6 -33L12.4 -38L14.4 -32Z" fill="#2a1a14"/>') + FE(25, -28, '<path d="M28 -27L25.6 -38L20.4 -29Z" fill="#d9702a"/><path d="M26.4 -33L25.6 -38L23.6 -32Z" fill="#2a1a14"/>', 1) +
      E(19, -23, 8.6, 7, 'nvFx') + E(14.5, -20.5, 4.8, 3.6, '#fdf3e4') + E(23.5, -20.5, 4.8, 3.6, '#fdf3e4') + E(19, -18.5, 3.6, 3.2, '#fdf3e4') +
      '<circle cx="15" cy="-24.6" r="1.3" fill="#0c0706"/><circle cx="23" cy="-24.6" r="1.3" fill="#0c0706"/><circle cx="15.3" cy="-25" r=".4" fill="#fff"/><circle cx="23.3" cy="-25" r=".4" fill="#fff"/><ellipse class="nv-nz" cx="19" cy="-16.4" rx="1.8" ry="1.3" fill="#0f0a08"/></g></g>',
    rabbit: '<g class="nv-face" style="transform-origin:14px -17px"><g class="nv-sn" style="transform-origin:14px -12px">' + FE(11, -23, E(10.6, -31, 2.2, 9, 'nvRb', -6) + E(10.6, -31, 1, 7, '#f2b6c0', -6)) + FE(17, -23, E(17.4, -31, 2.2, 9, 'nvRb', 6) + E(17.4, -31, 1, 7, '#f2b6c0', 6), 1) +
      E(14, -16.5, 6, 5.4, 'nvRb') + '<circle cx="11.4" cy="-18" r="1.1" fill="#1c1c28"/><circle cx="16.6" cy="-18" r="1.1" fill="#1c1c28"/><circle cx="11.7" cy="-18.3" r=".35" fill="#fff"/><circle cx="16.9" cy="-18.3" r=".35" fill="#fff"/><ellipse class="nv-nz" cx="14" cy="-15.2" rx="1.3" ry=".9" fill="#e89aa8"/>' +
      '<path d="M14 -14.4L14 -13.4M12.6 -12.8Q14 -12 15.4 -12.8" stroke="#b07a86" stroke-width=".5" fill="none"/><path d="M10.5 -14.5L5 -15.5M10.6 -13.6L5.4 -13.2M17.5 -14.5L23 -15.5M17.4 -13.6L22.6 -13.2" stroke="#fff" stroke-opacity=".8" stroke-width=".4"/></g></g>'
  };
  var withFace = function (str, f) { var i = str.lastIndexOf('</g></g>'); return str.slice(0, i) + f + str.slice(i); };
  bear = withFace(bear, FACE.bear); deer = withFace(deer, FACE.deer); fox = withFace(fox, FACE.fox); rabbit = withFace(rabbit, FACE.rabbit);
  window.NV_FRONT = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 390 844" preserveAspectRatio="xMidYMid slice">' + [['bear', bear], ['deer', deer], ['fox', fox], ['rabbit', rabbit]].map(function (a) { return gA(a[0], a[1]).replace('id="a-', 'id="n-'); }).join('') + '</svg>';
  P('<g id="nvAnimals">', gA('bear', bear), gA('deer', deer), gA('fox', fox), gA('rabbit', rabbit), gA('birds', [0, 1, 2, 3, 4].map(wing).join('')), '</g>');
  /* luz de la fogata sobre la nieve */
  /* ramas con nieve cayendo desde el pino grande (copos que se mecen) */
  for (i = 0; i < 14; i++) P('<circle class="cb-sn" style="animation-delay:' + (rnd() * 6).toFixed(1) + 's;animation-duration:' + (5 + rnd() * 4).toFixed(1) + 's" cx="' + (rnd() * 390).toFixed(0) + '" cy="' + (rnd() * 150).toFixed(0) + '" r="1.6" fill="#fff"/>');
  P('<rect width="390" height="844" fill="url(#fVig)"/>', '<rect width="390" height="844" fill="#0a1226" style="opacity:var(--dm)"/>');
  /* sobre la viñeta para que brillen */
  /* luna pequeña (alumbra poquito) y estrella de Belén */
  P('<g id="nvMoon" style="opacity:var(--mo)"><circle r="46" fill="url(#fMoon)" opacity=".38"/><circle r="12" fill="#eef3ff"/><circle cx="-3" cy="-3" r="2.4" fill="#cfd8ec"/><circle cx="4" cy="3" r="1.8" fill="#cfd8ec"/><circle cx="2" cy="-5" r="1.3" fill="#cfd8ec"/></g>');
  P('<g style="opacity:var(--st)" transform="translate(92 112)"><g class="nv-bel"><g transform="scale(.17)"><circle r="46" fill="url(#fSun)"/><path d="M0-38L4-5L38 0L4 5L0 38L-4 5L-38 0L-4-5Z" fill="#fffbe6"/><path d="M0-17L2-2L17 0L2 2L0 17L-2 2L-17 0L-2-2Z" fill="#fff" transform="rotate(45)"/><circle r="5" fill="#fff"/></g></g></g>');
  /* trineo de Santa (pasa a medianoche) */
  var deer = function (x, nose) { return '<g transform="translate(' + x + ' 0)"><path d="M-14 4Q-16 -2 -8 -4H10Q16 -4 15 2Q14 8 8 8H-8Z" class="nvd"/><path d="M12 -2L18 -10L22 -8L17 0Z" class="nvd"/><circle cx="21" cy="-9" r="4" class="nvd"/><path d="M20 -13L18 -20M22 -13L26 -20M18 -17L14 -18M26 -18L29 -16" stroke="#ffcf70" stroke-width="1.1" fill="none"/><path d="M-10 7L-20 14M-6 8L-14 17M8 8L16 15M12 6L22 11" stroke="#2a1820" stroke-width="2.2" stroke-linecap="round"/>' + (nose ? '<circle cx="25.5" cy="-8" r="2.6" fill="#ff3030"/><circle cx="25.5" cy="-8" r="6" fill="#ff3030" opacity=".35"/>' : '') + '</g>'; };
  P('<g id="nvSleigh" style="opacity:0"><style>.nvd{fill:#1a1018;stroke:#ffcf70}</style>',
    '<g transform="translate(-6 0)">',
    [0, 1, 2].map(function (k) { return '<path d="M' + (50 + k * 40) + ' 2H' + (26 + k * 40) + '" stroke="#ffcf70" stroke-width=".8"/>'; }).join(''),
    '<path d="M-26 -4L-30 -22L-12 -22L-6 -12H30L36 -2Q36 14 14 14H-14Q-26 14 -26 -4Z" class="nvd" style="fill:#7a1018"/><path d="M-30 18Q-6 24 40 16Q50 14 46 6" stroke="#ffcf70" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M-22 -22Q-12 -6 -8 -12" stroke="#ffcf70" stroke-width="1" fill="none"/>',
    '<circle cx="0" cy="-20" r="5" fill="#ffd9b8"/><path d="M-6 -22L1 -34L7 -23Z" fill="#d01820"/><circle cx="1" cy="-35" r="2.4" fill="#fff"/><path d="M-6 -22H7" stroke="#fff" stroke-width="2.4"/><rect x="-6" y="-16" width="12" height="9" fill="#d01820"/></g>',
    deer(70, false), deer(110, false), deer(150, true),
    '<g fill="#ffe29a">' + [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map(function (k) { return '<circle cx="' + (-40 - k * 14) + '" cy="' + ((k % 3 - 1) * 6 + 4) + '" r="' + (2.6 - k * .17).toFixed(2) + '" opacity="' + (0.9 - k * .07).toFixed(2) + '"/>'; }).join('') + '</g>',
    '</g>');
  P('<g style="opacity:var(--fg)"><ellipse class="cb-glow" cx="195" cy="790" rx="230" ry="150" fill="url(#fFire)"/></g>', '</svg>');
  return S.join('');
};
    if (document.getElementById('fire')) {
      de.className += ' nv-forest';
      var fo = document.createElement('div'); fo.id = 'nv-forest'; fo.setAttribute('aria-hidden', 'true'); fo.innerHTML = buildForest();
      document.body.insertBefore(fo, document.body.firstChild);
      var mo = document.createElement('div'); mo.className = 'nv-mound'; mo.setAttribute('aria-hidden', 'true');
      mo.innerHTML = '<svg viewBox="0 0 390 34" preserveAspectRatio="none"><path d="M0 16Q22 6 48 14Q70 0 100 11Q130 4 160 16Q195 10 230 16Q262 4 292 10Q320 0 348 10Q372 4 390 12V34H0Z" style="fill:var(--g2)"/><path d="M0 25Q50 17 110 25T230 23T390 23V34H0Z" style="fill:var(--g3)" opacity=".9"/></svg>';
      var mn = document.querySelector('main'); (mn || document.body).appendChild(mo);
      var fr = document.createElement('div'); fr.className = 'nv-front'; fr.setAttribute('aria-hidden', 'true'); fr.innerHTML = window.NV_FRONT; (mn || document.body).appendChild(fr);
      nvSky(fo); setInterval(function () { nvSky(fo); }, NV_DEMO ? 300 : 2000);
    }
    /* adornos en combos */
    [['c-m','🎄'],['c-g','🎁']].forEach(function (o) {
      var el = document.getElementById(o[0]);
      if (el) { var s = document.createElement('span'); s.className = 'nv-orn'; s.textContent = o[1]; el.appendChild(s); }
    });
    /* nieve */
    var cv = document.createElement('canvas'); cv.className = 'nv-snow'; document.body.insertBefore(cv, document.body.firstChild);
    var ctx = cv.getContext('2d'), W, H, dpr = Math.min(window.devicePixelRatio || 1, 2);
    var lw = 0;
    function size() { if (lw && innerWidth === lw) return; lw = innerWidth; W = innerWidth; H = Math.max(innerHeight, screen.height || 0); cv.width = W * dpr; cv.height = H * dpr; ctx.setTransform(dpr, 0, 0, dpr, 0, 0); }
    size(); addEventListener('resize', size);
    var glyphs = ['❄', '❅', '❆', '•'], colors = ['#7fbfff', '#5aa9ff', '#a8d4ff', '#4f93f0', '#ffffff'];
    var N = 60, fl = [];
    for (var k = 0; k < N; k++) fl.push({
      x: Math.random() * W, y: Math.random() * H, s: 9 + Math.random() * 15, v: 14 + Math.random() * 30,
      p: Math.random() * 6.28, sw: 8 + Math.random() * 22, g: glyphs[Math.floor(Math.random() * glyphs.length)],
      c: colors[Math.floor(Math.random() * colors.length)], a: .35 + Math.random() * .5
    });
    function draw() {
      ctx.clearRect(0, 0, W, H);
      for (var j = 0; j < N; j++) {
        var f = fl[j]; ctx.globalAlpha = f.a; ctx.fillStyle = f.c; ctx.font = f.s + 'px sans-serif';
        ctx.fillText(f.g, f.x + Math.sin(f.p) * f.sw, f.y);
      }
    }
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) { draw(); return; }
    var last = 0;
    var nvHid = document.documentElement.classList.contains('nv-cabin');
    function tick(t) {
      if (nvHid || document.hidden) { requestAnimationFrame(tick); return; }
      var dt = Math.min(.05, (t - last) / 1000 || .016); last = t;
      for (var j = 0; j < N; j++) {
        var f = fl[j]; f.y += f.v * dt; f.p += dt * .8;
        if (f.y > H + 20) { f.y = -20; f.x = Math.random() * W; }
      }
      draw(); requestAnimationFrame(tick);
    }
    requestAnimationFrame(tick);
  });
})();
