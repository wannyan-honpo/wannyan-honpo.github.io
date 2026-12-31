/* 無料おみくじ。1日1回（この機械の中だけで覚える・外へは何も送らない）。?tameshi を付けると何回でも引ける */
(function(){
  var K = window.KUJI, NA = Object.keys(K), NARABI = ['願いごと','仕事','お金','待ち人','犬ねこ'], KAZU = '〇一二三四五六七八九';
  var E = (document.currentScript.getAttribute('data-e') || 'e/'), tameshi = /[?&]tameshi/.test(location.search);
  /* 昔の たばこの自動販売機ふうの、赤い機械 */
  function kikai(){ return '<svg class="kuji-kikai" viewBox="0 0 320 700" aria-hidden="true">'
  + '<defs><linearGradient id="k-aka" x1="0" x2="1"><stop offset="0" stop-color="#8E2313"/><stop offset=".09" stop-color="#D23A22"/><stop offset=".2" stop-color="#EC5A3C"/><stop offset=".3" stop-color="#D23A22"/><stop offset=".9" stop-color="#C2321C"/><stop offset="1" stop-color="#84200F"/></linearGradient>'
  + '<linearGradient id="k-gin" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#FAFAF7"/><stop offset=".5" stop-color="#B9BDC0"/><stop offset="1" stop-color="#E9EBEA"/></linearGradient>'
  + '<linearGradient id="k-kin" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FFE08A"/><stop offset="1" stop-color="#DE9A1E"/></linearGradient><clipPath id="k-guchi"><rect x="50" y="540" width="220" height="84" rx="8"/></clipPath></defs>'
  + '<ellipse cx="160" cy="690" rx="150" ry="10" fill="rgba(42,27,20,.28)"/>'
  + '<g stroke="#2A1B14" stroke-linejoin="round"><path d="M44 655h44v32H44zM232 655h44v32h-44z" fill="#5A4438" stroke-width="7"/>'
  + '<path d="M58 66V46Q58 8 96 8H224Q262 8 262 46V66Z" fill="url(#k-kin)" stroke-width="7"/><rect x="18" y="58" width="284" height="602" rx="24" fill="url(#k-aka)" stroke-width="8"/></g>'
  + '<text x="160" y="46" text-anchor="middle" font-size="22" font-family="Kaisei Decol,serif" font-weight="700" fill="#2A1B14">ワンニャン本舗</text>'
  + '<rect x="32" y="72" width="256" height="574" rx="15" fill="none" stroke="#FFD9A0" stroke-opacity=".55" stroke-width="3"/>'
  /* 縦書きの「おみくじ」 */
  + '<rect x="44" y="90" width="122" height="420" rx="12" fill="#FFFAEC" stroke="#2A1B14" stroke-width="6"/><rect x="53" y="99" width="104" height="402" rx="6" fill="none" stroke="#B5341E" stroke-width="3"/>'
  + ['お','み','く','じ'].map(function(c,i){ return '<text x="105" y="' + (184 + i*97) + '" text-anchor="middle" font-size="92" font-family="Yuji Syuku,Kaisei Decol,serif" fill="#B5341E" stroke="#B5341E" stroke-width="1.6">' + c + '</text>'; }).join('')
  /* 見本の窓（丸めたおみくじが並ぶ） */
  + '<rect x="182" y="90" width="98" height="138" rx="10" fill="#4A2B20" stroke="#2A1B14" stroke-width="6"/>'
  + [0,1,2,3,4].map(function(i){ var x = 191 + i*17; return '<rect x="' + x + '" y="112" width="13" height="104" rx="5" fill="#FFFDF6" stroke="#2A1B14" stroke-width="2.4"/><rect x="' + x + '" y="154" width="13" height="16" fill="' + ['#D8432A','#F2B233','#9CCB6B','#5FA8D3','#C78BC9'][i] + '" stroke="#2A1B14" stroke-width="2.4"/>'; }).join('')
  + '<path d="M190 98H226L196 220H190Z" fill="#fff" opacity=".2"/>'
  /* 100円の入れ口に「無料」の札 */
  + '<rect x="182" y="242" width="98" height="112" rx="10" fill="url(#k-gin)" stroke="#2A1B14" stroke-width="6"/><text x="218" y="276" text-anchor="middle" font-size="25" font-family="Zen Maru Gothic,sans-serif" font-weight="900" fill="#2A1B14">100円</text>'
  + '<rect x="257" y="256" width="11" height="42" rx="5" fill="#1B120D"/><path d="M190 268H246" stroke="#D8432A" stroke-width="5" stroke-linecap="round"/><g transform="rotate(-7 231 324)"><rect x="180" y="302" width="102" height="44" rx="5" fill="#FFD84A" stroke="#2A1B14" stroke-width="5"/><text x="231" y="335" text-anchor="middle" font-size="31" font-family="Zen Maru Gothic,sans-serif" font-weight="900" fill="#B5341E">無 料</text></g>'
  /* 押すボタン */
  + '<circle cx="231" cy="424" r="50" fill="url(#k-gin)" stroke="#2A1B14" stroke-width="6"/><circle class="botan-hikari" cx="231" cy="424" r="55" fill="none" stroke="#FFE36B" stroke-width="9"/><circle cx="231" cy="427" r="37" fill="#8A5A0C"/><g class="botan"><circle cx="231" cy="419" r="37" fill="url(#k-kin)" stroke="#2A1B14" stroke-width="5"/><ellipse cx="222" cy="402" rx="17" ry="8" fill="#fff" opacity=".6"/><text x="231" y="432" text-anchor="middle" font-size="30" font-family="Zen Maru Gothic,sans-serif" font-weight="900" fill="#2A1B14">押す</text></g>'
  + '<text x="231" y="504" text-anchor="middle" font-size="21" font-family="Zen Maru Gothic,sans-serif" font-weight="900" fill="#FFFAEC">1日 1回</text>'
  /* 受け口 */
  + '<rect x="42" y="530" width="236" height="104" rx="14" fill="url(#k-gin)" stroke="#2A1B14" stroke-width="6"/><rect x="54" y="542" width="212" height="80" rx="8" fill="#1E120C"/><path d="M54 542H266V556H54Z" fill="#000" opacity=".5"/>'
  + '<g clip-path="url(#k-guchi)"><g class="deru" style="transform-box:fill-box;transform-origin:center"><g transform="rotate(-5 160 592)"><rect x="76" y="575" width="168" height="33" rx="3" fill="#FFFDF6" stroke="#2A1B14" stroke-width="4"/><path d="M76 586H244M76 597H244" stroke="#D9CDB4" stroke-width="2"/><rect x="140" y="573" width="36" height="37" fill="#D8432A" stroke="#2A1B14" stroke-width="4"/></g></g></g>'
  + '<path d="M54 610H266V617Q266 622 261 622H59Q54 622 54 617Z" fill="#8F9496" stroke="#2A1B14" stroke-width="4"/></svg>'; }

  var HAI = '<div class="kuji-ba" aria-hidden="true"><div class="hi"></div>'
  + '<svg class="torii" viewBox="0 0 760 420"><g fill="#E4573B" stroke="#2A1B14" stroke-width="7" stroke-linejoin="round" opacity=".5"><path d="M150 120L128 424H172L186 120ZM574 120L588 424H632L610 120Z"/><path d="M96 150H664V188H96Z"/><path d="M20 40Q380 92 740 40L724 98Q380 134 36 98Z"/><path d="M352 112H408V152H352Z"/></g></svg>'
  + '<svg class="nawa" viewBox="0 0 900 110"><path d="M-10 10Q450 58 910 10" fill="none" stroke="#2A1B14" stroke-width="30"/><path d="M-10 10Q450 58 910 10" fill="none" stroke="#E2BE72" stroke-width="21"/><path d="M-10 10Q450 58 910 10" fill="none" stroke="#A87A32" stroke-width="21" stroke-dasharray="4 15"/>'
  + [130,340,560,770].map(function(x){ var y = x > 200 && x < 700 ? 40 : 28; return '<g transform="translate(' + x + ' ' + y + ')" fill="#fff" stroke="#2A1B14" stroke-width="3.5" stroke-linejoin="round"><path d="M0 0h19v17h-19z"/><path d="M-11 15h20v17h-20z"/><path d="M0 30h20v17h-20z"/><path d="M-11 45h20v19h-20z"/></g>'; }).join('') + '</svg><div class="yuka"></div></div>';

  var IU = { '大吉':'大吉！ すごい、すごい！', '中吉':'中吉！ いい感じだね。', '小吉':'小吉！ 小さな福、見つけてね。', '吉':'吉！ ほっとする運だよ。', '末吉':'末吉！ これから上がるよ。' };
  var d = document.createElement('dialog'); d.className = 'kuji-mado'; d.setAttribute('aria-label', '無料おみくじ');
  d.innerHTML = HAI + '<img class="miko" src="' + E + 'kieru_miko.webp" alt="みこさんの服を着た、猫耳の女の子 キエルちゃん"><p class="kuji-fuki" aria-live="polite"></p>'
  + '<div class="kuji-dai">' + kikai() + '<button class="kuji-osu" type="button" aria-label="ボタンを押して、おみくじを引く"></button></div>'
  + '<div class="kuji-ue"><button class="oto" type="button"></button><button class="toji" type="button">とじる</button></div>'
  + '<div class="kami-ba"><div class="kami" tabindex="-1"></div><div class="kami-shita"><button class="tatamu" type="button">紙を しまう</button></div></div>';
  document.body.appendChild(d);
  var q = function(s){ return d.querySelector(s); }, fuki = q('.kuji-fuki'), osu = q('.kuji-osu'), ugoki = false, oto = true, AC = null, toki = [];

  /* 音: 録音は使わず、その場で作る */
  function ac(){ if (!oto) return null; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); if (AC.state === 'suspended') AC.resume(); } catch (e) { AC = null; } return AC; }
  function pon(f, t, l, v, k, f2){ var a = ac(); if (!a) return; var o = a.createOscillator(), g = a.createGain(), n = a.currentTime + t; o.type = k || 'sine'; o.frequency.setValueAtTime(f, n); if (f2) o.frequency.exponentialRampToValueAtTime(f2, n + l); g.gain.setValueAtTime(v, n); g.gain.exponentialRampToValueAtTime(.0008, n + l); o.connect(g).connect(a.destination); o.start(n); o.stop(n + l); }
  function zaa(t, l, v, f, shu){ var a = ac(); if (!a) return; var b = a.createBuffer(1, a.sampleRate * l, a.sampleRate), x = b.getChannelData(0); for (var i = 0; i < x.length; i++) x[i] = (Math.random() * 2 - 1) * Math.pow(1 - i / x.length, 2); var s = a.createBufferSource(), h = a.createBiquadFilter(), g = a.createGain(); s.buffer = b; h.type = shu || 'bandpass'; h.frequency.value = f; g.gain.value = v; s.connect(h).connect(g).connect(a.destination); s.start(a.currentTime + t); }
  function gachan(){ zaa(0, .06, .7, 2600); pon(190, 0, .09, .35, 'square', 90); zaa(.16, .07, .5, 1500); pon(130, .3, .22, .7, 'triangle', 48); zaa(.3, .2, .9, 700); pon(1250, .31, .3, .09, 'triangle'); pon(1730, .33, .26, .06, 'triangle'); }
  function koton(){ pon(230, 0, .1, .4, 'triangle', 110); zaa(0, .06, .35, 1100); pon(210, .13, .07, .18, 'triangle', 120); }
  function hirogaru(dai){ zaa(0, .5, .32, 4200, 'highpass'); (dai ? [784, 988, 1175, 1568, 1976] : [784, 988, 1319]).forEach(function(f, i){ pon(f, .45 + i * .1, .9, .13); }); }

  function hi(){ var n = new Date(); return n.getFullYear() + '-' + (n.getMonth() + 1) + '-' + n.getDate(); }
  function yomu(){ try { var x = JSON.parse(localStorage.getItem('wannyan-kuji')); return x && x.hi === hi() && K[x.un] && K[x.un][x.i] ? x : null; } catch (e) { return null; } }
  function kaku(x){ try { localStorage.setItem('wannyan-kuji', JSON.stringify(x)); } catch (e) {} }
  function kanji(n){ return n < 10 ? KAZU[n] : (n >= 20 ? KAZU[Math.floor(n / 10)] : '') + '十' + (n % 10 ? KAZU[n % 10] : ''); }
  function kami(x){ var w = K[x.un][x.i]; q('.kami').innerHTML = '<div class="kami-waku"><p class="na"><span>ワンニャン本舗 おみくじ</span><span>第' + kanji(NA.indexOf(x.un) * 5 + x.i + 1) + '番</span></p><p class="un' + (x.un === '大吉' ? ' dai' : '') + '">' + x.un + '</p><p class="bun">' + w[0] + '</p><dl class="koto">' + NARABI.map(function(n, i){ return '<div><dt>' + n + '</dt><dd>' + w[i + 1] + '</dd></div>'; }).join('') + '</dl></div>'; }
  function ato(ms, f){ toki.push(setTimeout(f, ms)); }
  function hiraku(x){ kami(x); d.classList.add('hiraku'); hirogaru(x.un === '大吉'); fuki.textContent = IU[x.un]; q('.kami').focus({ preventScroll:true }); }
  function hajime(){ toki.forEach(clearTimeout); toki = []; ugoki = false; d.classList.remove('gacha', 'ochi', 'hiraku', 'deta', 'sumi'); var x = !tameshi && yomu(); if (x) { d.classList.add('sumi', 'ochi'); fuki.textContent = 'きょうの分は もう引いたよ。ボタンで もう一度 見られるよ。'; } else fuki.textContent = 'いらっしゃい！ ボタンを ポンと押してね。'; }
  osu.addEventListener('click', function(){
    if (ugoki) return; var x = !tameshi && yomu(); if (x) { hiraku(x); return; }
    ugoki = true; var un = NA[Math.floor(Math.random() * NA.length)]; x = { hi:hi(), un:un, i:Math.floor(Math.random() * K[un].length) };
    d.classList.remove('ochi', 'deta'); void d.offsetWidth; gachan(); d.classList.add('gacha'); fuki.textContent = 'ガシャン…！';
    ato(520, function(){ d.classList.remove('gacha'); d.classList.add('ochi'); }); ato(830, koton);
    ato(1050, function(){ d.classList.add('deta'); fuki.textContent = '出たよ！'; }); ato(1900, function(){ if (!tameshi) kaku(x); ugoki = false; hiraku(x); });
  });
  q('.tatamu').addEventListener('click', function(){ var t = fuki.textContent; hajime(); if (!tameshi) fuki.textContent = 'また あした、引きに来てね。'; osu.focus({ preventScroll:true }); });
  q('.toji').addEventListener('click', function(){ d.close(); }); d.addEventListener('close', hajime);
  function otoHyoji(){ q('.oto').textContent = oto ? '音 あり' : '音 なし'; q('.oto').setAttribute('aria-pressed', oto); }
  q('.oto').addEventListener('click', function(){ oto = !oto; otoHyoji(); }); otoHyoji();
  document.querySelectorAll('.kuji-ya').forEach(function(b){ b.innerHTML = '<img class="miko" src="' + E + 'kieru_miko.webp" alt="" width="112">' + kikai() + '<span class="kotoba"><b>無料<br>おみくじ</b><i>1日1回</i><span class="hiku">引いてみる</span></span>'; b.addEventListener('click', function(){ hajime(); d.showModal(); osu.focus({ preventScroll:true }); }); });
  window.OMIKUJI = { miseru:function(un, i){ hajime(); if (!d.open) d.showModal(); hiraku({ un:un, i:i }); } };
})();
