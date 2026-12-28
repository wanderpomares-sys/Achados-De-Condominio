/* ===== Achados de Condomínios: crescimento (28/12/2026) =====
   1) Medição anônima própria (Supabase, tabela ach_events): aberturas, app instalado, cadastro, anúncio, convite.
      Nunca envia nome, e-mail, apartamento, WhatsApp nem texto de anúncio.
   2) Link de convite por condomínio (?c=Nome) e link real de cada anúncio (?p=id&c=Nome).
   3) Condomínio vazio: em vez de "Nada por aqui", chama para anunciar e para chamar os vizinhos.
   4) Depois de publicar: convite para avisar o grupo do condomínio.
   5) E-mail no cadastro passa a ser opcional (menos atrito na entrada). */
(function () {
  'use strict';
  var SITE = 'https://www.achadosdecondominios.com.br/';
  var SB = 'https://ibfghedgyxvyredykluq.supabase.co/rest/v1/ach_events';
  var KEY = 'sb_publishable_aYmNNwzu9n2yQLRIwsvbBg_QE56XdsK';
  var LS = window.localStorage;
  function lsGet(k) { try { return LS.getItem(k); } catch (e) { return null; } }
  function lsSet(k, v) { try { LS.setItem(k, v); } catch (e) { } }
  function enc(s) { return encodeURIComponent(s); }
  function escH(s) { return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]; }); }

  /* ---------- 1) medição ---------- */
  var dev = lsGet('achDev');
  if (!dev) { dev = 'd' + Date.now().toString(36) + Math.random().toString(36).slice(2, 10); lsSet('achDev', dev); }
  function standalone() { try { return (window.matchMedia && matchMedia('(display-mode: standalone)').matches) || navigator.standalone === true; } catch (e) { return false; } }
  function modo() { return window.STORE_MODE ? 'play' : (standalone() ? 'app' : 'web'); }
  var bot = /bot|crawl|spider|lighthouse|headless|PlayStore-Google|Google-Read-Aloud/i.test(navigator.userAgent || '');
  function ev(name, extra) {
    if (bot || window.DEMO) return;
    try {
      var x = extra || {}; x.modo = modo();
      fetch(SB, { method: 'POST', keepalive: true, headers: { apikey: KEY, Authorization: 'Bearer ' + KEY, 'Content-Type': 'application/json', Prefer: 'return=minimal' },
        body: JSON.stringify({ device: dev, event: name, extra: x }) }).catch(function () { });
    } catch (e) { }
  }
  window.achEv = ev;

  var P = {}; try { new URLSearchParams(location.search).forEach(function (v, k) { P[k] = v; }); } catch (e) { }
  var refHost = ''; try { refHost = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) { }
  var tz = ''; try { tz = Intl.DateTimeFormat().resolvedOptions().timeZone || ''; } catch (e) { }
  ev('abriu', { tz: tz, ref: refHost.slice(0, 60), conv: P.c ? 1 : 0, anuncio: P.p ? 1 : 0, src: (P.utm_source || P.src || '').slice(0, 30), cadastrado: (typeof S !== 'undefined' && S.user) ? 1 : 0 });
  if (modo() !== 'web' && !lsGet('achInstOk')) { lsSet('achInstOk', '1'); ev('instalado', { como: 'primeira_abertura' }); }
  window.addEventListener('appinstalled', function () { ev('instalado', { como: 'appinstalled' }); });

  /* ---------- 2) convites e link do anúncio ---------- */
  function condoName() { return (S.user && S.user.condo) || ''; }
  function inviteUrl(c, src) { return SITE + '?c=' + enc(c) + '&src=' + (src || 'convite'); }
  function inviteText(c) {
    return 'Oi, vizinhos! Entrei no mural do *' + c + '* no Achados de Condomínios. Lá a gente vende, doa, acha o que foi perdido e pede indicação de diarista ou eletricista, sem o anúncio se perder no grupo. Entra aqui que é rapidinho: ' + inviteUrl(c, 'convite');
  }
  function sendText(text) {
    if (navigator.share) { navigator.share({ text: text }).catch(function () { }); return; }
    window.open('https://wa.me/?text=' + enc(text), '_blank');
  }
  function invite(onde) { var c = condoName(); if (!c) return; ev('convite', { onde: onde }); sendText(inviteText(c)); }
  window.achInvite = invite;

  function priceTxt(p) { return p.type === 'doacao' || p.price === 0 ? 'Doação' : (p.price != null ? 'R$ ' + Number(p.price).toLocaleString('pt-BR') : ''); }
  function postUrl(p) { var c = (p.building || '').split(' • ')[0]; return SITE + '?p=' + enc(p.id) + '&c=' + enc(c) + '&src=anuncio'; }
  function postText(p) {
    var c = (p.building || '').split(' • ')[0], pr = priceTxt(p);
    return '*' + p.title + '*' + (pr ? ' (' + pr + ')' : '') + '\nNo mural do ' + c + ' no Achados de Condomínios: ' + postUrl(p);
  }
  window.share = function (id) {
    var p = (S.posts || []).find(function (x) { return x.id === id; }); if (!p) return;
    ev('compartilhou', { onde: 'detalhe' }); sendText(postText(p));
  };

  // chegou por convite ou por anúncio, ainda sem cadastro: já deixa o condomínio escolhido
  var want = (P.c || '').trim().slice(0, 120);
  if (P.p) { try { sessionStorage.setItem('achOpenPost', P.p); } catch (e) { } }
  function pendingPost() { try { return sessionStorage.getItem('achOpenPost'); } catch (e) { return null; } }
  if (want && !S.user) {
    if (S.onb) S.onb.q = want;
    var tries = 0, opened = false;
    var t = setInterval(function () {
      tries++;
      if (S.user) { clearInterval(t); return; }
      var hit = CONDOS.find(function (x) { return String(x[0]).toLowerCase() === want.toLowerCase(); });
      if (hit) { clearInterval(t); S.onb.condo = hit[0]; S.onb.q = ''; render(); return; }
      if (tries >= 16 && !opened && P.cep && P.end) { // condomínio ainda não está no app: abre o cadastro já preenchido
        opened = true; clearInterval(t);
        var num = (String(P.end).match(/\d+/g) || []).pop() || '';
        S.reg = Object.assign({}, S.reg || {}, { open: true, mode: 'onb', name: want, cep: P.cep, end: P.end, street: String(P.end).replace(/,?\s*\d+\s*$/, ''), num: num,
          here: [], sugKind: '', sugBusy: false, sugMsg: '', bairro: P.b || '', cidade: P.cid || 'Mogi das Cruzes', lat: isFinite(parseFloat(P.lat)) ? parseFloat(P.lat) : null,
          lng: isFinite(parseFloat(P.lng)) ? parseFloat(P.lng) : null, geoMsg: '', matches: null, hard: false, sugs: [], confirmNew: false });
        S.onb.q = ''; render();
      }
      if (tries > 30) clearInterval(t);
    }, 500);
  }
  // abrir o anúncio do link quando ele chegar
  (function () {
    var id = pendingPost(); if (!id) return;
    var n = 0, it = setInterval(function () {
      n++;
      if (S.user && (S.posts || []).some(function (x) { return x.id === id; })) {
        clearInterval(it); try { sessionStorage.removeItem('achOpenPost'); } catch (e) { }
        S.tab = 'feed'; render(); if (typeof openPost === 'function') openPost(id);
      }
      if (n > 120) clearInterval(it);
    }, 1000);
  })();

  /* ---------- estilos ---------- */
  var st = document.createElement('style');
  st.textContent = [
    '.g-cold{margin:14px 0;padding:18px 16px;border-radius:18px;background:linear-gradient(160deg,#EAF2FF,#F4F8FF);border:1px solid #CFE0FA;text-align:left}',
    '.g-cold b.t{display:block;font-size:17px;color:#0F2E6B;margin-bottom:6px}',
    '.g-cold p{margin:0 0 12px;color:#4A5A72;font-size:14px;line-height:1.45}',
    '.g-btn{display:flex;align-items:center;justify-content:center;gap:8px;width:100%;min-height:48px;border:0;border-radius:14px;font:inherit;font-weight:800;font-size:15px;cursor:pointer;margin-top:8px}',
    '.g-wa{background:#1FA855;color:#fff;box-shadow:0 6px 16px rgba(31,168,85,.28)}',
    '.g-new{background:#0F2E6B;color:#fff}',
    '.g-ideas{display:flex;flex-wrap:wrap;gap:6px;margin-top:12px}',
    '.g-ideas button{border:1px solid #CFE0FA;background:#fff;color:#0F2E6B;border-radius:999px;padding:7px 11px;font:inherit;font-size:13px;font-weight:700;cursor:pointer}',
    '.g-strip{display:flex;align-items:center;gap:10px;margin:10px 0;padding:10px 12px;border-radius:14px;background:#E9F8EF;border:1px solid #BFE8CF;color:#14532D;font-size:13px;font-weight:600}',
    '.g-strip span{flex:1;line-height:1.35}',
    '.g-strip button{border:0;border-radius:10px;background:#1FA855;color:#fff;font:inherit;font-weight:800;font-size:13px;padding:9px 12px;cursor:pointer;white-space:nowrap}',
    '.g-inv{margin:0 0 12px;padding:12px 14px;border-radius:14px;background:#E9F8EF;border:1px solid #BFE8CF;color:#14532D;font-size:14px;line-height:1.4}',
    '.g-ov{position:fixed;inset:0;z-index:9999;background:rgba(10,20,40,.45);display:flex;align-items:flex-end;justify-content:center}',
    '.g-sh{width:100%;max-width:480px;background:#fff;border-radius:22px 22px 0 0;padding:22px 18px 26px;text-align:center}',
    '.g-sh b.t{display:block;font-size:19px;color:#0F2E6B;margin:4px 0 6px}',
    '.g-sh p{margin:0 0 10px;color:#4A5A72;font-size:14px;line-height:1.45}',
    '.g-sh .g-x{background:none;border:0;color:#5B6B80;font:inherit;font-weight:700;margin-top:10px;padding:8px;cursor:pointer}',
    'html[data-theme=dark] .g-cold{background:#14233F;border-color:#24406E}html[data-theme=dark] .g-cold b.t{color:#DCE8FF}html[data-theme=dark] .g-cold p{color:#A9B8D0}',
    'html[data-theme=dark] .g-sh{background:#101C33}html[data-theme=dark] .g-sh b.t{color:#DCE8FF}html[data-theme=dark] .g-sh p{color:#A9B8D0}'
  ].join('');
  document.head.appendChild(st);

  /* ---------- 3) feed: condomínio vazio vira convite ---------- */
  var _feedG = window.feed;
  window.feed = function () {
    var h = _feedG();
    if (!S.user) return h;
    var c = condoName(), mine = (S.posts || []).filter(function (p) { return (p.building || '').split(' • ')[0] === c; }).length;
    var cold = '<div class="g-cold"><b class="t">O mural do ' + escH(c) + ' está começando</b>' +
      '<p>Quanto mais vizinhos entram, mais coisa aparece. Que tal ser quem abre o mural? Anuncie algo parado e chame o grupo do condomínio.</p>' +
      '<button class="g-btn g-wa" data-ginvite="vazio">Chamar vizinhos no WhatsApp</button>' +
      '<button class="g-btn g-new" data-new>Anunciar algo parado</button>' +
      '<div class="g-ideas"><button data-gidea="venda|Móvel que não uso mais">Móvel parado</button><button data-gidea="doacao|Roupas e brinquedos para doar">Doar roupas</button><button data-gidea="achado|Achei uma chave na garagem">Achados e perdidos</button><button data-gidea="preciso|Indicação de diarista">Pedir indicação</button></div></div>';
    if (/<div class="empty">[\s\S]*?Nada por aqui ainda[\s\S]*?<\/div>/.test(h) && !S.q && (!S.filter || S.filter === 'all')) {
      h = h.replace(/<div class="empty">[\s\S]*?Nada por aqui ainda[\s\S]*?<\/div>/, cold);
    } else if (mine < 5) {
      var strip = '<div class="g-strip"><span>' + (mine ? 'Seu condomínio tem só ' + mine + ' anúncio' + (mine > 1 ? 's' : '') + '.' : 'Seu condomínio ainda não tem anúncios.') + ' Chame os vizinhos para o mural.</span><button data-ginvite="faixa">Convidar</button></div>';
      h = h.replace('<div class="chips2">', strip + '<div class="chips2">');
    }
    // coluna da direita (só aparece no notebook e desktop, pelo desktop.css)
    h += '<aside class="g-side"><div class="g-box inv"><b class="t">Chame os vizinhos do ' + escH(c) + '</b>' +
      '<p>O mural fica bom quando o condomínio inteiro entra. Mande o link no grupo do prédio.</p>' +
      '<button class="g-btn g-wa" data-ginvite="lateral">Convidar pelo WhatsApp</button>' +
      '<button class="g-btn g-copy" data-gcopy>Copiar link do convite</button></div>' +
      '<div class="g-box g-get"><b class="t">Leve o Achados no celular</b><p>Receba os anúncios do condomínio e anuncie com foto direto do celular.</p>' +
      '<a class="g-play" href="https://play.google.com/store/apps/details?id=br.com.achadosdecondominios.app" target="_blank" rel="noopener">Baixar na Google Play</a>' +
      '<small>No iPhone: abra achadosdecondominios.com.br no Safari, toque em Compartilhar e em Adicionar à Tela de Início.</small></div></aside>';
    return h;
  };

  /* ---------- 5) cadastro: e-mail opcional + aviso de convite ---------- */
  var _onbG = window.onboarding;
  window.onboarding = function () {
    var h = _onbG();
    h = h.replace('(avisos de vencimento do anúncio)', '(opcional, para avisar quando o anúncio vencer)');
    if (S.onb && S.onb.name && S.onb.name.trim() && S.onb.condo) h = h.replace('id="o-go" disabled ', 'id="o-go" ').replace('id="o-go" disabled', 'id="o-go"');
    if (want) {
      var msg = S.onb && S.onb.condo
        ? 'Você foi chamado para o mural do <b>' + escH(S.onb.condo) + '</b>. Coloque seu nome e entre.'
        : 'Você foi chamado para o mural do <b>' + escH(want) + '</b>. Escolha o condomínio abaixo e entre.';
      h = h.replace('<div class="form" style="padding:0">', '<div class="form" style="padding:0"><div class="g-inv">' + msg + '</div>');
    }
    return h;
  };
  document.addEventListener('input', function (e) {
    var id = e.target && e.target.id;
    if (id === 'o-name' || id === 'o-apt' || id === 'o-email') {
      var b = document.getElementById('o-go'); if (b) b.disabled = !(S.onb.name.trim() && S.onb.condo);
    }
  });

  /* ---------- cliques ---------- */
  document.addEventListener('click', function (e) {
    var t = e.target;
    var inv = t.closest && t.closest('[data-ginvite]');
    if (inv) { invite(inv.getAttribute('data-ginvite')); return; }
    if (t.closest && t.closest('[data-gcopy]')) {
      var u = inviteUrl(condoName(), 'link'); ev('convite', { onde: 'copiar' });
      try { navigator.clipboard.writeText(u).then(function () { toast('Link copiado. Cole no grupo do condomínio.'); }, function () { toast(u); }); } catch (x) { toast(u); }
      return;
    }
    var idea = t.closest && t.closest('[data-gidea]');
    if (idea) {
      var parts = idea.getAttribute('data-gidea').split('|');
      var nb = document.querySelector('[data-new]'); if (nb) nb.click();
      setTimeout(function () { if (S.form) { S.form.type = (typeof TYPES !== 'undefined' && TYPES[parts[0]]) ? parts[0] : S.form.type; S.form.title = parts[1]; if (parts[0] === 'doacao') S.form.free = true; render(); } }, 60);
      ev('ideia', { tipo: parts[0] });
      return;
    }
    if (t.id === 'o-go' && !t.disabled) {
      setTimeout(function () { if (S.user) ev('cadastro', { conv: want ? 1 : 0, email: S.user.email ? 1 : 0 }); }, 50);
    }
    if (t.id === 'f-go') {
      var before = (S.posts || []).length;
      setTimeout(function () {
        var p = S.posts && S.posts[0];
        if (!p || !p.mine || (S.posts.length <= before)) return;
        ev('anuncio', { tipo: p.type });
        showAfterPost(p);
      }, 400);
    }
  });

  /* ---------- 4) depois de publicar ---------- */
  function showAfterPost(p) {
    var o = document.createElement('div'); o.className = 'g-ov';
    o.innerHTML = '<div class="g-sh"><div style="font-size:40px">🎉</div><b class="t">Seu anúncio está no ar</b>' +
      '<p>Mande no grupo do condomínio para os vizinhos verem agora. O link abre direto no seu anúncio.</p>' +
      '<button class="g-btn g-wa" id="g-sharepost">Avisar o grupo do condomínio</button>' +
      '<button class="g-x" id="g-close">Agora não</button></div>';
    document.body.appendChild(o);
    o.addEventListener('click', function (e) {
      if (e.target.id === 'g-sharepost') { ev('compartilhou', { onde: 'pos_anuncio' }); sendText(postText(p)); o.remove(); }
      else if (e.target.id === 'g-close' || e.target === o) o.remove();
    });
  }
  try { render(); } catch (e) { }
})();
