(function () {
  // punti delle etichette: posizione sulla foto della pizza, da 0 a 1; ang: 0 alto sx, 1 alto dx, 2 basso sx, 3 basso dx
  var E = [
    { d: "Ottocento", luogo: "Napoli", fo: "Forno a legna", v: "nasce", banda: 0, sc: 1.02, chi: "Il pizzaiolo dei vicoli di Napoli", piz: "Sei varianti, una per spicchio", t: "Nasce povera, in tante versioni",
      x: "Non c'è una pizza sola, ce ne sono tante. Un libro del 1858 le descrive con aglio e olio, strutto e formaggio, pesce minuto. Il bordo quasi non si vede. Nel 1831 Samuel Morse la paragona a pane ripescato da una fogna",
      l: [["Aglio, olio|e origano", .388, .301, 0], ["Pomodoro", .219, .42, 4], ["Pesciolini", .338, .69, 2], ["Strutto, formaggio|e basilico", .665, .30, 1], ["Mozzarella", .78, .431, 5], ["Arselle", .70, .65, 3]] },
    { d: "1905", luogo: "New York", fo: "Forno a carbone", v: "parte", banda: 1, sc: 1, chi: "L'emigrante napoletano", piz: "La tomato pie, venduta intera", t: "Sbarca a Little Italy",
      x: "A Little Italy c'è Lombardi's, celebrata come prima pizzeria d'America, ma altre l'avevano preceduta. Si cuoce nel forno del pane, a carbone. Il formaggio va sotto, il pomodoro sopra. Si vende intera agli operai, legata con lo spago",
      l: [["Formaggio sotto", .34, .31, 0], ["Bordo sottile e annerito", .878, .615, 1], ["Pomodoro sopra", .47, .64, 2], ["Formaggio grattugiato", .60, .70, 3]] },
    { d: "Anni Trenta", luogo: "New York", fo: "Forno a gas", v: "cambia", banda: 1, sc: 1.06, chi: "Il pizzaiolo italoamericano", piz: "Il trancio di New York", t: "Diventa americana",
      x: "Il forno a gas è meno caldo: la pizza si può riscaldare e vendere a fette. Diventa enorme. Strutto e pesciolini, poco amati negli Stati Uniti, spariscono. Pomodoro e mozzarella smettono di essere una variante e diventano la regola",
      l: [["Mozzarella ovunque", .316, .473, 0], ["Taglio a spicchi", .568, .295, 1], ["Il trancio", .485, .70, 2], ["Bordo piatto e regolare", .843, .601, 3]] },
    { d: "Anni Cinquanta", luogo: "Italia", fo: "Forno a legna", v: "torna", banda: 0, sc: .98, chi: "L'emigrato del Sud", piz: "Pomodoro, mozzarella e origano", t: "Torna e conquista l'Italia",
      x: "Fino ad allora era soprattutto una cosa di Napoli. La portano al Nord i migranti del Sud e la cercano i militari americani, che la conoscono da casa. Nel 1953 un giornale scrive che in America ci sono più pizzerie che in Italia",
      l: [["Mozzarella a pezzi", .347, .277, 0], ["Bordo appena rialzato", .888, .46, 1], ["Origano", .30, .60, 2], ["Basilico", .635, .655, 3]] },
    { d: "1970", luogo: "Syracuse, Usa", fo: "Forno a legna", v: "prende nome", banda: .6, sc: .98, chi: "Lo studioso, Agehananda Bharati", piz: "La quattro stagioni", t: "Lo studioso le dà un nome",
      x: "L'antropologo Agehananda Bharati, docente a Syracuse, conia l'espressione pizza effect: una tradizione parte, cambia all'estero e torna in patria con un prestigio nuovo",
      l: [["Olive", .355, .342, 0], ["Funghi", .72, .32, 1], ["Carciofi", .318, .610, 2], ["Prosciutto", .70, .67, 3]] },
    { d: "2010", luogo: "Napoli", fo: "Forno a legna", v: "si tutela", banda: 0, sc: .95, chi: "Il pizzaiolo napoletano", piz: "La Pizza Napoletana Stg", t: "Da cibo povero a bandiera",
      x: "L'Unione europea la registra come Specialità tradizionale garantita: niente matterello, bordo di 1-2 centimetri, forno a legna. Tutela il metodo e non il luogo: chi rispetta le regole può prepararla ovunque",
      l: [["Mozzarella", .335, .345, 0], ["Cornicione di 1-2 cm", .845, .37, 1], ["Pomodoro", .345, .53, 2], ["Macchie di cottura", .60, .83, 3]] }
  ];
  var $ = function (i) { return document.getElementById(i); }, host = $("px-g"), cv = $("px-c"), g = cv.getContext("2d"), via = $("px-via"), txt = $("px-txt"), NF = 19;
  var ridotto = window.matchMedia && matchMedia("(prefers-reduced-motion: reduce)").matches;
  var W = 0, H = 0, q = 1, cur = 0, old = -1, xf = 1, u = 0, dir = 1, auto = false, sosta = 0, T = 0, last = 0, visto = true, viaT = 0, S = [], P = [], B = [], mini = [];
  function cl(x, a, b) { return x < a ? a : x > b ? b : x; } function ea(x) { x = cl(x, 0, 1); return x * x * (3 - 2 * x); } function out(x) { x = cl(x, 0, 1); return 1 - Math.pow(1 - x, 3); }
  // rumore per le fiamme
  var R = new Float32Array(4096); (function () { var s = 7; for (var i = 0; i < 4096; i++) { s = (s * 16807) % 2147483647; R[i] = s / 2147483647; } })();
  function n2(x, y) { var i = Math.floor(x), j = Math.floor(y), a = x - i, b = y - j; a = a * a * (3 - 2 * a); b = b * b * (3 - 2 * b); function h(p, r) { return R[((p * 57 + r * 131) % 4096 + 4096) % 4096]; } return (h(i, j) * (1 - a) + h(i + 1, j) * a) * (1 - b) + (h(i, j + 1) * (1 - a) + h(i + 1, j + 1) * a) * b; }
  var fw = 76, fh = 56, fb = document.createElement("canvas"); fb.width = fw; fb.height = fh; var fg = fb.getContext("2d"), fi = fg.createImageData(fw, fh);
  function fuoco(tipo) {
    var D = fi.data, gas = tipo === 2, car = tipo === 1, sp = gas ? 2.6 : car ? 1.5 : 2.1;
    for (var y = 0; y < fh; y++) for (var x = 0; x < fw; x++) {
      var X = x / fw, Y = 1 - y / fh, k = 4 * (y * fw + x), m = 1 - Math.pow(Math.abs(2 * X - 1), 2.4), fx = gas ? 15 : 5.2;
      var n = .62 * n2(X * fx + 3 + .5 * Math.sin(T * .9 + Y * 3), Y * 3.4 - T * sp) + .38 * n2(X * fx * 2.3 + 9, Y * 6.5 - T * sp * 1.7);
      var lingua = gas ? .75 + .25 * Math.cos(X * 90) : .62 + .55 * n2(X * 6 + T * .35, T * .55), v = m * lingua * 1.22 - Y * 1.12 + (n - .5) * 1.55; v = cl(v * 1.25, 0, 1) * ea(Y / .16 + .25) * ea((1 - Y) / .22) * ea(X / .10) * ea((1 - X) / .10);
      if (gas) { D[k] = 40 + 120 * v; D[k + 1] = 120 + 90 * v; D[k + 2] = 255; D[k + 3] = 190 * v; }
      else { D[k] = 255; D[k + 1] = 70 + 165 * Math.pow(v, 1.15); D[k + 2] = 12 + 150 * Math.pow(v, 3.2); D[k + 3] = 255 * Math.pow(v, .85) * (car ? .55 : .80); }
    }
    fg.putImageData(fi, 0, 0);
  }
  // particelle
  var FA = [], VA = [];
  var vap = document.createElement("canvas"); vap.width = vap.height = 64; (function () { var c = vap.getContext("2d"), r = c.createRadialGradient(32, 32, 0, 32, 32, 32); r.addColorStop(0, "rgba(255,255,255,.55)"); r.addColorStop(.5, "rgba(255,255,255,.18)"); r.addColorStop(1, "rgba(255,255,255,0)"); c.fillStyle = r; c.fillRect(0, 0, 64, 64); })();
  function geo(s) { // riquadro della scena: su schermi stretti l'inquadratura segue la pala
    var k = Math.max(W / 1400, H / 1000), w = 1400 * k, h = 1000 * k, avanzo = w - W; return { k: k, x: -avanzo * (W / H > 1.3 ? .5 : .03 + .50 * ea(s)), y: (H - h) * .5, w: w, h: h };
  }
  function foto(i, f, G, a) { var im = S[i][f]; if (!im) return; g.globalAlpha = a; g.drawImage(im, G.x, G.y, G.w, G.h); }
  function targa(i, G, sy, a) {
    var e = E[i], k = G.k, cx = G.x + 337 * k, cy = G.y + 270 * k; g.save(); g.translate(cx, cy); g.scale(1, sy); g.globalAlpha = a; g.textAlign = "center"; g.textBaseline = "middle";
    var s = e.d.length > 11 ? 62 : e.d.length > 8 ? 78 : 92; g.font = "700 " + s * k + "px Newsreader, Georgia, serif"; g.fillStyle = "rgba(0,0,0,.65)"; var gy = /^\d/.test(e.d) ? 13 : 5; g.fillText(e.d, 0, (gy + 1.5) * k); var gr = g.createLinearGradient(0, -45 * k, 0, 48 * k); gr.addColorStop(0, "#ffffff"); gr.addColorStop(.6, "#eceae6"); gr.addColorStop(1, "#ffb765"); g.fillStyle = gr; g.fillText(e.d, 0, gy * k); g.restore();
    g.save(); g.globalAlpha = a; g.textAlign = "center"; g.textBaseline = "middle"; var fs = Math.max(25 * k, 9.5); g.font = "600 " + fs + "px 'Libre Franklin', Arial, sans-serif"; if ("letterSpacing" in g) g.letterSpacing = .06 * fs + "px"; g.fillStyle = "rgba(20,21,23,.86)"; g.fillText((e.fo + " · " + e.luogo).toUpperCase(), G.x + 340 * k, G.y + 692 * k); g.restore();
  }
  function fiamme(i, G, a) {
    var k = G.k; fuoco(i); g.save(); g.beginPath(); if (i === 2) g.rect(G.x + 88 * k, G.y + 510 * k, 512 * k, 132 * k); else { g.moveTo(G.x + 122 * k, G.y + 642 * k); g.lineTo(G.x + 122 * k, G.y + 598 * k); g.ellipse(G.x + 347 * k, G.y + 598 * k, 224 * k, 152 * k, 0, Math.PI, 2 * Math.PI); g.lineTo(G.x + 571 * k, G.y + 642 * k); } g.clip();
    g.globalCompositeOperation = "lighter"; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high"; g.globalAlpha = a;
    if (i === 2) g.drawImage(fb, G.x + 95 * k, G.y + 548 * k, 495 * k, 42 * k); else if (i === 1) g.drawImage(fb, G.x + 140 * k, G.y + 470 * k, 262 * k, 132 * k); else g.drawImage(fb, G.x + 138 * k, G.y + 430 * k, 262 * k, 174 * k);
    g.restore(); // bagliore che trema
    var fl = .5 + .5 * n2(T * 5, 3), r = 620 * k, cx = G.x + 340 * k, cy = G.y + 560 * k, gr = g.createRadialGradient(cx, cy, 0, cx, cy, r), c = i === 2 ? "255,190,130" : "255,140,50"; gr.addColorStop(0, "rgba(" + c + "," + (.10 + .10 * fl) + ")"); gr.addColorStop(.45, "rgba(" + c + "," + (.03 + .05 * fl) + ")"); gr.addColorStop(1, "rgba(" + c + ",0)");
    g.save(); g.globalCompositeOperation = "lighter"; g.globalAlpha = a; g.fillStyle = gr; g.fillRect(0, 0, W, H); g.restore();
  }
  function faville(G, dt, i) {
    if (!ridotto && i !== 2 && FA.length < 26 && Math.random() < dt * 11) FA.push({ x: 160 + Math.random() * 190, y: 560, vx: 25 + 40 * Math.random(), vy: -60 - 70 * Math.random(), t: 0, d: 1 + Math.random() * 1.3 });
    g.save(); g.globalCompositeOperation = "lighter"; FA = FA.filter(function (p) { p.t += dt; p.x += (p.vx + 26 * Math.sin(p.t * 7 + p.d * 9)) * dt; p.y += p.vy * dt; if (p.y < 505 && p.vx < 70) p.vx += 60 * dt; var a = 1 - p.t / p.d; if (a <= 0) return false; g.globalAlpha = a; g.fillStyle = "#ffb04a"; g.beginPath(); g.arc(G.x + p.x * G.k, G.y + p.y * G.k, Math.max(.8, 2.6 * G.k), 0, 7); g.fill(); return true; }); g.restore();
  }
  function vapore(x, y, w, dt, a) {
    if (!ridotto && a > .5 && VA.length < 30 && Math.random() < dt * 7) VA.push({ x: (Math.random() - .5) * .62, y: (Math.random() - .5) * .30, t: 0, d: 2.4 + Math.random() * 1.8, s: .10 + .12 * Math.random(), f: Math.random() * 9 });
    g.save(); VA = VA.filter(function (p) { p.t += dt; var k = p.t / p.d; if (k >= 1) return false; g.globalAlpha = a * .30 * Math.sin(Math.PI * k); var z = w * p.s * (1 + 2 * k); g.drawImage(vap, x + w * (p.x + .03 * Math.sin(p.t * 1.6 + p.f)) - z / 2, y + w * (p.y - .36 * k) - z * .8, z, z * 1.6); return true; }); g.restore();
  }
  function scena(i, uu, a, dt, viva) {
    var s = cl((uu - .14) / .38, 0, 1), se = s, G = geo(se), h = ea((uu - .50) / .34), f = se * (NF - 1), f0 = Math.floor(f), r = f - f0;
    if (h < .995) { foto(i, f0, G, a); if (f0 < NF - 1) { var rr = ea((r - .3) / .4); if (rr > .01) foto(i, f0 + 1, G, a * rr); } if (viva) { fiamme(i, G, a); faville(G, dt, i); } var sy = viva && old >= 0 ? Math.abs(Math.cos(Math.PI * cl(xf * 1.15, 0, 1))) : 1; targa(viva && xf < .43 && old >= 0 ? old : i, G, sy, a); }
    if (h > 0) { g.save(); g.globalAlpha = a * h; g.imageSmoothingEnabled = true; g.imageSmoothingQuality = "high"; g.drawImage(B[i], G.x, G.y, G.w, G.h); var v = g.createRadialGradient(W / 2, H * .58, 0, W / 2, H * .58, Math.max(W, H) * .72); v.addColorStop(0, "rgba(20,21,23,.42)"); v.addColorStop(1, "rgba(12,13,14,.90)"); g.fillStyle = v; g.fillRect(0, 0, W, H); g.restore(); }
    // la pizza lascia la pala e viene in primo piano
    if (uu > .47) {
      var e = E[i], m = ea((uu - .47) / .36), im = P[i], ww = Math.min(W * (W < 520 ? .92 : .80), H * (W < 520 ? 1.05 : 1.10)) * e.sc, wh = ww * 962 / 1300, x1 = W * .5, y1 = H * (W < 520 ? .575 : .59), x0 = G.x + 352 * G.k, y0 = G.y + 618 * G.k, w0 = 292 * G.k;
      var w = w0 + (ww - w0) * m, hh = w * 962 / 1300 * (.40 + .60 * m), x = x0 + (x1 - x0) * m, y = y0 + (y1 - y0) * m - H * .10 * Math.sin(Math.PI * m) * (1 - m * .3), dondolo = ridotto ? 0 : Math.sin(T * 1.1) * 1.6 * m;
      g.save(); g.globalAlpha = a * cl((uu - .47) / .04, 0, 1); g.translate(x, y + dondolo); if (m > .3) { var ba = g.createRadialGradient(0, 0, 0, 0, 0, w * .72); ba.addColorStop(0, "rgba(255,170,90," + .20 * m + ")"); ba.addColorStop(1, "rgba(255,170,90,0)"); g.fillStyle = ba; g.fillRect(-w, -w, 2 * w, 2 * w); } g.drawImage(im, -w / 2, -hh / 2, w, hh); g.restore();
      if (viva) vapore(x, y, w, dt, a * m);
      var L = ea((uu - .84) / .16) * a; if (L > 0) etichette(e, x, y + dondolo, w, hh, L);
    }
  }
  function etichette(e, x, y, w, h, a) {
    var st = W < 520, fs = st ? W > 400 ? 14 : 12 : 15; g.save(); g.globalAlpha = a; g.textBaseline = "alphabetic"; g.fillStyle = "#fff"; g.textAlign = "left"; var ds = st ? 28 : 44, mg = st ? 12 : 22; g.font = "700 " + ds + "px Newsreader, Georgia, serif"; g.fillText(e.d, mg, mg + ds * .74); var dw = g.measureText(e.d).width; g.font = "600 " + (st ? 12 : 15) + "px 'Libre Franklin', Arial, sans-serif"; g.fillStyle = "#5ecbee"; g.fillText(e.luogo, mg + dw + 10, mg + ds * .74);
    var num = st && e.l.length > 4;
    e.l.forEach(function (l, j) {
      var z = l[3], px = x + (l[1] - .5) * w, py = y + (l[2] - .5) * h, dx = z % 2, giu = z === 2 || z === 3, mez = z > 3, R = l[0].split("|"), lh = fs * 1.2, tx = dx ? W - mg : mg, ty = giu ? H - (st ? 14 : 20) : mez ? H * .45 : (st ? 74 : e.l.length > 4 ? 90 : 104), aa = cl(a * 4 - j * .5, 0, 1); g.globalAlpha = aa;
      if (num) { g.fillStyle = "#0095c8"; g.strokeStyle = "#fff"; g.lineWidth = 2; g.beginPath(); g.arc(px, py, 11, 0, 7); g.fill(); g.stroke(); g.fillStyle = "#fff"; g.font = "700 13px 'Libre Franklin', Arial, sans-serif"; g.textAlign = "center"; g.fillText(j + 1, px, py + 4.6); return; }
      g.font = "600 " + fs + "px 'Libre Franklin', Arial, sans-serif"; g.textAlign = dx ? "right" : "left";
      var tw = Math.max.apply(null, R.map(function (s) { return g.measureText(s).width; })), ex = dx ? tx - tw * .5 : tx + tw * .5, ey = giu ? ty - fs - 3 : ty + 7 + lh * (R.length - 1); var mx = ex + (px - ex) * aa, my = ey + (py - ey) * aa;
      g.strokeStyle = "rgba(0,0,0,.45)"; g.lineWidth = 3; g.beginPath(); g.moveTo(ex, ey); g.lineTo(mx, my); g.stroke(); g.strokeStyle = "#fff"; g.lineWidth = 1.2; g.beginPath(); g.moveTo(ex, ey); g.lineTo(mx, my); g.stroke(); if (aa >= .98) { g.fillStyle = "#0095c8"; g.strokeStyle = "#fff"; g.lineWidth = 2; g.beginPath(); g.arc(px, py, st ? 4 : 5, 0, 7); g.fill(); g.stroke(); }
      g.shadowColor = "rgba(0,0,0,.8)"; g.shadowBlur = 6; g.fillStyle = "#fff"; R.forEach(function (s, k) { g.fillText(s, tx, ty + k * lh); }); g.shadowBlur = 0;
    }); g.restore();
  }
  function render(dt) {
    g.setTransform(q, 0, 0, q, 0, 0); g.globalAlpha = 1; g.fillStyle = "#17181a"; g.fillRect(0, 0, W, H);
    if (xf < 1 && old >= 0) { scena(cur, 0, 1, dt, true); var a = 1 - ea(xf / .7); if (a > 0) { scena(old, uo, a, 0, false); } } else scena(cur, u, 1, dt, true);
    var v = g.createLinearGradient(0, H * .8, 0, H); g.globalAlpha = 1;
  }
  var uo = 1, DUR = 4.4, attesa = -1; function velo(si) { var c = $('px-carica'); c.style.opacity = si ? .9 : 0; c.style.pointerEvents = si ? 'auto' : 'none'; }
  function passo(t) {
    requestAnimationFrame(passo); if (!visto || !W) { last = t; return; } var dt = Math.min(.05, (t - last) / 1000 || 0); if (t - last < 24) return; last = t; T += dt;
    if (xf < 1) { xf = Math.min(1, xf + dt / 1.0); if (xf === 1) old = -1; } else if (dir > 0 && u < 1) u = Math.min(1, u + dt / DUR); else if (dir < 0) { u -= dt / 1.5; if (u <= 0) { u = 0; dir = 1; } }
    if (u >= 1 && auto) { sosta += dt; if (sosta > 9) { if (cur < E.length - 1) vai(cur + 1, true); else ferma(); } }
    var o = viaT; viaT += (cur - viaT) * Math.min(1, dt * 2.4); if (Math.abs(cur - viaT) < .003) viaT = cur; if (o !== viaT) segna(); render(dt);
  }
  function ferma() { auto = false; $("px-play").textContent = cur === E.length - 1 ? "Ricomincia" : "Riprendi"; }
  function vai(i, daAuto) { i = cl(i, 0, E.length - 1); if (!daAuto && auto) ferma(); if (i === cur) return; if (!B[i] || !P[i]) { attesa = i; velo(true); return; } attesa = -1; velo(false); if (i === 2) FA = []; uo = u; old = cur; cur = i; xf = 0; u = 0; dir = 1; sosta = 0; VA = []; scrivi(); disegnaVia(); if (ridotto) { xf = 1; old = -1; u = 1; } if (!auto) $("px-play").textContent = "Avvia"; }
  function rifai() { if (xf < 1) return; if (u > .3) { dir = -1; VA = []; } sosta = 0; }
  function scrivi() { var e = E[cur]; var leg = e.l.length > 4 ? '<ol class="px-leg" aria-label="Le varianti negli spicchi">' + e.l.map(function (l) { return '<li>' + l[0].replace('|', ' ') + '</li>'; }).join('') + '</ol>' : ''; txt.innerHTML = '<h2>' + e.t + '</h2><p>' + e.x + '</p>' + leg + '<dl><dt>Protagonista</dt><dd>' + e.chi + '</dd><dt>Che cosa sforna</dt><dd>' + e.piz + '</dd></dl>'; txt.classList.toggle("num", (W || host.clientWidth) < 520); cv.setAttribute("aria-label", e.d + ", " + e.luogo + ": " + e.chi.toLowerCase() + " sforna una pizza. " + e.piz); $("px-prev").disabled = !cur; $("px-next").disabled = cur === E.length - 1; }
  // il percorso tra le due sponde
  var NS = "http://www.w3.org/2000/svg", VX = [], VY = [], tratto, tondo, lung = [];
  function el(n, a, p, t) { var e = document.createElementNS(NS, n); for (var k in a) e.setAttribute(k, a[k]); if (a && a.style) e.setAttribute("style", a.style); if (t != null) e.textContent = t; (p || via).appendChild(e); return e; }
  function disegnaVia() {
    var w = via.clientWidth || W, st = w < 520, h = st ? 176 : 164, yU = st ? 46 : 44, yI = h - (st ? 58 : 54), x0 = st ? 26 : 58, x1 = w - (st ? 26 : 58); via.setAttribute("viewBox", "0 0 " + w + " " + h); via.setAttribute("height", h); via.innerHTML = ""; VX = []; VY = [];
    [[yU, "Stati Uniti", -26], [yI, "Italia", 0]].forEach(function (b) { el("line", { x1: 0, x2: w, y1: b[0], y2: b[0], style: "stroke:var(--rule);stroke-width:1" }); });
    el("text", { x: 0, y: 14, style: "fill:var(--ink-2);font-size:12.5px;font-weight:700" }, via, "STATI UNITI"); el("text", { x: 0, y: yI - 27, style: "fill:var(--ink-2);font-size:12.5px;font-weight:700" }, via, "ITALIA");
    E.forEach(function (e, i) { VX.push(x0 + (x1 - x0) * i / (E.length - 1)); VY.push(yI + (yU - yI) * e.banda); }); var d = "M" + VX[0] + " " + VY[0], seg = [0], pr = el("path", { d: d, fill: "none" });
    for (var i = 1; i < E.length; i++) { var m = (VX[i - 1] + VX[i]) / 2; d += "C" + m + " " + VY[i - 1] + " " + m + " " + VY[i] + " " + VX[i] + " " + VY[i]; pr.setAttribute("d", d); seg.push(pr.getTotalLength()); } lung = seg; pr.setAttribute("style", "stroke:var(--grey-light);stroke-width:3;stroke-dasharray:2 6;stroke-linecap:round");
    tratto = el("path", { d: d, fill: "none", style: "stroke:var(--ciano-2);stroke-width:4;stroke-linecap:round" }); tratto._l = seg[seg.length - 1];
    E.forEach(function (e, i) {
      var tu = i === 4, n = el("g", { "class": "n", tabindex: 0, role: "button", "aria-label": e.d + ", " + e.v, transform: "translate(" + VX[i] + "," + VY[i] + ")" }), su = e.banda > .5, on = i === cur; el("rect", { "class": "hit", x: -(st ? 26 : 50), y: su ? -46 : -22, width: st ? 52 : 100, height: su ? 92 : 72, fill: "transparent", rx: 4 }, n);
      el("circle", { r: on ? 8 : 6, style: "fill:" + (i <= cur ? "var(--ciano-2)" : "var(--bg)") + ";stroke:" + (i <= cur ? "var(--ciano-2)" : "var(--grey)") + ";stroke-width:2" }, n); var nm = st ? e.d.replace("Anni ", "") : e.d;
      if (st && nm === "Cinquanta") nm = "Anni ’50"; if (st && nm === "Trenta") nm = "Anni ’30"; el("text", { y: tu ? (st ? -32 : -34) : 27, "text-anchor": "middle", style: "font-size:" + (st ? 12 : 14) + "px;font-weight:700;fill:" + (on ? "var(--ciano)" : "var(--ink)") }, n, nm); el("text", { y: tu ? -17 : st ? 42 : 44, "text-anchor": "middle", style: "font-size:" + (st ? 11.5 : 13) + "px;fill:var(--ink-2)" }, n, st && e.v === "prende nome" ? "il nome" : e.v);
      n.addEventListener("click", function () { if (i === cur) rifai(); else vai(i); }); n.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); ev.stopPropagation(); if (i === cur) rifai(); else vai(i); var z = via.querySelectorAll(".n")[i]; if (z) z.focus(); } });
    });
    tondo = el("image", { width: 46, height: 34, style: "pointer-events:none" }); segna();
  }
  function segna() { if (!tratto) return; var i = Math.min(E.length - 2, Math.floor(viaT)), l = lung[i] + (lung[i + 1] - lung[i]) * (viaT - i); tratto.setAttribute("stroke-dasharray", l + " " + (tratto._l + 10)); var p = tratto.getPointAtLength(l), k = Math.round(viaT); if (tondo._k !== k && mini[k]) { tondo._k = k; tondo.setAttribute("href", mini[k]); } tondo.setAttribute("x", p.x - 23); tondo.setAttribute("y", p.y - 21); }
  function misura() { var w = host.clientWidth; if (!w || w === W) return; W = w; H = Math.round(W < 520 ? W * 1.12 : W * .714); q = Math.min(2, window.devicePixelRatio || 1); cv.width = W * q; cv.height = H * q; cv.style.height = H + "px"; disegnaVia(); txt.classList.toggle("num", W < 520); render(0); }
  // caricamento: prima la data iniziale, poi le altre
  function carica(src) { return new Promise(function (ok) { var i = new Image(); i.onload = function () { (i.decode ? i.decode().catch(function () { }) : Promise.resolve()).then(function () { ok(i); }); }; i.onerror = function () { ok(null); }; i.src = src; }); }
  var fatti = 0, tot = 0; function conta() { fatti++; var b = document.querySelector("#px-carica b"); if (b) b.style.width = 100 * fatti / tot + "%"; }
  function epoca(e) { S[e] = []; var L = []; for (var f = 0; f < NF; f++) (function (f) { tot++; L.push(carica(IMG("s" + e + "_" + f)).then(function (i) { S[e][f] = i; conta(); })); })(f); tot++; L.push(carica(IMG("p" + e)).then(function (i) { P[e] = i; conta(); var c = document.createElement("canvas"); c.width = 138; c.height = 102; c.getContext("2d").drawImage(i, 0, 0, 138, 102); mini[e] = c.toDataURL(); })); return Promise.all(L).then(function () { var c = document.createElement("canvas"); c.width = 70; c.height = 50; var x = c.getContext("2d"); x.imageSmoothingQuality = "high"; x.drawImage(S[e][NF - 1], 0, 0, 70, 50); B[e] = c; }); }
  scrivi(); Promise.all([epoca(0)].concat(document.fonts && document.fonts.load ? [document.fonts.load("700 40px Newsreader").catch(function () { }), document.fonts.load("600 14px 'Libre Franklin'").catch(function () { })] : [])).then(function () {
    misura(); velo(false); segna(); [1, 2, 3, 4, 5].reduce(function (p, e) { return p.then(function () { return epoca(e); }).then(function () { segna(); window.PXN = e; if (attesa === e) vai(e, auto); }); }, Promise.resolve()); if (ridotto) u = 1; requestAnimationFrame(passo); window.PX = { vai: vai, stato: function (i, uu) { cur = i; viaT = i; old = -1; xf = 1; u = uu; T = 3.3 + i; visto = false; scrivi(); disegnaVia(); render(.03); }, vivo: function () { visto = true; } };
  });
  window.addEventListener("resize", misura); if (window.ResizeObserver) new ResizeObserver(misura).observe(host); if (window.IntersectionObserver) new IntersectionObserver(function (x) { visto = x[0].isIntersecting; }, { threshold: .05 }).observe(host);
  $("px-play").onclick = function () { if (auto) { ferma(); return; } auto = true; this.textContent = "Pausa"; if (cur === E.length - 1 && u >= 1) vai(0, true); sosta = u >= 1 ? 8.4 : 0; if (u >= 1 && cur === 0) { sosta = 0; rifai(); } };
  $("px-again").onclick = rifai; $("px-prev").onclick = function () { vai(cur - 1); }; $("px-next").onclick = function () { vai(cur + 1); }; cv.addEventListener("click", rifai);
  document.addEventListener("keydown", function (ev) { if (ev.key === "ArrowRight") { ev.preventDefault(); vai(cur + 1); } else if (ev.key === "ArrowLeft") { ev.preventDefault(); vai(cur - 1); } else if (ev.key === " " && (ev.target === cv || ev.target === document.body)) { ev.preventDefault(); $("px-play").click(); } });
})();
